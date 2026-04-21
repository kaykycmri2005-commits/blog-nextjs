import Link from "next/link";

export default function Destinos() {
  return (
    <div>
      <h1>🌎 Destinos</h1>

      <ul>
        <li>
          <Link href="/destinos/rio">Rio de Janeiro</Link>
        </li>

        <li>
          <Link href="/destinos/salvador">Salvador</Link>
        </li>

        <li>
          <Link href="/destinos/sp">São Paulo</Link>
        </li>
      </ul>

      <br />

      <Link href="/">
        ⬅ Voltar para Home
      </Link>
    </div>
  );
}