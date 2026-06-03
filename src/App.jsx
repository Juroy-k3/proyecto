import { useState } from 'react'
import './App.css'
import Header from "./Header"
import Carrera from "./Carrera"
import Footer from "./Footer"
import Estadisticas from "./Estadisticas"
import Salidas from "./Salidas_laborales"



function App() {
  const [stats, setStats] = useState({
    clicks: 0,
    progress: 0
  })
  return (
    <>
    <Header/>
    <Carrera/>
    <Salidas setStats = {setStats} stats = {stats}/>
    <Estadisticas stats= {stats}/>
    <Footer/>
    </>
  )
}

export default App
