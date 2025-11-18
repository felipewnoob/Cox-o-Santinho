export default function Home({ mudarPagina }) {
  return (
    <div className="container">
      <h1>Menu Principal</h1>

      <button onClick={() => mudarPagina("dashboard")}>Dashboard</button>
      <button onClick={() => mudarPagina("materiais")}>Materiais</button>
      <button onClick={() => mudarPagina("estoque")}>Gestão de Estoque</button>
      <button onClick={() => mudarPagina("mov")}>Movimentações</button>
    </div>
  );
}
