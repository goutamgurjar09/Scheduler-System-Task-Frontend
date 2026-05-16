import { Link, useNavigate } from "react-router-dom";

import Container from "../common/Container";

const Navbar = () => {

  const navigate = useNavigate();

  const token =
    localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <header className="border-b bg-white">
      <Container>

        <div
          className="
            flex
            items-center
            justify-between
            py-4
          "
        >

          <Link
            to="/dashboard"
            className="
              text-2xl
              font-bold
            "
          >
            Scheduler
          </Link>

          {token && (
            <button
              onClick={handleLogout}
              className="
                bg-black
                text-white
                px-4
                py-2
                rounded-lg
              "
            >
              Logout
            </button>
          )}

        </div>

      </Container>
    </header>
  );
};

export default Navbar;