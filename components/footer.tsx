import React from "react";

export function Footer() {
  return (
    <footer className="bg-black text-neutral-500 py-12 border-t border-neutral-900 text-sm flex flex-col items-center">
      <div className="flex gap-6 mb-6">
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Tesla © 2026</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Privacy & Legal</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Vehicle Recalls</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Contact</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Careers</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">News</a>
        <a href="#" className="hover:text-white transition-colors uppercase tracking-wider">Locations</a>
      </div>
    </footer>
  );
}
