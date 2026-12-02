import { walletConfig } from './wallet-config'

export type CardProfile = { name: string; reference: string; portrait?: string }

// Add a portrait path such as './assets/sample.jpg' to use a separate image.
// Add that path to sw.js to make it available offline.
export const sampleStudentPresets: (CardProfile & { label: string })[] = [
  {
    label: 'Default sample card',
    name: walletConfig.student.name,
    reference: walletConfig.student.cards[0].reference,
  },
  { label: 'Alex Morgan', name: 'MORGAN, ALEX', reference: 'SAMPLE-001' },
  { label: 'Jordan Chen', name: 'CHEN, JORDAN', reference: 'SAMPLE-002' },
]

export type SharedPreset = { id: string; label: string }

const presetEndpoint = 'https://westbridge-wallet-presets.genuineflamingo3.chatgpt.site/presets'

export async function presetRequest<T>(path = '', options?: RequestInit): Promise<T> {
  const response = await fetch(presetEndpoint + path, options).catch(() => {
    throw new Error('The shared preset library is unavailable. Try again when online.')
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || result === null) {
    throw new Error(result?.error ?? 'The shared preset library is unavailable.')
  }
  return result
}
