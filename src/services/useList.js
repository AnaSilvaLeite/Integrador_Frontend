import {useState,useEffect} from 'react'
import {list} from './api'
// Hook para carregar listas da API
export default function useList(path){
 const [data,setData]=useState([]), [error,setError]=useState(''), [loading,setLoading]=useState(true)
 useEffect(()=>{let active=true;list(path).then(value=>{if(active)setData(value)}).catch(err=>{if(active)setError(`Não foi possível carregar ${path} (${err.response?.status || 'conexão'}).`)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[path])
 return {data,error,loading}
}
