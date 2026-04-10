import PageHeader from "@/components/shared/page-header";

export default function DashboardPage() {
  return (
    <section>
      <PageHeader
        title="Selamat datang kembali, Alleta"
        description="Inilah ringkasan keuangan bisnis anda Hari ini."
      />

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-[28px] bg-white p-8 shadow-sm">
          <p className="text-lg uppercase tracking-[0.2em] text-neutral-400">
            Total Pendapatan
          </p>
          <h2 className="mt-4 text-6xl font-bold text-green-600">
            Rp 250.000.000
          </h2>
          <p className="mt-6 text-lg text-green-500">+15% dari bulan lalu</p>
        </div>

        <div className="rounded-[28px] bg-white p-8 shadow-sm">
          <p className="text-lg uppercase tracking-[0.2em] text-neutral-400">
            Nota Terproses
          </p>
          <h2 className="mt-4 text-5xl font-bold text-neutral-900">250</h2>
          <p className="mt-6 text-lg text-orange-500">
            Target nota bulan ini: 150 nota
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-4xl font-bold text-orange-500">
              Aktivitas Riwayat
            </h3>
            <span className="text-sm font-semibold text-neutral-900">
              Lihat Semua Riwayat
            </span>
          </div>

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-[24px] bg-white px-7 py-6 shadow-sm"
            >
              <div>
                <h4 className="text-2xl font-semibold text-neutral-900">
                  Warung Kopi Alex
                </h4>
                <p className="mt-2 text-base text-neutral-400">
                  12 Jan 2026 | 14.20 WIB
                </p>
              </div>

              <div className="text-right">
                <p className="text-2xl font-semibold text-neutral-900">
                  Rp 450.000.000
                </p>
                <p className="mt-2 text-base text-neutral-400">Harga Beli</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[28px] bg-white p-8 shadow-sm">
          <p className="text-lg uppercase tracking-[0.2em] text-neutral-400">
            Laba Bersih
          </p>
          <h2 className="mt-4 text-5xl font-bold text-neutral-900">
            Rp.250.000.000
          </h2>
          <p className="mt-10 text-lg text-orange-500">
            Proyeksi tahunan berdasarkan tren saat ini.
          </p>
        </div>
      </div>
    </section>
  );
}