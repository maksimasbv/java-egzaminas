export default function WelcomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <div className="max-w-xl text-center">
        <h1 className="mb-4 text-4xl font-bold text-sky-900">
          Sveiki atvykę į <span className="text-sky-600">biblioteką</span>
        </h1>
        <p className="mb-6 text-lg text-gray-700">
          Prisijunk arba susikurk paskyrą ir pradėk savo skaitymo nuotykį –
          atrask įspūdingų knygų pasaulį.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/login"
            className="rounded-lg bg-sky-600 px-6 py-3 text-white transition hover:bg-sky-700"
          >
            Prisijungti
          </a>
          <a
            href="/register"
            className="rounded-lg border border-sky-600 px-6 py-3 text-sky-600 transition hover:bg-sky-50"
          >
            Registruotis
          </a>
          <a
            href="/bookslist"
            className="rounded-lg border border-sky-600 px-6 py-3 text-sky-600 transition hover:bg-sky-50"
          >
            Knygų asortimentas
          </a>
        </div>
      </div>
    </div>
  );
}
