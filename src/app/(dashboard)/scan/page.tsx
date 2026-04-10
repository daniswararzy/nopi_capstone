import PageHeader from "@/components/shared/page-header";

export default function ScanPage() {
  return (
    <section>
      <PageHeader
        title="Tambah Nota Baru"
        description="Pastikan teks terlihat jelas dan pencahayaan cukup untuk akurasi terbaik."
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-[28px] border-2 border-dashed border-neutral-400 bg-[#F8F8F8] p-10 shadow-sm">
          <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
            <div className="text-7xl text-neutral-400">↑</div>
            <h3 className="mt-6 text-5xl font-bold text-neutral-500">
              Tarik Nota Anda di sini
            </h3>
            <p className="mt-4 text-lg text-neutral-400">
              PNG, JPG atau PDF (Maks. 10MB)
            </p>

            <button className="mt-12 rounded-full bg-neutral-200 px-10 py-5 text-2xl font-medium text-neutral-700">
              Pilih dari File
            </button>
          </div>
        </div>

        <div className="rounded-[28px] bg-green-500 p-8 text-white shadow-sm">
          <h3 className="text-4xl font-bold leading-tight">
            Siap untuk
            <br />
            Memproses?
          </h3>
          <p className="mt-6 text-2xl leading-relaxed text-white/90">
            Kurator AI kami akan mengekstrak tanggal, toko dan total biaya
            secara otomatis
          </p>

          <button className="mt-12 rounded-full bg-white px-8 py-4 text-xl font-semibold text-green-600">
            PINDAI NOTA
          </button>
        </div>
      </div>
    </section>
  );
}