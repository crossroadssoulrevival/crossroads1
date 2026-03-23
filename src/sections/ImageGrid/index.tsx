import { ImageCard } from "@/sections/ImageGrid/components/ImageCard";

export const ImageGrid = () => {
  return (
    <section className="relative w-full pointer-events-auto">
      {/* Label */}
      <div className="w-full flex justify-center pb-2">
        <p className="text-white text-sm tracking-wide pointer-events-none select-none">Click on album cover for YouTube Playlist</p>
      </div>
      {/* Albums: vertical column on mobile, horizontal row on desktop */}
      <div className="flex justify-center pb-8">
        <div className="flex flex-col md:flex-row gap-[24px] md:gap-[40px] items-center">
          <ImageCard
            title="CSRLogo copy.JPG"
            imageSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/1d7349_12e1d27a7aea440eb45627021c20084e~mv2-1.jpg"
            playlistUrl="https://youtube.com/playlist?list=PLiUEBwT2bCo-f_MJZKNBqXH-s1Hv-wzcp"
          />
          <ImageCard
            title="Revolution.JPG"
            imageSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/1d7349_4949fd479b8a4beaa1c9c528767542dc~mv2.jpg"
            playlistUrl="https://youtube.com/playlist?list=PLiUEBwT2bCo80xjcJoSdUw8z6eYntkykc"
          />
          <ImageCard
            title="image (1).jpg"
            imageSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/assets/1d7349_9772de82f21d4ee1aefa284824a0f3d9~mv2.jpg"
            playlistUrl="https://youtube.com/playlist?list=PLiUEBwT2bCo8708GUCdvdqUmEJwqVJZoM"
          />
          <ImageCard
            title="Powerhouse"
            imageSrc="https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774145237612-0.jpeg"
            playlistUrl="https://youtube.com/playlist?list=PLiUEBwT2bCo-j0-rU1aV5y1HDm8YJ1s9C&si=456pAOxRPm0joR58"
          />
        </div>
      </div>
    </section>
  );
};
