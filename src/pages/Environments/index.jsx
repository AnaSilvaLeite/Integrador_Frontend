
import { useEffect, useState } from 'react'
import {api as axios} from '../../services/api'


const API_URL = 'environments/'

function Environments() {
  // Estados da página
  const [environments, setEnvironments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)

  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [point, setPoint] = useState('')
  const [description, setDescription] = useState('')

  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)

  // Busca os ambientes cadastrados
  async function loadEnvironments() {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('token')

      const response = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = response.data

      setEnvironments(
        Array.isArray(data) ? data : data.results || []
      )
    } catch (error) {
      setError(
        error.response?.status === 401
          ? 'Sua sessão expirou. Faça login novamente.'
          : 'Não foi possível carregar os ambientes.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Carrega a lista ao abrir a tela
  useEffect(() => {
    loadEnvironments()
  }, [])

  // Limpa os campos ao fechar
  function closeModal() {
    setShowModal(false)
    setEditing(null)
    setName('')
    setPoint('')
    setDescription('')
  }

  // Cria ou atualiza o ambiente
  async function createEnvironment(e) {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      const token = localStorage.getItem('token')

      // POST para criar, PATCH para editar
      await axios.request({
        method: editing === null ? 'post' : 'patch',
        url: editing === null ? API_URL : `${API_URL}${editing}/`,
        data:
        {
          name: name.trim(),
          point: point.trim(),
          description: description.trim()
        },
        headers: { Authorization: `Bearer ${token}` }
      })

      closeModal()
      await loadEnvironments()
    } catch (error) {
      if (error.response?.status === 403) {
        setError('O backend não autorizou a criação deste ambiente.')
      } else if (error.response?.status === 401) {
        setError('Sua sessão expirou. Faça login novamente.')
      } else {
        setError('Não foi possível cadastrar. Verifique os campos e se o ponto já existe.')
      }
    } finally {
      setSaving(false)
    }
  }

  // Confirma e exclui o ambiente
  async function deleteEnvironment(id) {
    const confirmed = window.confirm(
      'Tem certeza de que deseja excluir este ambiente?'
    )

    if (!confirmed) return

    try {
      setDeleting(id)
      setError('')

      const token = localStorage.getItem('token')

      await axios.delete(`${API_URL}${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      await loadEnvironments()
    } catch (error) {
      if (error.response?.status === 409) {
        setError('Este ambiente está vinculado a um microcontrolador e não pode ser excluído.')
      } else if (error.response?.status === 403) {
        setError('O backend não autorizou a exclusão deste ambiente.')
      } else if (error.response?.status === 401) {
        setError('Sua sessão expirou. Faça login novamente.')
      } else {
        setError('Não foi possível excluir o ambiente.')
      }
    } finally {
      setDeleting(null)
    }
  }

  return (
    <main className="environments">


      <section className="hero">
        <div className="environments-heading">
          <h1>Ambientes</h1>

          <button
            className="create-button"
            onClick={() => { closeModal(); setError(''); setShowModal(true) }}
          >
            <span>+</span>
            Criar ambiente
          </button>
        </div>

        {loading && (
          <p className="environment-message">
            Carregando ambientes...
          </p>
        )}

        {error && (
          <p className="environment-error" role="alert">
            {error}
          </p>
        )}

        {!loading && environments.length === 0 && (
          <p className="environment-message">
            Nenhum ambiente cadastrado.
          </p>
        )}

        {/* Cartões dos ambientes */}
        <div className="environments-list">
          {environments.map((environment) => (
            <article
              className="environment-card"
              key={environment.id}
            >
              <div className="environment-card-header">
                <h2>{environment.name}</h2>

                <button
                  className="delete-button"
                  title="Excluir ambiente"
                  aria-label={`Excluir ${environment.name}`}
                  onClick={() => deleteEnvironment(environment.id)}
                  disabled={deleting === environment.id}
                >
                  {deleting === environment.id ? (
                    '...'
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="m19 6-1 14H6L5 6" />
                      <path d="M10 11v5" />
                      <path d="M14 11v5" />
                    </svg>
                  )}
                </button>
              </div>

              <p>
                <strong>Ponto:</strong> {environment.point}
              </p>

              <p>{environment.description}</p>
              <button className="create-button" onClick={() => {
                setEditing(environment.id)
                setName(environment.name || '')
                setPoint(environment.point || '')
                setDescription(environment.description || '')
                setShowModal(true)
              }}>Editar ambiente</button>
            </article>
          ))}
        </div>

        {/* Formulário de cadastro e edição */}
        {showModal && (
          <div
            className="modal-overlay"
          >
            <section
              className="environment-modal"
              aria-labelledby="environment-form-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="modal-subtitle">
                    GERENCIAMENTO
                  </span>
                  <h2 id="environment-form-title">{editing === null ? "Novo ambiente" : "Editar ambiente"}</h2>
                </div>

                <button
                  className="modal-close"
                  onClick={closeModal}
                  aria-label="Fechar modal"
                >
                  ×
                </button>
              </div>

              <form onSubmit={createEnvironment}>
                {error && <p role="alert">{error}</p>}
                <div className="modal-field">
                  <label htmlFor="environment-name">
                    Nome do ambiente
                  </label>

                  <input
                    id="environment-name"
                    type="text"
                    placeholder="Ex.: Corredor 06"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="modal-field">
                  <label htmlFor="environment-point">
                    Ponto
                  </label>

                  <input
                    id="environment-point"
                    type="text"
                    placeholder="Ex.: PONTO006"
                    value={point}
                    onChange={(e) => setPoint(e.target.value)}
                    maxLength={20}
                    required
                  />
                </div>

                <div className="modal-field">
                  <label htmlFor="environment-description">
                    Descrição
                  </label>

                  <textarea
                    id="environment-description"
                    placeholder="Descreva o ambiente..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={200}
                    rows={4}
                    required
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={closeModal}
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    className="create-button"
                    disabled={saving}
                  >
                    {saving ? 'Salvando...' : 'Salvar ambiente'}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}
      </section>
    </main>
  )
}

export default Environments
