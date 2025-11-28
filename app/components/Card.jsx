export default function Card({ title, description }) {
    return (
        <div className="max-w-80 bg-white rounded-xl p-6 shadow-lg flex flex-col gap-4 hover:shadow-xl transition-shadow">
            
            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-800">
                {title}
            </h2>

            {/* Separator Line */}
            <div className="w-full h-[2px] bg-gray-200"></div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
                {description}
            </p>
        </div>
    );
}
