import artigos from "@/data/artigos";

export default async function ArtigoPage({ params }: any) {
  const { slug } = await params;

  const artigo = artigos.find((a) => a.slug === slug);

  if (!artigo) {
    return (
      <div style={{ padding: 20 }}>
        <h1>❌ Artigo não encontrado</h1>
        <p>Slug procurado: {slug}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>{artigo.titulo}</h1>
      <p>{artigo.conteudo}</p>
    </div>
  );
}