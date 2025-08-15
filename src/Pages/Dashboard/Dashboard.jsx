import { Link, Outlet } from "react-router-dom";
import "./Dashboard.css"; 
import Header from "../Header/Header";

export default function Dashboard() {
  return (
    <div className="dashboard">
     <Header />
    <div className="dashboard-container">
      <nav className="sidebar shadow-lg bg-light">
        <h2>Menu</h2>
        <ul>
          <li>
            <Link to="overview" className="">Overview</Link>
          </li>
          <li>
            <Link to="collections">Collectios</Link>
          </li>
          <li>
            <Link to="settings">Settings</Link>
          </li>
        </ul>
      </nav>
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
    </div>
  );
}
