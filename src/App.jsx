import { useState } from 'react'
import LoginPage from './components/LoginPage.jsx'
import ProductPage from './components/ProductPage.jsx'
import './App.css'

function App() {
  const [user, setUser] = useState(() => sessionStorage.getItem('snapUser'))

  const handleLogin = (username) => {
    sessionStorage.setItem('snapUser', username)
    setUser(username)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('snapUser')
    setUser(null)
  }

  return (
    <>
      <ProductPage
        username={user}
        isLoggedIn={Boolean(user)}
        onLogout={handleLogout}
      />

      {!user && (
        <div className="login-overlay">
          <LoginPage onLogin={handleLogin} />
        </div>
      )}
    </>
  )
}

export default App
