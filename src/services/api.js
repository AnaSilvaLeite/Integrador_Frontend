import axios from 'axios'
// Endereço padrão da API hospedada
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'https://analeite.alwaysdata.net/api/',timeout:15000})
// Inclui o token nas requisições autenticadas
api.interceptors.request.use(config=>{const token=localStorage.getItem('token');if(token&&config.url!=='login/')config.headers.Authorization=`Bearer ${token}`;return config})
// Compartilha a renovação do token entre requisições
let renewal
api.interceptors.response.use(r=>r,async err=>{const config=err.config;const refresh=localStorage.getItem('refresh');if(err.response?.status!==401||!config||config._retry||!refresh||config.url==='login/')throw err;config._retry=true;try{renewal ||= axios.post(new URL('refresh/',api.defaults.baseURL).href,{refresh}).then(r=>{localStorage.setItem('token',r.data.access);return r.data.access}).finally(()=>{renewal=null});const token=await renewal;config.headers.Authorization=`Bearer ${token}`;return api(config)}catch(e){localStorage.removeItem('token');localStorage.removeItem('refresh');throw e}})
// Aceita listas simples e respostas paginadas
export async function list(path){const {data}=await api.get(path);if(Array.isArray(data))return data;if(Array.isArray(data.results))return data.results;throw new Error('Formato de resposta inesperado')}
export const readingsPath='readings/'
export const registerPath='users/'
export function field(value){return value==null?'Não informado':typeof value==='object'?String(value.name??value.id??JSON.stringify(value)):String(value)}
