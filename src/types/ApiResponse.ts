export type apiResponseType<T> = {
  result: T
  isOK: boolean
  errorMessages?: string[]
}
