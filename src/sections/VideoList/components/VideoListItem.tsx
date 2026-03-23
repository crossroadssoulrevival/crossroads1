export type VideoListItemProps = {
  videoId: string;
  thumbnailSrc: string;
  duration: string;
  iconSrc: string;
  title: string;
  date: string;
  description: string;
  views: string;
  likes: string;
  comments: string;
};

export const VideoListItem = (props: VideoListItemProps) => {
  return (
    <div className="relative box-border caret-transparent gap-x-2.5 flex shrink-0 h-full min-h-[auto] min-w-[auto] gap-y-2.5 w-full bg-[position:0px_0px]">
      <input
        type="hidden"
        value={props.videoId}
        className="appearance-none text-[13.3333px] bg-transparent box-border caret-transparent hidden p-0 font-helvetica"
      />
      <div className="relative aspect-[2_/_1] bg-zinc-100 box-border caret-transparent h-fit min-h-[auto] min-w-[auto] w-[45%] overflow-hidden bg-[position:0px_0px]">
        <img
          src={props.thumbnailSrc}
          className="aspect-[3_/_2] box-border caret-transparent inline object-cover align-baseline w-full bg-[position:0px_0px]"
        />
        <span className="absolute text-white text-xs bg-neutral-800/80 box-border caret-transparent block leading-[13px] p-0.5 right-1 bottom-1">
          {props.duration}
        </span>
        <img
          src={props.iconSrc}
          alt="Icon"
          className="absolute box-border caret-transparent h-[60px] translate-x-[-50.0%] translate-y-[-50.0%] align-baseline w-[60px] left-2/4 top-2/4"
        />
      </div>
      <div className="box-border caret-transparent min-h-[auto] min-w-[auto] w-[55%] bg-[position:0px_0px]">
        <h4 className="text-white text-sm font-bold box-border caret-transparent leading-[17px] w-full bg-[position:0px_0px]">
          {props.title}
        </h4>
        <div className="text-stone-300 text-sm box-border caret-transparent leading-[17px] w-full bg-[position:0px_0px]">
          {props.date}
        </div>
        <div className="text-white text-[13px] box-border caret-transparent leading-[15px] opacity-80 w-full bg-[position:0px_0px] mt-2.5">
          {props.description}
        </div>
        <div className="items-center box-border caret-transparent gap-x-[3px] flex flex-wrap gap-y-[3px] bg-[position:0px_0px] mt-1.5">
          <span className="text-stone-300 box-border caret-transparent block min-h-[auto] min-w-[auto] text-nowrap bg-[position:0px_0px]">
            {props.views} Views
          </span>
          <span className="text-stone-300 bg-neutral-600 box-border caret-transparent block h-0.5 min-h-[auto] min-w-[auto] w-0.5 rounded-[5px]"></span>
          <span className="text-stone-300 box-border caret-transparent block min-h-[auto] min-w-[auto] text-nowrap bg-[position:0px_0px]">
            {props.likes} Likes
          </span>
          <span className="text-stone-300 bg-neutral-600 box-border caret-transparent block h-0.5 min-h-[auto] min-w-[auto] w-0.5 rounded-[5px]"></span>
          <span className="text-stone-300 box-border caret-transparent block min-h-[auto] min-w-[auto] text-nowrap bg-[position:0px_0px]">
            {props.comments} Comments
          </span>
        </div>
      </div>
    </div>
  );
};
