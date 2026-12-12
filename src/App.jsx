import { useState } from 'react'
import LoginPage from './components/LoginPage.jsx'
import ProductPage from './components/ProductPage.jsx'
import './App.css'

function App() {
  const [user, setUser] = useState(() => sessionStorage.getItem('snapUser'))
  const [page, setPage] = useState(() =>
    sessionStorage.getItem('snapUser') ? 'product' : 'login',
  )

  const handleLogin = (username) => {
    sessionStorage.setItem('snapUser', username)
    setUser(username)
    setPage('product')
  }

  const handleLogout = () => {
    sessionStorage.removeItem('snapUser')
    setUser(null)
    setPage('login')
  }

  if (page === 'product') {
    return <ProductPage username={user} onLogout={handleLogout} />
  }

  return <LoginPage onLogin={handleLogin} />
}

export default App
