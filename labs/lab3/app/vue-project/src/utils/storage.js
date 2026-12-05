export const SESSION_KEY = 'stolik_session'

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

export function getToken() {
  const session = getSession()
  return session ? session.access_token : null
}

export function getUser() {
  const session = getSession()
  return session ? session.user : null
}
