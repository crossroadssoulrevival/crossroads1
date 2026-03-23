import { HeroSection } from "@/sections/HeroSection";
import { IntroSection } from "@/sections/IntroSection";

export const Main = () => {
  return (
    <main className="relative self-stretch caret-transparent col-end-2 col-start-1 row-end-4 row-start-3 min-h-[auto] w-full left-0">
      <div className="relative caret-transparent h-full overflow-x-clip w-full bg-[position:0px_0px] left-0">
        <div className="caret-transparent grid grid-cols-[1fr] grid-rows-[1fr] h-full bg-[position:0px_0px]">
          <div className="relative self-stretch caret-transparent col-end-1 col-start-1 row-end-1 row-start-1 h-full justify-self-stretch min-h-10 bg-[position:0px_0px] left-0">
            <div className="absolute caret-transparent ml-[calc(50%_-_490px)] w-[980px] bg-[position:0px_0px] inset-0"></div>
            <div className="relative caret-transparent w-full bg-[position:0px_0px]">
              <div className="caret-transparent pointer-events-none bg-[position:0px_0px]">
                <div className="relative caret-transparent w-full bg-[position:0px_0px]">
                  <div className="box-border caret-transparent grid grid-cols-[100%] grid-rows-[repeat(2,min-content)_1fr] w-full bg-[position:0px_0px]">
                    <section className="relative self-start caret-transparent col-end-2 col-start-1 row-end-2 row-start-1 justify-self-start min-h-[auto] pointer-events-auto w-full bg-[position:0px_0px] left-0 p-0 m-0">
                      <div className="absolute caret-transparent h-full [mask-repeat:no-repeat] [mask-size:100%] w-full overflow-hidden bg-[position:0px_0px] left-0 top-0">
                        <div className="absolute bg-black caret-transparent h-full w-full bg-[position:0px_0px] top-0"></div>
                        <div className="caret-transparent h-full bg-[position:0px_0px]"></div>
                      </div>
                      <div className="relative caret-transparent pointer-events-none w-full bg-[position:0px_0px]">
                          <div className="caret-transparent flex flex-col w-full bg-[position:0px_0px]">
                          <IntroSection />
                          <HeroSection />
                        </div>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
