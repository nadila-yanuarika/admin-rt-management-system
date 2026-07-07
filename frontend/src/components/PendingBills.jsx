export default function PendingBills({
    bills,
}) {
    return (
        <div className="bg-white rounded-[30px] border border-gray-100 p-6 h-125 shadow-sm">
            <h2 className="text-[16px] font-semibold">
                Tagihan Tertunda
            </h2>

            <p className="text-gray-500 text-[13px]">
                Menunggu pembayaran
            </p>

            <div className="mt-5 space-y-3 overflow-y-auto h-100 pr-2">
                {bills.map((bill, index) => (
                    <div
                        key={index}
                        className="border border-gray-100 rounded-[20px] p-4 flex justify-between items-center"
                    >
                        <div>
                            <h4 className="font-semibold text-[15px]">
                                {bill.penghuni?.nama_lengkap}
                            </h4>

                            <p className="text-gray-500 text-[13px]">
                                {bill.rumah?.nomor_rumah} · {bill.bulan}/{bill.tahun}
                            </p>
                        </div>

                        <span
                            className={`px-3 py-1.5 rounded-full text-[13px] font-medium ${bill.status === "belum_bayar"
                                ? "bg-red-50 text-red-500 border border-red-200"
                                : "bg-orange-50 text-orange-500 border border-orange-200"
                                }`}
                        >
                            Belum Lunas
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}