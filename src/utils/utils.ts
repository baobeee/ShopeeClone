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
