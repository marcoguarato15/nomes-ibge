import { useEffect, useState } from 'react'

export function useLocalStorage<T>(
  chave: string,
  inicial: T,
) {
  const [valor, setValor] = useState<T>(() => {
    const salvo =
      localStorage.getItem(chave)

    return salvo
      ? (JSON.parse(salvo) as T)
      : inicial
  })

  useEffect(() => {
    localStorage.setItem(
      chave,
      JSON.stringify(valor),
    )
  }, [chave, valor])

  return [valor, setValor] as const
}