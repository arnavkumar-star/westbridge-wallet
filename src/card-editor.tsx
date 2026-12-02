import { useState, type ChangeEvent, type FormEvent } from 'react'
import { walletConfig } from './wallet-config'

export type CardProfile = { name: string; reference: string; portrait?: string }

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

async function preparePortrait(file: File): Promise<string> {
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

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (processing) return
    const name = draft.name.trim()
    const reference = draft.reference.trim()
    if (!name || !reference) {
      setFeedback('Enter a name and UIN.')
      return
    }
    try {
      onSave({ name, reference, portrait: draft.portrait })
      setFeedback('Card saved on this device.')
    } catch {
      setFeedback('This browser could not save the card. Check that site storage is available.')
    }
  }

  return (
    <form className="card-editor" aria-labelledby="edit-card-title" onSubmit={submit}>
      <h2 id="edit-card-title">Edit student card</h2>

      <label>
        <span>Name on card</span>
        <input required maxLength={80} value={draft.name}
          onChange={event => setDraft({ ...draft, name: event.target.value })} />
      </label>
      <label>
        <span>UIN</span>
        <input required inputMode="numeric" maxLength={32} value={draft.reference}
          onChange={event => setDraft({ ...draft, reference: event.target.value })} />
      </label>
      <div className="card-editor-photo">
        <img src={draft.portrait ?? walletConfig.student.portrait} alt="Card photo preview" width={56} height={56} />
        <label>
          <span>Card photo</span>
          <input type="file" accept="image/*" disabled={processing} onChange={selectPortrait} />
        </label>
      </div>
      {draft.portrait && (
        <button className="card-photo-reset" type="button" disabled={processing}
          onClick={() => setDraft({ ...draft, portrait: undefined })}>
          Use sample photo
        </button>
      )}
      <button className="open-button" type="submit" disabled={processing}>Save changes</button>
      <span role="status">{processing ? 'Preparing photo…' : feedback}</span>
    </form>
  )
}
