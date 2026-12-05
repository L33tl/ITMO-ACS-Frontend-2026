export default class ReviewsAPI {
  constructor(instance) {
    this.API = instance
  }

  listByRestaurant = (restaurantId) =>
    this.API.get(`/restaurants/${restaurantId}/reviews`).then((r) => r.data)

  create = (payload) => this.API.post('/reviews', payload).then((r) => r.data)
}
