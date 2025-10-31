import { useAuth } from "@/contexts/AuthProvider";
import { useApiResource } from "@/hooks/useApiResource";
import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";

//------------------------------------------------------------------------------------
//versija3
const BookDetailsPage = () => {
  const { bookId } = useParams();
  const { account } = useAuth();

  // Hook'ai resursams
  const { getAll: getBook } = useApiResource(`books/${bookId}`);
  const { getAll: getReviews } = useApiResource(`books/${bookId}/reviews`);
  const { create: createReservation, update: updateReservation } =
    useApiResource("user/reservations");

  // State
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [extendDays, setExtendDays] = useState(7);

  // Ar vartotojas jau paliko atsiliepimą
  const hasUserReview = reviews.some((r) => r.userId === account?.userId);

  // Užkraunam knygą ir atsiliepimus
  useEffect(() => {
    (async () => {
      const bookData = await getBook();
      setBook(bookData);
    })();
    (async () => {
      const reviewData = await getReviews();
      setReviews(reviewData || []);
    })();
  }, [getBook, getReviews]);

  if (!book)
    return <p className="mt-10 text-center text-white">🔄 Kraunama...</p>;

  // Susirandam rezervaciją šiam vartotojui
  const thisReservation = book.reservationResponseDTOList?.find(
    (r) => r.userId === account?.userId
  );

  // Rezervacijos sukūrimas
  const handleReserve = async () => {
    try {
      // jei endDate tuščias – nustatom automatiškai +7d
      let finalEndDate = endDate;
      if (!finalEndDate && startDate) {
        const d = new Date(startDate);
        d.setDate(d.getDate() + 7);
        finalEndDate = d.toISOString().split("T")[0];
        setEndDate(finalEndDate);
      }

      await createReservation({
        userId: account.userId,
        bookId: book.bookId,
        startDate,
        endDate: finalEndDate,
      });

      alert("Knyga rezervuota!");
      const updatedBook = await getBook();
      setBook(updatedBook);
    } catch (error) {
      alert(error?.response?.data?.message || "Nepavyko rezervuoti.");
    }
  };

  // Rezervacijos pratęsimas (su query param)
  const handleExtend = async () => {
    if (!thisReservation) return;
    try {
      await updateReservation(
        `${thisReservation.reservationId}/extend?days=${extendDays}`
      );
      alert("Rezervacija pratęsta!");
      const updatedBook = await getBook();
      setBook(updatedBook);
    } catch (error) {
      alert(error?.response?.data?.message || "Nepavyko pratęsti.");
    }
  };

  // Automatinis endDate nustatymas pagal startDate +7d
  const handleStartDateChange = (value) => {
    setStartDate(value);
    if (!endDate) {
      const d = new Date(value);
      d.setDate(d.getDate() + 7);
      setEndDate(d.toISOString().split("T")[0]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-gray-900">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">{book.title}</h1>

        {book.coverUrl && (
          <img
            src={book.coverUrl}
            alt={book.title}
            className="mb-6 w-64 rounded shadow"
          />
        )}

        <div className="mb-6 space-y-2">
          <p>
            <strong>Autorius:</strong> {book.author}
          </p>
          <p>
            <strong>Metai:</strong> {book.publishedYear}
          </p>
          <p>
            <strong>Aprašymas:</strong> {book.description}
          </p>
          <p>
            <strong>ISBN:</strong> {book.isbn}
          </p>
          <p>
            <strong>Žanras:</strong> {book.genreName}
          </p>
        </div>

        {/* Atsiliepimo mygtukas */}
        {!hasUserReview ? (
          <NavLink
            to={`/reviews/${book.bookId}`}
            className="inline-block rounded bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700"
          >
            Palikti atsiliepimą
          </NavLink>
        ) : (
          <p className="text-gray-600">
            Jūs jau palikote atsiliepimą šiai knygai.
          </p>
        )}

        {/* Rezervacijos logika */}
        {account &&
          (thisReservation ? (
            <div className="mt-6 rounded bg-white p-4 shadow">
              <p>
                <strong>Statusas:</strong> {thisReservation.status}
              </p>
              <p>
                <strong>Laikotarpis:</strong> {thisReservation.startDate} –{" "}
                {thisReservation.endDate}
              </p>
              <p>
                <strong>Pratęsta:</strong> {thisReservation.extensionCount}{" "}
                kart.
              </p>

              {thisReservation.status === "PATVIRTINTA" ? (
                thisReservation.extensionCount < 2 ? (
                  <div className="mt-3 flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      value={extendDays}
                      onChange={(e) => setExtendDays(Number(e.target.value))}
                      className="w-20 rounded border px-2 py-1"
                    />
                    <button
                      onClick={handleExtend}
                      className="rounded bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
                    >
                      Pratęsti rezervaciją
                    </button>
                  </div>
                ) : (
                  <p className="mt-2 text-red-600">Daugiau pratęsti negalima</p>
                )
              ) : (
                <p className="mt-2 text-gray-600">
                  Pratęsti galima tik patvirtintas rezervacijas
                </p>
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-3 rounded bg-white p-4 shadow">
              <label className="block">
                Pradžios data:
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  className="ml-2 rounded border px-2 py-1"
                />
              </label>
              <label className="block">
                Pabaigos data:
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="ml-2 rounded border px-2 py-1"
                />
              </label>
              <button
                onClick={handleReserve}
                disabled={!startDate || !endDate}
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                Rezervuoti knygą
              </button>
            </div>
          ))}

        {/* Atsiliepimai */}
        <h2 className="mt-8 mb-4 text-2xl font-semibold">Atsiliepimai</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-600">Dar nėra atsiliepimų.</p>
        ) : (
          <ul className="space-y-3">
            {reviews.map((r) => (
              <li key={r.reviewId} className="rounded bg-white p-3 shadow">
                <p className="font-medium">Vartotojas: {r.name}</p>
                <p className="font-medium">Įvertinimas: {r.rating}/10</p>
                <p>{r.reviewText}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default BookDetailsPage;
