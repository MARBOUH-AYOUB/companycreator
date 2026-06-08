import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Building2,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

function Navbar() {

  const location =
    useLocation();

  const navigate =
    useNavigate();

  const [open, setOpen] =
    useState(false);

  const token =
    localStorage.getItem(
      "token"
    );

  const isActive = (path) => {

    if (path === "/") {

      return location.pathname ===
        "/"
        ? "text-blue-600 bg-blue-50"
        : "text-gray-600 hover:text-blue-600 hover:bg-gray-100";
    }

    return location.pathname.startsWith(
      path
    )
      ? "text-blue-600 bg-blue-50"
      : "text-gray-600 hover:text-blue-600 hover:bg-gray-100";
  };

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    navigate("/login");
  };

  return (

    <nav
      className="
      bg-white/90
      backdrop-blur-lg
      border-b
      sticky
      top-0
      z-50
      shadow-sm
    "
    >

      <div
        className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        lg:px-8
      "
      >

        <div
          className="
          h-16
          flex
          justify-between
          items-center
        "
        >

          {/* LOGO */}
          <Link
            to="/"
            className="
            flex
            items-center
            gap-2
            text-xl
            font-bold
            text-blue-600
          "
          >

            <Building2 size={22} />

            CompanyCreator

          </Link>

          {/* DESKTOP MENU */}
          <div
            className="
            hidden
            md:flex
            items-center
            gap-3
          "
          >

            {/* HOME */}
            <Link
              to="/"
              className={`
              px-4
              py-2
              rounded-xl
              transition
              ${isActive("/")}
            `}
            >
              Accueil
            </Link>

            {/* AUTH LINKS */}
            {token && (
              <>

                <Link
                  to="/dashboard"
                  className={`
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  transition
                  ${isActive("/dashboard")}
                `}
                >

                  <LayoutDashboard
                    size={18}
                  />

                  Dashboard

                </Link>

                <Link
                  to="/create-company"
                  className={`
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  transition
                  ${isActive("/create-company")}
                `}
                >

                  <Building2
                    size={18}
                  />

                  Create Company

                </Link>

              </>
            )}

            {/* LOGIN / LOGOUT */}
            {!token ? (

              <Link
                to="/login"
                className={`
                px-4
                py-2
                rounded-xl
                transition
                ${isActive("/login")}
              `}
              >
                Login
              </Link>

            ) : (

              <button
                onClick={
                  handleLogout
                }
                className="
                flex
                items-center
                gap-2
                px-4
                py-2
                rounded-xl
                text-gray-600
                hover:text-red-600
                hover:bg-red-50
                transition
              "
              >

                <LogOut size={18} />

                Logout

              </button>

            )}

          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() =>
              setOpen(!open)
            }
            className="
            md:hidden
            w-10
            h-10
            rounded-xl
            bg-gray-100
            flex
            items-center
            justify-center
          "
          >

            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {open && (

        <div
          className="
          md:hidden
          border-t
          bg-white
        "
        >

          <div
            className="
            px-4
            py-5
            flex
            flex-col
            gap-3
          "
          >

            {/* HOME */}
            <Link
              to="/"
              onClick={() =>
                setOpen(false)
              }
              className={`
              px-4
              py-3
              rounded-xl
              transition
              ${isActive("/")}
            `}
            >
              Accueil
            </Link>

            {/* PRIVATE */}
            {token && (
              <>

                <Link
                  to="/dashboard"
                  onClick={() =>
                    setOpen(false)
                  }
                  className={`
                  flex
                  items-center
                  gap-2
                  px-4
                  py-3
                  rounded-xl
                  transition
                  ${isActive("/dashboard")}
                `}
                >

                  <LayoutDashboard
                    size={18}
                  />

                  Dashboard

                </Link>

                <Link
                  to="/create-company"
                  onClick={() =>
                    setOpen(false)
                  }
                  className={`
                  flex
                  items-center
                  gap-2
                  px-4
                  py-3
                  rounded-xl
                  transition
                  ${isActive("/create-company")}
                `}
                >

                  <Building2
                    size={18}
                  />

                  Create Company

                </Link>

              </>
            )}

            {/* LOGIN / LOGOUT */}
            {!token ? (

              <Link
                to="/login"
                onClick={() =>
                  setOpen(false)
                }
                className={`
                px-4
                py-3
                rounded-xl
                transition
                ${isActive("/login")}
              `}
              >
                Login
              </Link>

            ) : (

              <button
                onClick={() => {

                  handleLogout();

                  setOpen(false);
                }}
                className="
                flex
                items-center
                gap-2
                px-4
                py-3
                rounded-xl
                text-gray-600
                hover:text-red-600
                hover:bg-red-50
                transition
              "
              >

                <LogOut size={18} />

                Logout

              </button>

            )}

          </div>

        </div>

      )}

    </nav>
  );
}

export default Navbar;