
import './App.css'

function Estadisticas({stats}) {

  return (
    <>
    <section id = "estadisticas" className = "container">
      <h1>Estadisticas de usuario</h1>
      <div className='grid'>

        <div className='caja'>
          Clicks
          <p>{stats.clicks}</p>

        </div>
        <div className='caja'>
          Progreso
          <p>{stats.progress}%</p>
        </div>
      </div>
    </section>
    </>
  )
}

export default Estadisticas