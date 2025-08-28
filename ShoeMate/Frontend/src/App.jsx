import Navbar from './pages/Navbar/Navbar'
import Footer from './pages/Footer/Footer'
import { Outlet } from 'react-router'
import './App.css'

function App() {

  return (
    <>
      <Navbar/>
      <Outlet />
      <Footer />
    </>
  )
}

export default App
