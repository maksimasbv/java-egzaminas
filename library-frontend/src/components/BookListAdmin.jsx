import { useApiResource } from "@/hooks/useApiResource";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const BookListAdmin = () => {
  // Hook'as sukonfigūruotas resursui "admin/books"
  // Iš jo gaunam metodus: getAll (GET), remove (DELETE), loading (kraunasi indikatorius)
  const { getAll, remove, loading } = useApiResource("admin/books");

  // State kintamasis knygų sąrašui saugoti
  const [books, setBooks] = useState([]);

  // Užkraunam knygas kai komponentas užsikrauna
  useEffect(() => {
    (async () => {
      try {
        const list = await getAll(); // kviečiam hook'o metodą
        console.log("Pilnas API response:", list);
        console.log("Ištrauktas knygų sąrašas:", list?.bookResponseDTOList);

        // API atsakymas turi wrapperį su bookResponseDTOList
        setBooks(list?.bookResponseDTOList || []);
      } catch (err) {
        console.error("Nepavyko gauti knygų:", err);
        setBooks([]);
      }
    })();
  }, [getAll]);

  // Ištrynimo logika
  const handleDelete = async (bookId) => {
    if (!window.confirm("Ar tikrai nori ištrinti šią knygą?")) return;
    const success = await remove(bookId); // kviečiam hook'o remove metodą
    if (success) {
      // Jei pavyko – atnaujinam state lokaliai
      setBooks((prev) => prev.filter((b) => b.bookId !== bookId));
      console.log("Ištrinta knyga ID:", bookId);
    } else {
      console.error("Klaida trinant knygą");
      alert("Klaida trinant knygą");
    }
  };

  // Jei dar kraunasi – rodome pranešimą
  if (loading)
    return (
      <p className="mt-10 text-center text-white">🔄 Kraunamos knygos...</p>
    );

  // UI dalis – lentelė su knygomis
  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">📚 Knygų sąrašas</h1>

      {/* Nuoroda į naujos knygos pridėjimo puslapį */}
      <Link
        to="/books/add"
        className="mb-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-white shadow transition hover:bg-indigo-700"
      >
        ➕ Nauja knyga
      </Link>

      {/* Lentelė su knygomis */}
      <div className="overflow-x-auto rounded-lg bg-gray-800 shadow">
        <table className="w-full border-collapse">
          <thead className="bg-gray-700 text-gray-200">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Pavadinimas</th>
              <th className="p-3 text-left">Autorius</th>
              <th className="p-3 text-left">Žanras</th>
              <th className="p-3 text-left">Metai</th>
              <th className="p-3 text-left">ISBN</th>
              <th className="p-3 text-center">Veiksmai</th>
            </tr>
          </thead>
          <tbody>
            {books.map((b) => (
              <tr
                key={b.bookId}
                className="border-t border-gray-600 hover:bg-gray-700"
              >
                <td className="p-3">{b.bookId}</td>
                <td className="p-3">{b.title}</td>
                <td className="p-3">{b.author}</td>
                <td className="p-3">{b.genreName}</td>
                <td className="p-3">{b.publishedYear}</td>
                <td className="p-3">{b.isbn}</td>
                <td className="space-x-2 p-3 text-center">
                  {/* Edit mygtukas */}
                  <Link
                    to={`/admin/books/${b.bookId}/edit`}
                    className="rounded-md bg-blue-500 px-3 py-1 text-white transition hover:bg-blue-600"
                  >
                    Edit
                  </Link>
                  {/* Delete mygtukas */}
                  <button
                    onClick={() => handleDelete(b.bookId)}
                    className="rounded-md bg-red-500 px-3 py-1 text-white transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {/* Jei sąrašas tuščias */}
            {books.length === 0 && (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-400">
                  📭 Knygų nėra
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookListAdmin;
