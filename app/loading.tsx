export default function Loading() {
  return (
    <div className="fixed inset-0 bg-ink-black z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        {/* Animated logo */}
        <p className="font-montserrat font-black text-2xl tracking-[0.25em] uppercase text-ink-offwhite animate-pulse">
          Grayscale
        </p>
        {/* Progress bar */}
        <div className="w-48 h-[1px] bg-ink-border overflow-hidden">
          <div
            className="h-full bg-gold"
            style={{
              animation: "loadbar 1.4s ease-in-out infinite",
              width: "40%",
            }}
          />
        </div>
      </div>
      <style>{`
        @keyframes loadbar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
}
