import { useState } from 'react'

type Props = {
  onBuscar: (nome: string) => void
}

export function FormBusca({
  onBuscar,
}: Props) {
  const [nome, setNome] = useState('')

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()

        if (nome.trim()) {
          onBuscar(nome)
        }
      }}
      className="rounded-2xl bg-white p-6 shadow"
    >
      <h2 className="mb-4 text-xl font-bold">
        Buscar nome
      </h2>

      <input
        value={nome}
        onChange={(e) =>
          setNome(e.target.value)
        }
        placeholder="Ana"
        className="w-full rounded border p-3"
      />

      <button
        className="mt-3 w-full rounded bg-emerald-600 py-3 text-white"
      >
        Buscar
      </button>
    </form>
  )
}