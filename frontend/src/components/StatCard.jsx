export default function StatCard({
    title,
    value,
    subtitle,
    icon,
}) {
    return (
        <div className="bg-white rounded-[28px] p-7 border border-gray-100 shadow-sm h-40">
            <div className="flex justify-between h-full">
                <div>
                    <p className="text-[13px] uppercase tracking-wide text-gray-500 font-medium">
                        {title}
                    </p>

                    <h2 className="text-[20px] font-bold mt-3 leading-none">
                        {value}
                    </h2>

                    <p className="text-[13px] text-gray-500 mt-3">
                        {subtitle}
                    </p>
                </div>

                <div className="w-13.5 h-13.5 rounded-[18px] bg-slate-100 flex items-center justify-center">
                    {icon}
                </div>
            </div>
        </div>
    );
}