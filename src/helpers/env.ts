export function env(name: string, fallback?: string) {
  const value = process.env[name]
  if (!value || value.length === 0) {
    throw new Error(`Missing env ${name}`)
  }

  if (fallback !== undefined) {
    return fallback
  }

  return value
}
