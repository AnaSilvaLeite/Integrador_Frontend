
import { useEffect, useState } from 'react'
import { api, list } from '../../services/api'
import './Sensors.css'

// Nomes exibidos nos cartões
const types = {
  temperature: 'Temperatura',
  humidity: 'Umidade',
  luminosity: 'Luminosidade',
  counter: 'Contagem de passagens'
}

// Unidade de cada tipo de sensor
const units = {
  temperature: '°C',
  humidity: '%',
  luminosity: 'lux',
  counter: 'un'
}

// Valores iniciais do formulário
const initialForm = {
  function: 'temperature',
  model: '',
  unit_measureament: '°C',
  status: 'ACTIVE',
  microcontroller: ''
}

function Sensors() {
  const [sensors, setSensors] = useState([])
  const [readings, setReadings] = useState([])
  const [controllers, setControllers] = useState([])
  const [environments, setEnvironments] = useState([])

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(null)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formError, setFormError] = useState('')

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(initialForm)

  // Carregar dados do backend
  async function loadData() {
    setLoading(true)
    setError('')

    // Carrega as listas sem interromper as outras se uma falhar
    const requests = await Promise.allSettled([
      list('sensors/'),
      list('readings/latest-by-sensor/'),
      list('microcontrollers/'),
      list('environments/')
    ])

    const setters = [
      setSensors,
      setReadings,
      setControllers,
      setEnvironments
    ]

    const names = [
      'sensores',
      'leituras',
      'microcontroladores',
      'ambientes'
    ]

    const failures = []

    requests.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        setters[index](result.value)
      } else {
        failures.push(names[index])
      }
    })

    if (failures.length) {
      setError(
        `Não foi possível carregar: ${failures.join(', ')}.`
      )
    }

    setLoading(false)
  }

  // Busca os dados ao abrir a página
  useEffect(() => {
    loadData()
  }, [])

  // Abrir formulário de cadastro
  function openCreate() {
    setForm({ ...initialForm })
    setEditing(null)
    setFormError('')
    setSuccess('')
    setShowForm(true)
  }

  // Preenche o formulário com os dados do sensor
  function openEdit(sensor) {
    setEditing(sensor.id)

    setForm({
      function: sensor.function,
      model: sensor.model,
      unit_measureament: sensor.unit_measureament,
      status: sensor.status,
      microcontroller: String(sensor.microcontroller)
    })

    setFormError('')
    setSuccess('')
    setShowForm(true)
  }

  // Fecha o formulário e limpa os campos
  function closeForm() {
    setShowForm(false)
    setEditing(null)
    setForm({ ...initialForm })
    setFormError('')
  }

  // Atualiza os campos e a unidade de medida
  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
      ...(name === 'function'
        ? { unit_measureament: units[value] }
        : {})
    }))
  }

  // Criar ou editar sensor
  async function saveSensor(event) {
    event.preventDefault()

    setSaving(true)
    setFormError('')
    setSuccess('')

    try {
      const payload = {
        function: form.function,
        model: form.model.trim(),
        unit_measureament: units[form.function],
        status: form.status,
        microcontroller: Number(form.microcontroller)
      }

      // POST para cadastrar e PATCH para editar
      if (editing === null) {
        await api.post('sensors/', payload)
        setSuccess('Sensor cadastrado com sucesso!')
      } else {
        await api.patch(
          `sensors/${editing}/`,
          payload
        )

        setSuccess('Sensor atualizado com sucesso!')
      }

      closeForm()
      await loadData()

    } catch (err) {
      const status = err.response?.status

      if (status === 403) {
        setFormError(
          'Você não possui permissão para gerenciar sensores.'
        )
      } else if (status === 401) {
        setFormError(
          'Sua sessão expirou. Faça login novamente.'
        )
      } else if (status === 400) {
        setFormError(
          `Dados inválidos: ${JSON.stringify(err.response?.data)}`
        )
      } else {
        setFormError(
          'Não foi possível salvar o sensor.'
        )
      }

    } finally {
      setSaving(false)
    }
  }

  // Excluir sensor
  async function deleteSensor(id) {
    // Confirma a exclusão antes de enviar a requisição
    const confirmed = window.confirm(
      'Tem certeza de que deseja excluir este sensor?'
    )

    if (!confirmed) return

    setDeleting(id)
    setError('')
    setSuccess('')

    try {
      await api.delete(`sensors/${id}/`)

      setSuccess('Sensor excluído com sucesso!')
      await loadData()

    } catch (err) {
      if (err.response?.status === 403) {
        setError(
          'Você não possui permissão para excluir sensores.'
        )
      } else {
        setError(
          'Não foi possível excluir o sensor. Verifique se existem leituras vinculadas.'
        )
      }
    } finally {
      setDeleting(null)
    }
  }

  return (
    <main className="sensors-page">

      <section className="sensors-container">

        <header className="sensors-header">

          <div>
            <h1>Sensores</h1>

            <p>
              Gerencie e acompanhe os sensores
              de monitoramento ambiental.
            </p>
          </div>

          <button
            type="button"
            className="sensors-button"
            onClick={openCreate}
            disabled={saving}
          >
            + Criar sensor
          </button>

        </header>

        {/* Mensagens da página */}
        {loading && (
          <p
            className="sensors-message"
            role="status"
          >
            Carregando sensores...
          </p>
        )}

        {error && (
          <p
            className="sensors-message"
            role="alert"
          >
            Erro: {error}
          </p>
        )}

        {success && (
          <p
            className="sensors-message"
            role="status"
          >
            {success}
          </p>
        )}

        {/* Formulário de cadastro e edição */}

        {showForm && (

          <section
            className="sensors-form-container"
            aria-labelledby="sensors-form-title"
          >

            <div className="sensors-form-header">

              <h2 id="sensors-form-title">
                {editing === null
                  ? 'Novo sensor'
                  : 'Editar sensor'}
              </h2>

              <button
                type="button"
                className="sensors-close"
                onClick={closeForm}
                disabled={saving}
                aria-label="Fechar formulário"
              >
                ×
              </button>

            </div>

            <form
              className="sensors-form"
              onSubmit={saveSensor}
            >

              {formError && (
                <p
                  className="sensors-message"
                  role="alert"
                >
                  {formError}
                </p>
              )}

              <div className="sensors-field">

                <label htmlFor="sensor-function">
                  Função do sensor
                </label>

                <select
                  id="sensor-function"
                  name="function"
                  value={form.function}
                  onChange={handleChange}
                  required
                >
                  <option value="temperature">
                    Temperatura
                  </option>

                  <option value="humidity">
                    Umidade
                  </option>

                  <option value="luminosity">
                    Luminosidade
                  </option>

                  <option value="counter">
                    Contagem de passagens
                  </option>

                </select>

              </div>

              <div className="sensors-field">

                <label htmlFor="sensor-model">
                  Modelo
                </label>

                <input
                  id="sensor-model"
                  type="text"
                  name="model"
                  placeholder="Ex.: DHT22"
                  value={form.model}
                  onChange={handleChange}
                  maxLength={50}
                  required
                />

              </div>

              <div className="sensors-field">

                <label htmlFor="sensor-unit">
                  Unidade de medida
                </label>

                <input
                  id="sensor-unit"
                  type="text"
                  value={form.unit_measureament}
                  readOnly
                />

                <small>
                  Definida automaticamente pela função.
                </small>

              </div>

              <div className="sensors-field">

                <label htmlFor="sensor-controller">
                  Microcontrolador
                </label>

                <select
                  id="sensor-controller"
                  name="microcontroller"
                  value={form.microcontroller}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Selecione um microcontrolador
                  </option>

                  {controllers.map(controller => {

                    const environment = environments.find(
                      env =>
                        String(env.id) ===
                        String(controller.environment)
                    )

                    return (
                      <option
                        key={controller.id}
                        value={controller.id}
                      >
                        #{controller.id}
                        {' - '}
                        {controller.mac_address}
                        {environment
                          ? ` - ${environment.name}`
                          : ''}
                      </option>
                    )
                  })}

                </select>

              </div>

              <div className="sensors-field">

                <label htmlFor="sensor-status">
                  Status
                </label>

                <select
                  id="sensor-status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  required
                >

                  <option value="ACTIVE">
                    Ativo
                  </option>

                  <option value="INACTIVE">
                    Inativo
                  </option>

                </select>

              </div>

              <div className="sensors-form-actions">

                <button
                  type="button"
                  className="sensors-button-secondary"
                  onClick={closeForm}
                  disabled={saving}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="sensors-button"
                  disabled={saving}
                >
                  {saving
                    ? 'Salvando...'
                    : 'Salvar sensor'}
                </button>

              </div>

            </form>

          </section>

        )}

        {/* Listagem de sensores */}

        {!loading && !error && sensors.length === 0 && (
          <p className="sensors-message">
            Nenhum sensor cadastrado.
          </p>
        )}

        <div className="sensors-grid">

          {sensors.map(sensor => {

            // Busca a leitura e os dados vinculados ao sensor
            const reading = readings.find(
              item =>
                String(item.sensor) === String(sensor.id)
            )

            const controller = controllers.find(
              item =>
                String(item.id) ===
                String(sensor.microcontroller)
            )

            const environment = environments.find(
              item =>
                String(item.id) ===
                String(controller?.environment)
            )

            return (

              <article
                className="sensors-card"
                key={sensor.id}
              >

                <div className="sensors-card-header">

                  <h2>
                    {types[sensor.function] ||
                      sensor.function}
                  </h2>

                  <button
                    type="button"
                    className="sensors-delete"
                    aria-label={`Excluir sensor ${sensor.id}`}
                    title="Excluir sensor"
                    disabled={deleting !== null || saving}
                    onClick={() => deleteSensor(sensor.id)}
                  >

                    {deleting === sensor.id ? (
                      '...'
                    ) : (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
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

                <span className="sensors-id">
                  Sensor #{sensor.id}
                </span>

                <p className="sensors-value">

                  {reading
                    ? `${reading.measured_value} ${sensor.unit_measureament}`
                    : 'Sem leitura'}

                </p>

                <div className="sensors-details">

                  <p>
                    <strong>Ambiente:</strong>{' '}
                    {environment?.name || 'Não informado'}
                  </p>

                  <p>
                    <strong>Modelo:</strong>{' '}
                    {sensor.model}
                  </p>

                  <p>
                    <strong>Microcontrolador:</strong>{' '}
                    #{sensor.microcontroller}
                  </p>

                  <p>
                    <strong>Status:</strong>{' '}

                    <span className="sensors-status">
                      {sensor.status === 'ACTIVE'
                        ? 'Ativo'
                        : 'Inativo'}
                    </span>

                  </p>

                  {reading && (
                    <p className="sensors-date">

                      <strong>Última leitura:</strong>{' '}

                      {new Date(
                        reading.registration_date
                      ).toLocaleString('pt-BR')}

                    </p>
                  )}

                </div>

                <button
                  type="button"
                  className="sensors-button sensors-edit"
                  aria-label={`Editar sensor ${sensor.id}`}
                  onClick={() => openEdit(sensor)}
                  disabled={saving || deleting !== null}
                >
                  Editar sensor
                </button>

              </article>

            )
          })}

        </div>

      </section>

    </main>
  )
}

export default Sensors
