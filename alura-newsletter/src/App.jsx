import { use, useEffect, useState } from 'react'
import { Header } from './components/Header/Header'
import { ArticleList } from './components/ArticleList/ArticleList'
import { Form } from './components/Form/Form'

function App() {

  // Capturar tema da aplicação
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

  // Capturar usuário salvo
  const userSaved = localStorage.getItem('user')
  const [user, setUser] = useState(userSaved ? JSON.parse(userSaved) : userSaved)
  const logoutUser = () => {
    localStorage.removeItem('user')
    setUser(null)
  }
  useEffect(() => {
    user && localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  return (
    <div className="min-h-dvh flex flex-col">
      <Header
        user={user}
        modoEscuro={modoEscuro}
        onAlternarModo={alternarModo}
        logoutUser={logoutUser}
      />

      {user
        ? <ArticleList />
        : <main className="flex-1 flex items-center justify-center">
          <Form onSubmit={setUser} />
        </main>
      }
    </div>
  )
}

export default App
