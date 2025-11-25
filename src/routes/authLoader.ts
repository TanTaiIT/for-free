import { simpleSessionStorage } from '@/utils/common'
import { redirect } from 'react-router-dom'

export async function authLoader() {
  const currentUser = simpleSessionStorage('currentInfo').get()
  if (!currentUser) {
    throw redirect('/login')
  }

  return currentUser
}
