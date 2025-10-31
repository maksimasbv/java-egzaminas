import { useApiResource } from "@/hooks/useApiResource";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const GenreListAdmin = () => {
  // Hook'as sukonfigūruotas resursui "admin/genres"
  // Iš jo gaunam metodus: getAll (GET), remove (DELETE), loading (kraunasi indikatorius)
  const { getAll, remove, loading } = useApiResource("admin/genres");

  // State kintamasis žanrų sąrašui saugoti
  const [genres, setGenres] = useState([]);

  // Užkraunam žanrus kai komponentas užsikrauna
  useEffect(() => {
    (async () => {
      try {
        const list = await getAll(); // kviečiam hook'o metodą
        console.log("Pilnas API response:", list); // atspausdinam visą atsakymą
        console.log("Ištrauktas žanrų sąrašas:", list?.genreResponseDTOList);

        // API atsakymas turi wrapperį su genreResponseDTOList
        setGenres(list?.genreResponseDTOList || []);
      } catch (err) {
        console.error("Nepavyko gauti žanrų:", err);
        setGenres([]);
      }
    })();
  }, [getAll]);

  // Ištrynimo logika
  const handleDelete = async (id) => {
    if (!window.confirm("Ar tikrai nori ištrinti šį žanrą?")) return;
    const success = await remove(id); // kviečiam hook'o remove metodą
    if (success) {
      // Jei pavyko – atnaujinam state lokaliai
      setGenres((prev) => prev.filter((g) => g.genreId !== id));
      console.log("Ištrintas žanras ID:", id);
    } else {
      console.error("Klaida trinant žanrą");
      alert("Klaida trinant žanrą");
    }
  };

  // Jei dar kraunasi – rodome pranešimą
  if (loading)
    return <p className="mt-10 text-center text-white">Kraunami žanrai...</p>;

  // UI dalis – lentelė su žanrais
  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">🏷️ Žanrų sąrašas</h1>

      {/* Nuoroda į naujo žanro pridėjimo puslapį */}
      <Link
        to="/admin/genres/add"
        className="mb-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white shadow transition hover:bg-indigo-700"
      >
        ➕ Naujas žanras
      </Link>

      {/* Lentelė su žanrais */}
      <div className="overflow-x-auto rounded-lg bg-gray-800 shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Pavadinimas</th>
              <th className="p-3 text-center">Veiksmai</th>
            </tr>
          </thead>
          <tbody>
            {genres.map((g) => (
              <tr
                key={g.genreId}
                className="border-t border-gray-600 hover:bg-gray-700"
              >
                <td className="p-3">{g.genreId}</td>
                <td className="p-3">{g.genreName}</td>
                <td className="space-x-2 p-3 text-center">
                  {/* Edit mygtukas */}
                  <Link
                    to={`/admin/genres/edit/${g.genreId}`}
                    className="rounded-md bg-blue-500 px-3 py-1 text-white transition hover:bg-blue-600"
                  >
                    Edit
                  </Link>
                  {/* Delete mygtukas */}
                  <button
                    onClick={() => handleDelete(g.genreId)}
                    className="rounded-md bg-red-500 px-3 py-1 text-white transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {/* Jei sąrašas tuščias */}
            {genres.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-400">
                  📭 Žanrų nėra
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GenreListAdmin;
