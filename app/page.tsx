import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>🌎 Portal de Viagens</h1>
      <p>Escolha seu próximo destino</p>

      <Link href="/destinos">
        👉 Ir para Destinos
      </Link>
    </div>
  );
}