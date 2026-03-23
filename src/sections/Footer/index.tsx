import { FooterSocialIcons } from "@/sections/Footer/components/FooterSocialIcons";
import { FooterCopyright } from "@/sections/Footer/components/FooterCopyright";

export const Footer = () => {
  return (
    <footer className="relative caret-transparent col-end-2 col-start-1 row-end-5 row-start-4 min-h-[auto] w-full bg-[position:0px_0px] left-0">
      <div className="absolute caret-transparent w-full bg-[position:0px_0px] inset-0">
        <div className="absolute bg-black caret-transparent bg-[position:0px_0px] inset-0"></div>
      </div>
      <div className="relative caret-transparent w-full bg-[position:0px_0px]">
        <div className="relative caret-transparent w-full bg-[position:0px_0px]">
          <div className="relative caret-transparent pointer-events-none w-full bg-[position:0px_0px]">
            <div className="caret-transparent flex flex-col items-center w-full bg-[position:0px_0px]">
              <FooterSocialIcons />
              <FooterCopyright />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
