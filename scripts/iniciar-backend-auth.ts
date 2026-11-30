// Inicio explícito de desarrollo, separado del backend local habitual.
process.env.IAM_AUTH_PROVIDER = 'supabase'
process.env.API_PORT ??= '3002'
process.env.PORTAL_ORIGIN ??= 'http://localhost:4174'
await import('../src/backend/main.js')
