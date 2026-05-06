import { Link } from "react-router-dom";


function Navbar() {

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";
  };


  return (

    <nav className="bg-slate-900 text-white shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-400">
          Ethara.AI
        </h1>


        {/* Menu */}
        <div className="flex gap-8 items-center">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/projects">
            Projects
          </Link>

          <Link to="/tasks">
            Tasks
          </Link>


          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}


export default Navbar;