// hooks/useSubscription.ts
'use client'

import { useEffect, useState } from 'react'
import type { SubscriptionWithPlan } from '@/types/database'

export function useSubscription() {
  const [subscription, setSubscription] = useState<SubscriptionWithPlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/user/subscription')
      .then(r => r.json())
      .then(({ subscription }) => setSubscription(subscription))
      .catch(() => setError('Failed to load subscription'))
      .finally(() => setLoading(false))
  }, [])

  return { subscription, loading, error }
}

// hooks/useProjects.ts
import { useCallback } from 'react'
import type { UserProject } from '@/types/database'

export function useProjects() {
  const [projects, setProjects] = useState<UserProject[]>([])
  const [loading, setLoading]   = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const r = await fetch('/api/user/projects')
    const { projects } = await r.json()
    setProjects(projects ?? [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const addProject = async (data: { name: string; description?: string; website_url?: string; industry?: string }) => {
    const r = await fetch('/api/user/projects', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
    })
    if (r.ok) await load()
    return r.ok
  }

  const removeProject = async (id: string) => {
    await fetch(`/api/user/projects?id=${id}`, { method: 'DELETE' })
    await load()
  }

  return { projects, loading, addProject, removeProject, refresh: load }
}

// hooks/useUsage.ts
interface UsageEntry { department: string; total: number }

export function useUsage() {
  const [usage, setUsage]   = useState<UsageEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/user/usage')
      .then(r => r.json())
      .then(({ usage }) => setUsage(usage ?? []))
      .finally(() => setLoading(false))
  }, [])

  const totalUsed = usage.reduce((s, u) => s + u.total, 0)

  const logAction = async (department: string, action_type: string, count = 1) => {
    await fetch('/api/user/usage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ department, action_type, action_count: count }),
    })
  }

  return { usage, loading, totalUsed, logAction }
}
