import { casuallyCausally } from "./casually-causally.js";

export type Post = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  description: string;
  tag: string;
  note: string;
  hidden?: boolean;
  body: Array<string | null>;
  formattedBody?: string;
  images?: Array<{
    src: string;
    alt: string;
    caption: string;
    fit?: "cover" | "contain";
  }>;
};

const allPosts: Post[] = [
  {
    slug: "casually-causally",
    hidden: true,
    date: "17 Dec 2026",
    title: "Casually, Causally",
    excerpt: "My very last monthly PhD stipend made me think about the people who made the whole thing possible.",
    description: "A reflection on the end of my PhD stipend and the people who made my PhD possible.",
    tag: "phd reflection",
    note: "",
    body: [],
    formattedBody: casuallyCausally,
  },
  {
    slug: "my-first-internship",
    date: "29 Sep 2026",
    title: "my first industry internship, wrapped!",
    excerpt:
      "I wrapped up my internship at Shopee Singapore on 29 September! My first industry internship—and such a fruitful journey.",
    description:
      "A short goodbye to my first industry internship at Shopee Singapore, and a thank-you to the people who made it so memorable.",
    tag: "personal update",
    note: "a little goodbye to my first industry internship.",
    body: [
      "I wrapped up my internship at Shopee Singapore on 29 September! It was my very first industry internship, and such a fruitful journey.",
      "I’m really grateful to my mentor and colleagues for all their patience, kindness, and support. I’ll never forget my friends from Ego, or the friend who stayed with me when I had a panic attack at work. I felt so loved by everyone around me.",
      "It was really great meeting and getting to know so many new friendss!!! Thank you for making my first industry internship so memorable 🧡",
    ],
    images: [
      {
        src: "/posts/my-first-internship/shopee-office-landscape.jpg",
        alt: "Qihao making a peace sign behind the red Shopee office lettering",
        caption: "one last peace sign at the Shopee office!",
      },
      {
        src: "/posts/my-first-internship/shopee-polaroid.jpg",
        alt: "A Polaroid of Qihao standing in front of a large Shopee bag icon",
        caption: "a little Polaroid from my last day.",
      },
      {
        src: "/posts/my-first-internship/holding-the-polaroid.jpg",
        alt: "Qihao holding the Shopee Polaroid beside his face",
        caption: "taking a small piece of the day home with me hahaha.",
      },
    ],
  },
  {
    slug: "the-ring-i-bought-for-free-delivery",
    hidden: true,
    date: "9 Aug 2026",
    title: "This women's item is also popular with men",
    excerpt:
      "I only added it to reach the free-delivery minimum. Somehow, the cheapest thing in the order became my favourite.",
    description:
      "A cheap flower ring bought to reach a free-delivery minimum turned out to be an unexpectedly good accidental purchase.",
    tag: "small delight",
    note: "an accidental purchase that deserved a tiny photoshoot.",
    body: [
      "I did not set out to buy a ring. I was simply trying to reach the minimum for free delivery, which is how online shopping persuades you to spend more money in order to feel like you have saved some.",
      "The ring was cheap, and at the time it was mostly there to complete the arithmetic of my cart. I did not expect much from it. It was just a large flower, a little dramatic, and useful enough to push the order over the line.",
      "Then it arrived, and I tried it on. The pearly petals and gold centre looked much better on my hand than I had imagined. It is not subtle at all, but perhaps that is why I like it—it makes even sitting at a table or typing on my laptop feel slightly more dressed up.",
      "I also had another reason for sharing it. At Uniqlo, I came across a tag that said, “This men’s item is also popular with women.” It made me laugh—not only because the sign felt like a tiny permission slip, but because it immediately made me think of the ring.",
      "So perhaps mine should have its own tag: “This women’s item is also popular with men.” Or at least with one man. The item I almost did not buy, bought for a reason that had almost nothing to do with wanting it, has somehow become the thing I keep looking at. Cheap, accidental, and a bit ridiculous—but I think it looks good on me!",
    ],
    images: [
      {
        src: "/posts/new-ring/portrait-with-ring.jpg",
        alt: "Qihao sitting beside a large window with a flower ring visible on his hand",
        caption: "trying on the accidental addition to the order.",
      },
      {
        src: "/posts/new-ring/ring-close-up-fixed.jpg",
        alt: "Close-up of a large pearly flower ring with a gold centre on Qihao's hand",
        caption: "the ring in full, unapologetically floral detail.",
      },
      {
        src: "/posts/new-ring/uniqlo-tag.jpg",
        alt: "A Uniqlo tag reading that a men's item is also popular with women",
        caption: "the Uniqlo tag that gave me the idea for this post.",
      },
      {
        src: "/posts/new-ring/portrait-at-the-window.jpg",
        alt: "Qihao resting his ringed hand beside his face at a table by a green view",
        caption: "apparently it also works as part of a pose hahaha.",
      },
      {
        src: "/posts/new-ring/ring-at-the-desk.jpg",
        alt: "The flower ring on Qihao's hand while using a laptop",
        caption: "making ordinary laptop time slightly more dramatic.",
      },
    ],
  },
  {
    slug: "the-chapel-and-the-cliff",
    date: "18 Apr 2026",
    title: "Craquelure",
    excerpt:
      "An interesting dream; I title it craquelure--a word I picked up while learning French--to describe how tenderness transformed into something fatal.",
    description:
      "Two boys walk toward a chapel in a spring-lit city, where tenderness is transformed by shame into something fatal.",
    tag: "dream",
    note: "one interesting dream, probably arising from my recent plans for Barcelona.",
    body: [
      "Far away from the chapel sat two young boys, grinning at the sunrise that bathed the city in mild, warm spring light—light that would turn into an oppressive presence, thickening the air at noon. They were not grown-ups, just boys of about sixteen, brimming with curiosity about the world. I would call them Alex and Pablo, though in my dream no explicit names were called, as far as I could remember.",
      "Alex yawned all of a sudden because of the insomnia that had plagued him since the semester began. This was his first semester at the school, where he had met Pablo—the scrawny boy sitting right next to him on the bench, sipping the condensed bitterness that would later revive them both.",
      "“Let’s go to the church after you finish your espresso,” said Pablo. “It’s going to be a long walk from here.”",
      "“Alright, I’m done.” Alex set his cup back on the saucer. “Don’t worry. It’s a good chance to enjoy the spring when we walk uphill to the church. Let’s go.”",
      "The temperature was comfortable at around nine or ten in the morning, resonating with the revival of flowers, grasslands, birds, and all the living creatures in the city. The road meandered towards the chapel, detached from the crowd and noise in the city—and in people’s hearts.",
      "They relished befriending each other, even a little bit romantically attached—at least that was my impression. They interacted naturally and stayed very close, the warm sunlight brightening skin so young that no wrinkles appeared when either of them laughed. They held hands and walked freely across the forest, the farms, and the barns that smelt a bit unpleasant.",
      null,
      "The chapel appeared near noon, pale and quiet at the top of the hill. Inside, the air was colder, smelling of old stone, candle wax, and something sweet burning near the altar. They sat in the last pew. Pablo rested his hand beside Alex’s, close enough for their little fingers to touch.",
      "Pablo felt safe beside him. The long walk had left a pleasant tiredness in his legs, and the silence inside the chapel seemed to belong only to the two of them. He wanted to remain there a little longer, close enough to feel Alex’s warmth without having to explain why.",
      "Alex felt that warmth too. For a moment he wanted to lean closer, to let their shoulders meet and stay that way. The feeling was tender and ordinary, no different from the spring light that had followed them uphill.",
      "A painted saint watched from above. Under that unmoving gaze, Alex suddenly remembered every warning he had ever heard about boys like them—words about shame, punishment, and love that was not supposed to bear its own name. The morning in the forest had felt innocent. Here, inside the chapel, he began to call it sin.",
      "The tenderness did not disappear; it turned into exposure. Alex imagined the painted eyes seeing through him. He imagined teachers, parents, priests, and every voice that had taught him which kinds of love were allowed. He was not frightened of Pablo. He was frightened of what loving Pablo seemed to reveal about himself.",
      "Pablo leaned closer. “What’s wrong?”",
      "Alex did not answer. Pablo watched him for a moment, then said quietly, “I like it when it’s only us.” There was no confession in his voice, only trust, but the words struck Alex with the force of one.",
      "Alex wanted to say that he felt the same. He wanted to take Pablo’s hand and return to the road, the farms, and the foolish smell of the barns, where nothing had required a name. Instead, he looked down at the floor.",
      "“Nothing,” Alex said, pulling his hand away.",
      "Pablo’s smile faded. He felt embarrassed, then confused, wondering whether he had mistaken every shared glance and every easy touch along the walk. Still, he did not become angry. He gave Alex a little more space, thinking that kindness might bring him back.",
      "That small act of kindness almost undid Alex. He nearly reached for Pablo again. But the thought had already rooted itself inside him: if Pablo were gone, perhaps the forbidden part of Alex would disappear with him. It was a frightened, senseless thought, yet the chapel seemed to make it holy. Pablo rose and walked towards the altar, trusting Alex to follow. Alex did.",
      null,
      "The chapel floor did not crack or tremble. It simply ceased to be. Between one step and the next, the aisle collapsed into a cliff of formidable depth, beyond the eye’s measure. The altar remained suspended on the other side, bright and unreachable.",
      "Pablo stepped to the brink and looked down. Then he turned towards Alex. The hurt from the pew was still in his face, but so was concern. “Are you alright?” he asked.",
      "Alex crossed the small distance between them and placed both hands on Pablo’s shoulders. Pablo did not resist. He mistook the touch for an apology and softened beneath it. For one final second, Alex felt the person he loved standing warm and alive beneath his palms.",
      "He hesitated. The life he wanted—the sunlight, the held hands, the freedom of the road—seemed to wait on one side of him. On the other stood the saint, the warnings, and the word sin repeated until it no longer sounded like a word at all.",
      "Then Alex pushed.",
      "Pablo’s first expression was not fear but disbelief. His hands reached for Alex’s wrists, too late to hold them. As he fell, the disbelief became an understanding so painful that Alex wished he could take the moment back into his body and prevent it from happening. He opened his mouth to call after Pablo, but no sound came.",
      "The fall seemed to last longer than it should have. Pablo grew smaller beneath the white walls of the chapel, his raised hand the last part of him Alex could distinguish. When he finally hit the ground, he stared up at Alex in deep helplessness. He had wanted to protest and raised his hand high, but lost every bit of his energy. His eyes closed. His breath stopped.",
      "Alex remained at the edge, waiting. He had imagined that the silence would feel like purification—that with Pablo gone, the forbidden tenderness would leave him too.",
      "It did not. The love remained exactly where it had been, but now it was joined by the memory of Pablo softening beneath his hands. Alex understood that he had not destroyed the part of himself he feared. He had only destroyed the person who had made that part feel gentle.",
      "He whispered Pablo’s name into the chasm. It was the first time the name sounded real in the dream. The cliff returned it as an echo, quieter each time, until the chapel was silent again.",
      "Outside, noon had arrived. The mild spring light from the morning had thickened into the oppressive presence it had always threatened to become. Somewhere below the hill, the city carried on: cups met saucers, birds crossed rooftops, and people walked through streets that knew nothing of what had happened.",
      "Alex left the chapel and knelt to the sky. He tried to pray, but every prayer began with Pablo and ended there. The clouds were gone.",
    ],
  },
  {
    slug: "a-weekend-without-a-plan",
    date: "23 Aug 2026",
    title: "A weekend without a plan",
    excerpt:
      "VivoCity, a carefully timed bus transfer, Funan, and a nearly sun-free route beneath the city.",
    description:
      "A weekend loop through VivoCity, Funan, Raffles City, Suntec, and Millenia Walk—with as little ultraviolet exposure as possible.",
    tag: "weekend loop",
    note: "my weekends have a habit of ending up at Funan.",
    body: [
      "A weekend without a plan usually begins with the MRT to VivoCity. I do not necessarily need anything there; the point is simply to arrive, wander into whichever shops look interesting, and do some random shopping without a list telling me when I am finished.",
      "There is something pleasant about moving through a mall with no particular target. I can look at things I will probably never buy, change my mind three times about where to eat, and let the air-conditioning decide how long I stay.",
      "Then the day develops its only real deadline: I have to catch the bus before the 45-minute transfer window ends. That small countdown gives the afternoon a strange sense of purpose. I leave VivoCity, get on the bus in time, and continue towards Funan.",
      "Funan is where my weekends seem to go, whether I plan for it or not. Perhaps I just enjoy the familiarity of it—the feeling that I can walk around without having to work out what comes next. I browse, circle the floors, and keep going until I am thoroughly fed up with Funan Mall.",
      "At that point, the route continues downstairs. I take the underground walkway towards Raffles City, and from there the underground connections carry me onwards to Suntec and Millenia Walk. It feels like a second, climate-controlled Singapore hidden beneath the first one.",
      "This is, obviously, the perfect route for a guy who is basically allergic to ultraviolet exposure. While everyone above ground is negotiating heat, glare, and the possibility of becoming sunburnt, I can travel across a surprising portion of the city without having a serious encounter with the sun.",
      "There is no grand discovery at the end of this journey. Most of the pleasure comes from continuing to move without needing to arrive anywhere important: MRT, shops, bus, Funan, then the long underground drift across the city.",
      "So perhaps it is not really a weekend without a plan. It is more like a plan I have repeated so often that it no longer feels like one—a familiar little loop, performed mostly indoors, that lets the weekend pass at exactly the speed I want.",
    ],
  },
  {
    slug: "le-palais-imperial",
    date: "18 Jan 2021",
    title: "Le Palais Impérial",
    excerpt:
      "An undergraduate data-visualisation project about the Palace Museum, cultural memory, and what numbers choose to make visible.",
    description:
      "A 2021 data-visualisation project exploring how the Palace Museum’s architecture and collections can be made legible without losing their cultural setting.",
    tag: "data visualisation",
    note: "an undergraduate project from 2021, revisited with fresh eyes.",
    body: [
      "I made this project as an undergraduate, using data about the Palace Museum’s architecture, collections, historical periods, and public spaces to build one large visual narrative. I wanted the numbers to feel connected to a place rather than arranged like a neutral dashboard.",
      "The visual language borrows from rooflines, architectural drawings, ink painting, porcelain, and the restrained colours of museum objects. Timelines, proportions, and collection sizes sit alongside buildings and decorative motifs, so the cultural setting is part of the explanation rather than an ornament added at the end.",
      "My original rationale also wrestled with two unhelpful ways of approaching heritage: dismissing one’s own culture in favour of something supposedly more modern, or praising it so uncritically that it becomes closed to questions. I was trying to find a more curious position between them—one grounded in cultural confidence, but still open, critical, and willing to learn.",
      "The subject here is Chinese heritage, which I know through my own background. But I think the habit behind it travels: learning the context, respecting what matters to a community, and resisting the urge to turn culture into decoration. Living in Singapore for the past several years has made me more alert to how heritage is carried across languages, communities, and everyday places.",
      "That is the part of the project I still care about most. Data can clarify scale and pattern, but visualisation also decides what receives attention, what remains in the background, and how viewers are invited to look.",
      "The infographic is shown here as an archival student work. Its figures and labels reflect the sources I used in 2021 rather than current Palace Museum statistics.",
    ],
    images: [
      {
        src: "/posts/le-palais-imperial/palace-cover-tight.jpg",
        alt: "Black-and-white cover design for Le Palais Impérial, divided by a diagonal Palace Museum roofline",
        caption: "the cover: architectural lines meeting traditional decorative motifs.",
        fit: "contain",
      },
      {
        src: "/posts/le-palais-imperial/palace-visualisation.jpg",
        alt: "A wide infographic combining Palace Museum architecture, collection figures, timelines, and cultural motifs",
        caption: "the full visualisation—open it in a new tab if you would like to explore the details.",
        fit: "contain",
      },
    ],
  },
];

export const posts = allPosts.filter((post) => !post.hidden);

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
