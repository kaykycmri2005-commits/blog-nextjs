import artigos from "../../../../data/artigos";

export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const artigo = artigos.find((a) => a.slug === slug);

  if (!artigo) {
    return (
      <div>
        <h1>❌ Artigo não encontrado</h1>
        <p>Slug procurado: {slug}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>{artigo.titulo}</h1>
      <p>{artigo.conteudo}</p>
    </div>
  );
}