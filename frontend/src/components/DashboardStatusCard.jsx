import {
    Clock3,
    Server,
    Database,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardStatusCard() {
    const [time, setTime] =
        useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () =>
            clearInterval(interval);
    }, []);

    const date =
        time.toLocaleDateString(
            "id-ID",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }
        );

    const hour =
        time.toLocaleTimeString(
            "id-ID",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
            }
        );

    return (
        <div className="bg-white border border-slate-200 rounded-[28px] shadow-sm p-5 w-62.5">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-[12px] text-slate-500">
                        {date}
                    </p>

                    <h2 className="text-[19px] font-bold text-slate-900 mt-1">
                        {hour}
                    </h2>
                </div>

                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
                    <Clock3
                        size={20}
                        className="text-blue-600"
                    />
                </div>
            </div>
        </div>
    );
}