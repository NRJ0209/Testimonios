import React, { useState } from 'react'
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton
} from '@mui/material'

// Iconos que representan el corazón lleno y vacío
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'

// Componente que muestra los datos de cada testimonio recibido como props
export default function Testimonio({ nombre, lugar, profesion, opinion, imagen }) {

  // Estado para saber si el usuario ha pulsado "me gusta"
  const [liked, setLiked] = useState(false)

  // Cambia el estado al hacer clic en el corazón
  const handleLike = () => {
    setLiked(!liked)
  }

  return (
    // Tarjeta que contiene toda la información del testimonio
    <Card
      sx={{
        width: '90%',           
        maxWidth: 600,        
        boxShadow: 4,
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'transform 0.3s',
        '&:hover': { transform: 'scale(1.02)' },
        backgroundColor: '#fff',
        position: 'relative'  
      }}
    >
      {/* Muestra la imagen del testimonio */}
      <CardMedia
        component="img"
        height="350"
        image={imagen}
        alt={`Imagen de ${nombre} en ${lugar}`}
      />

      {/* Sección con el texto de la tarjeta */}
      <CardContent sx={{ pb: 6 }}>
        {/* Nombre y lugar del usuario */}
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: 'bold' }}
        >
          {nombre} en {lugar}
        </Typography>

        {/* Profesión del usuario */}
        <Typography
          variant="subtitle1"
          align="center"
          color="text.secondary"
          gutterBottom
        >
          {profesion}
        </Typography>

        {/* Comentario del usuario */}
        <Typography
          variant="body1"
          align="center"
          sx={{ mt: 1, lineHeight: 1.6 }}
        >
          {opinion}
        </Typography>
      </CardContent>

      {/* Botón del corazón situado en la esquina inferior izquierda */}
      <IconButton
        onClick={handleLike}
        sx={{
          position: 'absolute',
          bottom: 10,
          left: 10
        }}
      >
        {liked ? (
          <FavoriteIcon color="error" />   // corazón relleno si está marcado
        ) : (
          <FavoriteBorderIcon color="disabled" /> // corazón vacío si no lo está
        )}
      </IconButton>
    </Card>
  )
}
