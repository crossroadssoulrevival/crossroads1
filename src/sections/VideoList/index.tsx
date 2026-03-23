import { VideoListItem } from "@/sections/VideoList/components/VideoListItem";

export const VideoList = () => {
  return (
    <section className="relative self-start caret-transparent col-end-2 col-start-1 row-end-4 row-start-3 justify-self-start min-h-[auto] pointer-events-auto w-full bg-[position:0px_0px] left-0">
      <div className="absolute caret-transparent h-full [mask-repeat:no-repeat] [mask-size:100%] w-full overflow-hidden bg-[position:0px_0px] left-0 top-0">
        <div className="absolute caret-transparent h-full w-full bg-[position:0px_0px] top-0"></div>
        <div className="caret-transparent h-full bg-[position:0px_0px]"></div>
      </div>
      <div className="relative caret-transparent pointer-events-none w-full bg-[position:0px_0px]">
        <div className="caret-transparent grid grid-cols-[100%] grid-rows-[1fr] w-full bg-[position:0px_0px]">
            <div className="relative self-start caret-transparent flex col-end-2 col-start-1 row-end-2 row-start-1 justify-self-start w-full md:ml-[calc(50%_-_490px)] min-h-[auto] min-w-[auto] pointer-events-auto bg-[position:0px_0px] mt-0 left-0 px-4 md:px-0">
            <div className="caret-transparent block min-h-[533px] min-w-[auto] w-full md:w-[720px]">
              <div className="caret-transparent bg-[position:0px_0px]"></div>
              <div className="caret-transparent w-full z-[1] bg-[position:0px_0px] left-0 top-0">
                <div className="items-center box-border caret-transparent flex flex-col h-full justify-center w-full bg-[position:0px_0px]">
                  <div className="relative bg-black box-border caret-transparent h-fit max-h-full max-w-full min-h-[auto] min-w-[auto] w-full z-[2] overflow-hidden">
                    <div className="absolute bg-transparent box-border caret-transparent hidden w-full z-[4] overflow-hidden bg-[position:0px_0px] p-[15px] left-0 top-0 md:p-5">
                      <div className="box-border caret-transparent w-full bg-[position:0px_0px]">
                        <ul className="items-center box-border caret-transparent flex flex-wrap justify-center list-none w-full bg-[position:0px_0px] pl-0">
                          <li className="box-border caret-transparent block mr-[-11px] bg-[position:0px_0px]">
                            <span className="relative text-sm items-center bg-white/70 box-border caret-transparent flex leading-[15px] text-center bg-[position:0px_0px] px-5 py-3 border-b-white/40 border-b-2">
                              Step 1
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="absolute box-border caret-transparent hidden h-[45px] w-full z-[3] bg-[position:0px_0px] left-0 top-0"></div>
                    <div className="relative box-border caret-transparent flex h-full justify-between max-h-fit w-full overflow-auto bg-[position:0px_0px] md:max-h-full">
                      <div className="relative box-border caret-transparent flex flex-col h-fit justify-between min-h-[auto] min-w-[auto] w-full bg-[position:0px_0px] p-5 md:flex-row md:p-[50px]">
                        <div className="absolute box-border caret-transparent h-full w-full z-[1] bg-[position:0px_0px] left-0 top-0"></div>
                        <div className="bg-no-repeat bg-cover box-border caret-transparent hidden basis-auto max-w-full min-h-[200px] z-[2] bg-center md:basis-[0%] md:min-h-[191px] md:bg-right-top"></div>
                        <div className="relative items-center box-border caret-transparent flex basis-full flex-col max-w-full min-h-[auto] min-w-[auto] z-[1] bg-[position:0px_0px]">
                          <div className="items-stretch bg-transparent box-border caret-transparent gap-x-0 flex flex-wrap h-full max-w-full min-h-[auto] min-w-[auto] gap-y-0 w-full z-[2] bg-[position:0px_0px] pt-[25px] pb-[50px] md:py-0">
                            <div className="box-border caret-transparent basis-full h-fit max-w-full min-h-[auto] min-w-[auto]">
                              <div className="relative bg-white box-border caret-transparent hidden h-[415px]">
                                <img
                                  src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-3.svg"
                                  alt="Icon"
                                  className="absolute box-border caret-transparent h-[50px] align-baseline w-20 left-[44%] top-[40%]"
                                />
                              </div>
                              <div className="relative box-border caret-transparent bg-[position:0px_0px]">
                                <div className="bg-black box-border caret-transparent hidden overflow-auto"></div>
                                <div className="relative bg-black box-border caret-transparent list-none z-[1] overflow-hidden mx-auto">
                                  <div className="relative bg-white box-border caret-transparent hidden h-[300px]">
                                    <img
                                      src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-3.svg"
                                      alt="Icon"
                                      className="absolute box-border caret-transparent h-[50px] align-baseline w-20 left-[44%] top-[40%]"
                                    />
                                  </div>
                                  <div className="relative bg-black caret-transparent gap-x-[15px] flex flex-wrap h-full max-h-[400px] min-w-[stretch] gap-y-[15px] w-fit z-[1] overflow-auto p-[15px]">
                                    <VideoListItem
                                      videoId="R-c_LnnLurM"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault.jpg"
                                      duration="3:35"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Get Away From Me (Lyric Video) by C..."
                                      date="21.03.26"
                                      description="Mat 7:22  Many will say to me on that day, 'Lord, Lord, did we not prophesy..."
                                      views="2"
                                      likes="0"
                                      comments="0"
                                    />
                                    <VideoListItem
                                      videoId="K3TGz7nBsIo"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-1.jpg"
                                      duration="3:58"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Refuge (Lyric Video) by Crossroads ..."
                                      date="21.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="2"
                                      likes="0"
                                      comments="0"
                                    />
                                    <VideoListItem
                                      videoId="aDqGLbYwjaM"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-2.jpg"
                                      duration="4:24"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Powerhouse (Lyric Video) by Crossro..."
                                      date="21.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="8"
                                      likes="0"
                                      comments="0"
                                    />
                                    <VideoListItem
                                      videoId="5mbqT7DTVl0"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-3.jpg"
                                      duration="4:06"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Shackles (Lyric Video) by Crossroad..."
                                      date="13.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="3.4K"
                                      likes="128"
                                      comments="0"
                                    />
                                    <VideoListItem
                                      videoId="mL_oAw5PJlA"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-4.jpg"
                                      duration="3:54"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="The Prodigal (Lyric Video) by Cross..."
                                      date="13.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="2.4K"
                                      likes="144"
                                      comments="2"
                                    />
                                    <VideoListItem
                                      videoId="8zPQVVYoA4A"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-5.jpg"
                                      duration="3:02"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="No More (Lyric Video) by Crossroads..."
                                      date="12.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="13.6K"
                                      likes="453"
                                      comments="0"
                                    />
                                    <VideoListItem
                                      videoId="G1poMXRMLFI"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-6.jpg"
                                      duration="3:24"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Jesus is Your Glue (Lyric Video) by..."
                                      date="12.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="56.7K"
                                      likes="1.9K"
                                      comments="1"
                                    />
                                    <VideoListItem
                                      videoId="KgA3ty99hUo"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-7.jpg"
                                      duration="4:04"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Jesus is Gonna (Lyric Video) by Cro..."
                                      date="12.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="13.3K"
                                      likes="42"
                                      comments="2"
                                    />
                                    <VideoListItem
                                      videoId="3B45brn3AGY"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-8.jpg"
                                      duration="4:40"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="This Place is Now Mine! (Lyric Vide..."
                                      date="11.03.26"
                                      description="This song is about the part of Jesus&#39;s mission that doesn&#39;t get talked abou..."
                                      views="56.1K"
                                      likes="3.2K"
                                      comments="3"
                                    />
                                    <VideoListItem
                                      videoId="lMBvnoP3mUM"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-9.jpg"
                                      duration="4:23"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Sin and Soul (Lyric Video) by Cross..."
                                      date="10.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="71.0K"
                                      likes="4.5K"
                                      comments="7"
                                    />
                                    <VideoListItem
                                      videoId="fM8kH425pGw"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-10.jpg"
                                      duration="4:19"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="I&#39;m Free (Lyric Video) by Crossroad..."
                                      date="09.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="58.9K"
                                      likes="3.6K"
                                      comments="4"
                                    />
                                    <VideoListItem
                                      videoId="fgjhwtykaGM"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-11.jpg"
                                      duration="4:48"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Red, White and Blue (Lyric Video) b..."
                                      date="09.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="40.1K"
                                      likes="2.9K"
                                      comments="3"
                                    />
                                    <VideoListItem
                                      videoId="FDWPCugCrsk"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-12.jpg"
                                      duration="3:07"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="On That Day (Lyric Video) by Crossr..."
                                      date="09.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="80.9K"
                                      likes="3.6K"
                                      comments="2"
                                    />
                                    <VideoListItem
                                      videoId="QPS4OqYMy9w"
                                      thumbnailSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/mqdefault-13.jpg"
                                      duration="3:02"
                                      iconSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-4.svg"
                                      title="Don&#39;t Play the Fool (Lyric Video) b..."
                                      date="09.03.26"
                                      description="If you enjoy the music, please like, subscribe and share.  
It will help mo..."
                                      views="3.4K"
                                      likes="91"
                                      comments="0"
                                    />
                                  </div>
                                  <div className="absolute bg-white/50 shadow-[rgba(0,0,0,0.76)_0px_0px_6px_0px] box-border caret-transparent hidden h-10 w-10 z-[500] rounded-[50%] right-[15px] top-2/4 hover:bg-white/70">
                                    <img
                                      src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-5.svg"
                                      alt="Icon"
                                      className="box-border caret-transparent inline h-6 align-baseline w-6 ml-[7px] mt-2"
                                    />
                                  </div>
                                  <div className="absolute bg-white/50 shadow-[rgba(0,0,0,0.76)_0px_0px_6px_0px] box-border caret-transparent hidden h-10 w-10 z-[500] rounded-[50%] left-[15px] top-2/4 hover:bg-white/70">
                                    <img
                                      src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-6.svg"
                                      alt="Icon"
                                      className="box-border caret-transparent inline h-6 align-baseline w-6 ml-[7px] mt-2"
                                    />
                                  </div>
                                  <div className="absolute bg-red-600/20 box-border caret-transparent hidden h-[35px] text-center w-full z-10 p-[5px] right-0 bottom-0">
                                    <img
                                      src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-7.svg"
                                      alt="Icon"
                                      className="box-border caret-transparent inline h-[30px] align-baseline w-[140px]"
                                    />
                                  </div>
                                </div>
                                <div className="bg-black box-border caret-transparent gap-x-2.5 hidden justify-end gap-y-2.5 p-[5px]">
                                  <button className="text-sm font-bold bg-white caret-transparent hidden leading-5 min-w-fit text-center bg-[position:0px_0px] px-2.5 py-1.5 rounded-lg font-arial">
                                    Prev
                                  </button>
                                  <button className="text-sm font-bold bg-white caret-transparent hidden leading-5 min-w-fit text-center bg-[position:0px_0px] px-2.5 py-1.5 rounded-lg font-arial">
                                    Next
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <span className="absolute bg-white box-border caret-transparent hidden w-fit z-[4] border border-neutral-200 bg-[position:0px_0px] p-[5px] rounded-[15px] border-solid right-[15px] top-[15px] hover:bg-white/60">
                      <img
                        src="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/icon-8.svg"
                        alt="Icon"
                        className="box-border caret-transparent inline h-[15px] align-baseline w-[15px]"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
