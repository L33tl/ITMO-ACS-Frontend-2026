export default class CatalogAPI {
  constructor(instance) {
    this.API = instance
  }

  listRestaurants = (params = {}) =>
    this.API.get('/catalog/restaurants', { params }).then((r) => r.data)

  getRestaurant = (id) => this.API.get(`/catalog/restaurants/${id}`).then((r) => r.data)

  getMenu = (id) => this.API.get(`/catalog/restaurants/${id}/menu`).then((r) => r.data)

  getTables = (id, params = {}) =>
    this.API.get(`/catalog/restaurants/${id}/tables`, { params }).then((r) => r.data)
}
