const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Hero sekcija */}
      <section className="bg-gradient-to-r from-indigo-600 to-emerald-500 py-20 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            Sveikas atvykęs į biblioteką 📚
          </h1>
          <p className="mb-6 text-lg sm:text-xl">
            Atrask knygas, rezervuok ir mėgaukis skaitymu.
          </p>
        </div>
      </section>

      {/* Turinys */}
      <main className="mx-auto max-w-6xl flex-grow px-4 py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
          Ką rasi pas mus?
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div className="rounded-lg bg-white p-6 text-center shadow transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold">📖 Knygų katalogas</h3>
            <p className="text-gray-600">
              Peržiūrėk mūsų knygų kolekciją ir rask naujų skaitinių.
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 text-center shadow transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold">⭐ Mėgstamiausios</h3>
            <p className="text-gray-600">
              Išsaugok mėgstamas knygas ir grįžk prie jų bet kada.
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 text-center shadow transition hover:shadow-md">
            <h3 className="mb-2 text-xl font-semibold">📅 Rezervacijos</h3>
            <p className="text-gray-600">
              Rezervuok knygas ir sek savo užsakymus patogiai.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Mano Biblioteka
      </footer>
    </div>
  );
};

export default HomePage;
