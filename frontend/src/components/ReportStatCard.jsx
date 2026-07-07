export default function ReportStatCard({
    title,
    value,
    icon,
    iconBg,
}) {
    return (
        <div className="relative bg-white border border-slate-200 rounded-4xl px-7 py-7 shadow-sm h-37.5">
            <div
                className={`absolute top-7 right-7 w-14 h-14 rounded-[20px] flex items-center justify-center ${iconBg}`}
            >
                {icon}
            </div>

            <div className="flex flex-col justify-between h-full">
                <p className="text-[13px] uppercase tracking-[1px] font-semibold text-slate-500 leading-7 pr-20">
                    {title}
                </p>

                <h2 className="text-[22px] font-bold text-slate-900 leading-none">
                    {value}
                </h2>
            </div>
        </div>
    );
}