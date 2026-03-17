import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Alerts from './components/Alerts'
import Badges from './components/Badges'
import Boton from './components/Boton'
import Cards from './components/Cards'
//import Carousel from './components/Carousel'
//import Checkbox from './components/Checkbox'
//import Dropdown from './components/Dropdown'
//import Footer from './components/Footer'
//import Forms from './components/Forms'
//import Inputs from './components/Inputs'
//import Navbar from './components/Navbar'
//import Progressbar from './components/Progressbar'
//import Radiobutton from './components/Radiobuttons'
//import Select from './components/Select'
//import Sidebar from './components/Sidebar'
//import Tooltip from './components/Tooltip'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* Componente 1 */}
      <h1>Hola esta es mi primer acercamiento a react  </h1> 
      <p>hoñaaaaaa</p> 
      <Boton texto = "Haz click aqui" onClick={()=> alert("hola mundo!")} />
      <Boton texto = "Segundo botón" onClick={()=> alert("!Hola, Promo 26!")} />
      
      {/* Acá irán los demás componentes */}
      {/* Componente 2 */}
      <Alerts texto = "Esta es mi alerta de bootstrap" />
      <Alerts texto = "I like this pero me di duro Bv" />

      {/* Componente 3 */}
      <Badges texto1 = "badge 1 a ver que tal" />
      <Badges texto2 = "badge 2 quepex" />
      <br /><br />
      
      {/* Componente 4 */}
      <Cards header = "Prueba de Header" title={"Prueba de título"} text={"Prueba de texto asdjasdjkaskjdaksjd"}/>
    </>
  )
}

export default App