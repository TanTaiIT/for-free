export type apiResponseType<T> = {
  result: T
  isOK: boolean
  errorMessages?: errorMessage[]
}

export interface errorMessage {
  errorValue: string
  errorMessage: string
  errrorCode: string
}
