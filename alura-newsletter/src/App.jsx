import { useEffect, useState } from 'react'
import { Header } from './components/Header/Header'
import { ArticleList } from './components/ArticleList/ArticleList'

function App() {
  const [modoEscuro, setModoEscuro] = useState(() => {
    const temaSalvo = localStorage.getItem('theme')
    if (temaSalvo !== null) return temaSalvo === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', modoEscuro)
    localStorage.setItem('theme', modoEscuro ? 'dark' : 'light')
  }, [modoEscuro])

  const alternarModo = () => {
    setModoEscuro((modoAtual) => !modoAtual)
  }

  return (
    <>
      <Header modoEscuro={modoEscuro} onAlternarModo={alternarModo} />
      <ArticleList />
    </>
  )
}

export default App
