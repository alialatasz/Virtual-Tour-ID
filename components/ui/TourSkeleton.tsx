"use client";

export default function TourSkeleton() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#050C09] text-[#FAF3E3] select-none">
      {/* Latar gradasi halus emerald-maroon */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(6, 78, 59, 0.28) 0%, rgba(123, 30, 38, 0.14) 45%, rgba(4, 10, 8, 0.96) 100%)",
        }}
      />

      {/* Skeleton Navbar Atas */}
      <header className="relative z-20 flex items-center justify-between pt-5 sm:pt-6 px-5 sm:px-8 xl:px-12 gap-4">
        <div className="space-y-2 animate-pulse">
          <div className="h-6 sm:h-7 w-44 sm:w-56 rounded-lg bg-[#FAF3E3]/15" />
          <div className="h-2.5 w-28 rounded bg-[#F5EBD6]/10" />
        </div>

        <div className="hidden md:flex items-center gap-2.5 animate-pulse">
          {[126, 108, 128, 124, 96].map((w, idx) => (
            <div
              key={idx}
              style={{ width: w }}
              className={`h-10 rounded-xl border backdrop-blur-xl ${
                idx === 0
                  ? "bg-[#7B1E26]/45 border-[#F5EBD6]/25"
                  : "bg-[#064E3B]/45 border-[#F5EBD6]/15"
              }`}
            />
          ))}
        </div>

        <div className="md:hidden w-10 h-10 rounded-xl bg-[#064E3B]/55 border border-[#F5EBD6]/20 animate-pulse" />
      </header>

      {/* Skeleton Minimap Kiri Atas & Fullscreen Kanan */}
      <div className="relative z-20 flex items-start justify-between px-4 sm:px-8 mt-5 animate-pulse">
        <div className="w-56 sm:w-64 h-16 rounded-xl bg-[#061812]/55 backdrop-blur-2xl border border-[#F5EBD6]/20 p-2 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#064E3B]/50 border border-[#F5EBD6]/20 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-20 rounded bg-[#7B1E26]/60" />
            <div className="h-3.5 w-32 rounded bg-[#FAF3E3]/18" />
          </div>
        </div>

        <div className="w-10 h-10 rounded-xl bg-[#061812]/55 backdrop-blur-xl border border-[#F5EBD6]/20" />
      </div>

      {/* Skeleton NarrationBar Tengah Atas */}
      <div className="relative z-20 mx-auto mt-3 sm:-mt-14 w-[calc(100%-2rem)] max-w-[460px] rounded-2xl bg-[#061812]/55 backdrop-blur-2xl border border-[#F5EBD6]/20 p-3.5 animate-pulse">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-7 h-7 rounded-lg bg-[#7B1E26]/55 border border-[#F5EBD6]/20" />
          <div className="space-y-1.5 flex-1">
            <div className="h-3 w-44 rounded bg-[#FAF3E3]/20" />
            <div className="h-2.5 w-32 rounded bg-[#EADBC0]/12" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-2.5 w-full rounded bg-[#FAF3E3]/12" />
          <div className="h-2.5 w-5/6 rounded bg-[#FAF3E3]/12" />
        </div>
      </div>

      {/* Indikator Muat Tengah */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="px-5 py-3 rounded-full bg-[#061812]/65 backdrop-blur-2xl border border-[#F5EBD6]/25 shadow-xl flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full border-2 border-[#FAF3E3] border-t-[#7B1E26] animate-spin" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#FAF3E3]">
            Memuat Lingkungan 360°...
          </span>
        </div>
      </div>

      {/* Skeleton Carousel Ruangan Bawah */}
      <div className="fixed bottom-4 inset-x-4 sm:inset-x-8 z-20 pointer-events-none animate-pulse">
        <div className="flex items-center justify-between mb-3">
          <div className="h-5 w-40 rounded-md bg-[#FAF3E3]/18" />
          <div className="h-7 w-32 rounded-full bg-[#061812]/55 border border-[#F5EBD6]/20" />
        </div>

        <div className="flex gap-3 sm:gap-5 overflow-hidden pb-2">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="flex-shrink-0 w-60 sm:w-72 rounded-2xl overflow-hidden bg-[#061812]/55 backdrop-blur-2xl border border-[#F5EBD6]/20 shadow-lg"
            >
              <div className="h-28 sm:h-32 bg-[#064E3B]/35 border-b border-[#F5EBD6]/10" />
              <div className="p-3 sm:p-4 space-y-2">
                <div className="h-4 w-3/4 rounded bg-[#FAF3E3]/18" />
                <div className="h-2.5 w-full rounded bg-[#EADBC0]/12" />
                <div className="h-2.5 w-2/3 rounded bg-[#EADBC0]/12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
