// Os dados de uma obra, no painel azul que desce do topo do bloco (.painel, em global.css).
// Usado na lista de Projetos e na mesa da home; o card estático (Cartao.astro) tem o mesmo desenho.
export default function Painel({ obra, titulo: Titulo = 'h3', ...resto }) {
  return (
    <div className="painel" {...resto}>
      <div className="painel-dados">
        <p className="painel-topo mono"><span>{obra.disciplina}</span><span>{obra.ano}</span></p>
        <Titulo className="painel-titulo titulo">{obra.titulo}</Titulo>
        <p className="painel-autoria">{obra.autoria}</p>
      </div>
    </div>
  );
}
