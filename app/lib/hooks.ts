'use client'

import { useEffect, useState } from 'react'
import {
  getPortfolio,
  getPortfolioCategories,
  getServices,
  type ApiPortfolioCategory,
  type ApiPortfolioVideo,
  type ApiService,
} from './api'

export type ResourceState<T> =
  | { status: 'loading'; data: null }
  | { status: 'error'; data: null }
  | { status: 'success'; data: T }

const createResource = <T>(label: string, fetcher: () => Promise<T>) => {
  let result: ResourceState<T> | null = null
  let pending: Promise<ResourceState<T>> | null = null

  const load = () => {
    pending ??= fetcher()
      .then((data): ResourceState<T> => ({ status: 'success', data }))
      .catch((error): ResourceState<T> => {
        console.error(`Failed to load ${label}`, error)
        pending = null
        return { status: 'error', data: null }
      })
      .then((state) => {
        if (state.status === 'success') result = state
        return state
      })
    return pending
  }

  return function useResource(): ResourceState<T> {
    const [state, setState] = useState<ResourceState<T>>(result ?? { status: 'loading', data: null })

    useEffect(() => {
      if (result) return
      let active = true
      load().then((next) => {
        if (active) setState(next)
      })
      return () => {
        active = false
      }
    }, [])

    return state
  }
}

export const useServices = createResource<ApiService[]>('services', () => getServices())

export const usePortfolio = createResource<ApiPortfolioVideo[]>('portfolio', () => getPortfolio())

export const usePortfolioCategories = createResource<ApiPortfolioCategory[]>('portfolio categories', () =>
  getPortfolioCategories()
)
