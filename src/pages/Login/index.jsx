
import { useState } from 'react'
import {api as axios} from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
export default function Login() {
  // Dados do formulário
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const navigate = useNavigate()

  // Envia as credenciais para a API
  const login = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    if (!username.trim() || !password) {
      setErrorMessage('Preencha seu usuário e sua senha.')
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'login/',
        {
          username: username,
          password: password
        }
      )

      if (!response.data.access) throw new Error('Token ausente')

      // Guarda os tokens da sessão
      localStorage.setItem('token', response.data.access)
      localStorage.setItem('refresh', response.data.refresh)

      navigate('/home')
    } catch (error) {
      console.error('Erro ao realizar login:', error)

      setErrorMessage(
        'Não foi possível entrar. Verifique seu usuário e sua senha.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-glow login-glow-top"></div>
      <div className="login-glow login-glow-bottom"></div>

      <section className="login-container">

        <div className="login-brand">
          <span className="login-brand-icon">✳</span>

          <div>
            <h1>VERDE</h1>
            <span>SMART CAMPUS</span>
          </div>
        </div>

        <div className="login-card">

          <div className="login-heading">
            <span className="login-tag">
              <span className="login-tag-dot"></span>
              ACESSO À PLATAFORMA
            </span>

            <h2>
              Bem-vindo <span>de volta!</span>
            </h2>

            <p>
              Entre na plataforma e acompanhe os dados
              ambientais do nosso campus.
            </p>
          </div>

          {/* Formulário de acesso */}
          <form className="login-form" onSubmit={login}>

            <div className="login-field">
              <label htmlFor="username">Usuário</label>

              <input
                id="username"
                type="text"
                placeholder="Digite seu usuário"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Senha</label>

              <input
                id="password"
                type="password"
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {errorMessage && (
              <div className="login-error" role="alert">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? 'Entrando...' : 'Entrar na plataforma'}
              {!loading && <span>→</span>}
            </button>

            <div className="login-register"><Link to="/register">Criar conta</Link></div>
          </form>

        </div>


      </section>
    </main>
  )
}
