import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

export const GROUPS = Object.freeze(['work', 'manage', 'develop'])
export const STATE_VERSION = 1

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const writeLocks = new Map()

export function resolveDshHome(config = {}) {
  return path.resolve(config?.dshHome || process.env.DSH_HOME || path.join(os.homedir(), '.dsh'))
}

export function resolveStatePath(config = {}) {
  if (config?.storagePath) {
    return path.resolve(config.storagePath)
  }
  return path.join(resolveDshHome(config), 'storages', 'dsh-sidebar-categories.json')
}

export function sanitizeAssignments(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {}
  }
  const clean = {}
  for (const [rawKey, rawGroup] of Object.entries(input)) {
    const key = String(rawKey).trim()
    if (!key || key.length > 200 || FORBIDDEN_KEYS.has(key)) continue
    if (GROUPS.includes(rawGroup)) {
      clean[key] = rawGroup
    }
  }
  return clean
}

function emptyState() {
  return {
    initialized: false,
    version: STATE_VERSION,
    revision: 0,
    assignments: {},
    updatedAt: null,
  }
}

async function withWriteLock(statePath, task) {
  const prev = writeLocks.get(statePath) || Promise.resolve()
  const run = prev.catch(() => {}).then(task)
  writeLocks.set(statePath, run)
  try {
    return await run
  } finally {
    if (writeLocks.get(statePath) === run) {
      writeLocks.delete(statePath)
    }
  }
}

async function writeStateFile(statePath, payload) {
  const dir = path.dirname(statePath)
  await fs.mkdir(dir, { recursive: true })
  const body = `${JSON.stringify(payload, null, 2)}\n`
  const suffix = `${process.pid}.${Date.now()}.${Math.random().toString(16).slice(2)}`
  const tmpPath = `${statePath}.${suffix}.tmp`
  try {
    await fs.writeFile(tmpPath, body, 'utf8')
    await fs.rename(tmpPath, statePath)
  } catch (err) {
    await fs.unlink(tmpPath).catch(() => {})
    throw err
  }
}

export async function loadCategoryState(config = {}) {
  const statePath = resolveStatePath(config)
  let raw
  try {
    raw = await fs.readFile(statePath, 'utf8')
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      return emptyState()
    }
    throw err
  }

  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch (err) {
    throw new Error(`Invalid JSON in ${statePath}: ${err instanceof Error ? err.message : String(err)}`)
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error(`Invalid state object in ${statePath}`)
  }

  const revision =
    typeof parsed.revision === 'number' && Number.isInteger(parsed.revision) && parsed.revision >= 0
      ? parsed.revision
      : 1

  return {
    initialized: true,
    version: STATE_VERSION,
    revision,
    assignments: sanitizeAssignments(parsed.assignments),
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
  }
}

export async function assignCategory(config = {}, panelId, group) {
  const key = String(panelId ?? '').trim()
  if (!key || key.length > 200 || FORBIDDEN_KEYS.has(key)) {
    throw new Error('无效的入口 ID (panelId)')
  }
  const clear = group === null || group === '' || group === 'default'
  if (!clear && !GROUPS.includes(group)) {
    throw new Error(`无效的分类 "${String(group)}"，可选值：${GROUPS.join('、')} 或 default`)
  }

  const statePath = resolveStatePath(config)
  return withWriteLock(statePath, async () => {
    const current = await loadCategoryState(config)
    const nextAssignments = { ...current.assignments }
    if (clear) {
      delete nextAssignments[key]
    } else {
      nextAssignments[key] = group
    }
    const payload = {
      version: STATE_VERSION,
      revision: current.revision + 1,
      assignments: nextAssignments,
      updatedAt: new Date().toISOString(),
    }
    await writeStateFile(statePath, payload)
    return { initialized: true, ...payload }
  })
}

export async function resetCategories(config = {}) {
  const statePath = resolveStatePath(config)
  return withWriteLock(statePath, async () => {
    const current = await loadCategoryState(config)
    const payload = {
      version: STATE_VERSION,
      revision: current.revision + 1,
      assignments: {},
      updatedAt: new Date().toISOString(),
    }
    await writeStateFile(statePath, payload)
    return { initialized: true, ...payload }
  })
}

export async function importCategoriesIfUninitialized(config = {}, rawAssignments) {
  const statePath = resolveStatePath(config)
  const clean = sanitizeAssignments(rawAssignments)
  return withWriteLock(statePath, async () => {
    const current = await loadCategoryState(config)
    if (current.initialized) {
      return { imported: false, state: current }
    }
    if (Object.keys(clean).length === 0) {
      return { imported: false, state: current }
    }
    const payload = {
      version: STATE_VERSION,
      revision: 1,
      assignments: clean,
      updatedAt: new Date().toISOString(),
    }
    await writeStateFile(statePath, payload)
    return { imported: true, state: { initialized: true, ...payload } }
  })
}
