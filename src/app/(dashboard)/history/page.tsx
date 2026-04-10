import PageHeader from "@/components/shared/page-header";

const rows = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  date: "12 Jan 2024",
  time: "14.20 WIB",
  merchant: "Warung Kopi Alex",
  cost: "Rp. 450.000",
  margin: "12,5%",
  profit: "Rp 55.000",
}));

export default function HistoryPage() {
  return (
    <section>
      <PageHeader
        title="Riwayat Transaksi"
        description="Manajemen data transaksi nota Anda."
      />

      <div className="rounded-[28px] bg-white p-6 shadow-sm lg:p-8">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-separate border-spacing-y-4">
            <thead>
              <tr className="text-left text-sm font-semibold text-neutral-400">
                <th className="pb-4">Waktu</th>
                <th className="pb-4">Merchant</th>
                <th className="pb-4">Harga Beli</th>
                <th className="pb-4">Margin (%)</th>
                <th className="pb-4 text-right">Laba</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="rounded-2xl bg-[#FAFAFA]">
                  <td className="rounded-l-2xl px-6 py-5">
                    <div className="font-semibold text-neutral-900">
                      {row.date}
                    </div>
                    <div className="mt-1 text-sm text-neutral-400">
                      {row.time}
                    </div>
                  </td>
                  <td className="px-6 py-5 font-semibold text-neutral-900">
                    {row.merchant}
                  </td>
                  <td className="px-6 py-5 font-semibold text-neutral-900">
                    {row.cost}
                  </td>
                  <td className="px-6 py-5">
                    <span className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
                      {row.margin}
                    </span>
                  </td>
                  <td className="rounded-r-2xl px-6 py-5 text-right font-semibold text-orange-500">
                    {row.profit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}