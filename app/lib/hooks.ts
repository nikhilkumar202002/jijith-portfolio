'use client'

import { useEffect, useState } from 'react'
import {
  getPortfolio,
  getPortfolioCategories,
  getServices,
  getSettings,
  type ApiPortfolioCategory,
  type ApiPortfolioVideo,
  type ApiService,
  type ApiSiteSettings,
} from './api'

export type ResourceState<T> =
  | { status: 'loading'; data: null }
  | { status: 'error'; data: null }
  | { status: 'success'; data: T }

/** How often mounted resources silently re-fetch in the background. */
const REFRESH_INTERVAL = 4000

const createResource = <T>(label: string, fetcher: (init: RequestInit) => Promise<T>) => {
  let state: ResourceState<T> = { status: 'loading', data: null }
  let snapshot = ''
  let inFlight: AbortController | null = null
  let timer: ReturnType<typeof setInterval> | null = null
  const listeners = new Set<(state: ResourceState<T>) => void>()

  const emit = (next: ResourceState<T>) => {
    state = next
    listeners.forEach((listener) => listener(next))
  }

  const load = async () => {
    if (inFlight) return
    const controller = new AbortController()
    inFlight = controller

    try {
      const data = await fetcher({ signal: controller.signal, cache: 'no-store' })
      const next = JSON.stringify(data)
      // Only notify when the payload actually changed, so components (and their
      // animations) don't re-render on every poll.
      if (state.status !== 'success' || next !== snapshot) {
        snapshot = next
        emit({ status: 'success', data })
      }
    } catch (error) {
      if (controller.signal.aborted) return
      // Background refresh failures keep the last good data on screen.
      if (state.status !== 'success') {
        console.error(`Failed to load ${label}`, error)
        emit({ status: 'error', data: null })
      }
    } finally {
      if (inFlight === controller) inFlight = null
    }
  }

  const isVisible = () => document.visibilityState === 'visible'

  const start = () => {
    if (timer || !isVisible()) return
    timer = setInterval(load, REFRESH_INTERVAL)
  }

  const stop = () => {
    if (timer) clearInterval(timer)
    timer = null
    inFlight?.abort()
    inFlight = null
  }

  // Pause polling while the tab is hidden, and catch up as soon as it returns.
  const onVisibilityChange = () => {
    if (isVisible()) {
      load()
      start()
    } else {
      stop()
    }
  }

  const subscribe = (listener: (state: ResourceState<T>) => void) => {
    listeners.add(listener)
    if (listeners.size === 1) {
      document.addEventListener('visibilitychange', onVisibilityChange)
      load()
      start()
    }
    return () => {
      listeners.delete(listener)
      if (listeners.size === 0) {
        document.removeEventListener('visibilitychange', onVisibilityChange)
        stop()
      }
    }
  }

  return function useResource(): ResourceState<T> {
    const [current, setCurrent] = useState<ResourceState<T>>(state)

    useEffect(() => {
      setCurrent(state)
      return subscribe(setCurrent)
    }, [])

    return current
  }
}

export const useServices = createResource<ApiService[]>('services', (init) => getServices(init))

export const usePortfolio = createResource<ApiPortfolioVideo[]>('portfolio', (init) => getPortfolio({}, init))

export const usePortfolioCategories = createResource<ApiPortfolioCategory[]>('portfolio categories', (init) =>
  getPortfolioCategories(init)
)

export const useSettings = createResource<ApiSiteSettings>('settings', (init) => getSettings(init))
