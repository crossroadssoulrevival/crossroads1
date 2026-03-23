export const HeaderNav = () => {
  return (
    <nav aria-label="Site" className="flex items-center ml-auto">
      <div className="flex items-center gap-5 mr-5">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("navigate-home")); }}
          className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase cursor-pointer"
        >
          Home
        </a>
        <a
          href="/about"
          onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("navigate-about")); }}
          className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase cursor-pointer"
        >
          About
        </a>
        <a
          href="/lyrics"
          onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("navigate-lyrics")); }}
          className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase cursor-pointer"
        >
          Lyrics
        </a>
        <a
          href="https://open.spotify.com/artist/18NhnLl5AApFCgIJAM0H9C?si=EvB_dotIRIi9ksM-AVK8YQ"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
        >
          Spotify
        </a>
        <a
          href="https://music.apple.com/us/artist/crossroads-soul-revival/1878596236"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
        >
          Apple
        </a>
      </div>
      <a
        href="mailto:crossroadssoulrevival@gmail.com"
        className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
      >
        Contact
      </a>
    </nav>
  );
};
