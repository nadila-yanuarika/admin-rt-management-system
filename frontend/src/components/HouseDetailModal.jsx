import Modal from "./Modal";

export default function HouseDetailModal({
    open,
    onClose,
    house,
}) {
    if (!house) return null;

    const monthNames = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
    ];

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={`Detail ${house.nomor_rumah}`}
        >
            <div className="space-y-7 h-112.5 overflow-y-auto">
                <div>
                    <h3 className="font-semibold mb-3">
                        Informasi Rumah
                    </h3>

                    <div className="space-y-2 text-slate-600">
                        <p>
                            Status :{" "}
                            {house.penghuni_aktif
                                ? "Dihuni"
                                : "Tidak Dihuni"}
                        </p>

                        <p>
                            Penghuni :{" "}
                            {house.penghuni_aktif?.penghuni
                                ?.nama_lengkap || "-"}
                        </p>

                        <p>
                            Sejak :{" "}
                            {house.penghuni_aktif
                                ?.tanggal_masuk || "-"}
                        </p>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">
                        Riwayat Penghuni
                    </h3>

                    <div className="space-y-3">
                        {house.rumah_penghunis?.length ===
                            0 ? (
                            <p className="text-slate-500">
                                Belum ada riwayat.
                            </p>
                        ) : (
                            house.rumah_penghunis?.map(
                                (item) => (
                                    <div
                                        key={item.id}
                                        className="p-4 rounded-2xl bg-slate-50"
                                    >
                                        <p className="font-medium">
                                            {
                                                item.penghuni
                                                    ?.nama_lengkap
                                            }
                                        </p>

                                        <p className="text-sm text-slate-500">
                                            {
                                                item.tanggal_masuk
                                            }
                                            {" - "}
                                            {item.tanggal_keluar ??
                                                "Sekarang"}
                                        </p>
                                    </div>
                                )
                            )
                        )}
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-3">
                        Riwayat Pembayaran
                    </h3>

                    <div className="space-y-3">
                        {house.pembayarans?.length === 0 ? (
                            <p className="text-slate-500">
                                Belum ada pembayaran.
                            </p>
                        ) : (
                            house.pembayarans.map(
                                (item) => (
                                    <div
                                        key={item.id}
                                        className="p-4 rounded-2xl bg-slate-50 flex justify-between items-center"
                                    >
                                        <div>
                                            <p className="font-medium">
                                                {
                                                    monthNames[
                                                    item.bulan - 1
                                                    ]
                                                }{" "}
                                                {item.tahun}
                                            </p>

                                            <p className="text-sm text-slate-500">
                                                Rp{" "}
                                                {Number(
                                                    item.total
                                                ).toLocaleString(
                                                    "id-ID"
                                                )}
                                            </p>
                                        </div>

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${item.status ===
                                                "lunas"
                                                ? "bg-emerald-50 text-emerald-600"
                                                : item.status ===
                                                    "sebagian"
                                                    ? "bg-orange-50 text-orange-600"
                                                    : "bg-red-50 text-red-600"
                                                }`}
                                        >
                                            {item.status === "lunas"
                                                ? "Lunas"
                                                : item.status ===
                                                    "sebagian"
                                                    ? "Sebagian"
                                                    : "Belum Bayar"}
                                        </span>
                                    </div>
                                )
                            )
                        )}
                    </div>
                </div>
            </div>
        </Modal>
    );
}