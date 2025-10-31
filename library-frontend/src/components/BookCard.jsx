// import { useAuth } from "@/contexts/AuthProvider";
// //import { api } from "@/utils/api";
// import { NavLink } from "react-router";

import { useAuth } from "@/contexts/AuthProvider";
import { useCheckUserRole } from "@/hooks/useCheckRoles";
import { useEffect, useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { Link, NavLink } from "react-router";

const BookCard = ({ book }) => {
  const canViewDetails = useCheckUserRole(); // ar vartotojas ROLE_USER
  const [isFavorite, setIsFavorite] = useState(false);

  // Inicializuojam iš localStorage
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(favorites.some((f) => f.bookId === book.bookId));
  }, [book.bookId]);

  // Perjungiam mėgstamą knygą
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    let updated;

    if (favorites.some((f) => f.bookId === book.bookId)) {
      updated = favorites.filter((f) => f.bookId !== book.bookId);
      setIsFavorite(false);
    } else {
      updated = [...favorites, book];
      setIsFavorite(true);
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  // Kortelės turinys
  const cardContent = (
    <div className="relative rounded-lg bg-white p-4 shadow transition hover:shadow-md">
      {/* Širdutė rodoma tik ROLE_USER */}
      {canViewDetails && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite();
          }}
          className="absolute top-2 right-2 text-red-500 transition hover:scale-110"
        >
          {isFavorite ? (
            <AiFillHeart size={24} />
          ) : (
            <AiOutlineHeart size={24} />
          )}
        </button>
      )}

      {book.coverUrl && (
        <img
          src={book.coverUrl}
          alt={book.title}
          className="mb-4 h-48 w-full rounded-md object-cover"
        />
      )}

      <h3 className="text-lg font-semibold text-gray-900">{book.title}</h3>
      <p className="mt-2 line-clamp-3 text-gray-700">{book.description}</p>

      <div className="mt-4 space-y-1 text-sm text-gray-800">
        <p>
          Autorius: <span className="font-medium">{book.author}</span>
        </p>
        <p>
          Publikacijos metai:{" "}
          <span className="font-medium">{book.publishedYear}</span>
        </p>
      </div>
    </div>
  );

  // Jei ROLE_USER → leidžiam spausti į detales
  if (canViewDetails) {
    return (
      <Link to={`/books/${book.bookId}`} className="block">
        {cardContent}
      </Link>
    );
  }

  // Jei ne ROLE_USER → tik kortelė, be nuorodos
  return (
    <div
      className="block cursor-not-allowed opacity-80"
      onClick={() =>
        alert("Prisijunkite kaip vartotojas, kad matytumėte knygos detales.")
      }
    >
      {cardContent}
    </div>
  );
};

export default BookCard;
