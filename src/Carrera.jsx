import { useEffect, useRef, useState } from 'react'
import './App.css'
import img1 from "./assets/imagenes/soft.jpg"
import img2 from "./assets/imagenes/Unemi.jpg"


function Carrera() {
  const ref =  useRef();
  const[visible, setVisible] = useState(false);
  useEffect(() =>{
    const observer = new IntersectionObserver(
      ([entry]) => {
        if(entry.isIntersecting){
          setVisible(true);
        }
      },{threshold: 0.3}
    );
    if(ref.current){
      observer.observe(ref.current)
    }

    return () => observer.disconnect();
  }, [])



  return (
    <>
    <section ref = {ref} id = "carrera" className = "container">
      <div className = {`container2 izquierda ${visible ? "visible" : ""}`}>
        <h1>¿Qué es la ingenieria de software?</h1>
        <p>
        La ingeniería de software es la disciplina que aplica principios, métodos y herramientas de la ingeniería para el desarrollo,
        operación y mantenimiento de software de calidad, de manera sistemática, estructurada y eficiente.
        </p>
        <img src={img1} alt="software" />
      </div>
      
      <div className = {`container2 derecha ${visible ? "visible" : ""}`}>
        <h1>¿A quienes forman en la carrera de software?</h1>
        <p>
        Forma profesionales capaces de diseñar,
        desarrollar y mantener software.
        </p>
        <img src={img2} alt="unemi" />

      </div>
      
      
    </section>
    </>
  )
}

export default Carrera
