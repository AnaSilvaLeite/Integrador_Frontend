import { Link } from 'react-router-dom'

// Tipos de sensores apresentados na Home
const sensors = [
  ['Temperatura', 'Acompanhe as condições térmicas.'],
  ['Umidade do ar', 'Observe a umidade dos ambientes.'],
  ['Luminosidade', 'Consulte os níveis de iluminação.'],
  ['Contagem de passagens', 'Monitore a circulação de pessoas.']
]

export default function Home() {
  return (
    <main className="home">

      {/* Apresentação do projeto */}
      <section className="hero">

        <p className="eyebrow">
          MONITORAMENTO AMBIENTAL
        </p>

        <h1>Um campus mais inteligente.</h1>

        <p className="hero-description">
          Acompanhe as condições ambientais do SENAI Roberto Mange
          em uma plataforma simples e sustentável.
        </p>

        <Link className="btn-primary" to="/sensors">
          Explorar sensores →
        </Link>

      </section>

      {/* Prévia dos sensores */}
      <section aria-labelledby="preview">

        <h2 id="preview">O que monitoramos</h2>

        <div className="dash-grid">

          {/* Cria um cartão para cada tipo de sensor */}
          {sensors.map(([name, description]) => (
            <article className="dash-panel" key={name}>

              <h3>{name}</h3>

              <p>{description}</p>

            </article>
          ))}

        </div>

      </section>

    </main>
  )
}