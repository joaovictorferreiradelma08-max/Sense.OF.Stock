import { Bell, UserCircle } from "lucide-react";

import "./Header.css";

function Header() {
  return (
    <header className="header">

      <div className="header-title">
        <h2>Painel administrativo</h2>
      </div>

      <div className="header-user">

        <button className="notification-button">
          <Bell size={20} />
        </button>

        <div className="user-info">
          <UserCircle size={32} />

          <div>
            <strong>Administrador</strong>
            <span>Funcionário</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Header;