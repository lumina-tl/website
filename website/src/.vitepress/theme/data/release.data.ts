import { onMounted, ref } from 'vue'

export interface GitHubRelease {
  tag_name: string
  name?: string
  html_url: string
  published_at: string
  assets: {
    name: string
    browser_download_url: string
    size: number
  }[]
}

const CACHE_TTL = 60 * 60 * 1000 // 1 hour

function getCacheKey(channel: 'stable' | 'nightly') {
  return channel === 'nightly'
    ? 'lumina:github:nightly-release'
    : 'lumina:github:latest-release'
}

function getCached(channel: 'stable' | 'nightly'): GitHubRelease | null {
  try {
    const raw = localStorage.getItem(getCacheKey(channel))
    if (!raw)
      return null
    const { ts, data } = JSON.parse(raw)
    if (Date.now() - ts < CACHE_TTL)
      return data as GitHubRelease
    localStorage.removeItem(getCacheKey(channel))
  }
  catch {
    localStorage.removeItem(getCacheKey(channel))
  }
  return null
}

function setCache(channel: 'stable' | 'nightly', data: GitHubRelease): void {
  try {
    localStorage.setItem(getCacheKey(channel), JSON.stringify({ ts: Date.now(), data }))
  }
  catch {}
}

export function useRelease(channel: 'stable' | 'nightly' = 'stable') {
  const release = ref<GitHubRelease>({
    tag_name: channel === 'nightly' ? 'nightly' : 'v0.0.0',
    name: channel === 'nightly' ? 'Lumina Nightly' : '',
    html_url: channel === 'nightly' ? 'https://github.com/lumina-tl/lumina/releases/tag/nightly' : '#',
    published_at: '',
    assets: [],
  })

  onMounted(async () => {
    const cached = getCached(channel)
    if (cached) {
      release.value = cached
      return
    }
    try {
      const endpoint = channel === 'nightly'
        ? 'https://api.github.com/repos/lumina-tl/lumina/releases/tags/nightly'
        : 'https://api.github.com/repos/lumina-tl/lumina/releases/latest'

      const res = await fetch(endpoint, {
        headers: { Accept: 'application/vnd.github+json' },
      })
      if (!res.ok)
        throw new Error(`GitHub API ${res.status}`)
      const data: GitHubRelease = await res.json()
      release.value = data
      setCache(channel, data)
    }
    catch (err) {
      console.error(`Failed to fetch ${channel} release:`, err)
    }
  })

  return release
}
