import axios from "axios";
import { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { api } from "@/utils/api";
import { useApiResource } from "@/hooks/useApiResource";

const BooksList = () => {
  // Hook'ai resursams
  const {
    getAll: getBooks,
    loading: loadingBooks,
    error: errorBooks,
  } = useApiResource("admin/books");
  const { getAll: getGenres } = useApiResource("admin/genres");

  // State kintamieji
  const [books, setBooks] = useState([]); // knygų sąrašas
  const [genres, setGenres] = useState([]); // žanrų sąrašas
  const [query, setQuery] = useState(""); // paieškos tekstas
  const [selectedGenre, setSelectedGenre] = useState(""); // pasirinktas žanras
  const [searchBy, setSearchBy] = useState("title"); // paieškos tipas: pavadinimas/autorius

  // Užkraunam knygas ir žanrus kai komponentas užsikrauna
  useEffect(() => {
    (async () => {
      const list = await getBooks();
      setBooks(list?.bookResponseDTOList || []);
    })();

    (async () => {
      const list = await getGenres();
      setGenres(list?.genreResponseDTOList || []);
    })();
  }, [getBooks, getGenres]);

  // Jei dar kraunasi – rodome pranešimą
  if (loadingBooks)
    return (
      <p className="mt-10 text-center text-gray-700">🔄 Kraunamos knygos...</p>
    );
  if (errorBooks)
    return (
      <p className="mt-10 text-center text-red-600">Nepavyko gauti knygų.</p>
    );
  if (books.length === 0)
    return <p className="mt-10 text-center text-gray-500">📭 Knygų nėra.</p>;

  // Filtravimo logika
  const filteredBooks = books.filter((book) => {
    const lowerQuery = query.toLowerCase();

    const matchesQuery =
      searchBy === "title"
        ? book.title.toLowerCase().includes(lowerQuery)
        : book.author.toLowerCase().includes(lowerQuery);

    const matchesGenre =
      selectedGenre === "" || book.genreId === Number(selectedGenre);

    return matchesQuery && matchesGenre;
  });

  // UI dalis
  return (
    <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-bold">📚 Knygų sąrašas</h1>

        {/* Paieška + filtrai */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          {/* Paieškos laukas */}
          <input
            type="text"
            placeholder={`Ieškoti pagal ${searchBy === "title" ? "pavadinimą" : "autorių"}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded border border-gray-300 bg-white p-2 text-gray-900 shadow-sm"
          />

          {/* Paieškos tipas */}
          <select
            value={searchBy}
            onChange={(e) => setSearchBy(e.target.value)}
            className="rounded border border-gray-300 bg-white p-2 text-gray-900 shadow-sm"
          >
            <option value="title">Pagal pavadinimą</option>
            <option value="author">Pagal autorių</option>
          </select>

          {/* Žanro filtras */}
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="rounded border border-gray-300 bg-white p-2 text-gray-900 shadow-sm"
          >
            <option value="">Visi žanrai</option>
            {genres.map((g) => (
              <option key={g.genreId} value={g.genreId}>
                {g.genreName}
              </option>
            ))}
          </select>
        </div>

        {/* Filtruotos knygos */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <BookCard key={book.bookId} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BooksList;
