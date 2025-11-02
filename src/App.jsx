import React from 'react'
import { Stack, Typography } from '@mui/material'

// Importamos el componente hijo que mostrará cada testimonio individual
import Testimonio from './Components/Testimonio.jsx'

// Importamos las imágenes desde la carpeta "assets"
import Joana from './assets/joana.jpg'
import Ali from './assets/ali.jpg'
import Inma from './assets/inma.jpg'
import Maria from './assets/maria.jpg'

// Componente principal de la aplicación
export default function App() {

  // Lista con la información de las personas que opinan sobre React
  // Cada objeto del array representa un testimonio diferente
  const testimonios = [
    {
      id: 1,
      nombre: 'Joana Marcus',
      lugar: 'Mallorca',
      profesion: 'Diseñadora de interfaces digitales',
      opinion: 'React me ha ayudado a estructurar mis proyectos de una manera mucho más limpia. Ahora puedo combinar el diseño con la lógica sin perder el control del código.',
      imagen: Joana
    },
    {
      id: 2,
      nombre: 'Ali Hazelwood',
      lugar: 'Estados Unidos',
      profesion: 'Ingeniera en desarrollo web',
      opinion: 'Antes de conocer React, el manejo del estado en las páginas me parecía un caos. Ahora todo es mucho más claro y eficiente gracias a los componentes y hooks.',
      imagen: Ali
    },
    {
      id: 3,
      nombre: 'Inma Rubiales',
      lugar: 'Badajoz',
      profesion: 'Especialista en accesibilidad web',
      opinion: 'Me gusta cómo React permite crear interfaces accesibles sin complicaciones. Con pequeñas configuraciones puedo mejorar la experiencia de todo tipo de usuarios.',
      imagen: Inma
    },
    {
      id: 4,
      nombre: 'María Martínez',
      lugar: 'Madrid',
      profesion: 'Docente en programación front-end',
      opinion: 'Uso React con mis alumnos porque es una herramienta visual y didáctica. Les permite entender cómo cada parte del código afecta a la interfaz final.',
      imagen: Maria
    }
  ]

  // Renderiza el contenido de la aplicación en pantalla
  return (
    // Stack sirve para colocar los elementos en una columna y separarlos entre sí
    <Stack
      direction="column"       // organización vertical
      spacing={4}              // separación entre las tarjetas
      alignItems="center"      // centra todo horizontalmente
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        py: 4
      }}
    >
      {/* Título principal de la página */}
      <Typography
        variant="h3"
        textAlign="center"
        sx={{ mb: 2, fontWeight: 'bold' }}
      >
        Testimonios sobre React
      </Typography>

      {/* Recorremos el array de testimonios y generamos una tarjeta por cada persona */}
      {testimonios.map((t) => (
        <Testimonio
          key={t.id}
          nombre={t.nombre}
          lugar={t.lugar}
          profesion={t.profesion}
          opinion={t.opinion}
          imagen={t.imagen}
        />
      ))}
    </Stack>
  )
}
