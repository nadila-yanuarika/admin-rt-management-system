import {
    Mail,
    Lock,
    LogIn,
    Home,
    Eye,
    EyeOff,
} from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [showPassword,
        setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const navigate =
        useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const res =
                await axios.post(
                    "http://127.0.0.1:8000/api/login",
                    {
                        email,
                        password,
                    }
                );

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    res.data.user
                )
            );

            navigate("/dashboard");
        } catch (err) {
            alert(
                err.response?.data
                    ?.message ||
                "Login gagal"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-8">
            <div className="w-full max-w-225 h-125 bg-white rounded-[36px] shadow-2xl overflow-hidden grid grid-cols-[360px_1fr]">
                <div className="bg-linear-to-br from-blue-600 to-blue-500 text-white p-10 flex flex-col justify-between">
                    <div>
                        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                            <Home size={32} />
                        </div>

                        <h1 className="text-4xl font-bold mt-8">
                            Admin RT
                        </h1>

                        <p className="mt-4 text-blue-100 leading-7">
                            Sistem administrasi perumahan
                            untuk mengelola penghuni,
                            pembayaran, dan pengeluaran.
                        </p>
                    </div>

                    <div>
                        <div className="border-t border-white/20 pt-6">
                            <p className="text-sm text-blue-100">
                                Sistem Manajemen Perumahan
                            </p>

                            <p className="text-xs text-blue-200 mt-2">
                                © 2026 Admin RT
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-center px-14 py-10">
                    <div className="w-full max-w-95">
                        <h2 className="text-3xl font-bold text-slate-800">
                            Selamat Datang
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Silakan masuk ke akun Anda.
                        </p>

                        <form
                            onSubmit={handleLogin}
                            className="mt-10 space-y-5"
                        >
                            <div>
                                <label className="text-sm font-medium text-slate-700">
                                    Email
                                </label>

                                <div className="relative mt-2">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Masukkan email"
                                        className="w-full h-12 rounded-2xl border border-slate-200 pl-11 pr-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-slate-700">
                                    Password
                                </label>

                                <div className="relative mt-2">
                                    <Lock
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(
                                                e.target.value
                                            )
                                        }
                                        placeholder="Masukkan password"
                                        className="w-full h-12 rounded-2xl border border-slate-200 pl-11 pr-12 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
                            >
                                <LogIn size={18} />

                                {loading
                                    ? "Memproses..."
                                    : "Masuk"}
                            </button>
                        </form>

                        <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                            <p className="text-sm text-slate-600">
                                <span className="font-semibold text-slate-700">
                                    Demo Account :
                                </span>{" "}
                                admin@gmail.com / admin123
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}