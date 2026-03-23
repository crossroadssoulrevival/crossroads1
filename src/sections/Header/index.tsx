import { useState } from "react";
import { HeaderLogo } from "@/sections/Header/components/HeaderLogo";
import { HeaderNav } from "@/sections/Header/components/HeaderNav";
import { HeaderTitle } from "@/sections/Header/components/HeaderTitle";

const socialLinks = [
  { href: "https://www.youtube.com/@CrossroadsSoulRevival/playlists", label: "Youtube", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_8dcadfa428954b1d919f8499f75aa27a~mv2.png" },
  { href: "https://open.spotify.com/artist/18NhnLl5AApFCgIJAM0H9C?si=VtZVnPKwQSSEJKEzs1JcKg", label: "Spotify", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_ca06178860094ebfabbfcb2cac06e1a9~mv2.png" },
  { href: "https://music.apple.com/us/artist/crossroads-soul-revival/1878596236", label: "Apple Music", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_6dbf0c0e4cbe46a4a008babbf098d93a~mv2.png" },
  { href: "https://soundcloud.com/crossroads-soul-revival", label: "Soundcloud", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_e437245ff4dd4ddd8dfafa877f699745~mv2.png" },
  { href: "https://music.amazon.com/artists/B0GPDGKF8W/crossroads-soul-revival?marketplaceId=ATVPDKIKX0DER&musicTerritory=US&ref=dm_sh_UgZH6N2lhSQV0OgXiDSCD2jBx", label: "Amazon", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_f5e5de55f82c4d58ba47f63eea285cd5~mv2.png" },
  { href: "https://www.tiktok.com/@crossroadssoulrevival", label: "TikTok", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_8e8bb1bfaeb54186ace77d5ab14933ff~mv2.png" },
  { href: "https://www.instagram.com/crossroadssoulrevival", label: "Instagram", src: "https://c.animaapp.com/mn0p51b0O6ZRvg/assets/11062b_9b5a3b3607694630a7253c5fc4ff6476~mv2.png" },
];

const navLinks = [
  { href: "#", label: "Home" },
  { href: "/about", label: "About", about: true },
  { href: "#", label: "Lyrics", lyrics: true },
  { href: "https://open.spotify.com/artist/18NhnLl5AApFCgIJAM0H9C?si=EvB_dotIRIi9ksM-AVK8YQ", label: "Spotify", external: true },
  { href: "https://music.apple.com/us/artist/crossroads-soul-revival/1878596236", label: "Apple", external: true },
  { href: "mailto:crossroadssoulrevival@gmail.com", label: "Contact" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 left-0 w-full z-[51] bg-black border-b border-b-blue-900/50" style={{borderBottomWidth: '1px'}}>
      {/* Main row */}
      <div className="flex items-center w-full px-3 py-2 gap-2 min-w-0">
        <HeaderLogo />
        <HeaderTitle />

        {/* Desktop: nav + social icons */}
        <div className="hidden md:flex items-center ml-auto gap-4">
          <HeaderNav />
          <div className="flex items-center gap-3 flex-shrink-0">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img src={link.src} alt={link.label} className="w-[22px] h-[22px] object-cover" />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile: hamburger */}
        <button
          className="md:hidden ml-auto flex-shrink-0 flex flex-col justify-center items-center gap-1.5 w-9 h-9"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-blue-900/50 px-4 py-4 flex flex-col gap-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              link.about ? (
                <button
                  key={link.label}
                  className="text-left text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase bg-transparent border-0 p-0 cursor-pointer"
                  onClick={() => { window.dispatchEvent(new CustomEvent("navigate-about")); setMenuOpen(false); }}
                >
                  {link.label}
                </button>
              ) : link.label === "Home" ? (
                <button
                  key={link.label}
                  className="text-left text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase bg-transparent border-0 p-0 cursor-pointer"
                  onClick={() => { window.dispatchEvent(new CustomEvent("navigate-home")); setMenuOpen(false); }}
                >
                  {link.label}
                </button>
              ) : link.lyrics ? (
                <button
                  key={link.label}
                  className="text-left text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase bg-transparent border-0 p-0 cursor-pointer"
                  onClick={() => { window.dispatchEvent(new CustomEvent("navigate-lyrics")); setMenuOpen(false); }}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="text-white hover:text-gray-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              )
            ))}
          </nav>
          <div className="flex flex-wrap gap-3 pt-2 border-t border-blue-900/30">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                <img src={link.src} alt={link.label} className="w-7 h-7 object-cover" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
