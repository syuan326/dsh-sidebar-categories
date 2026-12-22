import {
  assignCategory,
  importCategoriesIfUninitialized,
  loadCategoryState,
  resetCategories,
} from './store.js'

export const name = 'dsh-plugin-sidebar-categories'

const API_PREFIX = '/api/dsh-sidebar-categories'

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

async function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let total = 0
    req.on('data', (chunk) => {
      total += chunk.length
      if (total > maxBytes) {
        const err = new Error('Request body too large')
        err.statusCode = 413
        reject(err)
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        const err = new Error('Invalid JSON body')
        err.statusCode = 400
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

export function apply(ctx, config = {}) {
  ctx.inject(['webServer'], (webCtx) => {
    const dispose = webCtx.webServer.register({
      kind: 'prefix',
      path: API_PREFIX,
      handler: async (req, res) => {
        try {
          const url = new URL(req.url || '/', 'http://127.0.0.1')
          const pathname = url.pathname.replace(/\/+$/, '') || '/'

          if (req.method === 'GET' && pathname === `${API_PREFIX}/state`) {
            const state = await loadCategoryState(config)
            sendJson(res, 200, { ok: true, data: state })
            return
          }

          if (req.method === 'POST' && pathname === `${API_PREFIX}/assign`) {
            const body = await readJsonBody(req)
            let state
            try {
              state = await assignCategory(config, body?.panelId, body?.group)
            } catch (err) {
              const status = err instanceof Error && /无效/.test(err.message) ? 400 : 500
              sendJson(res, status, { ok: false, error: err instanceof Error ? err.message : String(err) })
              return
            }
            sendJson(res, 200, { ok: true, data: state })
            return
          }

          if (req.method === 'POST' && pathname === `${API_PREFIX}/reset`) {
            const state = await resetCategories(config)
            sendJson(res, 200, { ok: true, data: state })
            return
          }

          if (req.method === 'POST' && pathname === `${API_PREFIX}/import`) {
            const body = await readJsonBody(req)
            const result = await importCategoriesIfUninitialized(config, body?.assignments)
            sendJson(res, 200, { ok: true, data: result.state, imported: result.imported })
            return
          }

          sendJson(res, 404, { ok: false, error: 'Not Found' })
        } catch (err) {
          const status =
            err && typeof err.statusCode === 'number' && err.statusCode >= 400 && err.statusCode < 600
              ? err.statusCode
              : 500
          sendJson(res, status, {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
        }
      },
    })

    if (typeof dispose === 'function') {
      webCtx.effect(() => dispose)
    }
  })
}
