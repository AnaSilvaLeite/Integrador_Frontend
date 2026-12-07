import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, registerPath } from '../../services/api'

export default function Register() {

  // Dados do cadastro
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: ''
  })

  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [success, setSuccess] = useState('')

  // Envia o cadastro ao backend
  async function submit(e) {
    e.preventDefault()

    setBusy(true)
    setError('')
    setSuccess('')

    try {
      await api.post(registerPath, {
        ...form,
        type: 'USER'
      })

      setSuccess('Usuário cadastrado.')

      // Limpa os campos após o cadastro
      setForm({
        name: '',
        username: '',
        email: '',
        password: ''
      })

    } catch (err) {

      // Verifica erros de permissão e cadastro
      setError(
        [401, 403].includes(err.response?.status)
          ? 'Entre como superusuário para cadastrar contas.'
          : `Não foi possível cadastrar. ${
              err.response?.data
                ? JSON.stringify(err.response.data)
                : 'Verifique a conexão.'
            }`
      )

    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="dashboard">

      <h1>Cadastrar usuário</h1>

      <p>Disponível para superusuários autenticados.</p>

      {/* Formulário de cadastro */}
      <form className="dash-panel dash-form" onSubmit={submit}>

        {Object.entries(form).map(([key, value]) => (
          <div key={key}>

            <label htmlFor={key}>
              {
                ({
                  name: 'Nome completo',
                  username: 'Usuário',
                  email: 'E-mail',
                  password: 'Senha'
                })[key]
              }
            </label>

            <input
              id={key}
              type={['name', 'username'].includes(key) ? 'text' : key}
              autoComplete={key === 'password' ? 'new-password' : key}
              value={value}
              required
              onChange={e => setForm({
                ...form,
                [key]: e.target.value
              })}
            />

          </div>
        ))}

        {/* Mensagens de sucesso e erro */}
        {success && (
          <p role="status">{success}</p>
        )}

        {error && (
          <p role="alert">{error}</p>
        )}

        <button disabled={busy}>
          {busy ? 'Cadastrando...' : 'Cadastrar'}
        </button>

        <Link to="/login">
          Voltar ao login
        </Link>

      </form>

    </main>
  )
}