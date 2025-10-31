import { useAuth } from "@/contexts/AuthProvider";
import { api } from "@/utils/api";
import { useEffect, useState } from "react";

const MyReservationsPage = () => {
  const { account } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchReservations = async () => {
    try {
      const res = await api.get(`/user/reservations/${account.userId}`);
      setReservations(res.data?.data || []);
    } catch (err) {
      setError("Nepavyko gauti rezervacijų.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (account?.userId) {
      fetchReservations();
    }
  }, [account?.userId]);

  if (loading)
    return <p className="mt-10 text-center">🔄 Kraunamos rezervacijos...</p>;
  if (error) return <p className="mt-10 text-center text-red-500">{error}</p>;
  if (reservations.length === 0)
    return <p className="mt-10 text-center">📭 Neturi rezervuotų knygų.</p>;

  return (
    <div className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Mano rezervacijos</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {reservations.map((r) => (
          <div
            key={r.reservationId}
            className="rounded-lg border bg-white p-4 shadow"
          >
            {r.book?.coverUrl && (
              <img
                src={r.book.coverUrl}
                alt={r.book.title}
                className="mb-3 h-40 w-full rounded object-cover"
              />
            )}
            <h2 className="text-lg font-semibold">{r.title}</h2>
            <p className="text-gray-600">Autorius: {r.author}</p>
            <p className="mt-2">
              <strong>Statusas:</strong> {r.status}
            </p>
            <p>
              <strong>Laikotarpis:</strong> {r.startDate} – {r.endDate}
            </p>
            <p>
              <strong>Pratęsta:</strong> {r.extensionCount} kart.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyReservationsPage;
