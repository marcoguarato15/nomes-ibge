type Props = {
  dados: any[]
}

export function Ranking({
  dados,
}: Props) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <h2 className="mb-4 text-xl font-bold">
        Ranking
      </h2>

      <ul>
        {dados.map((item: any) => (
          <li
            key={item.nome}
            className="border-b py-2"
          >
            {item.rank}º - {item.nome}
          </li>
        ))}
      </ul>
    </div>
  )
}