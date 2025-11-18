import "../styles.css";

export default function Dashboard() {
  return (
    <div className="container">
      <h1>Dashboard</h1>
      <p>Bem-vindo ao Sistema de Controle de Materiais Esportivos</p>

      <ul>
        <li>Materiais cadastrados</li>
        <li>Empréstimos em aberto</li>
        <li>Estoque baixo</li>
      </ul>
    </div>
  );
}
