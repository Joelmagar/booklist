import { useState } from "react";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import heroImage from "@/assets/download.jpeg";
import { BookCard } from "@/components/ui/BookCard";

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  cover: string;
  description: string;
  content: string[];
  year: number;
  pages: number;
}

export const books: Book[] = [
  {
    id: "1",
    title: "The Art of Solitude",
    author: "Eleanor Vance",
    genre: "Literary Fiction",
    cover:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=450&fit=crop",
    description:
      "A profound meditation on the beauty found in quiet moments, exploring the inner landscapes of a woman who retreats from society to discover herself.",
    year: 2021,
    pages: 284,
    content: [
      "Chapter 1: The Departure\n\nThe morning Eleanor left, the sky was the color of old parchment. She had packed only what mattered — three books, a leather journal, and the memory of a city she could no longer call home.\n\nThe cottage stood at the edge of the moor, its stone walls weathered by decades of wind and rain. Inside, silence greeted her like an old friend. She set her bag down on the worn oak table and breathed.\n\nFor the first time in years, the air didn't taste of obligation.\n\nShe unpacked slowly, placing each book on the shelf above the fireplace. The journal she kept close, knowing the words would come when they were ready. Outside, the moor stretched endlessly, a canvas of heather and memory.",
      "Chapter 2: The Settling\n\nDays passed like water over stone — slowly, inevitably. Eleanor discovered rhythms she had forgotten: the way morning light crept across the floor, how rain against the windows could sound like applause.\n\nShe began writing on the third day. Not the sharp, purposeful prose of her former career, but something gentler. Observations. The way fog clung to the hillside. The particular silence that followed birdsong.\n\nThe village was a mile's walk through bracken and wildflower. She went on Wednesdays for bread and conversation — both in small, sustaining portions.\n\n'You're the one in the Harrow cottage?' the baker asked, his flour-dusted hands shaping loaves with practiced grace.\n\n'I am,' Eleanor said, and nothing more was needed.",
      "Chapter 3: The Garden\n\nSpring arrived without announcement. One morning the crocuses appeared, purple and gold, pushing through earth that had seemed permanently frozen. Eleanor knelt beside them, marveling at their audacity.\n\nShe decided to tend the garden. The previous tenant had left tools in the shed — a spade with a smooth wooden handle, pruning shears that still held their edge. She worked through the morning, turning soil, pulling weeds that had claimed dominion.\n\nBy afternoon her hands were raw and her back ached, but something had loosened inside her chest. The garden was small, no bigger than her former office, but it contained multitudes. Each turned stone revealed beetles and worms, the secret machinery of growth.",
    ],
  },
  {
    id: "2",
    title: "Midnight Equations",
    author: "Dr. James Harlow",
    genre: "Science Fiction",
    cover:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=450&fit=crop",
    description:
      "When a mathematician discovers equations that bend reality, she must choose between knowledge and the fabric of existence itself.",
    year: 2023,
    pages: 342,
    content: [
      "Chapter 1: The Variable\n\nThe equation appeared at 3:47 AM, scrawled in Dr. Sato's own handwriting across six pages of her notebook. She had no memory of writing it.\n\nThe mathematics were unlike anything she had seen — not merely complex, but operating in dimensions her training told her shouldn't exist. Yet the logic was flawless, each step flowing into the next with an elegance that made her breath catch.\n\nShe set down her coffee, now cold, and traced the symbols with her finger. Where had this come from? The subconscious was a powerful engine, she knew, but this felt different. This felt received.\n\nOutside her office window, the MIT campus was dark and still. She was alone with the equation, and the equation was watching her back.",
      "Chapter 2: The Proof\n\nIt took three weeks to verify what she already knew in her bones: the equation worked. Not theoretically, not approximately, but precisely and completely. It described a mechanism for altering the fundamental constants of physics.\n\nDr. Sato told no one.\n\nShe ran the simulations privately, using her personal server, encrypting everything twice. The results were consistent. Plug in different values and reality would reshape itself — subtly at small scales, catastrophically at large ones.\n\nThe weight of this knowledge sat on her chest like a stone. She had always believed that truth was inherently good, that understanding was the highest calling. Now she wasn't sure.",
      "Chapter 3: The Test\n\nThe first experiment was small. A glass of water on her desk. She applied the equation at the molecular level, adjusting a single constant by a fraction so small it shouldn't have been measurable.\n\nThe water froze. Not gradually, not from the surface down, but instantaneously and completely, as if it had never been liquid at all. The glass cracked from the expansion, a sharp sound in the quiet office.\n\nDr. Sato stared at the ice, her hands trembling. It had worked. The equation had reached into the fundamental nature of matter and changed the rules. She picked up a shard of ice and held it to the light. It was beautiful and terrifying in equal measure.",
    ],
  },
  {
    id: "3",
    title: "The Copper Garden",
    author: "Amara Okafor",
    genre: "Magical Realism",
    cover:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=450&fit=crop",
    description:
      "In a West African village where plants grow from memories, a young botanist uncovers the roots of her grandmother's forgotten magic.",
    year: 2022,
    pages: 256,
    content: [
      "Chapter 1: Seeds of Memory\n\nThe first flower bloomed from Grandmama's tears.\n\nAdaeze was seven when she saw it happen. Her grandmother was sitting on the porch of their compound in Nnewi, weeping quietly for reasons a child couldn't fathom. Where each tear struck the red earth, a copper-colored bud pushed upward, unfurling petals that caught the evening light like hammered metal.\n\n'Don't be frightened,' Grandmama said, though Adaeze wasn't frightened at all. She was enchanted.\n\nBy morning, the flowers had grown into a small bush with leaves that chimed in the breeze. The neighbors walked past without noticing, which confused Adaeze until Grandmama explained: 'Only those who carry the gift can see what the gift creates.'",
      "Chapter 2: The Inheritance\n\nTwenty years and a PhD later, Adaeze returned to Nnewi. The compound had shrunk in the way childhood places always do, but the copper garden had grown. It now covered the entire back wall, a living tapestry of metallic blooms that sang different notes depending on the time of day.\n\nGrandmama was smaller too, bent by years but sharp-eyed as ever. She greeted Adaeze with a look that said: I've been waiting.\n\n'Your studies,' Grandmama said, pouring palm wine into clay cups. 'They taught you about plants.'\n\n'Botany. Yes.'\n\n'Good. Now I will teach you about the other kind of growing.'",
    ],
  },
  {
    id: "4",
    title: "Letters Never Sent",
    author: "Marcus Webb",
    genre: "Historical Fiction",
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=450&fit=crop",
    description:
      "A collection of unsent letters between two World War II soldiers reveals a love story that transcended the boundaries of their era.",
    year: 2020,
    pages: 198,
    content: [
      "Letter 1 — September 12, 1943\n\nDear Thomas,\n\nI am writing this letter that I will never send, which makes it the most honest thing I've ever written. The irony is not lost on me.\n\nWe shipped out from Southampton this morning. The Channel was grey and endless, and I stood at the rail thinking of your hands. How you held the cigarette between your second and third fingers, not the first and second like everyone else. How you turned the pages of books from the bottom corner.\n\nThe others talk about their sweethearts back home. I nod and say nothing. What would I say? That my sweetheart stood beside me in the trenches at training, close enough that I could smell soap and tobacco on his skin?\n\nI will keep these letters in my breast pocket, over my heart. If a bullet finds me, let it pass through these words first.\n\nYours, in the only way I can be,\nWilliam",
      "Letter 2 — September 15, 1943\n\nDear William,\n\nYou don't know I'm writing this, just as I don't know if you think of me at all. Perhaps I've imagined everything — the way your eyes held mine a beat too long at mess, the brush of your shoulder against mine that felt deliberate.\n\nWe are stationed near a village whose name I cannot write. The locals bring us bread and suspicious looks in equal measure. There is an orchard behind our billet, apple trees heavy with fruit that no one picks. I think of you when I see them — abundance going to waste for want of someone brave enough to reach.\n\nI pressed a leaf into this page. It's from the oldest tree in the orchard. I'm told it survived the last war. I find hope in that, in the idea that living things can endure what we do to the world around them.\n\nWith everything I cannot say aloud,\nThomas",
    ],
  },
  {
    id: "5",
    title: "The Lighthouse Keeper's Daughter",
    author: "Sienna Marlowe",
    genre: "Mystery",
    cover:
      "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300&h=450&fit=crop",
    description:
      "When the lighthouse keeper vanishes during a storm, his daughter must navigate treacherous secrets buried in their coastal town.",
    year: 2023,
    pages: 310,
    content: [
      "Chapter 1: The Storm\n\nThe light went out at midnight.\n\nCora Blackwood woke to darkness and the sound of the sea trying to break down the door. The lighthouse beam, which had swept across her bedroom wall every eleven seconds for all twenty-six years of her life, was gone.\n\nShe pulled on boots and a slicker, fighting the wind down the spiral stairs. Rain drove sideways, sharp as gravel. The lamp room was empty. The great Fresnel lens sat dark and still, its prisms catching nothing.\n\nHer father was gone.\n\nHis coat hung on its hook. His boots stood by the door. His logbook lay open on the desk, the last entry written in his careful hand: 'November 3. Barometer falling. Ships warned. God help us all.'\n\nBut Robert Blackwood himself had vanished, as completely as the light.",
      "Chapter 2: The Morning After\n\nDawn revealed the storm's work. The harbor was a chaos of displaced boats and tangled rope. The main street of Cairnhaven was strewn with seaweed and debris, as if the ocean had reached in and rearranged the town to its liking.\n\nCora called the coast guard, then the police, then everyone she could think of. The responses were variations on a theme: the storm, the storm, wait for the storm to pass.\n\nBut the storm had passed, and her father had not returned.\n\nShe searched the lighthouse from base to lamp room, finding nothing unusual except a single detail that lodged in her mind like a splinter: the logbook. Her father had written 'God help us all.' Robert Blackwood was not a man who invoked God. He believed in tides, mechanics, and the reliability of routine.",
    ],
  },
  {
    id: "6",
    title: "Bread and Belonging",
    author: "Yuki Tanaka",
    genre: "Contemporary Fiction",
    cover:
      "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=300&h=450&fit=crop",
    description:
      "A Japanese-American baker opens a shop in rural Vermont, where sourdough becomes the bridge between cultures, generations, and loneliness.",
    year: 2024,
    pages: 228,
    content: [
      "Chapter 1: The Starter\n\nThe sourdough starter had survived three moves, one divorce, and a particularly cold Vermont winter. Kenji considered it the most resilient member of his family.\n\nHe fed it every morning at five, before the sun cleared the mountains and while the bakery was still dark except for the oven's glow. Flour, water, patience. The starter bubbled and breathed, alive in the way only fermentation can be — a slow, purposeful becoming.\n\nThe shop was called 'Kome' — the Japanese word for rice, which amused him because he sold no rice at all. But the name was a bridge between the person he had been and the person he was becoming, and that felt right.\n\nVermont had not been the plan. The plan had been Portland, or maybe San Francisco. But plans, like dough, had a way of rising in unexpected directions.",
      "Chapter 2: First Customers\n\nThe town of Millbrook had 847 residents and one traffic light, which had been broken since October and which nobody seemed inclined to fix. Kenji's bakery occupied the former hardware store on Main Street, between the post office and a shop that sold taxidermied animals to tourists.\n\n'You're the bread fellow,' said his first customer, a woman of about seventy with white hair and an expression that suggested she had opinions.\n\n'I am.'\n\n'Japanese bread?'\n\n'Sourdough, mostly. Some Japanese pastries. Melon pan. Anpan.'\n\nShe examined the display case with the intensity of a jeweler appraising diamonds. 'I'll take a loaf of the sourdough and one of those round things with the pattern on top.'\n\n'Melon pan.'\n\n'If you say so.'",
    ],
  },
];
export const genres = [...new Set(books.map((b) => b.genre))];

const Home = () => {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const filtered = books.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = !selectedGenre || b?.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  console.log(books);
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex items-center justify-center overflow-hidden py-24 md:py-36">
        <img
          src={heroImage}
          alt="Library hero"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
            Discover Your Next
            <br />
            Great Read
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 font-body">
            Browse our curated collection and start reading instantly.
          </p>
          <div className="relative mt-8 mx-auto max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-background/95 backdrop-blur border-0 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="container mx-auto px-4 py-12">
        {/* Genre filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedGenre(null)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              !selectedGenre
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedGenre === genre
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            No books found matching your search.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered?.map((book) => (
              <BookCard key={book?.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
