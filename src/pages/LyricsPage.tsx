import { useState, useEffect } from 'react';
import { albums as staticAlbums } from '../data/lyrics';

const BASE_URL = 'https://crossroadssoulrevival.com';

function extractVerseRefs(verse: string): string[] {
  // Match patterns like "Mat 7:13", "Jhn 3:16", "1Pe 5:8", "2Co 5:17", "Heb 6:4–6", etc.
  const refs: string[] = [];
  const refRegex = /\b([1-3]?\s?[A-Z][a-z]{1,3})\s(\d+:\d+(?:[–\-]\d+)?)/g;
  let m: RegExpExecArray | null;
  while ((m = refRegex.exec(verse)) !== null) {
    refs.push(m[0].trim());
  }
  return refs;
}

function injectSongSEO(song: SongItem, albumName: string, albumCover: string) {
  const title = `${song.title} Lyrics — Crossroads Soul Revival`;
  const url = `${BASE_URL}/lyrics/${song.id}`;
  const verse = song.bibleVerse || bibleVerses[song.id] || '';
  const verseRefs = extractVerseRefs(verse);
  const verseRefString = verseRefs.join(', ');

  // Description: song description + verse reference if present (keeps under 160 chars total for snippet)
  const baseDesc = song.description.length > 110 ? song.description.slice(0, 110) + '…' : song.description;
  const description = verseRefString
    ? `${baseDesc} — Bible verse: ${verseRefString}`
    : baseDesc;

  // Keywords: song title, verse refs, full verse text words, album, genre
  const verseWords = verse.replace(/\n/g, ' ').replace(/[^a-zA-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const keywords = [
    `${song.title} lyrics`,
    `${song.title} Bible verse`,
    verseRefString,
    verseWords,
    'Crossroads Soul Revival',
    albumName,
    'Christian rock lyrics',
    'Jesus music lyrics',
    'gospel lyrics',
    'Bible verse song',
    'scripture in music',
    'Christian song scripture',
  ].filter(Boolean).join(', ');

  document.title = title;

  const setMeta = (sel: string, attr: string, val: string) => {
    let el = document.querySelector(sel) as HTMLMetaElement | null;
    if (!el) { el = document.createElement('meta'); document.head.appendChild(el); }
    el.setAttribute(attr, val);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[name="keywords"]', 'content', keywords);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:type"]', 'content', 'music.song');
  setMeta('meta[property="og:image"]', 'content', albumCover);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', albumCover);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
  canonical.href = url;

  let ld = document.getElementById('song-ld-json') as HTMLScriptElement | null;
  if (!ld) { ld = document.createElement('script'); ld.id = 'song-ld-json'; ld.type = 'application/ld+json'; document.head.appendChild(ld); }
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    "name": song.title,
    "url": url,
    "description": song.description,
    "disambiguatingDescription": verse || undefined,
    "keywords": verseRefs.length ? verseRefs.concat([song.title, 'Crossroads Soul Revival', albumName, 'Christian rock', 'gospel', 'Bible verse']) : [song.title, 'Crossroads Soul Revival', albumName, 'Christian rock', 'gospel'],
    "image": albumCover,
    "inAlbum": { "@type": "MusicAlbum", "name": albumName },
    "byArtist": { "@type": "MusicGroup", "name": "Crossroads Soul Revival", "url": BASE_URL }
  });

  window.history.replaceState(null, '', `/lyrics/${song.id}`);
}

function resetSEO() {
  document.title = 'Crossroads Soul Revival — Funky, Soulful Christian Rock Music';
  const setMeta = (sel: string, attr: string, val: string) => {
    const el = document.querySelector(sel) as HTMLMetaElement | null;
    if (el) el.setAttribute(attr, val);
  };
  setMeta('meta[name="description"]', 'content', 'Crossroads Soul Revival plays funky, soulful Christian rock music rooted in Jesus, the Bible, and Christianity. Experience worship, praise, and the power of gospel soul.');
  setMeta('meta[name="keywords"]', 'content', 'Crossroads Soul Revival, Christian rock, christian soul, soul music, jesus music, worship music, praise and worship, Jesus, Bible, Christianity, gospel, funk, soulful rock, christian song lyrics');
  setMeta('meta[property="og:title"]', 'content', 'Crossroads Soul Revival — Funky, Soulful Christian Rock Music');
  setMeta('meta[property="og:description"]', 'content', 'Crossroads Soul Revival plays funky, soulful Christian rock music rooted in Jesus, the Bible, and Christianity.');
  setMeta('meta[property="og:url"]', 'content', BASE_URL);
  setMeta('meta[property="og:type"]', 'content', 'website');
  setMeta('meta[property="og:image"]', 'content', 'https://c.animaapp.com/mn0p51b0O6ZRvg/img/uploaded-asset-1774125654916-0.jpeg');
  setMeta('meta[name="twitter:title"]', 'content', 'Crossroads Soul Revival — Funky, Soulful Christian Rock Music');
  setMeta('meta[name="twitter:description"]', 'content', 'Crossroads Soul Revival plays funky, soulful Christian rock music rooted in Jesus, the Bible, and Christianity.');
  const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (canonical) canonical.href = `${BASE_URL}/`;
  const ld = document.getElementById('song-ld-json');
  if (ld) ld.remove();
  window.history.replaceState(null, '', '/lyrics');
}

