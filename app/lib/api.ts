export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'https://api.jijithrnair.com/api/v1').replace(
  /\/+$/,
  ''
)

export const API_ENDPOINTS = {
  services: `${API_BASE_URL}/public/services`,
  portfolio: `${API_BASE_URL}/public/portfolio`,
  portfolioCategories: `${API_BASE_URL}/public/portfolio/categories`,
  settings: `${API_BASE_URL}/public/settings`,
  cvDownload: `${API_BASE_URL}/public/settings/cv/download`,
} as const

export type ApiService = {
  id: number
  name: string
  slug: string
  anchor: string
  description: string | null
  image_url: string | null
  key_points: string[]
  sort_order: number
}

export type ApiPortfolioCategory = {
  id: number
  name: string
  slug: string
  sort_order: number
  videos_count: number
}

export type ApiPortfolioMediaType = 'video' | 'image'

export type ApiPortfolioVideo = {
  id: number
  title: string
  media_type: ApiPortfolioMediaType
  category: { id: number; name: string; slug: string } | null
  video_url: string | null
  image_url: string | null
  thumbnail_url: string | null
  is_featured: boolean
  sort_order: number
}

export type ApiSiteSettings = {
  phone: string | null
  email: string | null
  cv_url: string | null
}

type ApiResponse<T> = { success: boolean; data: T }

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function get<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { Accept: 'application/json', ...init?.headers },
  })

  if (!res.ok) {
    throw new ApiError(`GET ${url} failed with ${res.status}`, res.status)
  }

  const body = (await res.json()) as ApiResponse<T>
  if (!body.success) {
    throw new ApiError(`GET ${url} returned success: false`, res.status)
  }
  return body.data
}

export const getServices = (init?: RequestInit) => get<ApiService[]>(API_ENDPOINTS.services, init)

export const getPortfolio = (filters: { featured?: boolean; category?: string } = {}, init?: RequestInit) => {
  const params = new URLSearchParams()
  if (filters.featured !== undefined) params.set('featured', filters.featured ? '1' : '0')
  if (filters.category) params.set('category', filters.category)
  const query = params.toString()
  return get<ApiPortfolioVideo[]>(`${API_ENDPOINTS.portfolio}${query ? `?${query}` : ''}`, init)
}

export const getPortfolioCategories = (init?: RequestInit) =>
  get<ApiPortfolioCategory[]>(API_ENDPOINTS.portfolioCategories, init)

export const getSettings = (init?: RequestInit) => get<ApiSiteSettings>(API_ENDPOINTS.settings, init)
