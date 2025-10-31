import { useAuth } from "@/contexts/AuthProvider";
import { useCheckAdminRole, useCheckUserRole } from "@/hooks/useCheckRoles";
import { NavLink } from "react-router";

export const NavBar = () => {
  const admin = useCheckUserRole();
  const { account, logout } = useAuth();
  console.log("account:", account);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-white px-6 py-4 shadow-md">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between">
        <div className="flex items-center space-x-6">
          <NavLink
            to="/bookslist"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-indigo-600 pb-1 font-semibold text-indigo-600"
                : "text-gray-600 transition hover:text-indigo-600"
            }
          >
            Knygos
          </NavLink>
          <NavLink
            to="/myreservations"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-indigo-600 pb-1 font-semibold text-indigo-600"
                : "text-gray-600 transition hover:text-indigo-600"
            }
          >
            Mano knygos
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-indigo-600 pb-1 font-semibold text-indigo-600"
                : "text-gray-600 transition hover:text-indigo-600"
            }
          >
            Megstamiausios knygos
          </NavLink>
        </div>
        <div className="flex items-center space-x-4">
          {account && (
            <>
              <span className="text-sm text-gray-700">
                Sveiki, <span className="font-medium">{account.sub}</span>
              </span>
              <button
                onClick={logout}
                className="rounded-md bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
              >
                Atsijungti
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
