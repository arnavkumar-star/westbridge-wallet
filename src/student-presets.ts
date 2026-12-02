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
const presetCache = 'westbridge-shared-presets:v1'

class PresetRequestError extends Error {
  constructor(message: string, readonly retryable: boolean) {
    super(message)
  }
}

async function fetchPreset<T>(url: string, options: RequestInit) {
  const controller = new AbortController()
  const signal = options.signal
  const cancel = () => controller.abort()
  if (signal?.aborted) cancel()
  else signal?.addEventListener('abort', cancel, { once: true })
  const timer = window.setTimeout(cancel, 7000)
  try {
    const response = await fetch(url, { ...options, cache: 'no-store', signal: controller.signal })
    const value = await response.clone().json().catch(() => null)
    if (!response.ok || value === null) {
      const temporary = response.status === 408 || response.status === 429 || response.status >= 500 || response.ok
      throw new PresetRequestError(value?.error ?? 'The shared preset library is unavailable.', temporary)
    }
    return { response, value: value as T }
  } catch (error) {
    if (error instanceof PresetRequestError) throw error
    throw new PresetRequestError('The shared preset library is unavailable. Try again when online.', true)
  } finally {
    window.clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
  }
}

async function requestPreset<T>(url: string, options: RequestInit) {
  try {
    return await fetchPreset<T>(url, options)
  } catch (error) {
    if (!(error instanceof PresetRequestError) || !error.retryable || options.signal?.aborted || !navigator.onLine) throw error
    await new Promise(resolve => window.setTimeout(resolve, 250))
    return fetchPreset<T>(url, options)
  }
}

export async function readSharedPreset<T>(path = '', signal?: AbortSignal) {
  const url = presetEndpoint + path
  try {
    const { response, value } = await requestPreset<T>(url, { signal })
    try {
      await (await caches.open(presetCache)).put(url, response)
    } catch {
      // The online response remains usable when browser storage is unavailable.
    }
    return { value, cached: false }
  } catch (error) {
    if (!(error instanceof PresetRequestError) || !error.retryable || signal?.aborted) throw error
    try {
      const saved = await caches.match(url, { cacheName: presetCache })
      if (saved) return { value: await saved.json() as T, cached: true }
    } catch {
      // Report the network failure when there is no usable cached copy.
    }
    throw error
  }
}

export async function publishSharedPreset(preset: CardProfile & { label: string }) {
  const { value } = await requestPreset<SharedPreset>(presetEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(preset),
  })
  return value
}
