import * as yup from 'yup'

export const loginSchema = yup.object().shape({
  userId: yup.string().required('userId is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  rememberMe: yup.boolean().default(false),
})
