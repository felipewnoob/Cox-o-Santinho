import { useState } from "react";
import axios from "axios";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleLogin() {
    try {
      const res = await axios.post("http://localhost:3001/login", {
        username,
        senha
      });

      // Chama a função onLogin passando o usuário
      onLogin(res.data.usuario);

    } catch (err) {
      setErro("Usuário ou senha inválidos");
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Login</h1>
      <input 
        placeholder="Usuário" 
        value={username}
        onChange={e => setUsername(e.target.value)} 
      />
      <input 
        type="password" 
        placeholder="Senha" 
        value={senha}
        onChange={e => setSenha(e.target.value)} 
      />
      <button onClick={handleLogin}>Entrar</button>
      {erro && <p style={{ color: "red" }}>{erro}</p>}
    </div>
  );
}
