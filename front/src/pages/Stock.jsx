import { useState } from "react";
import "../styles.css";

export default function Stock() {
  const [material, setMaterial] = useState("");
  const [qtd, setQtd] = useState("");
  const [tipo, setTipo] = useState("saida");

  const [mov, setMov] = useState([]);

  function registrar() {
    if (!material || !qtd) return alert("Preencha tudo!");

    setMov([
      ...mov,
      {
        id: Date.now(),
        material,
        qtd: Number(qtd),
        tipo,
        data: new Date().toLocaleString(),
      },
    ]);

    setMaterial("");
    setQtd("");
  }

  return (
    <div className="container">
      <h1>Gestão de Empréstimos / Devoluções</h1>

      <div className="card">
        <input
          type="text"
          placeholder="Material"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantidade"
          value={qtd}
          onChange={(e) => setQtd(e.target.value)}
        />

        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="saida">Empréstimo (saída)</option>
          <option value="entrada">Devolução (entrada)</option>
        </select>

        <button onClick={registrar}>Registrar</button>
      </div>

      <h2>Movimentações</h2>

      <ul>
        {mov.map((m) => (
          <li key={m.id}>
            <b>[{m.tipo}]</b> {m.material} — {m.qtd} un — {m.data}
          </li>
        ))}
      </ul>
    </div>
  );
}
