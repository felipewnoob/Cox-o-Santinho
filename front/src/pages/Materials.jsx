import { useEffect, useState } from "react";

export default function Materials() {
  const [materiais, setMateriais] = useState([]);
  const [busca, setBusca] = useState("");
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    quantidade: "",
    minimo: ""
  });

  //  1. CARREGAR MATERIAIS AO ABRIR
  useEffect(() => {
    carregarMateriais();
  }, []);

  async function carregarMateriais() {
    const resp = await fetch("http://localhost:3000/materials");
    const data = await resp.json();
    setMateriais(data);
  }

  //  2. CADASTRAR MATERIAL
  async function salvar(e) {
    e.preventDefault();

    await fetch("http://localhost:3000/materials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ nome: "", descricao: "", quantidade: "", minimo: "" });
    carregarMateriais();
  }

  //  3. EXCLUIR MATERIAL
  async function excluir(id) {
    await fetch(`http://localhost:3000/materials/${id}`, {
      method: "DELETE"
    });
    carregarMateriais();
  }

  // FILTRO DE BUSCA
  const listaFiltrada = materiais.filter(m => 
    m.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Cadastro de Materiais</h2>

      {/* BUSCA */}
      <input 
        placeholder="Buscar material..."
        value={busca}
        onChange={e => setBusca(e.target.value)}
      />

      {/* FORM */}
      <form onSubmit={salvar}>
        <input 
          placeholder="Nome"
          value={form.nome}
          onChange={e => setForm({ ...form, nome: e.target.value })}
        />
        <input 
          placeholder="Descrição"
          value={form.descricao}
          onChange={e => setForm({ ...form, descricao: e.target.value })}
        />
        <input 
          placeholder="Quantidade"
          type="number"
          value={form.quantidade}
          onChange={e => setForm({ ...form, quantidade: e.target.value })}
        />
        <input 
          placeholder="Estoque mínimo"
          type="number"
          value={form.minimo}
          onChange={e => setForm({ ...form, minimo: e.target.value })}
        />

        <button type="submit">Salvar</button>
      </form>

      {/* LISTA */}
      <table border="1" cellPadding="5" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Qtd</th>
            <th>Mín</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {listaFiltrada.map(mat => (
            <tr 
              key={mat.id}
              style={{ background: mat.quantidade < mat.minimo ? "#ffbaba" : "" }}
            >
              <td>{mat.nome}</td>
              <td>{mat.quantidade}</td>
              <td>{mat.minimo}</td>
              <td>
                <button onClick={() => excluir(mat.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
