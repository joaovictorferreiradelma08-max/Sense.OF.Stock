import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-heading">
        <h1>Dashboard</h1>
        <p>Bem-vindo ao sistema de gerenciamento de estoque.</p>
      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card">
          <span>Total de produtos</span>
          <h2>0</h2>
        </div>

        <div className="dashboard-card">
          <span>Estoque baixo</span>
          <h2>0</h2>
        </div>

        <div className="dashboard-card">
          <span>Entradas</span>
          <h2>0</h2>
        </div>

        <div className="dashboard-card">
          <span>Saídas</span>
          <h2>0</h2>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;