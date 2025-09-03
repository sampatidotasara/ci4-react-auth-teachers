 export type User = { id: number; email: string; first_name: string; last_name:
 string }
 export const auth = {
 get token() { return localStorage.getItem('token') },
 set token(t: string | null) { t ? localStorage.setItem('token', t) :
 localStorage.removeItem('token') },
 get isAuthed() { return !!localStorage.getItem('token') },
 logout() { localStorage.removeItem('token') }
 }
