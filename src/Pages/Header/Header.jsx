import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav class="navbar navbar-light bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand text-white">Navbar</Link>
        <form className="d-flex" role="search">
          <button className="btn btn-outline-success" type="submit">
           Logout
          </button>
        </form>
      </div>
    </nav>
  );
}
