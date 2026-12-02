export type CardProfile = { name: string; reference: string; portrait?: string }
export type SharedPreset = { id: string; label: string; revision: string }
export type SharedPresetProfile = CardProfile & Omit<SharedPreset, 'id'>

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

async function mutatePreset<T>(method: string, target?: SharedPreset, body?: unknown) {
  const url = target ? presetEndpoint + '/' + encodeURIComponent(target.id) : presetEndpoint
  const headers = new Headers()
  if (body) headers.set('Content-Type', 'application/json')
  if (target) headers.set('If-Match', '"' + target.revision + '"')
  const { value } = await requestPreset<T>(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })
  try {
    const cache = await caches.open(presetCache)
    await Promise.all([cache.delete(presetEndpoint), target && cache.delete(url)])
  } catch {
    // Publishing does not depend on the browser's offline cache.
  }
  return value
}

export function publishSharedPreset(preset: CardProfile & { label: string; requestId: string }) {
  return mutatePreset<SharedPreset>('POST', undefined, preset)
}

export function updateSharedPreset(target: SharedPreset, preset: CardProfile & { label: string }) {
  return mutatePreset<SharedPreset>('PUT', target, preset)
}

export function deleteSharedPreset(target: SharedPreset) {
  return mutatePreset<{ id: string }>('DELETE', target)
}
