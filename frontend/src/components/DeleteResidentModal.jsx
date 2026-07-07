import Modal from "./Modal";
import axios from "axios";
import { toast } from "react-toastify";

export default function DeleteResidentModal({
    open,
    onClose,
    resident,
    getResidents,
}) {

    const handleDelete = async () => {
        try {
            await axios.delete(
                `http://127.0.0.1:8000/api/penghunis/${resident.id}`
            );

            toast.success(
                `${resident.nama_lengkap} berhasil dihapus 🗑️`
            );

            getResidents();
            onClose();
        } catch (err) {
            toast.error("Gagal menghapus penghuni");
            console.log(err);
        }
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Hapus Penghuni"
        >
            <p>
                Yakin ingin menghapus penghuni
                <span className="font-semibold">
                    {" "}
                    {resident?.nama_lengkap}
                </span>
                ?
            </p>

            <div className="flex justify-end gap-3 mt-8">
                <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-2xl border border-slate-200"
                >
                    Batal
                </button>

                <button
                    onClick={handleDelete}
                    className="px-5 py-3 rounded-2xl bg-red-600 text-white"
                >
                    Hapus
                </button>
            </div>
        </Modal>
    );
}