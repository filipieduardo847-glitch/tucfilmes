import { drizzle } from "drizzle-orm/mysql2";
import { series } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

const newSeries = [
  {
    title: "As Aventuras de Dick Tracy",
    description: "Série clássica de ação baseada no famoso detetive dos quadrinhos. Dick Tracy enfrenta criminosos e resolve mistérios.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Dick_Tracy_serial_poster.jpg/800px-Dick_Tracy_serial_poster.jpg",
    year: 1937,
    category: "Ação",
    tags: JSON.stringify(["Detetive", "Serial", "Ação"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "O Mestre do Crime",
            description: "Dick Tracy investiga uma onda de crimes na cidade.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example1"
          },
          {
            episodeNumber: 2,
            title: "A Armadilha",
            description: "Tracy cai em uma armadilha preparada pelo vilão.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "Perseguição Mortal",
            description: "Uma perseguição emocionante pelas ruas da cidade.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          }
        ]
      }
    ]),
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "Buck Rogers",
    description: "Série de ficção científica sobre um piloto que acorda 500 anos no futuro e luta contra invasores alienígenas.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Buck_Rogers_serial_poster.jpg/800px-Buck_Rogers_serial_poster.jpg",
    year: 1939,
    category: "Ficção Científica",
    tags: JSON.stringify(["Aventura", "Espaço", "Serial"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "O Despertar",
            description: "Buck Rogers acorda no século 25.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example1"
          },
          {
            episodeNumber: 2,
            title: "Invasão Alienígena",
            description: "Buck descobre um plano de invasão alienígena.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "Batalha Espacial",
            description: "Uma batalha épica no espaço sideral.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          },
          {
            episodeNumber: 4,
            title: "O Planeta Perdido",
            description: "Buck explora um planeta misterioso.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example4"
          }
        ]
      }
    ]),
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "The Phantom",
    description: "O Fantasma, o protetor da selva, luta contra o mal em suas aventuras emocionantes.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/The_Phantom_serial_poster.jpg/800px-The_Phantom_serial_poster.jpg",
    year: 1943,
    category: "Aventura",
    tags: JSON.stringify(["Herói", "Selva", "Ação"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "O Fantasma Aparece",
            description: "O Fantasma surge para proteger os inocentes.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example1"
          },
          {
            episodeNumber: 2,
            title: "Tesouro Perdido",
            description: "A busca por um tesouro escondido na selva.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "Traição",
            description: "O Fantasma enfrenta uma traição inesperada.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          }
        ]
      }
    ]),
    status: "active",
    featured: 0,
    creatorId: 1
  },
  {
    title: "Captain Marvel",
    description: "Billy Batson se transforma no poderoso Capitão Marvel para lutar contra o mal.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Adventures_of_Captain_Marvel_poster.jpg/800px-Adventures_of_Captain_Marvel_poster.jpg",
    year: 1941,
    category: "Super-Herói",
    tags: JSON.stringify(["Super-herói", "Ação", "Fantasia"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "Shazam!",
            description: "Billy Batson recebe seus poderes mágicos.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example1"
          },
          {
            episodeNumber: 2,
            title: "O Escorpião",
            description: "Captain Marvel enfrenta o misterioso Escorpião.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "Poder Atômico",
            description: "Uma arma atômica ameaça a cidade.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          },
          {
            episodeNumber: 4,
            title: "A Máscara Dourada",
            description: "O segredo por trás da máscara dourada.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example4"
          }
        ]
      }
    ]),
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "The Shadow",
    description: "O Sombra, mestre do disfarce e da hipnose, combate o crime nas sombras da noite.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/The_Shadow_serial_poster.jpg/800px-The_Shadow_serial_poster.jpg",
    year: 1940,
    category: "Mistério",
    tags: JSON.stringify(["Mistério", "Suspense", "Detetive"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "Quem Conhece o Mal",
            description: "O Sombra investiga uma organização criminosa.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example1"
          },
          {
            episodeNumber: 2,
            title: "Nas Sombras da Noite",
            description: "Uma série de crimes misteriosos assola a cidade.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "O Poder da Mente",
            description: "O Sombra usa seus poderes hipnóticos.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          }
        ]
      }
    ]),
    status: "active",
    featured: 0,
    creatorId: 1
  }
];

async function seedSeries() {
  try {
    console.log("🌱 Adicionando mais séries ao banco de dados...");
    
    for (const s of newSeries) {
      await db.insert(series).values(s);
    }
    
    console.log(`✅ ${newSeries.length} séries adicionadas com sucesso!`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro ao adicionar séries:", error);
    process.exit(1);
  }
}

seedSeries();
