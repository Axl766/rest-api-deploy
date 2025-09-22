import express from 'express'
import movies from './movies.json' with {type: 'json'}
import crypto from 'crypto'
import { validateMovie, validatePartialMovie } from './schemas/moviesSchema.js'
import cors from 'cors'

const app = express()
app.use(express.json()) // --> middleware
app.disable('x-powered-by')
app.use(cors())

app.get('/movies', (req, res) => {

  const {genre} = req.query
  if(genre) {
    const filteredMovies = movies.filter(
      movie => movie.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    )
    return res.json(filteredMovies)
  }
  res.json(movies)
})


app.get('/movies/:id', (req, res) => {
  const {id} = req.params
  const movie = movies.find(movie => movie.id === id)
  if(movie) return res.json(movie)
  
    res.status(404).json({message: 'Movie not found'})
})

app.post('/movies', (req, res) => {

  const result = validateMovie(req.body)

  if (result.error)  {
    return res.status(400).json({error: JSON.parse(result.error.message)})
  }

  const newMovie = {
    id: crypto.randomUUID(),
    // title,
    // genre,
    // year,
    // director,
    // duration,
    // rate: rate ?? 0,
    // poster
    ...result.data
  }

  movies.push(newMovie)

  res.status(201).json({message: 'Película creada correctamente'})
})

app.patch('/movies/:id', (req, res) => {
  
  const result = validatePartialMovie(req.body)
  if (result.error) return res.status(400).json({message: JSON.parse(result.error.message)})

  const {id} = req.params
  const movieIndex = movies.findIndex(movie => movie.id === id)

  if (movieIndex === -1) return res.status(400).json({message: 'Movie not found'})

  const updateMovie = {
    ...movies[movieIndex],
    ...result.data
  }

  movies[movieIndex] = updateMovie

  return res.json(updateMovie)
  
})

app.delete('/movies/:id', (req, res) => {
  const { id } = req.params
  const movieIndex = movies.findIndex(movie => movie.id === id)

  if (movieIndex === -1) {
    return res.status(404).json({ message: 'Movie not found' })
  }

  movies.splice(movieIndex, 1)

  return res.json({ message: 'Movie deleted' })
})
const PORT = process.env.PORT ?? 3000

app.listen(PORT, () => console.log('api rest server up'))


// REST -> Arquitectura de software
// representational STATE TRANSFER