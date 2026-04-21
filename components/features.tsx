import React from "react";
import { BrainCircuit, Hand, BatteryCharging } from "lucide-react";

export function FeaturesSection() {
  return (
    <section className="bg-[#111] text-white py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          <div className="flex flex-col items-start">
            <BrainCircuit className="w-12 h-12 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">Tesla AI Integration</h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              Powered by the same neural networks that drive Tesla vehicles. Optimus learns and adapts to its environment using pure vision and a centralized AI brain.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <Hand className="w-12 h-12 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">Human-like Hands</h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              Equipped with 11 degrees of freedom and tactile sensors in each fingertip, Optimus can use everyday tools and handle fragile objects with precision.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <BatteryCharging className="w-12 h-12 text-white mb-6" />
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-wide">All-Day Autonomy</h3>
            <p className="text-neutral-400 font-light leading-relaxed">
              A custom 2.3 kWh battery pack integrated into the torso provides enough energy for a full day of work, managed by advanced power electronics.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
