import { getPayloadHMR } from '@payloadcms/next/utilities'
import dotenv from 'dotenv'
import config from './payload.config'

dotenv.config()

const seed = async () => {
  const payload = await getPayloadHMR({
    config,
  })

  console.log('Seeding database...')

  // Create initial podcasts
  const podcasts = [
    {
      title: 'De Taco Truck a Imperio',
      description:
        'Cómo un solo puesto de tacos se convirtió en una cadena de restaurantes de $2M',
      guest: 'Maria Rodriguez',
      duration: '42 min',
      links: {
        youtube: '',
        spotify: '',
        facebook: '',
      },
    },
    {
      title: 'La Rebelión del Café',
      description: 'Revolucionando la industria con abastecimiento sustentable',
      guest: 'James Park',
      duration: '38 min',
      links: {
        youtube: '',
        spotify: '',
        facebook: '',
      },
    },
    {
      title: 'Construyendo Comunidad',
      description: 'Cómo una librería se convirtió en el corazón del centro',
      guest: 'Aisha Thompson',
      duration: '51 min',
      links: {
        youtube: '',
        spotify: '',
        facebook: '',
      },
    },
  ]

  try {
    for (const podcast of podcasts) {
      await payload.create({
        collection: 'podcasts',
        data: podcast,
      })
      console.log(`Created podcast: ${podcast.title}`)
    }

    console.log('Seeding complete!')
  } catch (error) {
    console.error('Error seeding database:', error)
  }

  process.exit(0)
}

seed()
