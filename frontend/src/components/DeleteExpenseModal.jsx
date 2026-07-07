import Modal from "./Modal";
import axios from "axios";

export default function DeleteExpenseModal({
    open,
    onClose,
    expense,
    fetchExpenses,
}) {
    const deleteExpense = async () => {
        try {
            await axios.delete(
                `http://127.0.0.1:8000/api/pengeluarans/${expense.id}`
            );

            fetchExpenses();
            onClose();
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Hapus Pengeluaran"
        >
            <p className="text-slate-500">
                Apakah Anda yakin ingin menghapus
                data pengeluaran ini?
            </p>

            <div className="flex justify-end gap-3 mt-8">
                <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-2xl border border-slate-200"
                >
                    Batal
                </button>

                <button
                    onClick={deleteExpense}
                    className="px-5 py-3 rounded-2xl bg-red-600 text-white"
                >
                    Hapus
                </button>
            </div>
        </Modal>
    );
}