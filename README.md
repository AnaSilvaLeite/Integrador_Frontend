# VERDE | Smart Campus

**Projeto Integrador – Frontend | Monitoramento ambiental**


| Identificação | Informação |

| Aluna | Ana Paula da Silva Leite |
| Turma | 2DS-MB |
| Professora | Mariany Morais |
| Instituição | Escola e Faculdade de Tecnologia SENAI Roberto Mange |

## Sobre o projeto

O VERDE é uma aplicação web voltada ao monitoramento ambiental do campus do SENAI Roberto Mange. O sistema centraliza informações sobre ambientes e sensores, facilitando a consulta de temperatura, umidade, luminosidade e contagem de passagens.

O objetivo é oferecer uma interface simples, organizada e acessível para consultar medições e gerenciar os registros disponíveis na API, respeitando as permissões de cada usuário.

## Funcionalidades

| Tela | Funcionalidades |

| Home | Apresentação da plataforma e prévia dos tipos de sensores. |
| Login | Autenticação por usuário e senha, com tokens JWT. |
| Cadastro | Criação de contas por superusuário autenticado. |
| Ambientes | Listagem, criação, edição e exclusão de ambientes, conforme permissões. |
| Sensores | Listagem de sensores, modelo, ambiente, microcontrolador, status e última leitura; criação, edição e exclusão na revisão complementar da página. |
| Navegação | Barra de navegação, rodapé, logout e proteção das rotas de ambientes e sensores. |

O gerenciamento de registros depende das permissões e validações do backend. A exclusão de registros vinculados pode ser impedida pela API.

## Tecnologias utilizadas

- **React:** construção da interface com componentes e hooks.
- **JavaScript e JSX:** lógica e estrutura dos componentes.
- **HTML semântico e CSS:** organização, identidade visual e responsividade.
- **React Router:** navegação entre páginas.
- **Axios:** comunicação com a API REST.
- **Vite:** ambiente de desenvolvimento e compilação.
- **JWT:** autenticação das requisições.
- **Alwaysdata:** hospedagem da API do backend Django.


**Perfil admin do projeto:** lin
**Senha:** 123

### Pré-requisitos

- Node.js compatível com a versão do Vite indicada no `package.json`.
- npm.
- Conexão com a internet para acessar a API hospedada.

### Instalação

1. Clone ou baixe este repositório pelo GitHub.
2. Abra a pasta que contém o arquivo `package.json` no terminal.
3. Instale as dependências:

```bash
npm i
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```


## Configuração da API

Por padrão, o frontend utiliza o endereço `https://analeite.alwaysdata.net/api/`. Não é necessário executar o backend localmente para utilizar a API hospedada, desde que ela esteja disponível.

Para utilizar outro endereço, crie um arquivo `.env` na raiz do projeto a partir do `.env.example` e configure:

```env
VITE_API_URL=https://analeite.alwaysdata.net/api/
```

O arquivo `src/services/api.js` centraliza a comunicação com a API e o envio dos tokens de autenticação. O token de acesso e o token de renovação são armazenados localmente; o serviço tenta renovar o acesso quando recebe uma resposta de sessão expirada. Não publique credenciais ou tokens no repositório.

### Principais endpoints utilizados

| Endpoint relativo à API | Finalidade |

| `login/` | Autenticação |
| `refresh/` | Renovação do token |
| `users/` | Cadastro autorizado de usuários |
| `environments/` | Consulta e gerenciamento de ambientes |
| `sensors/` | Consulta e gerenciamento de sensores |
| `microcontrollers/` | Consulta dos microcontroladores vinculados |
| `readings/latest-by-sensor/` | Últimas leituras dos sensores |

## Navegação

| Rota | Página | Acesso |

| `/` ou `/home` | Home | Público |
| `/login` | Login | Público |
| `/register` | Cadastro | Tela pública; operação restrita a superusuário |
| `/environments` | Ambientes | Autenticado |
| `/sensors` | Sensores | Autenticado |

Rotas desconhecidas redirecionam para a Home. A autorização efetiva das operações é responsabilidade do backend.

## Identidade visual e acessibilidade

A interface utiliza um sistema visual próprio, com quatro tons de verde associados à temática ambiental e um layout minimalista.

| Cor | Hexadecimal | Aplicação |

| Verde floresta | `#123524` | Textos, rodapé e indicadores de foco |
| Verde médio | `#286044` | Botões, links e bordas |
| Verde suave | `#A8D5BA` | Destaques e estados |
| Verde gelo | `#F0FAF3` | Fundos e textos sobre verde escuro |

O desenvolvimento considera os princípios da WCAG nível AA e as heurísticas de Nielsen, por meio de rótulos associados aos campos, elementos HTML nativos, navegação por teclado, foco visível, mensagens textuais de erro e sucesso, confirmação de exclusão e padronização dos componentes. O contraste depende da combinação efetiva de texto e fundo; a conformidade integral requer testes na interface em execução.

## Validação e escopo

Antes da entrega ou publicação, recomenda-se verificar login, cadastro autorizado, CRUD de ambientes e sensores, carregamento de leituras, navegação por teclado, contraste e responsividade. A versão final consolidada não foi validada integralmente em execução autenticada.

O escopo atual prioriza Home, Login, Cadastro, Ambientes e Sensores. Mapa e gráficos, previstos no enunciado original, não integram esta versão. A revisão de CRUD de sensores e seu CSS devem estar incorporados ao repositório para disponibilizar todas as operações descritas.

O projeto foi desenvolvido com assistência de IA, em desacordo com a restrição de desenvolvimento independente do enunciado; a entrega deve respeitar as orientações da professora.

## Documentação e referências

- Documentação UI/UX: material complementar do Projeto Integrador.
- [Repositório do backend](https://github.com/AnaSilvaLeite/Integrador_Backend)
- [API hospedada no Alwaysdata](https://analeite.alwaysdata.net/api/)
- [WCAG – W3C](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [10 heurísticas de usabilidade de Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/)

---

**VERDE | Smart Campus** — Projeto acadêmico de Desenvolvimento de Sistemas, SENAI Roberto Mange, 2026.
