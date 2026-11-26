import { Elysia, t } from 'elysia'
import { credentialsMatch, getAuthenticationCredentials } from './credentials'
import {
  createExpiredSessionCookie,
  createSession,
  createSessionCookie,
  isAuthenticatedRequest,
  revokeSession,
} from './session-store'

export const authenticationRoutes = new Elysia({ prefix: '/api/auth' })
  .get('/session', ({ request }) => {
    const authenticated = isAuthenticatedRequest(request)
    return {
      authenticated,
      username: authenticated ? getAuthenticationCredentials().username : null,
    }
  })
  .post('/login', ({ body, request, set }) => {
    if (!credentialsMatch(body.username, body.password)) {
      set.status = 401
      return { error: 'Incorrect username or password.' }
    }

    const sessionToken = createSession()
    set.headers['Set-Cookie'] = createSessionCookie(request, sessionToken)
    return { authenticated: true, username: getAuthenticationCredentials().username }
  }, {
    body: t.Object({
      username: t.String({ minLength: 1, maxLength: 100 }),
      password: t.String({ minLength: 1, maxLength: 1024 }),
    }),
  })
  .post('/logout', ({ request, set }) => {
    revokeSession(request)
    set.headers['Set-Cookie'] = createExpiredSessionCookie(request)
    return { success: true }
  })
