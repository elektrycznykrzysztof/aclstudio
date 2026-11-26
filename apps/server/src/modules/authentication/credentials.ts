import { createHash, timingSafeEqual } from 'node:crypto'

export interface AuthenticationCredentials {
  username: string
  password: string
}

let cachedCredentials: AuthenticationCredentials | undefined

export function loadAuthenticationCredentials(): AuthenticationCredentials {
  const username = Bun.env.APP_USERNAME?.trim()
  const password = Bun.env.APP_PASSWORD

  if (!username) throw new Error('APP_USERNAME must be configured in the environment.')
  if (!password || password.length < 16) {
    throw new Error('APP_PASSWORD must be configured with at least 16 characters.')
  }

  cachedCredentials = { username, password }
  return cachedCredentials
}

export function getAuthenticationCredentials(): AuthenticationCredentials {
  return cachedCredentials ?? loadAuthenticationCredentials()
}

export function credentialsMatch(username: string, password: string): boolean {
  const credentials = getAuthenticationCredentials()
  const usernameMatches = safeStringEquals(username, credentials.username)
  const passwordMatches = safeStringEquals(password, credentials.password)
  return usernameMatches && passwordMatches
}

function safeStringEquals(left: string, right: string): boolean {
  const leftHash = createHash('sha256').update(left).digest()
  const rightHash = createHash('sha256').update(right).digest()
  return timingSafeEqual(leftHash, rightHash)
}
