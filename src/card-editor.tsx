import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { walletConfig } from './wallet-config'
import {
  deleteSharedPreset, publishSharedPreset, readSharedPreset, updateSharedPreset,
  type CardProfile, type SharedPreset, type SharedPresetProfile,
} from './student-presets'

export type { CardProfile } from './student-presets'

const storageKey = 'westbridge-wallet:profile:v1'
const maxPortraitCharacters = 360_000
const defaultProfile = {
  name: walletConfig.student.name,
  reference: walletConfig.student.cards[0].reference,
}

export function loadCardProfile(): CardProfile {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      const profile = JSON.parse(saved) as Partial<CardProfile> | null
      if (typeof profile?.name === 'string' && profile.name.trim() &&
          typeof profile.reference === 'string' && profile.reference.trim()) {
        const portrait = typeof profile.portrait === 'string' && profile.portrait.startsWith('data:image/jpeg;base64,')
          ? profile.portrait
          : undefined
        return { name: profile.name, reference: profile.reference, portrait }
      }
    }
  } catch {
    // The sample card is available if browser storage is unavailable.
  }
  return defaultProfile
}

export function saveCardProfile(profile: CardProfile) {
  localStorage.setItem(storageKey, JSON.stringify(profile))
}

async function preparePortrait(file: Blob): Promise<string> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()

    const scale = Math.min(1, 640 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Image processing unavailable')
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    for (const quality of [0.85, 0.72, 0.58, 0.44, 0.3]) {
      const portrait = canvas.toDataURL('image/jpeg', quality)
      if (portrait.length <= maxPortraitCharacters && portrait.startsWith('data:image/jpeg;base64,')) return portrait
    }
    throw new Error('Could not resize the photo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function CardEditor({ profile, onSave }: { profile: CardProfile; onSave: (profile: CardProfile) => void }) {
  const [draft, setDraft] = useState(profile)
  const [processing, setProcessing] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [presets, setPresets] = useState<SharedPreset[]>([])
  const [selected, setSelected] = useState('')
  const [libraryStatus, setLibraryStatus] = useState<'loading' | 'ready' | 'cached' | 'unavailable'>('loading')
  const [libraryRevision, setLibraryRevision] = useState(0)
  const [presetForm, setPresetForm] = useState<'new' | 'edit' | null>(null)
  const [loadedPreset, setLoadedPreset] = useState<SharedPreset | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [presetName, setPresetName] = useState('')
  const [presetBusy, setPresetBusy] = useState(false)
  const publishAttempt = useRef<{ payload: string; id: string } | null>(null)
  const busy = processing || presetBusy
  const selectedPreset = presets.find(preset => preset.id === selected)
  const canManage = libraryStatus === 'ready' && !!selectedPreset?.revision

  useEffect(() => {
    const controller = new AbortController()
    const reconnect = () => setLibraryRevision(current => current + 1)
    window.addEventListener('online', reconnect)
    setLibraryStatus('loading')
    readSharedPreset<SharedPreset[]>('', controller.signal)
      .then(({ value, cached }) => {
        if (controller.signal.aborted) return
        if (!Array.isArray(value)) throw new Error('Invalid preset list.')
        setPresets(value)
        setLibraryStatus(cached ? 'cached' : 'ready')
      })
      .catch(() => { if (!controller.signal.aborted) setLibraryStatus('unavailable') })
    return () => {
      controller.abort()
      window.removeEventListener('online', reconnect)
    }
  }, [libraryRevision])

  async function selectPortrait(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    event.currentTarget.value = ''
    setFeedback('')
    setProcessing(true)
    try {
      const portrait = await preparePortrait(file)
      setDraft(current => ({ ...current, portrait }))
    } catch {
      setFeedback('This photo could not be opened. Try a JPEG or PNG.')
    } finally {
      setProcessing(false)
    }
  }

  function validatedDraft() {
    const name = draft.name.trim()
    const reference = draft.reference.trim()
    if (!name || !reference) {
      setFeedback('Enter a name and UIN.')
      return undefined
    }
    return { name, reference, portrait: draft.portrait }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const updated = validatedDraft()
    if (busy || !updated) return
    try {
      onSave(updated)
      setFeedback('Card saved on this device.')
    } catch {
      setFeedback('This browser could not save the card. Check that site storage is available.')
    }
  }

  async function loadPreset(editing = false) {
    if (busy || !selectedPreset) return
    if (editing && loadedPreset?.id === selected && loadedPreset.revision === selectedPreset.revision) {
      setPresetName(loadedPreset.label)
      setPresetForm('edit')
      setConfirmDelete(false)
      setFeedback('')
      return
    }
    setPresetBusy(true)
    try {
      const { value: preset, cached } = await readSharedPreset<SharedPresetProfile>('/' + encodeURIComponent(selected))
      if (!preset?.name || !preset.reference) throw new Error('Could not read the preset details.')
      setDraft({ name: preset.name, reference: preset.reference, portrait: preset.portrait })
      setLoadedPreset({ id: selected, label: preset.label, revision: preset.revision })
      setConfirmDelete(false)
      if (editing && !cached && preset.revision) {
        setPresetName(preset.label)
        setPresetForm('edit')
        setFeedback('')
      } else {
        setPresetForm(null)
        setFeedback(cached
          ? 'Saved copy loaded. Tap Save changes to use it in your wallet.'
          : 'Preset loaded. Tap Save changes to use it in your wallet.')
      }
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Could not load the preset.')
    } finally {
      setPresetBusy(false)
    }
  }

  async function savePreset() {
    const updated = validatedDraft()
    if (!updated || busy) return
    const target = presetForm === 'edit' ? loadedPreset : null
    if (presetForm === 'edit' && !target?.revision) return
    const label = presetName.trim()
    if (!label) {
      setFeedback('Enter a preset name.')
      return
    }
    setPresetBusy(true)
    try {
      let portrait = updated.portrait
      if (!portrait?.startsWith('data:image/jpeg;base64,') || portrait.length > maxPortraitCharacters) {
        const response = await fetch(portrait ?? walletConfig.student.portrait)
        if (!response.ok) throw new Error('Could not read the card photo.')
        portrait = await preparePortrait(await response.blob())
      }
      const preset = { ...updated, portrait, label }
      let saved
      if (target) {
        saved = await updateSharedPreset(target, preset)
      } else {
        const payload = JSON.stringify(preset)
        if (publishAttempt.current?.payload !== payload) publishAttempt.current = { payload, id: crypto.randomUUID() }
        saved = await publishSharedPreset({ ...preset, requestId: publishAttempt.current.id })
        publishAttempt.current = null
      }
      setPresets(current => [...current.filter(preset => preset.id !== saved.id), saved]
        .sort((first, second) => first.label.localeCompare(second.label)))
      setSelected(saved.id)
      setLoadedPreset(saved)
      setLibraryRevision(current => current + 1)
      setPresetForm(null)
      setPresetName('')
      setFeedback(target ? 'Shared preset updated.' : 'Preset published. Anyone who opens the wallet can load it.')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Could not publish the preset.')
    } finally {
      setPresetBusy(false)
    }
  }

  async function removePreset() {
    if (busy || !selectedPreset?.revision) return
    setPresetBusy(true)
    try {
      await deleteSharedPreset(selectedPreset)
      setPresets(current => current.filter(preset => preset.id !== selected))
      if (loadedPreset?.id === selected) setLoadedPreset(null)
      setSelected('')
      setPresetForm(null)
      setConfirmDelete(false)
      setLibraryRevision(current => current + 1)
      setFeedback('Shared preset deleted.')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Could not delete the preset.')
    } finally {
      setPresetBusy(false)
    }
  }

  return (
    <form className="card-editor" aria-labelledby="edit-card-title" onSubmit={submit}>
      <h2 id="edit-card-title">Edit student card</h2>

      <div className="preset-picker">
        <label>
          <span>Student preset</span>
          <select value={selectedPreset ? selected : ''} disabled={busy} onChange={event => {
            setSelected(event.target.value)
            setPresetForm(null)
            setConfirmDelete(false)
          }}>
            <option value="">Choose a preset</option>
            {presets.length > 0 && (
              <optgroup label="Shared presets">
                {presets.map(preset => <option key={preset.id} value={preset.id}>{preset.label}</option>)}
              </optgroup>
            )}
          </select>
        </label>
        <button className="preset-button" type="button" disabled={!selectedPreset || busy} onClick={() => loadPreset()}>Load preset</button>
      </div>
      <div className="preset-library-status">
        <button className="card-photo-reset" type="button" disabled={libraryStatus === 'loading' || busy}
          onClick={() => setLibraryRevision(current => current + 1)}>
          {libraryStatus === 'loading' ? 'Checking shared presets…' : 'Refresh shared presets'}
        </button>
        {libraryStatus === 'cached' && <p className="preset-note">Showing the saved list. Previously loaded presets can open offline.</p>}
        {libraryStatus === 'unavailable' && <p className="preset-note">Shared presets are unavailable right now. Try refreshing when online.</p>}
        {libraryStatus === 'ready' && presets.length === 0 && <p className="preset-note">No shared presets yet.</p>}
      </div>
      {selectedPreset && (
        <div className="preset-actions">
          <button className="preset-button" type="button" disabled={!canManage || busy}
            onClick={() => loadPreset(true)}>Edit shared preset</button>
          <button className="preset-button preset-delete" type="button" disabled={!canManage || busy}
            onClick={() => { setConfirmDelete(true); setPresetForm(null); setFeedback('') }}>Delete preset</button>
        </div>
      )}
      {confirmDelete && selectedPreset && (
        <div className="preset-publisher">
          <p className="preset-note">Delete “{selectedPreset.label}” from the shared list for everyone?</p>
          <div className="preset-actions">
            <button className="preset-button preset-delete" type="button" disabled={!canManage || busy} onClick={removePreset}>Confirm delete</button>
            <button className="preset-button" type="button" disabled={busy} onClick={() => setConfirmDelete(false)}>Cancel</button>
          </div>
        </div>
      )}
      {presetForm === 'edit' && <p className="preset-note">Editing the shared preset “{loadedPreset?.label}”.</p>}

      <label>
        <span>Name on card</span>
        <input required maxLength={80} value={draft.name} disabled={presetBusy}
          onChange={event => setDraft({ ...draft, name: event.target.value })} />
      </label>
      <label>
        <span>UIN</span>
        <input required inputMode="numeric" maxLength={32} value={draft.reference} disabled={presetBusy}
          onChange={event => setDraft({ ...draft, reference: event.target.value })} />
      </label>
      <div className="card-editor-photo">
        <img src={draft.portrait ?? walletConfig.student.portrait} alt="Card photo preview" width={56} height={56} />
        <label>
          <span>Card photo</span>
          <input type="file" accept="image/*" disabled={busy} onChange={selectPortrait} />
        </label>
      </div>
      {draft.portrait && (
        <button className="card-photo-reset" type="button" disabled={busy}
          onClick={() => setDraft({ ...draft, portrait: undefined })}>
          Use sample photo
        </button>
      )}
      <div className="preset-actions">
        <button className="open-button" type="submit" disabled={busy}>Save changes</button>
        <button className="preset-button" type="button" disabled={busy} aria-expanded={presetForm === 'new'}
          onClick={() => { setPresetForm(presetForm === 'new' ? null : 'new'); setPresetName(''); setConfirmDelete(false); setFeedback('') }}>
          {presetForm === 'new' ? 'Cancel publishing' : 'Save as new preset'}
        </button>
      </div>
      {presetForm && (
        <div className="preset-publisher">
          <p className="preset-note">Anyone can see the name, UIN, and photo on a published preset. Use fictional sample data.</p>
          <label>
            <span>Preset name</span>
            <input maxLength={60} value={presetName} disabled={busy} onChange={event => setPresetName(event.target.value)} />
          </label>
          <div className="preset-actions">
            <button className="open-button" type="button" disabled={busy} onClick={savePreset}>
              {presetForm === 'edit' ? 'Save shared changes' : 'Publish preset'}
            </button>
            {presetForm === 'edit' && <button className="preset-button" type="button" disabled={busy}
              onClick={() => setPresetForm(null)}>Cancel editing</button>}
          </div>
        </div>
      )}
      <span role="status">{processing ? 'Preparing photo…' : presetBusy ? 'Working…' : feedback}</span>
    </form>
  )
}
