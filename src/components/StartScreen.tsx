interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 bg-black">
      <div className="text-center max-w-4xl w-full">
        {/* Marquee-style Hero with Pixel Logo */}
        <div className="mb-8 border-4 border-accent bg-accent-light p-8" style={{ boxShadow: '8px 8px 0 0 rgba(0,0,0,0.8)' }}>
          <div className="text-6xl md:text-8xl mb-4" style={{ fontFamily: 'var(--font-pixel)' }}>
            🎮
          </div>
          <h1 className="text-3xl md:text-5xl text-white mb-4" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.5' }}>
            SOC OPS
          </h1>
          <p className="text-lg md:text-2xl text-white blink" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.8' }}>
            ▶ SOCIAL BINGO ◀
          </p>
        </div>

        {/* Three Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 */}
          <div className="border-4 border-white bg-marked p-6" style={{ boxShadow: '6px 6px 0 0 black' }}>
            <div className="text-4xl mb-3">👥</div>
            <h2 className="text-sm mb-2 text-black" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.8' }}>
              FIND MATCHES
            </h2>
            <p className="text-xs text-black" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.6' }}>
              Meet people who match the prompts
            </p>
          </div>

          {/* Card 2 */}
          <div className="border-4 border-white bg-bingo p-6" style={{ boxShadow: '6px 6px 0 0 black' }}>
            <div className="text-4xl mb-3">📱</div>
            <h2 className="text-sm mb-2 text-black" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.8' }}>
              TAP TO MARK
            </h2>
            <p className="text-xs text-black" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.6' }}>
              Tap squares when you find a match
            </p>
          </div>

          {/* Card 3 */}
          <div className="border-4 border-white bg-accent p-6" style={{ boxShadow: '6px 6px 0 0 black' }}>
            <div className="text-4xl mb-3">🏆</div>
            <h2 className="text-sm mb-2 text-white" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.8' }}>
              GET 5 IN A ROW
            </h2>
            <p className="text-xs text-white" style={{ fontFamily: 'var(--font-pixel)', lineHeight: '1.6' }}>
              Complete a line to win BINGO!
            </p>
          </div>
        </div>

        {/* Prominent START GAME CTA */}
        <button
          onClick={onStart}
          className="w-full md:w-auto px-16 py-6 border-4 border-white bg-marked-border text-white text-xl hover:bg-marked active:translate-x-1 active:translate-y-1"
          style={{ 
            fontFamily: 'var(--font-pixel)',
            boxShadow: '8px 8px 0 0 black',
            transition: 'all 0.1s',
          }}
        >
          ★ START GAME ★
        </button>
      </div>
    </div>
  );
}
