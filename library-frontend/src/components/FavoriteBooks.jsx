import { useEffect, useState } from "react";
import BookCard from "./BookCard";

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(favs);
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4">
      {favorites.length === 0 ? (
        <p>Dar neturi mėgstamų knygų.</p>
      ) : (
        favorites.map((book) => <BookCard key={book.bookId} book={book} />)
      )}
    </div>
  );
};

export default FavoritesPage;
