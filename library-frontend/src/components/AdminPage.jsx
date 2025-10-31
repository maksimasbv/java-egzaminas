import { Link } from "react-router";
import { useAuth } from "@/contexts/AuthProvider";

const AdminPanelPage = () => {
  const { logout } = useAuth(); // ištraukiam logout metodą iš auth hook'o

  // Panelių sąrašas – kiekviena kortelė turi nuorodą, pavadinimą, aprašymą ir ikoną
  const panels = [
    {
      to: "/admin/users/list",
      title: "Users",
      desc: "Manage all users",
      icon: "👤",
    },
    {
      to: "/admin/books",
      title: "Books",
      desc: "Add, edit and delete books",
      icon: "📚",
    },
    {
      to: "/admin/genres",
      title: "Genres",
      desc: "Add a book genre",
      icon: "🏷️",
    },
    {
      to: "/admin/reservationslist",
      title: "Reservations",
      desc: "Manage book reservations",
      icon: "📖",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Viršutinė juosta su pavadinimu ir logout mygtuku */}
      <header className="flex w-full items-center justify-between bg-gray-800/70 px-8 py-4 shadow backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
        <button
          onClick={logout} // paspaudus atsijungiama
          className="rounded-lg bg-red-600 px-4 py-2 text-white shadow transition hover:bg-red-700"
        >
          Logout
        </button>
      </header>

      {/* Pagrindinis turinys */}
      <main className="flex flex-grow items-center justify-center p-8">
        <div className="w-full max-w-5xl">
          {/* Grid išdėstymas kortelėms */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {panels.map((panel) => (
              <Link
                key={panel.to} // unikalus raktas pagal nuorodą
                to={panel.to} // kur veda kortelė
                className="group flex flex-col items-center justify-center rounded-2xl bg-gray-800/60 p-6 text-center shadow-lg backdrop-blur-md transition-all duration-300 hover:bg-gray-700/70 hover:shadow-2xl"
              >
                {/* Ikona */}
                <div className="mb-4 text-4xl transition-transform group-hover:scale-110">
                  {panel.icon}
                </div>
                {/* Pavadinimas */}
                <h2 className="mb-2 text-xl font-semibold">{panel.title}</h2>
                {/* Aprašymas */}
                <p className="text-sm text-gray-400">{panel.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminPanelPage;
