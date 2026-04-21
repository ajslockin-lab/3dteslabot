'use client'

import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { ArrowRight } from "lucide-react";
 
export function HeroSection() {
  return (
    <div className="w-full h-screen bg-black relative overflow-hidden flex items-center justify-center">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="absolute inset-0 w-full h-full">
        <SplineScene 
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full opacity-60"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto h-full pb-20">
        <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-6 uppercase">
          Optimus
        </h1>
        <p className="text-lg md:text-2xl text-neutral-400 max-w-2xl font-light mb-10">
          A general purpose, bi-pedal, autonomous humanoid robot capable of performing unsafe, repetitive or boring tasks.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button className="px-8 py-3 bg-white text-black font-medium uppercase tracking-wider text-sm hover:bg-neutral-200 transition-colors w-full sm:w-auto">
            Order Now
          </button>
          <button className="px-8 py-3 bg-transparent border border-white text-white font-medium uppercase tracking-wider text-sm hover:bg-white/10 transition-colors w-full sm:w-auto flex items-center justify-center gap-2">
            Learn More <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent"></div>
      </div>
    </div>
  )
}
