import { useState } from 'react'

import { FormBusca } from './components/FormBusca'
import { GraficoNomes } from './components/GraficoNomes'
import { Favoritos } from './components/Favoritos'
import { Ranking } from './components/Ranking'
import { Esqueleto } from './components/Esqueleto'

import { useFetch } from './hooks/useFetch'
import { useLocalStorage } from './hooks/useLocalStorage'

type Frequencia = {
  periodo: string
  frequencia: number
}

type NomeIBGE = {
  nome: string
  res: Frequencia[]
}

function App() {
  const [nome, setNome] = useState('ana')

  const [favoritos, setFavoritos] =
    useLocalStorage<string[]>(
      'favoritos',
      [],
    )

  const nomes =
    useFetch<NomeIBGE[]>(
      `https://servicodados.ibge.gov.br/api/v2/censos/nomes/${nome}`,
    )

  const ranking =
    useFetch<any[]>(
      'https://servicodados.ibge.gov.br/api/v2/censos/nomes/ranking?decada=1990&sexo=F',
    )

  const adicionarFavorito = (
    nome: string,
  ) => {
    if (!favoritos.includes(nome)) {
      setFavoritos([
        ...favoritos,
        nome,
      ])
    }
  }

  const removerFavorito = (
    nome: string,
  ) => {
    setFavoritos(
      favoritos.filter(
        (f) => f !== nome,
      ),
    )
  }

  const primeiroNome =
    nomes.dados?.[0]

  return (
    <main className="space-y-6 p-6">
      <h1 className="text-4xl font-bold text-emerald-700">
        Popularidade dos Nomes
      </h1>

      <FormBusca
        onBuscar={setNome}
      />

      {nomes.carregando && (
        <Esqueleto />
      )}

      {nomes.erro && (
        <p className="text-red-600">
          Erro: {nomes.erro}
        </p>
      )}

      {primeiroNome && (
        <>
          <button
            onClick={() =>
              adicionarFavorito(
                primeiroNome.nome,
              )
            }
            className="rounded bg-emerald-600 px-4 py-2 text-white"
          >
            Favoritar
          </button>

          <GraficoNomes
            dados={
              primeiroNome.res
            }
          />
        </>
      )}

      {nomes.dados &&
        nomes.dados.length === 0 && (
          <p>
            Nome não encontrado.
          </p>
        )}

      <Favoritos
        favoritos={favoritos}
        remover={
          removerFavorito
        }
      />

      {ranking.dados && (
        <Ranking
          dados={ranking.dados}
        />
      )}
    </main>
  )
}

export default App