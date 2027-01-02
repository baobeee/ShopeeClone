import axios, { type AxiosError } from 'axios'
import HttpStatusCode from '../constants/httpStatusCode.enum'

// Kiểm tra lỗi chưa rõ kiểu có phải AxiosError hay không.
export function isAxiosError<T>(error: unknown): error is AxiosError<T> {
  return axios.isAxiosError(error)
}

// Nhận diện riêng lỗi 422 để xử lý lỗi validation từ server.
export function isAxiosUnprocessableEntityError<FormError>(error: unknown): error is AxiosError<FormError> {
  if (!isAxiosError<FormError>(error)) {
    return false
  }

  const isUnprocessableEntity = error.response?.status === HttpStatusCode.UnprocessableEntity
  if (isUnprocessableEntity) {
    // In toàn bộ AxiosError để xem response.data trong DevTools.
    console.dir(error)
  }

  return isUnprocessableEntity
}

//convert number to currency format 12345 -> 12.345
export function formatCurrency(currency: number) {
  return new Intl.NumberFormat('de-DE').format(currency)
}

//convert number to social format 12345 -> 12.3k
export function formatNumberToSocialNumber(value: number) {
  return new Intl.NumberFormat('en', {
    // notation: 'compact',
    maximumFractionDigits: 1
  })
    .format(value)
    .replace('.', ',')
    .toLowerCase()
}
