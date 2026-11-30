"use client";
import { Compass, Info, Map, Image as ImageIcon, Ticket, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  onMenuClick: (menu: string) => void;
  activeMenu?: string;
};

export default function Navbar({ onMenuClick, activeMenu }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = [
    { name: "Jelajah 360", icon: Compass },
    { name: "Sejarah", icon: Info },
    { name: "Info Wisata", icon: Ticket },
    { name: "Peta & Rute", icon: Map },
    { name: "Galeri", icon: ImageIcon },
  ];

  const handleMenuClick = (name: string) => {
    setIsOpen(false);
    onMenuClick(name);
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-40 bg-gradient-to-b from-[#04100C] via-[#04100C]/80 to-transparent pointer-events-none z-30"></div>

      <nav className="w-full flex justify-between items-center pt-5 sm:pt-6 px-5 sm:px-8 xl:px-12 relative z-50 gap-4">
        <Link href="/" className="shrink-0">
          <div className="flex flex-col cursor-pointer group">
            <h1 className="font-serif font-medium text-xl md:text-2xl xl:text-3xl tracking-widest text-[#FAF3E3] uppercase group-hover:text-white transition-colors">
              Jelajah <span className="text-[#D47A82] font-light group-hover:text-[#F5EBD6] transition-colors">Sejarah</span>
            </h1>
            <p className="text-[8px] sm:text-[9px] tracking-[0.35em] text-[#EADBC0]/70 uppercase mt-1.5 group-hover:text-[#FAF3E3] transition-colors">
              Benteng Fort Willem I
            </p>
          </div>
        </Link>
        
        {/* Desktop / PC Menu - Frosted Glassmorphism Tema Emerald, Maroon & Cream */}
        <ul className="hidden md:flex items-center gap-1.5 lg:gap-2.5 xl:gap-3.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeMenu === item.name;
            return (
              <li key={item.name}>
                <button
                  onClick={() => handleMenuClick(item.name)}
                  className={`group relative flex items-center justify-center gap-1.5 lg:gap-2 px-3.5 h-10 lg:px-4 lg:h-11 xl:px-5 xl:h-11 rounded-xl border backdrop-blur-2xl text-[11px] lg:text-xs xl:text-[13px] tracking-[0.09em] uppercase font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer hover:-translate-y-0.5 ${
                    isActive
                      ? "bg-[#7B1E26]/78 border-[#F5EBD6]/45 text-[#FAF3E3] shadow-[0_8px_24px_rgba(123,30,38,0.42),inset_0_1px_0_rgba(250,243,227,0.28)]"
                      : "bg-[#064E3B]/74 border-[#F5EBD6]/28 hover:bg-[#047857]/80 hover:border-[#F5EBD6]/50 text-[#FAF3E3] shadow-[0_8px_24px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(250,243,227,0.22)]"
                  }`}
                >
                  <Icon
                    className={`relative z-10 w-3.5 h-3.5 lg:w-4 lg:h-4 flex-shrink-0 transition-colors ${
                      isActive ? "text-[#FAF3E3]" : "text-[#D47A82] group-hover:text-[#FAF3E3]"
                    }`}
                  />
                  <span className="relative z-10">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Hamburger Menu Toggle (Mobile & Tablet Kecil) */}
        <button 
          onClick={() => setIsOpen(true)} 
          className="md:hidden text-[#FAF3E3] hover:text-[#D47A82] p-2 z-50 transition-transform active:scale-90 bg-[#061812]/75 border border-[#F5EBD6]/20 rounded-xl backdrop-blur-md"
          aria-label="Buka Menu"
        >
          <Menu size={26} />
        </button>
      </nav>

      {/* Mobile Menu Fullscreen Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-[#05140F] pointer-events-auto flex flex-col overflow-y-auto"
          >
            {/* Header Menu */}
            <div className="flex justify-between items-center px-6 py-6 border-b border-[#0D4735]/60">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-[#9E2A35]"></div>
                <span className="text-[#EADBC0] text-xs font-semibold tracking-widest uppercase">Menu</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-3 border border-[#0D4735] rounded-full text-[#EADBC0] hover:text-[#FAF3E3] hover:border-[#9E2A35] transition-colors"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Nav Items List */}
            <div className="flex-1 px-6 pt-6 flex flex-col">
              {menuItems.map((item) => (
                <button 
                  key={item.name}
                  onClick={() => handleMenuClick(item.name)}
                  className="group text-left py-7 border-b border-[#0D4735]/50 flex items-center justify-between"
                >
                  <span className="font-sans font-black text-4xl sm:text-5xl uppercase tracking-tighter text-[#FAF3E3] group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#9E2A35] opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-4 group-hover:translate-x-0 duration-300"></div>
                </button>
              ))}
            </div>

            {/* Footer Menu Info */}
            <div className="px-6 pb-12 pt-8 flex flex-col gap-8">
              <div>
                <p className="text-[#8AA99B] text-[10px] font-medium tracking-[0.2em] mb-2">(EMAIL)</p>
                <p className="text-[#D47A82] text-sm tracking-wide font-medium">hello@jelajahsejarah.id</p>
              </div>
              
              <div className="flex justify-between max-w-[200px]">
                <div className="flex flex-col gap-3">
                  <p className="text-[#8AA99B] text-[10px] font-medium tracking-[0.2em] mb-1">(SOCIALS)</p>
                  <a href="#" className="text-[#EADBC0] hover:text-white transition-colors text-xs flex items-center gap-1">Instagram <ArrowUpRight size={12} className="text-[#8AA99B]"/></a>
                  <a href="#" className="text-[#EADBC0] hover:text-white transition-colors text-xs flex items-center gap-1">YouTube <ArrowUpRight size={12} className="text-[#8AA99B]"/></a>
                </div>
                <div className="flex flex-col gap-3 justify-end pt-5">
                  <a href="#" className="text-[#EADBC0] hover:text-white transition-colors text-xs flex items-center gap-1">Twitter <ArrowUpRight size={12} className="text-[#8AA99B]"/></a>
                  <a href="#" className="text-[#EADBC0] hover:text-white transition-colors text-xs flex items-center gap-1">LinkedIn <ArrowUpRight size={12} className="text-[#8AA99B]"/></a>
                </div>
              </div>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
