import Link from "next/link";
import artigos from "../data/artigos.json";

export default function Home() {
  return (
    <div>
      <h1>📝 Blog Next.js</h1>

      {artigos.map((artigo: any) => (
        <div key={artigo.slug} style={{ marginBottom: "20px" }}>
          <h2>{artigo.titulo}</h2>
          <p>{artigo.autor} - {artigo.data}</p>

          <Link href={`/artigos/${artigo.slug}`}>
            Ler artigo →
          </Link>
        </div>
      ))}
    </div>
  );
}