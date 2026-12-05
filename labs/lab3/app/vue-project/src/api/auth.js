export default class AuthAPI {
  constructor(instance) {
    this.API = instance
  }

  login = (payload) => this.API.post('/auth/login', payload).then((r) => r.data)

  register = (payload) => this.API.post('/auth/register', payload).then((r) => r.data)
}
