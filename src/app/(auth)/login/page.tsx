import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-orange-500 px-6 py-10">
      <div className="mx-auto grid min-h-[85vh] max-w-[1440px] items-center gap-10 lg:grid-cols-2">
        <div className="hidden lg:block">
          <h1 className="max-w-xl text-6xl font-bold leading-tight text-white">
            Kelola Keuangan bisnis Anda dengan cerdas hari ini!
          </h1>
        </div>

        <div className="mx-auto w-full max-w-[560px] rounded-[32px] bg-[#F7F3EF] p-10 shadow-sm">
          <h2 className="text-5xl font-bold text-neutral-900">
            Selamat Datang Kembali
          </h2>
          <p className="mt-3 text-xl text-neutral-500">
            Silakan masuk ke akun NOPI Anda
          </p>

          <div className="mt-10 space-y-6">
            <div>
              <label className="mb-3 block text-xl font-semibold text-neutral-900">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your business email"
                className="w-full rounded-2xl bg-neutral-100 px-6 py-5 text-lg outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-xl font-semibold text-neutral-900">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-2xl bg-neutral-100 px-6 py-5 text-lg outline-none"
              />
            </div>

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-lg font-semibold text-orange-500"
              >
                Lupa Password?
              </Link>
            </div>

            <button className="w-full rounded-2xl bg-green-500 px-6 py-5 text-3xl font-semibold text-white transition hover:bg-green-600">
              Masuk
            </button>

            <div className="flex items-center gap-4 text-neutral-400">
              <div className="h-px flex-1 bg-neutral-300" />
              <span>Atau</span>
              <div className="h-px flex-1 bg-neutral-300" />
            </div>

            <Link
              href="/register"
              className="flex w-full items-center justify-center rounded-2xl bg-neutral-400 px-6 py-5 text-2xl font-semibold text-white transition hover:bg-neutral-500"
            >
              Belum punya akun
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}