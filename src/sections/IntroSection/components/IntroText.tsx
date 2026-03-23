export const IntroText = () => {
  return (
    <div className="relative caret-transparent pointer-events-none w-full bg-[position:0px_0px]">
      <div className="flex flex-col items-center justify-start w-full px-8 pt-8 pb-12 text-center gap-6">
        <h1 className="text-white text-xl font-semibold caret-transparent break-words pointer-events-auto bg-[position:0px_0px] font-bricolage_grotesque leading-tight">
          Crossroads Soul Revival — Funky, Soulful Christian Rock Music
        </h1>

        {/* About teaser card */}
        <div className="flex flex-col items-center gap-4 pointer-events-auto bg-white/5 border border-blue-900/40 rounded-xl px-6 py-6 w-full max-w-md">
          <img
            src="https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774125654916-0.jpeg"
            alt="Joe Crouch — Crossroads Soul Revival"
            className="w-28 md:w-36 rounded-lg shadow-lg"
          />
          <div className="flex flex-col gap-2 text-center">
            <p className="text-white font-bold font-bricolage_grotesque text-lg">Joe Crouch</p>
            <p className="text-gray-400 text-sm font-arial leading-relaxed">
              Founder · Producer · Songwriter · Guitarist · Bassist
            </p>
            <p className="text-gray-300 text-sm font-arial leading-relaxed mt-1">
              Saved in 1993. Making music that moves you — body and soul.
            </p>
          </div>
          <button
            className="mt-1 px-6 py-2.5 bg-white text-black font-courier_new text-xs tracking-widest uppercase font-bold rounded hover:bg-gray-200 transition-colors pointer-events-auto"
            onClick={() => window.dispatchEvent(new CustomEvent("navigate-about"))}
          >
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
};
