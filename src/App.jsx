import { useState } from 'react'
import HomePage from './pages/HomePage/HomePage.jsx'
import AdminPage from './pages/AdminPage/AdminPage.jsx'

function App() {
  const [page, setPage] = useState(window.location.hash === '#admin' ? 'admin' : 'home')
  const navigate = (next) => { window.location.hash = next === 'admin' ? 'admin' : 'inicio'; setPage(next) }
  return page === 'admin' ? <AdminPage onBack={() => navigate('home')} /> : <HomePage onAdmin={() => navigate('admin')} />
}

export default App
