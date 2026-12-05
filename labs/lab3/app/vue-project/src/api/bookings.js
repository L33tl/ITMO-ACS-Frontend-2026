export default class BookingsAPI {
  constructor(instance) {
    this.API = instance
  }

  list = () => this.API.get('/bookings').then((r) => r.data)

  create = (payload) => this.API.post('/bookings', payload).then((r) => r.data)
}
