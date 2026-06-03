
import heroImg from './assets/imagenes/software.jpg'
import './index.css'
import './App.css'


function Header() {

  const estilo = {
    backgroundImage: `url(${heroImg})`
  }
  return (
    <>
    <header id = "inicio" className="hero" style={estilo}>

      <nav className="nav" >
        <h1>Ingeniería de Software</h1>

        <ul>
          
          <li>
           <a href="#carrera">Carrera</a>
          </li>
          <li>
           <a href="#salidas">Catalogo</a>
          </li>
          <li>
            <a href="#estadisticas">User</a>
          </li>
        </ul>
      </nav>
    </header>

    </>
  )
}

export default Header
