import { NavLink } from "react-router-dom";
import{
    LayoutDashboard,
    Package,
    ArrowLeftRight,
    ClipboardList,
    Users,
    ChartColumn
} from "lucide-react";

import "./Sidebar.css";

function Sidebar(){
    return(
        <header>
            <aside className = "sidebar">
                <div className = "logo-sidebar">
                    <Package size={26} />
                    <h2>Sense.OF.Stock</h2>
                </div>

                <h1 className = "sidebar-menu">MENU PRINCIPAL</h1>

                <nav className = "sidebar-nav">
                    <NavLink to="/" end>
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/produtos">
                        <Package size={19} />
                        <span>Produtos</span>
                    </NavLink>

                    <NavLink to="/movimentacoes">
                        <ArrowLeftRight size={19} />
                        <span>Movimentações</span>
                    </NavLink>

                    <NavLink to="/inventario">
                        <ClipboardList size={19} />
                        <span>Inventário</span>
                    </NavLink>

                    <NavLink to="/relatorios">
                        <ChartColumn size={19} />
                        <span>Relatórios</span>
                    </NavLink>

                    <NavLink to="/funcionarios">
                        <Users size={19} />
                        <span>Funcionários</span>
                    </NavLink>

                </nav>
            </aside>
        </header>
    );
}

export default Sidebar;
