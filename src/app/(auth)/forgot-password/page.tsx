import Link from "next/link";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-500 px-6 py-10">
      <div className="w-full max-w-[560px] rounded-[32px] bg-[#F7F3EF] p-10 shadow-sm">
        <h1 className="text-5xl font-bold text-neutral-900">Lupa Kata Sandi</h1>
        <p className="mt-4 text-xl leading-relaxed text-neutral-500">
          Jangan khawatir, masukan email terdaftar Anda dan kami akan
          mengirimkan tautan untuk mengatur ulang kata sandi Anda.
        </p>

        <div className="mt-10">
          <label className="mb-3 block text-xl font-semibold text-neutral-900">
            Alamat Email
          </label>
          <input
            type="email"
            placeholder="Enter your business email"
            className="w-full rounded-2xl bg-neutral-100 px-6 py-5 text-lg outline-none"
          />
        </div>

        <button className="mt-8 w-full rounded-2xl bg-blue-500 px-6 py-5 text-3xl font-semibold text-white transition hover:bg-blue-600">
          Kirim Tautan Pemulihan
        </button>

        <div className="mt-8 text-center">
          <Link href="/login" className="text-lg text-neutral-500">
            Kembali ke Halaman Masuk
          </Link>
        </div>
      </div>
    </main>
  );
}