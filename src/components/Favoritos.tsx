type Props = {
  favoritos: string[]
  remover: (nome: string) => void
}

export function Favoritos({
  favoritos,
  remover,
}: Props) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <h2 className="mb-3 font-bold">
        Favoritos
      </h2>

      {favoritos.map((nome) => (
        <div
          key={nome}
          className="mb-2 flex justify-between"
        >
          <span>{nome}</span>

          <button
            onClick={() => remover(nome)}
            className="text-red-600"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}
