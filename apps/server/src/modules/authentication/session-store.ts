import { randomBytes } from 'node:crypto'

const sessionCookieName = 'acl_session'
const sessionLifetimeSeconds = 60 * 60 * 12
const sessionLifetimeMilliseconds = sessionLifetimeSeconds * 1000
const activeSessions = new Map<string, number>()

export function createSession(): string {
  removeExpiredSessions()
  const sessionToken = randomBytes(32).toString('base64url')
  activeSessions.set(sessionToken, Date.now() + sessionLifetimeMilliseconds)
  return sessionToken
}

export function isAuthenticatedRequest(request: Request): boolean {
  const sessionToken = readSessionToken(request)
  if (!sessionToken) return false

  const expiresAt = activeSessions.get(sessionToken)
  if (!expiresAt || expiresAt <= Date.now()) {
    activeSessions.delete(sessionToken)
    return false
  }

  return true
}

export function revokeSession(request: Request): void {
  const sessionToken = readSessionToken(request)
  if (sessionToken) activeSessions.delete(sessionToken)
}

export function createSessionCookie(request: Request, sessionToken: string): string {
  const secureAttribute = isSecureRequest(request) ? '; Secure' : ''
  return `${sessionCookieName}=${sessionToken}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${sessionLifetimeSeconds}${secureAttribute}`
}

export function createExpiredSessionCookie(request: Request): string {
  const secureAttribute = isSecureRequest(request) ? '; Secure' : ''
  return `${sessionCookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secureAttribute}`
}

function readSessionToken(request: Request): string | undefined {
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return undefined

  const sessionCookie = cookieHeader.split(';').map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${sessionCookieName}=`))
  const sessionToken = sessionCookie?.slice(sessionCookieName.length + 1)
  return sessionToken || undefined
}

function removeExpiredSessions(): void {
  const currentTime = Date.now()
  for (const [sessionToken, expiresAt] of activeSessions) {
    if (expiresAt <= currentTime) activeSessions.delete(sessionToken)
  }
}

function isSecureRequest(request: Request): boolean {
  const forwardedProtocol = request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
  return new URL(request.url).protocol === 'https:' || forwardedProtocol === 'https'
}
