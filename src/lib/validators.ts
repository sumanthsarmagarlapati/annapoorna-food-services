import { z } from 'zod'

export const addressSchema = z.object({
  name:    z.string().min(2, 'Name is required'),
  phone:   z.string().regex(/^\+?[0-9]{10,15}$/, 'Valid phone number required'),
  line1:   z.string().min(5, 'Address is required'),
  city:    z.string().min(2, 'City is required'),
  state:   z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Valid 6-digit PIN required'),
})

export const loginSchema = z.object({
  email:    z.string().email('Valid email required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type AddressForm = z.infer<typeof addressSchema>
export type LoginForm   = z.infer<typeof loginSchema>
