import { useEffect, useRef } from 'react';
import './App.css'
import img1 from './assets/imagenes/frontend.jpg';
import img2 from './assets/imagenes/devops.jpg';
import img3 from './assets/imagenes/data.png';
import img4 from './assets/imagenes/ciberseguridad.jpg';
import img5 from './assets/imagenes/arquitectura.jpeg';
function Salidas({setStats}) {

    const ref = useRef()
    const correr = useRef(false)
    const numeroClicks = () => {
      setStats(prev => ({
        ...prev,
        clicks: prev.clicks +1
      }))
    }

    useEffect(() => {
      const observer = new IntersectionObserver((entries) =>{
        const entry = entries[0]

        if(entry.isIntersecting && !correr.current){
          correr.current  = true
          //empieza animacion
          let progress = 0
          
          const interval = setInterval(() => {
            progress+=5
            
            setStats(prev => ({
              ...prev,

              progress
            }))

            if(progress>=100) clearInterval(interval)


          }, 100);
        }
      }, {threshold: 0.5})
      if(ref.current){
        observer.observe(ref.current)
      }
      return () => observer.disconnect()

  }, [setStats])

 return (
    
    <>
    <section id = "salidas" ref={ref} className="container">
      <h2>Salidas laborales</h2>

      <div className="grid">
        <div className="card" onClick = {numeroClicks}>
          <img src={img1} alt="Frontend" />
          <p>Desarrolador Frontend</p>
        </div>
        <div className="card" onClick = {numeroClicks}>
          <img src={img2} alt="DevOps" />
          <p>Ingeniero de DevOps</p>
        </div>
        <div className="card" onClick = {numeroClicks}>
          <img src={img3} alt="data" />
          <p>Cientifico de datos</p>
        </div>
        <div className="card" onClick = {numeroClicks}>
          <img src={img4} alt="Analista" />
          <p>Analista de Software</p>
        </div>
        <div className="card" onClick = {numeroClicks}>
          <img src={img5} alt="Arquitectura" />
          <p>Arquitecto de software</p>
        </div>
      </div>
    </section>
    </>
  )
}

export default Salidas