const bibleVerses: Record<string, string> = {
  'narrow-road': `Mat 7:13 "Enter through the narrow gate. For wide is the gate and broad is the road that leads to destruction, and many enter through it."\n\nMat 7:14 "But small is the gate and narrow the road that leads to life, and only a few find it."`,
  'comin-down-hard': `2Pe 3:3  Above all, you must understand that in the last days scoffers will come, scoffing and following their own evil desires.\n\n2Pe 3:4  They will say, "Where is this 'coming' he promised? Ever since our ancestors died, everything goes on as it has since the beginning of creation."\n\n2Pe 3:5  But they deliberately forget that long ago by God's word the heavens came into being and the earth was formed out of water and by water.\n\n2Pe 3:6  By these waters also the world of that time was deluged and destroyed.\n\n2Pe 3:7  By the same word the present heavens and earth are reserved for fire, being kept for the day of judgment and destruction of the ungodly.`,
  'lets-dance': `Jhn 3:19  This is the verdict: Light has come into the world, but people loved darkness instead of light because their deeds were evil.\n\nJhn 3:20  Everyone who does evil hates the light, and will not come into the light for fear that their deeds will be exposed.`,
  why: `Heb 6:4  It is impossible for those who have once been enlightened, who have tasted the heavenly gift, who have shared in the Holy Spirit,\n\nHeb 6:5  who have tasted the goodness of the word of God and the powers of the coming age\n\nHeb 6:6  and who have fallen away, to be brought back to repentance. To their loss they are crucifying the Son of God all over again and subjecting him to public disgrace.`,
  'sneaky-devil': `1Pe 5:8  Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour.`,
  supernova: `2Pe 3:7  By the same word the present heavens and earth are reserved for fire, being kept for the day of judgment and destruction of the ungodly.`,
  'mighty-saviour': `Mat 6:26  Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?`,
  'movin-on': `2Ti 2:3  Join with me in suffering, like a good soldier of Christ Jesus.\n\n2Ti 2:4  No one serving as a soldier gets entangled in civilian affairs, but rather tries to please his commanding officer.`,
  eternity: `Isa 55:6  Seek the LORD while he may be found; call on him while he is near.`,
  'jesus-jam': `Jhn 3:16  For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.`,
  'charlie-kirk': `Act 6:10  But they could not stand up against the wisdom the Spirit gave him as he spoke.`,
  'meet-the-judge': `Rev 20:12  And I saw the dead, great and small, standing before the throne, and books were opened. Another book was opened, which is the book of life. The dead were judged according to what they had done as recorded in the books.`,
  'give-your-heart': `Isa 61:1  The Spirit of the Sovereign LORD is on me, because the LORD has anointed me to proclaim good news to the poor. He has sent me to bind up the brokenhearted, to proclaim freedom for the captives and release from darkness for the prisoners,`,
  'love-one-another': `Jhn 13:34  "A new command I give you: Love one another. As I have loved you, so you must love one another.\n
Jhn 13:35  By this everyone will know that you are my disciples, if you love one another."`,
  'alive-today': `Col 2:13  When you were dead in your sins and in the uncircumcision of your flesh, God made you alive with Christ. He forgave us all our sins,\n
Col 2:14  having canceled the charge of our legal indebtedness, which stood against us and condemned us; he has taken it away, nailing it to the cross.`,
  'the-odyssey': `Php 4:6  Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.\n
Php 4:7  And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.`,
  'road-to-heaven': `Ezk 37:4  Then he said to me, "Prophesy to these bones and say to them, 'Dry bones, hear the word of the LORD!\n 
Ezk 37:5  This is what the Sovereign LORD says to these bones: I will make breath enter you, and you will come to life.`,
  'you-know-my-name': `Heb 12:1  Therefore, since we are surrounded by such a great cloud of witnesses, let us throw off everything that hinders and the sin that so easily entangles. And let us run with perseverance the race marked out for us,\n
Heb 12:2  fixing our eyes on Jesus, the pioneer and perfecter of faith. For the joy set before him he endured the cross, scorning its shame, and sat down at the right hand of the throne of God.`,
  'when-he-rides-again': `Php 2:9  Therefore God exalted him to the highest place and gave him the name that is above every name,\n
Php 2:10  that at the name of Jesus every knee should bow, in heaven and on earth and under the earth,\n
Php 2:11  and every tongue acknowledge that Jesus Christ is Lord, to the glory of God the Father.`,
  'let-him-love-you': `Mrk 10:14  When Jesus saw this, he was indignant. He said to them, "Let the little children come to me, and do not hinder them, for the kingdom of God belongs to such as these.\n
Mrk 10:15  Truly I tell you, anyone who will not receive the kingdom of God like a little child will never enter it."`,
  'in-your-world': `Eph 5:1  Follow God's example, therefore, as dearly loved children\n
Eph 5:2  and walk in the way of love, just as Christ loved us and gave himself up for us as a fragrant offering and sacrifice to God.`,
  'to-be-your-friend': `Jhn 15:15  I no longer call you servants, because a servant does not know his master's business. Instead, I have called you friends, for everything that I learned from my Father I have made known to you.`,
  'be-where-you-are': `Isa 40:31  but those who hope in the LORD will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint`,
  'youll-see': `Rev 3:20  Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me.`,
  revolution: `Rev 19:11  I saw heaven standing open and there before me was a white horse, whose rider is called Faithful and True. With justice he judges and wages war.\n
Rev 19:12  His eyes are like blazing fire, and on his head are many crowns. He has a name written on him that no one knows but he himself.`,
  'dont-play-the-fool': `Rev 19:15  Coming out of his mouth is a sharp sword with which to strike down the nations. "He will rule them with an iron scepter." He treads the winepress of the fury of the wrath of God Almighty.\n
Rev 19:16  On his robe and on his thigh he has this name written: KING OF KINGS AND LORD OF LORDS`,
  'red-white-blue': `2Ch 7:14  if my people, who are called by my name, will humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven, and I will forgive their sin and will heal their land.`,
  'im-free': `Jhn 8:36  So if the Son sets you free, you will be free indeed.`,
  'on-that-day': `Rev 21:4  'He will wipe every tear from their eyes. There will be no more death' or mourning or crying or pain, for the old order of things has passed away."`,
  'sin-and-soul': `Jhn 8:34  Jesus replied, "Very truly I tell you, everyone who sins is a slave to sin.\n
Jhn 8:35  Now a slave has no permanent place in the family, but a son belongs to it forever.\n
Jhn 8:36  So if the Son sets you free, you will be free indeed.`,
  'this-place-is-now-mine': `Heb 2:14  Since the children have flesh and blood, he too shared in their humanity so that by his death he might break the power of him who holds the power of death—that is, the devil—\n
Heb 2:15  and free those who all their lives were held in slavery by their fear of death.`,
  'jesus-is-gonna': `2Co 5:17  Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!`,
  'jesus-is-your-glue': `1Pe 5:8  Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour.
`,
  'no-more': `Jas 4:7  Submit yourselves, then, to God. Resist the devil, and he will flee from you.`,
  'the-prodigal': `Luk 15:20  So he got up and went to his father. "But while he was still a long way off, his father saw him and was filled with compassion for him; he ran to his son, threw his arms around him and kissed him.`,
  shackles: `Gal 5:1  It is for freedom that Christ has set us free. Stand firm, then, and do not let yourselves be burdened again by a yoke of slavery.`,
  powerhouse: `Act 4:12  Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved."`,
  refuge: `Psa 61:2  From the ends of the earth I call to you, I call as my heart grows faint; lead me to the rock that is higher than I.\n
Psa 61:3  For you have been my refuge, a strong tower against the foe.`,
  'get-away-from-me': `Mat 7:21  "Not everyone who says to me, 'Lord, Lord,' will enter the kingdom of heaven, but only the one who does the will of my Father who is in heaven.\n
Mat 7:22  Many will say to me on that day, 'Lord, Lord, did we not prophesy in your name and in your name drive out demons and in your name perform many miracles?'\n
Mat 7:23  Then I will tell them plainly, 'I never knew you. Away from me, you evildoers!'`,
};

