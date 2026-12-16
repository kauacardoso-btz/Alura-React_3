import { useEffect, useState } from 'react'
import { Header } from './components/Header/Header'

function App() {
  const [modoEscuro, setModoEscuro] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', modoEscuro)
  }, [modoEscuro])

  return (
    <>
      <Header modoEscuro={modoEscuro} setModoEscuro={setModoEscuro}/>
    </>
  )
}

export default App
