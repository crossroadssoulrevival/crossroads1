import { useState, useEffect } from "react";
import { Header } from "@/sections/Header";
import { Main } from "@/sections/Main";
import { Footer } from "@/sections/Footer";
import { LyricsPage } from "@/pages/LyricsPage";
import { AboutPage } from "@/pages/AboutPage";

type Page = "home" | "lyrics" | "about";

function getPageFromPath(): Page {
  const p = window.location.pathname;
  if (p.startsWith("/lyrics")) return "lyrics";
  if (p.startsWith("/about")) return "about";
  return "home";
}

export const App = () => {
  const [page, setPage] = useState<Page>(getPageFromPath);

  useEffect(() => {
    const onPopState = () => setPage(getPageFromPath());
    window.addEventListener("popstate", onPopState);

    const homeHandler = () => {
      window.history.pushState(null, "", "/");
      setPage("home");
    };
    const lyricsHandler = () => {
      if (!window.location.pathname.startsWith("/lyrics")) {
        window.history.pushState(null, "", "/lyrics");
      }
      setPage("lyrics");
    };
    const aboutHandler = () => {
      if (!window.location.pathname.startsWith("/about")) {
        window.history.pushState(null, "", "/about");
      }
      setPage("about");
    };

    window.addEventListener("navigate-home", homeHandler);
    window.addEventListener("navigate-lyrics", lyricsHandler);
    window.addEventListener("navigate-about", aboutHandler);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("navigate-home", homeHandler);
      window.removeEventListener("navigate-lyrics", lyricsHandler);
      window.removeEventListener("navigate-about", aboutHandler);
    };
  }, []);

  if (page === "lyrics") return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-1"><LyricsPage /></main>
      <Footer />
    </div>
  );
  if (page === "about") return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-1"><AboutPage /></main>
      <Footer />
    </div>
  );

  return (
    <body className="text-black text-[10px] not-italic normal-nums font-normal accent-auto caret-transparent block h-full tracking-[normal] leading-[normal] list-outside list-disc overflow-x-auto overflow-y-scroll pointer-events-auto text-start indent-[0px] normal-case visible bg-black border-separate font-arial">
      <img
        src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-1.svg"
        alt="Icon"
        className="caret-transparent hidden align-baseline"
      />
      <div className="relative caret-transparent bg-[position:0px_0px]">
        <div className="caret-transparent bg-[position:0px_0px]">
          <div
            role="region"
            aria-label="top of page"
            className="caret-transparent h-0 pointer-events-none text-nowrap overflow-hidden bg-[position:0px_0px]"
          >
            <span className="caret-transparent hidden text-nowrap bg-[position:0px_0px]">
              top of page
            </span>
          </div>
          <div className="caret-transparent bg-[position:0px_0px]">
            <div className="caret-transparent bg-[position:0px_0px]">
              <div className="absolute caret-transparent h-full min-h-[950px] w-full bg-[position:0px_0px] top-0">
                <div className="absolute caret-transparent h-full [mask-repeat:no-repeat] [mask-size:100%] w-full overflow-hidden bg-[position:0px_0px] left-0 top-0">
                  <div className="absolute bg-black caret-transparent h-full w-full bg-[position:0px_0px] top-0"></div>
                  <div className="caret-transparent h-full bg-[position:0px_0px]"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative caret-transparent min-h-full w-full bg-[position:0px_0px] mx-auto top-0">
            <div className="items-start caret-transparent grid grid-cols-[100%] grid-rows-[max-content_max-content_min-content_max-content] w-full bg-[position:0px_0px] left-0">
              <Header />
              <Main />
              <Footer />
            </div>
          </div>
          <div
            role="region"
            aria-label="bottom of page"
            className="caret-transparent h-0 pointer-events-none text-nowrap overflow-hidden bg-[position:0px_0px]"
          >
            <span className="caret-transparent hidden text-nowrap bg-[position:0px_0px]">
              bottom of page
            </span>
          </div>
        </div>
      </div>
      <div className="caret-transparent hidden bg-[position:0px_0px]"></div>
    </body>
  );
};
