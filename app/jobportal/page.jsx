"use client";
import { useSearchParams, useRouter } from "next/navigation";
import Sidebar from "../components/Sidebar.jsx";
import { useState } from "react";
import { X } from "lucide-react";
import { ChevronRight } from "lucide-react";

const steps = [
  "Sourcing",
  "Screen Selection",
  "Assessment",
  "Video Interview",
  "Offer",
  "InPerson"
];

export default function JobPortal() {
  const params = useSearchParams();

  const title = params.get("title");
  const description = params.get("description");

  const [activeTab, setActiveTab] = useState("allocation");
  const router = useRouter(); 



    const [openIndex, setOpenIndex] = useState(null);


  const [tabContent, setTabContent] = useState({
    Sourcing: "Content for Sourcing",
    "Screen Selection": "Content for Screen Selection",
    Assessment: "Content for Assessment",
    "Video Interview": "Content for Video Interview",
    Offer: "Content for Offer",
    InPerson: "Content for InPerson",
  });

  const [draggingKey, setDraggingKey] = useState(null);

  const toggleTab = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  const handleDragStart = (key) => {
    setDraggingKey(key);
  };

  const handleDrop = (targetKey) => {
    if (!draggingKey || draggingKey === targetKey) return;

    setTabContent((prev) => {
      const newState = { ...prev };

      
      newState[targetKey] = prev[draggingKey];
      newState[draggingKey] = ""; 

      return newState;
    });

    setDraggingKey(null);
  };


  return (
    <div className="flex min-h-screen">
      <Sidebar title={title} description={description} />

      <div className="w-full h-full flex flex-col">
        <nav className="w-full p-10 flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-700 text-white px-4 py-2 rounded-lg shadow max-w-xs">
            <span className="font-medium truncate whitespace-nowrap overflow-hidden text-ellipsis">
              {title}
            </span>

            <X onClick={()=>router.back()}
              size={16}
              className="cursor-pointer hover:text-red-400 transition"
            />
          </div>
        </nav>

        <section className="bg-gray-100 rounded-xl shadow-lg flex flex-col gap-6 items-start p-6 w-full h-full">
          <div className="w-full h-full flex justify-evenly items-start">
            <button
              className={`p-4 border-b-2 font-bold ${
                activeTab === "allocation"
                  ? "border-blue-700"
                  : "border-transparent"
              }`}
              onClick={() => setActiveTab("allocation")}
            >
              Allocation
            </button>

            <button
              className={`p-4 border-b-2 font-bold ${
                activeTab === "workflow"
                  ? "border-blue-700"
                  : "border-transparent"
              }`}
              onClick={() => setActiveTab("workflow")}
            >
              Workflow
            </button>
          </div>
          <div className="w-full h-[2px] bg-gray-700"></div>
          {activeTab==="allocation" && (<div className="w-full flex flex-col items-center gap-3 p-4">
            <label className="flex items-center gap-3 bg-white shadow-sm p-3 rounded-lg hover:bg-gray-50 cursor-pointer w-64">
              <input type="checkbox" className="h-4 w-4 accent-blue-600" />
              <span className="text-gray-700 font-medium">Team Lead</span>
            </label>

            <label className="flex items-center gap-3 bg-white shadow-sm p-3 rounded-lg hover:bg-gray-50 cursor-pointer w-64">
              <input type="checkbox" className="h-4 w-4 accent-blue-600" />
              <span className="text-gray-700 font-medium">Manager</span>
            </label>

            <label className="flex items-center gap-3 bg-white shadow-sm p-3 rounded-lg hover:bg-gray-50 cursor-pointer w-64">
              <input type="checkbox" className="h-4 w-4 accent-blue-600" />
              <span className="text-gray-700 font-medium">HR</span>
            </label>

            <label className="flex items-center gap-3 bg-white shadow-sm p-3 rounded-lg hover:bg-gray-50 cursor-pointer w-64">
              <input type="checkbox" className="h-4 w-4 accent-blue-600" />
              <span className="text-gray-700 font-medium">Vendor</span>
            </label>
          </div>
          )}
          {
            activeTab==="workflow" && (
    

    <div className="flex h-[420px] border rounded-lg overflow-hidden">
      {steps.map((item, i) => (
        <div
          key={i}
          className="flex transition-all duration-300 border-r bg-white"
          style={{
            width: openIndex === i ? "320px" : "68px"
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(item)}   
        >
          <div
            onClick={() => toggleTab(i)}
            className="flex flex-col items-center cursor-pointer p-2 w-[68px] bg-gray-50 hover:bg-gray-100 select-none"
          >
            <div className="pt-2 pb-1">
              <ChevronRight
                className={`transition-transform duration-300 ${
                  openIndex === i ? "rotate-90 text-blue-600" : "text-gray-500"
                }`}
                size={18}
              />
            </div>

            <div className="flex-1 flex items-center">
              <span className="rotate-90 whitespace-nowrap text-gray-600 font-medium text-sm">
                {item}
              </span>
            </div>
          </div>

          
          {openIndex === i && (
            <div className="p-4 flex-1">
              <div className="flex justify-between items-start">
                <h2 className="text-lg font-semibold mb-2">{item}</h2>
                <button
                  onClick={() => setOpenIndex(null)}
                  className="text-sm text-gray-400 hover:text-gray-600"
                >
                  Close
                </button>
              </div>

             
              <div
                draggable
                onDragStart={() => handleDragStart(item)}
                className="p-3 border rounded-lg bg-gray-100 cursor-grab active:cursor-grabbing"
              >
                {tabContent[item] || "Drop content here"}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>

            )
          }
        </section>
      </div>
    </div>
  );
}
