import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Materials from "./pages/Materials";
import Stock from "./pages/Stock";

function App() {
  const [logged, setLogged] = useState(false);
  const [user, setUser] = useState(null);

  if (!logged) {
    return (
      <Login 
        onLogin={(userData) => {
          setUser(userData);
          setLogged(true);
        }}
      />
    );
  }

  return (
    <div>
      {/* MENU */}
      <nav style={{ padding: 10 }}>
        <b>Usuário: {user?.nome}</b> |
        <Link to="/">Dashboard</Link> |
        <Link to="/materials">Materiais</Link> |
        <Link to="/stock">Estoque</Link>
      </nav>

      {/* ROTAS */}
      <Routes>
        <Route path="/" element={<Dashboard user={user} />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/stock" element={<Stock user={user} />} />
      </Routes>
    </div>
  );
}

export default App;
