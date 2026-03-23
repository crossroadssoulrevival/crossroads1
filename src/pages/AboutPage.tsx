import { useEffect } from "react";

export const AboutPage = () => {
  useEffect(() => {
    document.title = "About | Crossroads Soul Revival";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-black">
      <div className="max-w-3xl mx-auto px-6 py-16 flex flex-col items-center gap-12">

        {/* Hero photos — side by side */}
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="flex flex-row gap-4 md:gap-6 justify-center items-end w-full">
            <img
              src="https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774125654916-0.jpeg"
              alt="Joe Crouch — Crossroads Soul Revival"
              className="w-36 md:w-52 rounded-xl shadow-2xl ring-2 ring-blue-900/60 object-cover"
            />
            <img
              src="https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774231842051-0.jpeg"
              alt="Joe Crouch — early years, guitar"
              className="w-36 md:w-52 rounded-xl shadow-2xl ring-2 ring-blue-900/40 object-cover grayscale"
            />
          </div>
          <h1 className="text-white text-3xl md:text-4xl font-bold font-bricolage_grotesque text-center mt-2">
            Joe Crouch
          </h1>
          <p className="text-blue-300 font-courier_new text-sm tracking-widest uppercase">
            Founder · Producer · Songwriter · Guitarist · Bassist
          </p>
        </div>

        <hr className="w-full border-blue-900/40" />

        {/* 35 years of songwriting */}
        <section className="flex flex-col gap-5 w-full bg-blue-950/20 border border-blue-900/30 rounded-xl px-6 py-6">
          <h2 className="text-white text-2xl font-bold font-bricolage_grotesque">35 Years of Songwriting</h2>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            That second photo tells the whole story — a young man alone with a guitar, completely lost in the music. Joe Crouch has been pouring his soul into songs since the late 1980s, long before Crossroads Soul Revival ever had a name. Decades of solitary late nights, pages of crumpled notebook paper, and guitar strings that wore permanent calluses into his fingertips.
          </p>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Over more than 35 years, every heartache, every season of doubt, every whispered prayer has been forged into chords and lyrics. These aren&#39;t quick, throwaway tunes dashed off in an afternoon. They are the hard-won record of a lifetime spent wrestling honestly with God and growing in His grace — one raw, redemptive song at a time.
          </p>
        </section>

        {/* Origin story */}
        <section className="flex flex-col gap-5 w-full">
          <h2 className="text-white text-2xl font-bold font-bricolage_grotesque">The Story</h2>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Crossroads Soul Revival springs from one pivotal, life-altering moment. In 1993, Joe Crouch was hurtling down the fast lane of rock-and-roll hedonism — a path of excess that promised everything and delivered destruction — when Jesus Christ dramatically intervened and saved him. That divine collision — the literal crossroads between ruin and redemption — became the defining fork in his road. Every note, every lyric since has been part of the revival that followed.
          </p>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Joe has recorded these songs himself across the years, pouring his heart into every layer as songwriter, producer, guitarist, and bassist. Recent breakthroughs in AI-assisted production breathed fresh life into the tracks, enriching the arrangements while preserving the raw, personal authenticity that makes them unmistakably his. He&#39;s thrilled to watch God harness these modern tools to carry the Gospel message farther and deeper than ever before.
          </p>
        </section>

        {/* The music */}
        <section className="flex flex-col gap-5 w-full">
          <h2 className="text-white text-2xl font-bold font-bricolage_grotesque">The Music</h2>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Crossroads Soul Revival fuses gritty funky rhythms, raw rock drive, and deep soul grooves with an unapologetic, life-changing Gospel message. Soul. Funk. Gospel. Rock. No genre box can contain it — and that&#39;s exactly the intention. This music is designed to get your body moving and your spirit stirred, all in the same breath.
          </p>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Joe writes straight from lived truth: real struggles with addiction, real battles fought in the spirit realm and real freedom found only in Jesus Christ. These aren&#39;t polished sermons set to a beat — they&#39;re honest testimonies delivered from lived experiences and heartfelt passion. The mission is simple yet urgent: to inspire, encourage, and ignite a hunger in listeners to pursue Jesus and experience the genuine freedom and salvation that only He can offer.
          </p>
        </section>

        {/* Mission */}
        <section className="flex flex-col gap-5 w-full bg-blue-950/30 border border-blue-900/40 rounded-xl px-6 py-6">
          <h2 className="text-white text-2xl font-bold font-bricolage_grotesque">The Mission</h2>
          <p className="text-gray-200 text-base font-arial leading-relaxed italic">
            &quot;Use music to inspire, encourage and motivate people to seek Jesus and learn what freedom is all about.&quot;
          </p>
          <p className="text-gray-200 text-base font-arial leading-relaxed">
            Every album, every lyric, every groove is in service of that mission. The gospel isn&#39;t the backdrop — it&#39;s the whole point.
          </p>
        </section>

        {/* CTA row */}
        <div className="flex flex-wrap gap-4 justify-center w-full pt-2">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("navigate-lyrics"))}
            className="px-6 py-3 bg-white text-black font-courier_new text-sm tracking-widest uppercase font-bold rounded hover:bg-gray-200 transition-colors"
          >
            Read The Lyrics
          </button>
          <a
            href="https://open.spotify.com/artist/18NhnLl5AApFCgIJAM0H9C?si=EvB_dotIRIi9ksM-AVK8YQ"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white text-white font-courier_new text-sm tracking-widest uppercase rounded hover:bg-white hover:text-black transition-colors"
          >
            Listen on Spotify
          </a>
          <a
            href="mailto:crossroadssoulrevival@gmail.com"
            className="px-6 py-3 border border-blue-400 text-blue-300 font-courier_new text-sm tracking-widest uppercase rounded hover:bg-blue-900/40 transition-colors"
          >
            Get in Touch
          </a>
        </div>

      </div>
    </div>
  );
};
