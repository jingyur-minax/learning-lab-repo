interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="crt-screen flex flex-col items-center justify-center min-h-full p-6 relative">
      <div className="relative z-10 text-center max-w-md w-full flicker-stepped">
        {/* Title Section */}
        <div className="mb-12">
          <h1 className="pixel-text glow-green text-5xl font-bold mb-3 tracking-wider">
            SOC OPS
          </h1>
          <p className="pixel-text text-[#00cc33] text-xl tracking-widest">
            [SOCIAL BINGO]
          </p>
        </div>

        {/* Insert Coin Panel */}
        <div className="border-4 border-[#00ff41] bg-black/80 p-8 mb-10 relative">
          <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#00ff41]/30"></div>
          
          <div className="relative z-10">
            <div className="pixel-text glow-green text-3xl font-bold mb-6 tracking-widest blink-stepped">
              INSERT COIN
            </div>
            
            {/* Compact Rules */}
            <div className="pixel-text text-[#00cc33] text-sm text-left space-y-2 mb-8 tracking-wide">
              <div>&gt; FIND MATCHES</div>
              <div>&gt; TAP SQUARES</div>
              <div>&gt; GET 5 IN ROW</div>
            </div>

            {/* Start Button */}
            <button
              onClick={onStart}
              className="pixel-text w-full border-2 border-[#00ff41] bg-transparent text-[#00ff41] font-bold py-3 px-6 text-lg tracking-widest hover:bg-[#00ff41]/20 active:bg-[#00ff41]/40"
              style={{ transition: 'none' }}
            >
              [ PRESS START ]
            </button>
          </div>
        </div>

        {/* Credit Display */}
        <div className="pixel-text text-[#00cc33] text-xs tracking-wider">
          CREDITS: UNLIMITED
        </div>
      </div>
    </div>
  );
}
