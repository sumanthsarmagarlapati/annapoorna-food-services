import { http } from './http'
import { endpoints } from './endpoints'
import type { User } from '@/types'

export const authApi = {
  login: (email: string, password: string) =>
    http.post<{ token: string; user: User }>(endpoints.auth.login, { email, password })
      .then((r) => r.data),

  me: () =>
    http.get<User>(endpoints.auth.me).then((r) => r.data),

  logout: () =>
    http.post(endpoints.auth.logout).then((r) => r.data),
}
