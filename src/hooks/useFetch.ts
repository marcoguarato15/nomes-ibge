import { useEffect, useState } from 'react'

type Resposta<T> = {
  dados: T | null
  erro: string | null
  carregando: boolean
}

export function useFetch<T>(url: string | null) {
  const [dados, setDados] = useState<T | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)

  useEffect(() => {
    if (!url) return

    const controle = new AbortController()

    setCarregando(true)
    setErro(null)

    fetch(url, {
      signal: controle.signal,
    })
      .then((r) => {
        if (!r.ok) {
          throw new Error(`HTTP ${r.status}`)
        }

        return r.json()
      })
      .then((dados) => setDados(dados))
      .catch((e: Error) => {
        if (e.name !== 'AbortError') {
          setErro(e.message)
        }
      })
      .finally(() => {
        if (!controle.signal.aborted) {
          setCarregando(false)
        }
      })

    return () => controle.abort()
  }, [url])

  return {
    dados,
    erro,
    carregando,
  }
}
