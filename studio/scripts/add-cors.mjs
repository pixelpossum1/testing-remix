/**
 * Add localhost CORS origins to your Sanity project.
 * Run: pnpm add-cors
 * Requires SANITY_STUDIO_PROJECT_ID and SANITY_API_TOKEN in studio/.env
 */
import {readFileSync, existsSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const envPath = join(__dirname, '../.env')

if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const i = trimmed.indexOf('=')
    if (i > 0) process.env[trimmed.slice(0, i)] = trimmed.slice(i + 1)
  }
}

const projectId = process.env.SANITY_STUDIO_PROJECT_ID
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  console.error('Missing SANITY_STUDIO_PROJECT_ID or SANITY_API_TOKEN in studio/.env')
  process.exit(1)
}

const origins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3333',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
]

const base = `https://api.sanity.io/v2021-06-07/projects/${projectId}/cors`

const existing = await fetch(base, {
  headers: {Authorization: `Bearer ${token}`},
}).then((r) => r.json())

const existingOrigins = new Set(
  (Array.isArray(existing) ? existing : []).map((entry) => entry.origin),
)

for (const origin of origins) {
  if (existingOrigins.has(origin)) {
    console.log(`  already allowed: ${origin}`)
    continue
  }

  const response = await fetch(base, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({origin, allowCredentials: true}),
  })

  if (!response.ok) {
    const body = await response.text()
    console.error(`  failed ${origin}: ${response.status} ${body}`)
    process.exit(1)
  }

  console.log(`  added: ${origin}`)
}

console.log('CORS origins updated.')
