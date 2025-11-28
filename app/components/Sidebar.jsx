
import Image from "next/image";
export default function Sidebar({ title, description }) {
  return (
    <div className="max-w-64 min-h-screen bg-gray-700 text-white flex flex-col p-8 shadow-lg">
      
        <div className="mb-10">
        <Image
          src="/talsy_logo.png"
          alt="Talsy Logo"
          className="h-12 object-contain"
          width={200}
          height={200}
        />
      </div>


      <h1 className=" mb-10 text-2xl font-bold ">
        {title}
      </h1>

      <div className="w-full h-px bg-gray-500 mb-6"></div>

      <p className="text-sm leading-relaxed">
        {description}
      </p>

    </div>

  );
}
