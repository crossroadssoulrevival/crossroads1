export type ImageCardProps = {
  title: string;
  imageSrc: string;
  playlistUrl?: string;
};

export const ImageCard = (props: ImageCardProps) => {
  const inner = (
    <div className="box-border caret-transparent h-full w-full overflow-hidden transition-opacity duration-200 hover:opacity-80">
      <img
        src={props.imageSrc}
        alt={props.title}
        className="h-full w-full object-cover block"
      />
    </div>
  );

  return (
    <div
      title={props.title}
      className="h-[140px] w-[140px] md:h-[200px] md:w-[200px] flex-shrink-0 pointer-events-auto"
    >
      {props.playlistUrl ? (
        <a href={props.playlistUrl} target="_blank" rel="noopener noreferrer" className="block h-full w-full cursor-pointer">
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  );
};
