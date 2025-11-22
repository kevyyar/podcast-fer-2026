import express from 'express'
import { getPayloadHMR } from '@payloadcms/next/utilities'
import path from 'path'
import config from './payload.config'

require('dotenv').config()

const app = express()

app.use('/assets', express.static(path.resolve(__dirname, '../assets')))
app.use(express.static(path.resolve(__dirname, '../')))

const start = async () => {
  const payload = await getPayloadHMR({
    config,
  })

  app.get('/', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../index.html'))
  })

  const PORT = process.env.PORT || 3000
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
    console.log(`Admin panel: http://localhost:${PORT}/admin`)
  })
}

start()
