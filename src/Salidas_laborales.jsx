import { useEffect, useRef } from 'react';
import './App.css'
import img1 from './assets/imagenes/frontend.jpg';
import img2 from './assets/imagenes/devops.jpg';
import img3 from './assets/imagenes/data.png';
import img4 from './assets/imagenes/ciberseguridad.jpg';
import img5 from './assets/imagenes/arquitectura.jpeg';
import img6 from './assets/imagenes/1.jpg'
import img7 from './assets/imagenes/2.jpg'
import img8 from './assets/imagenes/3.jpg'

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

const salidas = [
    {
      'nombre': 'Frontend',
      'salario': '$1200',
      'imagen': img1,
      'nivel': 'Junior'
    },
    {
      'nombre': 'DevOps',
      'salario': '$1800',
      'imagen': img2,
      'nivel': 'Junior'
    },
    {
      'nombre': 'Cientifico de datos',
      'salario': '$2000',
      'imagen': img3,
      'nivel': 'Junior'
    }, 
    {
      'nombre': 'Analista de software',
      'salario': '$1600',
      'imagen': img4,
      'nivel': 'Junior'
    },
    {
      'nombre': 'Arquitecto de software',
      'salario': '$1500',
      'imagen': img5,
      'nivel': 'Junior'
    },
    {
      'nombre': 'Hacker',
      'salario': 'Pues lo que haya mijo',
      'imagen': img6,
      'nivel': 'depende'
    },
    {
      'nombre': 'Entrevistador',
      'salario': '$500',
      'imagen': img7,
      'nivel': 'cuanto fregaran?'
    },
    {
      'nombre': 'Vibecoder',
      'salario': 'no lo se',
      'imagen': img8,
      'nivel': 'ia'
    }
  ] 


 return (
    
  


    <>
    <section id = "salidas" ref={ref} className="container">
      <h2>Salidas laborales posibles</h2>
      <div className="grid">
        {salidas.map((salidas) => (
          <div
            key = {salidas.nombre}
            className='card'
            onClick={numeroClicks}
          >
            <img src={salidas.imagen}/>
            <p>{salidas.nombre}</p>
          </div>

        ))}
      </div>
    </section>
    </>
  )
}

export default Salidas
