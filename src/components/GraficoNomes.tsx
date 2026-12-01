type Frequencia = {
  periodo: string
  frequencia: number
}

type Props = {
  dados: Frequencia[]
}

export function GraficoNomes({
  dados,
}: Props) {
  const maior = Math.max(
    ...dados.map((d) => d.frequencia),
  )

  return (
    <div className="mt-4 flex h-80 items-end gap-2 rounded-2xl bg-lime-50 p-6">
      {dados.map((d) => (
        <div
          key={d.periodo}
          className="flex flex-1 flex-col items-center"
        >
          <div
            className="w-full rounded-t bg-lime-600"
            style={{
              height: `${(d.frequencia / maior) * 250}px`,
            }}
          />

          <span className="mt-2 text-xs">
            {d.periodo}
          </span>
        </div>
      ))}
    </div>
  )
}