import { Routes, Route } from "react-router-dom";

import Layout from "../components/layout/Layout";
import Dashboard from "../pages/Dashboard/Dashboard";

function EmDesenvolvimento({ titulo }: { titulo: string }) {
  return (
    <div>
      <h1>{titulo}</h1>
      <p>Esta página será desenvolvida em breve.</p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        <Route index element={<Dashboard />} />

        <Route
          path="produtos"
          element={<EmDesenvolvimento titulo="Produtos" />}
        />

        <Route
          path="movimentacoes"
          element={<EmDesenvolvimento titulo="Movimentações" />}
        />

        <Route
          path="inventario"
          element={<EmDesenvolvimento titulo="Inventário" />}
        />

        <Route
          path="relatorios"
          element={<EmDesenvolvimento titulo="Relatórios" />}
        />

        <Route
          path="funcionarios"
          element={<EmDesenvolvimento titulo="Funcionários" />}
        />

      </Route>

    </Routes>
  );
}

export default AppRoutes;