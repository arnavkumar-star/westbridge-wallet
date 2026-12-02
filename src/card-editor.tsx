import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { walletConfig } from './wallet-config'
import { presetRequest, sampleStudentPresets, type CardProfile, type SharedPreset } from './student-presets'

export type { CardProfile } from './student-presets'

const storageKey = 'westbridge-wallet:profile:v1'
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
        const portrait = typeof profile.portrait === 'string' && (profile.portrait.startsWith('data:image/jpeg;base64,') ||
          sampleStudentPresets.some(preset => preset.portrait === profile.portrait))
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
    return canvas.toDataURL('image/jpeg', 0.85)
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
  const [libraryUnavailable, setLibraryUnavailable] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [presetName, setPresetName] = useState('')
  const [code, setCode] = useState('')
  const [presetBusy, setPresetBusy] = useState(false)
  const busy = processing || presetBusy

  useEffect(() => {
    const controller = new AbortController()
    presetRequest<SharedPreset[]>('', { signal: controller.signal })
      .then(result => setPresets(current => {
        const currentIds = new Set(current.map(preset => preset.id))
        return [...current, ...result.filter(preset => !currentIds.has(preset.id))]
          .sort((first, second) => first.label.localeCompare(second.label))
      }))
      .catch(() => { if (!controller.signal.aborted) setLibraryUnavailable(true) })
    return () => controller.abort()
  }, [])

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

  async function loadPreset() {
    if (busy || !selected) return
    setPresetBusy(true)
    try {
      const [kind, id] = selected.split(':')
      const preset = kind === 'sample'
        ? sampleStudentPresets[Number(id)]
        : await presetRequest<CardProfile>('/' + encodeURIComponent(id))
      setDraft({ name: preset.name, reference: preset.reference, portrait: preset.portrait })
      setFeedback('Preset loaded. Save changes to use it in your wallet.')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Could not load the preset.')
    } finally {
      setPresetBusy(false)
    }
  }

  async function publishPreset() {
    const updated = validatedDraft()
    if (!updated || busy) return
    const label = presetName.trim()
    if (!label || !code.trim()) {
      setFeedback('Enter a preset name and publishing code.')
      return
    }
    setPresetBusy(true)
    try {
      let portrait = updated.portrait
      if (!portrait?.startsWith('data:')) {
        const response = await fetch(portrait ?? walletConfig.student.portrait)
        if (!response.ok) throw new Error('Could not read the card photo.')
        portrait = await preparePortrait(await response.blob())
      }
      const saved = await presetRequest<SharedPreset>('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + code.trim() },
        body: JSON.stringify({ ...updated, portrait, label }),
      })
      setPresets(current => [...current, saved].sort((first, second) => first.label.localeCompare(second.label)))
      setSelected('shared:' + saved.id)
      setLibraryUnavailable(false)
      setPublishing(false)
      setPresetName('')
      setCode('')
      setFeedback('Preset published. Anyone who opens the wallet can load it.')
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Could not publish the preset.')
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
          <select value={selected} disabled={busy} onChange={event => setSelected(event.target.value)}>
            <option value="">Choose a preset</option>
            <optgroup label="Sample presets">
              {sampleStudentPresets.map((preset, index) => (
                <option key={index} value={`sample:${index}`}>{preset.label}</option>
              ))}
            </optgroup>
            {presets.length > 0 && (
              <optgroup label="Shared presets">
                {presets.map(preset => <option key={preset.id} value={'shared:' + preset.id}>{preset.label}</option>)}
              </optgroup>
            )}
          </select>
        </label>
        <button className="preset-button" type="button" disabled={!selected || busy} onClick={loadPreset}>Load preset</button>
      </div>
      {libraryUnavailable && <p className="preset-note">Shared presets are unavailable right now.</p>}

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
        <button className="preset-button" type="button" disabled={busy} aria-expanded={publishing}
          onClick={() => { setPublishing(!publishing); setCode(''); setFeedback('') }}>
          {publishing ? 'Cancel publishing' : 'Save as preset'}
        </button>
      </div>
      {publishing && (
        <div className="preset-publisher">
          <p className="preset-note">Anyone can see the name, UIN, and photo on a published preset. Use fictional sample data.</p>
          <label>
            <span>Preset name</span>
            <input maxLength={60} value={presetName} disabled={busy} onChange={event => setPresetName(event.target.value)} />
          </label>
          <label>
            <span>Publishing code</span>
            <input type="password" value={code} disabled={busy} onChange={event => setCode(event.target.value)} />
          </label>
          <button className="open-button" type="button" disabled={busy} onClick={publishPreset}>Publish preset</button>
        </div>
      )}
      <span role="status">{processing ? 'Preparing photo…' : presetBusy ? 'Working…' : feedback}</span>
    </form>
  )
}
