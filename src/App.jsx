import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Environments from './pages/Environments'
import Sensors from './pages/Sensors'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
// Impede acesso às páginas protegidas sem token
function Private({children}) {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />
}
// Rotas da aplicação e componentes compartilhados
export default function App() {
  return <BrowserRouter><a className="skip" href="#conteudo">Pular para conteúdo</a><Navbar/><div id="conteudo" tabIndex={-1}><Routes>
    <Route path="/" element={<Home/>}/><Route path="/home" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route path="/environments" element={<Private><Environments/></Private>}/>
    <Route path="/sensors" element={<Private><Sensors/></Private>}/>
    <Route path="*" element={<Navigate to="/home" replace/>}/>
  </Routes></div><Footer/></BrowserRouter>
}