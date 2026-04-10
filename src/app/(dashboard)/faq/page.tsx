import PageHeader from "@/components/shared/page-header";

const faqs = [
  {
    title: "Teknis",
    question: "Bagaimana cara agar hasil scan akurat?",
    answer:
      "Pastikan nota berada di permukaan datar, cahaya terang, dan seluruh teks dalam nota masuk ke dalam bingkai foto.",
  },
  {
    title: "Fitur AI",
    question: "Mengapa sistem menolak gambar saya?",
    answer:
      "Filter CNN kami memastikan hanya dokumen berupa nota/struk yang diproses. Jika terlalu buram atau bukan nota, sistem akan menolaknya demi akurasi data.",
  },
  {
    title: "Kalkulasi",
    question: "Apa itu Margin Laba di halaman verifikasi?",
    answer:
      "Itu adalah persentase keuntungan yang ingin Anda ambil. NOPI akan menghitung otomatis saran harga jual berdasarkan harga beli yang terdeteksi.",
  },
  {
    title: "Keamanan",
    question: "Apakah data transaksi saya aman?",
    answer:
      "Tentu. Semua data disimpan secara terenkripsi menggunakan infrastruktur Supabase dan hanya dapat diakses oleh Anda.",
  },
  {
    title: "Ekspor",
    question: "Dalam format apa saya bisa mengunduh laporan?",
    answer:
      "Laporan transaksi dapat disiapkan untuk kebutuhan ekspor spreadsheet sesuai fitur yang tersedia di aplikasi.",
  },
];

export default function FaqPage() {
  return (
    <section>
      <PageHeader
        title="FAQ"
        description="Temukan jawaban cepat seputar penggunaan fitur AI dan manajemen nota di NOPI."
      />

      <div className="rounded-[28px] bg-white p-8 shadow-sm">
        <div className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.title}>
              <h3 className="text-3xl font-semibold text-neutral-900">
                {faq.title}
              </h3>
              <p className="mt-4 text-xl font-semibold text-neutral-900">
                {faq.question}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-neutral-500">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}