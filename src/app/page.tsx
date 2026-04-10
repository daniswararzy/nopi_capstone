import Link from "next/link";
import AppLogo from "@/components/shared/app-logo";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#F5F5F5] px-6 py-10 lg:px-16 lg:py-14">
      <div className="mx-auto flex min-h-[85vh] max-w-[1440px] items-center justify-between gap-10">
        <div className="max-w-xl">
          <AppLogo className="mb-14" />

          <h1 className="text-5xl font-bold leading-tight text-orange-500 lg:text-7xl">
            Nota Pintar,
            <br />
            Bisnis Makin Lancar.
          </h1>

          <p className="mt-8 text-2xl leading-relaxed text-neutral-800">
            Otomasi pembukuan dengan eksekusi data berbasis AI, pantau laba
            secara real-time.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/login"
              className="inline-flex min-w-[180px] items-center justify-center rounded-2xl bg-green-500 px-8 py-4 text-2xl font-semibold text-white transition hover:bg-green-600"
            >
              Masuk
            </Link>

            <Link
              href="/register"
              className="inline-flex min-w-[220px] items-center justify-center rounded-2xl bg-orange-400 px-8 py-4 text-2xl font-semibold text-white transition hover:bg-orange-500"
            >
              Daftarkan Toko
            </Link>
          </div>
        </div>

        <div className="hidden flex-1 justify-end lg:flex">
          <div className="flex h-[440px] w-[360px] items-center justify-center rounded-[48px] bg-orange-100 shadow-sm">
            <span className="text-8xl">🧾</span>
          </div>
        </div>
      </div>
    </main>
  );
}