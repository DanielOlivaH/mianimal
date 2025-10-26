import { useState } from 'react'
import './App.css'
import Button from '@mui/material/Button'
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Appgrid from './Appgrid';


function App() {
const [contar, cero] = useState(0)
  
  function click(){
    cero(contar+1)
  }

  return (
    <>
    <Stack direction="column" spacing={1}sx={{ justifyContent: "center", alignItems: "center", }}
>
    <Typography variant='h5'>Soy un gato feliz</Typography>
    <Avatar sx={{width:150, height:150 }}className='avatar' src='OIP.webp' alt='imagen'/>
    <button onClick={click}>
    
Me rascaste {contar} veces
    </button>

    <Button variant='text' size='large'>Variante Texto</Button>
    <Button variant='contained'>Variante Contained</Button>
    <Button variant='outlined'>Variante Outlined</Button>
    <Button sx={{color: 'orange', backgroundColor: 'white'}}> Letra naranja </Button>
    <Button disabled={true}>Boton deshabilitado</Button>
</Stack>

<Appgrid />
    </>
      
  )
}

export default App
