import { api } from "@/utils/api";
import { useEffect, useState } from "react";

const AdminReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      const res = await api.get("/admin/reservations"); 
      console.log("Pilnas API response:", res);
      console.log("Ištrauktos rezervacijos:", res.data?.data);

      setReservations(res.data?.data || []);
    } catch (err) {
      console.error("Nepavyko užkrauti rezervacijų:", err);
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const updateStatus = async (reservationId, status) => {
    try {
      await api.put(
        `/admin/reservations/${reservationId}/status?status=${status}`
      );
      console.log(
        `Rezervacijos ${reservationId} statusas pakeistas į: ${status}`
      );

      await fetchReservations();
    } catch (err) {
      console.error("Nepavyko pakeisti statuso:", err);
      alert("Nepavyko pakeisti statuso");
    }
  };


  if (loading)
    return (
      <p className="mt-10 text-center text-white">Kraunamos rezervacijos...</p>
    );

  return (
    <div className="min-h-screen bg-gray-900 p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">📖 Visos rezervacijos</h1>

      {reservations.length === 0 ? (
        <p className="text-gray-400">📭 Nėra rezervacijų.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg bg-gray-800 shadow">
          <table className="w-full border-collapse">
            <thead className="bg-gray-700 text-gray-200">
              <tr>
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Knyga</th>
                <th className="p-3 text-left">Vartotojas</th>
                <th className="p-3 text-left">Statusas</th>
                <th className="p-3 text-center">Veiksmai</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr
                  key={r.reservationId}
                  className="border-t border-gray-600 hover:bg-gray-700"
                >
                  <td className="p-3">{r.reservationId}</td>
                  <td className="p-3">{r.bookId}</td>
                  <td className="p-3">{r.userId}</td>
                  <td className="p-3">{r.status}</td>
                  <td className="space-x-2 p-3 text-center">
                    <button
                      onClick={() =>
                        updateStatus(r.reservationId, "PATVIRTINTA")
                      }
                      className="rounded-md bg-green-600 px-3 py-1 text-white transition hover:bg-green-700"
                    >
                      Patvirtinti
                    </button>
                    <button
                      onClick={() => updateStatus(r.reservationId, "ATŠAUKTA")}
                      className="rounded-md bg-red-600 px-3 py-1 text-white transition hover:bg-red-700"
                    >
                      Atšaukti
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminReservationsPage;
