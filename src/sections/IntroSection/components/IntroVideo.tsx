export const IntroVideo = () => {
  return (
    <div className="relative w-full caret-transparent bg-black" style={{ paddingBottom: '56.25%' }}>
      <video
        playsInline
        preload="auto"
        muted
        loop
        autoPlay
        src="https://video.wixstatic.com/video/1d7349_3f66883a0aa04b38b111b91bdbad96e4/360p/mp4/file.mp4"
        className="absolute inset-0 w-full h-full object-contain"
      />
    </div>
  );
};
