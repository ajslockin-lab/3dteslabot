import React from "react";

const specsData = [
  { label: "Height", value: "5 ft 8 in" },
  { label: "Weight", value: "160 lbs" },
  { label: "Carry Capacity", value: "45 lbs" },
  { label: "Walk Speed", value: "5 mph" },
  { label: "Actuators", value: "28" },
  { label: "Battery", value: "2.3 kWh" },
];

export function SpecsSection() {
  return (
    <section className="bg-black text-white py-24 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 tracking-tight uppercase text-center">
          Technical Specifications
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16">
          {specsData.map((spec, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="text-4xl md:text-5xl font-light mb-2">{spec.value}</div>
              <div className="text-sm tracking-widest text-neutral-500 uppercase">
                {spec.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
