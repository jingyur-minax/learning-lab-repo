interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-full p-8 bg-[#5C94FC]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {/* Left side: Text and CTA */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <h1 className="text-6xl font-black text-white nes-text">SOC OPS</h1>
            <p className="text-2xl font-bold text-[#FBD000]">SOCIAL BINGO</p>
          </div>

          {/* Steps list */}
          <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="text-xl font-black text-black mb-4 uppercase">How to Play:</h2>
            <ul className="space-y-3 text-left">
              <li className="flex items-start gap-2">
                <span className="font-black text-[#FC4444] text-xl shrink-0">1.</span>
                <span className="font-bold text-black">Find people who match the prompts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-[#FC4444] text-xl shrink-0">2.</span>
                <span className="font-bold text-black">Tap a square when you find a match</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-black text-[#FC4444] text-xl shrink-0">3.</span>
                <span className="font-bold text-black">Get 5 in a row to win BINGO!</span>
              </li>
            </ul>
          </div>

          {/* CTA Button */}
          <button
            onClick={onStart}
            aria-label="Start Game"
            className="bg-[#FBD000] border-4 border-black text-black font-black text-2xl py-4 px-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-x-[3px] active:translate-y-[3px] uppercase transition-all"
          >
            ▶ START GAME
          </button>
        </div>

        {/* Right side: Mini 5x5 grid preview */}
        <div className="flex items-center justify-center">
          <div className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <div 
              className="grid grid-cols-5 gap-1.5 w-full max-w-sm aspect-square"
              role="presentation"
              aria-label="Example bingo board layout"
            >
              {Array.from({ length: 25 }).map((_, i) => {
                // Define specific marked squares for preview: corners and center
                const markedSquares = [0, 4, 12, 20, 24];
                const isMarked = markedSquares.includes(i);
                const isFreeSpace = i === 12;
                
                return (
                  <div
                    key={i}
                    aria-hidden="true"
                    className={`
                      border-4 border-black flex items-center justify-center font-black text-xs
                      ${isFreeSpace ? 'bg-[#FC4444] text-white' : isMarked ? 'bg-[#00D880]' : 'bg-white'}
                    `}
                  >
                    {isFreeSpace ? '★' : ''}
                  </div>
                );
              })}
            </div>
            <p className="text-center mt-4 font-black text-black text-sm uppercase">5×5 Board Preview</p>
          </div>
        </div>
      </div>
    </div>
  );
}
