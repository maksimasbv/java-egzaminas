import { useApiResource } from "@/hooks/useApiResource";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const UserList = () => {
  // Hook'as sukonfigūruotas resursui "admin/users"
  const { getAll, remove, loading } = useApiResource("admin/users");

  // State kintamasis vartotojų sąrašui saugoti
  const [users, setUsers] = useState([]);

  // Užkraunam vartotojus kai komponentas užsikrauna
  useEffect(() => {
    (async () => {
      const list = await getAll();
      console.log("Pilnas API response:", list);
      console.log("Ištrauktas vartotojų sąrašas:", list?.userResponseDTOList);

      setUsers(list?.userResponseDTOList || []);
    })();
  }, [getAll]);

  // Ištrynimo logika
  const handleDelete = async (id) => {
    if (!window.confirm("Ar tikrai nori ištrinti šį vartotoją?")) return;
    const success = await remove(id);
    if (success) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      console.log("Ištrintas vartotojas ID:", id);
    } else {
      console.error("Klaida trinant vartotoją");
      alert("Klaida trinant vartotoją");
    }
  };

  if (loading)
    return (
      <p className="mt-10 text-center text-white">Kraunami vartotojai...</p>
    );

  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">👤 Vartotojų sąrašas</h1>

      {/* Nuoroda į registracijos puslapį */}
      <Link
        to="/register"
        className="mb-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white shadow transition hover:bg-indigo-700"
      >
        ➕ Naujas vartotojas
      </Link>

      {/* Lentelė su vartotojais */}
      <div className="overflow-x-auto rounded-lg bg-gray-800 shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              <th className="p-3 text-left">Vardas</th>
              <th className="p-3 text-left">El. paštas</th>
              <th className="p-3 text-left">Rolės</th>
              <th className="p-3 text-center">Veiksmai</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr
                key={u.id}
                className="border-t border-gray-600 hover:bg-gray-700"
              >
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.roles.map((r) => r.name).join(", ")}</td>
                <td className="space-x-2 p-3 text-center">
                  {/* Edit mygtukas */}
                  <Link
                    to={`/admin/users/edit/${u.id}`}
                    className="rounded-md bg-blue-500 px-3 py-1 text-white transition hover:bg-blue-600"
                  >
                    Edit
                  </Link>
                  {/* Delete mygtukas */}
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="rounded-md bg-red-500 px-3 py-1 text-white transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-400">
                  📭 Vartotojų nėra
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
