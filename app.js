import express from 'express'
import weatherForecast from './routes/weatherForecast.js'
const app = express()
const port = 3000

app.use('/weather',weatherForecast)

app.listen(port, () => {
  console.log(`server is started at port:${port}`)
})
