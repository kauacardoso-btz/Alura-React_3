import { useEffect, useState } from 'react'
import { Header } from './components/Header/Header'

function App() {
  const [modoEscuro, setModoEscuro] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', modoEscuro)
  }, [modoEscuro])

  const alternarModo = () => {
    setModoEscuro((modoAtual) => !modoAtual)
  }

  return (
    <>
      <Header modoEscuro={modoEscuro} onAlternarModo={alternarModo}/>
    </>
  )
}

export default App
