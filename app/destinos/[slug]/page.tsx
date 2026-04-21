const destinos: any = {
  rio: {
    nome: "Rio de Janeiro",
    descricao: "Cidade maravilhosa com praias e o Cristo Redentor.",
  },
  salvador: {
    nome: "Salvador",
    descricao: "Cultura forte, música e praias incríveis.",
  },
  sp: {
    nome: "São Paulo",
    descricao: "Cidade grande, negócios e vida noturna intensa.",
  },
};

export default async function DestinoPage({ params }: any) {
  const { slug } = await params;

  const destino = destinos[slug];

  if (!destino) {
    return <h1>❌ Destino não encontrado</h1>;
  }

  return (
    <div>
      <h1>🌎 {destino.nome}</h1>
      <p>{destino.descricao}</p>
    </div>
  );
}