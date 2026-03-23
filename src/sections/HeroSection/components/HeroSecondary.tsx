export const HeroSecondary = () => {
  const handleLyrics = () => {
    window.dispatchEvent(new CustomEvent("navigate-lyrics"));
  };

  return (
    <div className="relative w-full min-h-[420px] md:min-h-[560px] flex items-center justify-center overflow-hidden">
      {/* Background image — Powerhouse album art, blurred + darkened */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://wsrv.nl/?url=c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774145237612-0.jpeg&output=webp&q=75')",
          filter: "blur(3px) brightness(0.38)",
          transform: "scale(1.06)",
        }}
      />

      {/* Gradient overlay — deeper darkness at bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 py-16 md:py-24 max-w-3xl mx-auto">
        {/* Eyebrow */}
        <p className="font-courier_new text-blue-400 text-[11px] tracking-[0.18em] uppercase mb-4 select-none whitespace-nowrap">
          Soul · Funk · Gospel · Rock
        </p>

        {/* Band name */}
        <h2 className="font-bricolage_grotesque text-white text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-4 drop-shadow-lg">
          Crossroads<br />Soul Revival
        </h2>

        {/* Tagline */}
        <p className="text-gray-300 text-base md:text-lg max-w-xl leading-relaxed mb-2">
          Music with a message. Four albums of original Soul, Funk, Gospel &amp; Rock — written to stir hearts and point people toward Christ.
        </p>

        {/* Verse */}
        <p className="font-courier_new text-blue-300 text-xs tracking-widest uppercase mb-10 select-none">
          &ldquo;I&#39;m taking the narrow road&rdquo;
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={handleLyrics}
            className="px-7 py-3 bg-blue-600 hover:bg-blue-500 text-white font-courier_new text-sm tracking-widest uppercase rounded transition-colors duration-200 shadow-lg"
          >
            Read Lyrics
          </button>
          <a
            href="https://open.spotify.com/artist/18NhnLl5AApFCgIJAM0H9C?si=VtZVnPKwQSSEJKEzs1JcKg"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 bg-transparent hover:bg-white/10 text-white font-courier_new text-sm tracking-widest uppercase rounded border border-white/40 hover:border-white/70 transition-colors duration-200"
          >
            Listen on Spotify
          </a>
          <a
            href="https://music.apple.com/us/artist/crossroads-soul-revival/1878596236"
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3 bg-transparent hover:bg-white/10 text-white font-courier_new text-sm tracking-widest uppercase rounded border border-white/40 hover:border-white/70 transition-colors duration-200"
          >
            Apple Music
          </a>
        </div>
      </div>
    </div>
  );
};