type AlbumWithSongs = {
  id: string;
  name: string;
  coverSrc: string;
  songs: SongItem[];
};

type SongItem = {
  id: string;
  title: string;
  description: string;
  lyrics: string;
  bibleVerse?: string;
  spotifyId?: string;
};

type View = { type: 'list' } | { type: 'song'; album: AlbumWithSongs; song: SongItem };

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function SongSEOEffect({ song, albumName, albumCover }: { song: SongItem; albumName: string; albumCover: string }) {
  useEffect(() => {
    injectSongSEO(song, albumName, albumCover);
    return () => { resetSEO(); };
  }, [song.id, albumName, albumCover]);
  return null;
}

const albums: AlbumWithSongs[] = staticAlbums.map((a) => ({
  id: a.id,
  name: a.name,
  coverSrc: a.coverSrc,
  songs: a.songs.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    lyrics: s.lyrics,
    spotifyId: s.spotifyId,
  })),
}));

export const LyricsPage = () => {
  const [view, setView] = useState<View>(() => {
    // If landed directly on a song URL, start at list so URL still drives SEO via SongSEOEffect
    return { type: 'list' };
  });

  useEffect(() => {
    const handler = () => {
      setView({ type: 'list' });
      resetSEO();
    };
    window.addEventListener('navigate-lyrics', handler);
    return () => window.removeEventListener('navigate-lyrics', handler);
  }, []);

  if (view.type === 'song') {
    const { album, song } = view;
    const verse = song.bibleVerse || bibleVerses[song.id];
    return (
      <div className="relative bg-black text-white">
        <SongSEOEffect song={song} albumName={album.name} albumCover={album.coverSrc} />
        {/* Fixed background album cover */}
        <div
          className="fixed inset-0 bg-center bg-cover bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url(${album.coverSrc})`, opacity: 0.2 }}
        />
        {/* Scrollable content */}
        <div className="relative z-10 px-4 py-10 max-w-3xl mx-auto">
        <button
          onClick={() => { setView({ type: 'list' }); resetSEO(); }}
            className="mb-6 text-yellow-400 hover:text-yellow-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
          >
            ← Back to Lyrics
          </button>
          <p className="text-gray-400 text-xs tracking-widest uppercase mb-1 font-courier_new">{album.name}</p>
          <h1 className="text-3xl font-bold text-white mb-3 font-courier_new">{song.title}</h1>
          <p className="text-gray-300 italic mb-6 text-sm leading-relaxed">{song.description}</p>

          {/* Bible verse box — only shown when verses exist for this song */}
          {verse && (
            <div className="border border-yellow-500 rounded-md px-5 py-4 mb-8 bg-yellow-950/30">
              <p className="text-yellow-400 text-sm font-courier_new leading-relaxed whitespace-pre-line">{verse}</p>
            </div>
          )}

          {song.spotifyId && (
            <div className="mb-8">
              <iframe
                src={`https://open.spotify.com/embed/track/${song.spotifyId}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-xl"
              />
            </div>
          )}

          <hr className="border-gray-700 mb-8" />
          <pre className="text-gray-200 text-sm leading-loose whitespace-pre-wrap font-courier_new">{song.lyrics}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => {
            window.dispatchEvent(new CustomEvent('navigate-home'));
          }}
          className="mb-8 text-yellow-400 hover:text-yellow-300 transition-colors font-courier_new text-sm tracking-widest uppercase"
        >
          ← Home
        </button>
        <h1 className="text-4xl font-bold text-center text-white mb-12 font-courier_new tracking-widest uppercase">
          Lyrics
        </h1>
        <div className="flex flex-col gap-16">
          {albums.map((album) => (
            <div key={album.id} className="flex flex-col md:flex-row gap-8 items-start">
              {/* Album cover */}
              <div className="flex-shrink-0 w-[160px] mx-auto md:mx-0">
                <img
                  src={album.coverSrc}
                  alt={album.name}
                  className="w-[160px] h-[160px] object-cover rounded shadow-lg"
                />
                <p className="text-gray-400 text-xs text-center mt-2 font-courier_new tracking-wide">{album.name}</p>
              </div>
              {/* Song list */}
              <div className="flex-1">
                <ol className="list-decimal list-inside space-y-2">
                  {album.songs.map((song) => (
                    <li key={song.id} className="text-sm">
                      <button
                        onClick={() => setView({ type: 'song', album, song })}
                        className="text-yellow-400 hover:text-yellow-200 transition-colors font-courier_new tracking-wide text-left hover:underline"
                      >
                        {song.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
