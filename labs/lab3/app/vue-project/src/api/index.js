import instance from '@/api/instance'
import AuthAPI from '@/api/auth'
import CatalogAPI from '@/api/catalog'
import BookingsAPI from '@/api/bookings'
import ReviewsAPI from '@/api/reviews'

export const authApi = new AuthAPI(instance)
export const catalogApi = new CatalogAPI(instance)
export const bookingsApi = new BookingsAPI(instance)
export const reviewsApi = new ReviewsAPI(instance)
