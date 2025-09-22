import { error } from 'console'
import * as z from 'zod'

const movieSchema = z.object({
  title: z.string(),
  year: z.number().int().min(1900).max(2025),
  director: z.string(),
  duration: z.number().int().positive(),
  rate: z.number().min(0).max(10).default(0),
  poster: z.codec(z.url(), z.instanceof(URL), {
    decode: (urlString) => new URL(urlString),
    encode: (url) => url.href
  }),
  genre: z.array(
    z.enum(['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Thriller', 'Sci-Fi']), 
   
  )
})

export const validateMovie = (object) => {
  return movieSchema.safeParse(object)
}

export const validatePartialMovie = (object) => {
  return movieSchema.partial().safeParse(object)
}