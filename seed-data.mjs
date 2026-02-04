import { drizzle } from "drizzle-orm/mysql2";
import { movies, series } from "./drizzle/schema.js";

const db = drizzle(process.env.DATABASE_URL);

const sampleMovies = [
  {
    title: "A Viagem à Lua",
    description: "Um grupo de astrônomos viaja para a Lua em uma cápsula espacial e encontra habitantes lunares. Obra-prima do cinema mudo de Georges Méliès.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Le_Voyage_dans_la_lune.jpg/800px-Le_Voyage_dans_la_lune.jpg",
    year: 1902,
    duration: 14,
    category: "Ficção Científica",
    tags: JSON.stringify(["Clássico", "Mudo", "Pioneiro"]),
    youtubeUrl: "https://www.youtube.com/watch?v=ZNAHcMMOHE8",
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "Nosferatu",
    description: "Uma das primeiras adaptações do Drácula de Bram Stoker, este clássico do cinema expressionista alemão conta a história do vampiro Conde Orlok.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Nosferatu_1922_poster.jpg/800px-Nosferatu_1922_poster.jpg",
    year: 1922,
    duration: 94,
    category: "Terror",
    tags: JSON.stringify(["Vampiro", "Expressionismo", "Clássico"]),
    youtubeUrl: "https://www.youtube.com/watch?v=FC6jFoYm3xs",
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "O Grande Roubo do Trem",
    description: "Considerado um dos primeiros filmes de faroeste e ação, conta a história de um assalto a trem e a perseguição aos bandidos.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/The_Great_Train_Robbery_1903_poster.jpg/800px-The_Great_Train_Robbery_1903_poster.jpg",
    year: 1903,
    duration: 12,
    category: "Western",
    tags: JSON.stringify(["Ação", "Pioneiro", "Faroeste"]),
    youtubeUrl: "https://www.youtube.com/watch?v=_FRdQrdTt5E",
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "Metrópolis",
    description: "Em uma cidade futurista dividida entre trabalhadores e elite, um jovem descobre uma conspiração. Obra-prima de Fritz Lang.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Metropolis_poster.jpg/800px-Metropolis_poster.jpg",
    year: 1927,
    duration: 153,
    category: "Ficção Científica",
    tags: JSON.stringify(["Distopia", "Expressionismo", "Clássico"]),
    youtubeUrl: "https://www.youtube.com/watch?v=Q0NzALRJifI",
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "O Gabinete do Dr. Caligari",
    description: "Um hipnotizador usa um sonâmbulo para cometer assassinatos. Marco do cinema expressionista alemão.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/The_Cabinet_of_Dr._Caligari_poster.jpg/800px-The_Cabinet_of_Dr._Caligari_poster.jpg",
    year: 1920,
    duration: 76,
    category: "Terror",
    tags: JSON.stringify(["Suspense", "Expressionismo", "Psicológico"]),
    youtubeUrl: "https://www.youtube.com/watch?v=AP3WDQXkJq4",
    status: "active",
    featured: 1,
    creatorId: 1
  },
  {
    title: "O Nascimento de uma Nação",
    description: "Épico histórico sobre a Guerra Civil Americana e a Reconstrução. Controverso mas tecnicamente inovador para sua época.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Birth_of_a_Nation_theatrical_poster.jpg/800px-Birth_of_a_Nation_theatrical_poster.jpg",
    year: 1915,
    duration: 133,
    category: "Drama",
    tags: JSON.stringify(["Histórico", "Épico", "Guerra"]),
    youtubeUrl: "https://www.youtube.com/watch?v=I3kmVgQHIEY",
    status: "active",
    featured: 0,
    creatorId: 1
  },
  {
    title: "Intolerância",
    description: "Quatro histórias paralelas sobre intolerância através dos séculos. Obra ambiciosa de D.W. Griffith.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Intolerance_%281916%29.jpg/800px-Intolerance_%281916%29.jpg",
    year: 1916,
    duration: 163,
    category: "Drama",
    tags: JSON.stringify(["Épico", "Histórico", "Experimental"]),
    youtubeUrl: "https://www.youtube.com/watch?v=7VT3JU8oGHM",
    status: "active",
    featured: 0,
    creatorId: 1
  },
  {
    title: "O Encouraçado Potemkin",
    description: "Clássico do cinema soviético sobre um motim de marinheiros em 1905. Famoso pela cena da escadaria de Odessa.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Vintage_Potemkin.jpg/800px-Vintage_Potemkin.jpg",
    year: 1925,
    duration: 75,
    category: "Drama",
    tags: JSON.stringify(["Revolucionário", "Histórico", "Propaganda"]),
    youtubeUrl: "https://www.youtube.com/watch?v=Ps-v-kZzfec",
    status: "active",
    featured: 0,
    creatorId: 1
  },
  {
    title: "O Cantor de Jazz",
    description: "O primeiro longa-metragem com som sincronizado, marcando o fim da era do cinema mudo.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/The_Jazz_Singer_1927_Poster.jpg/800px-The_Jazz_Singer_1927_Poster.jpg",
    year: 1927,
    duration: 88,
    category: "Musical",
    tags: JSON.stringify(["Histórico", "Pioneiro", "Drama"]),
    youtubeUrl: "https://www.youtube.com/watch?v=PIaj7FNHnjQ",
    status: "active",
    featured: 0,
    creatorId: 1
  },
  {
    title: "Tempos Modernos",
    description: "Charlie Chaplin critica a industrialização e o capitalismo nesta comédia clássica sobre um trabalhador de fábrica.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Modern_Times_poster.jpg/800px-Modern_Times_poster.jpg",
    year: 1936,
    duration: 87,
    category: "Comédia",
    tags: JSON.stringify(["Chaplin", "Sátira", "Clássico"]),
    youtubeUrl: "https://www.youtube.com/watch?v=HAPilyrEzC4",
    status: "active",
    featured: 0,
    creatorId: 1
  }
];

const sampleSeries = [
  {
    title: "As Aventuras de Flash Gordon",
    description: "Série clássica de ficção científica sobre o herói Flash Gordon e suas aventuras no planeta Mongo.",
    posterUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Flash_Gordon_serial_poster.jpg/800px-Flash_Gordon_serial_poster.jpg",
    year: 1936,
    category: "Ficção Científica",
    tags: JSON.stringify(["Aventura", "Serial", "Clássico"]),
    seasons: JSON.stringify([
      {
        seasonNumber: 1,
        episodes: [
          {
            episodeNumber: 1,
            title: "O Planeta do Perigo",
            description: "Flash Gordon, Dale Arden e Dr. Zarkov viajam para o planeta Mongo.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=BNpmJVa10PU"
          },
          {
            episodeNumber: 2,
            title: "O Túnel do Terror",
            description: "Flash enfrenta os perigos do reino de Ming, o Impiedoso.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example2"
          },
          {
            episodeNumber: 3,
            title: "Capturados por Homens-Tubarão",
            description: "Flash e seus amigos são capturados por criaturas submarinas.",
            duration: 20,
            youtubeUrl: "https://www.youtube.com/watch?v=example3"
          }
        ]
      }
    ]),
    status: "active",
    featured: 1,
    creatorId: 1
  }
];

async function seed() {
  try {
    console.log("🌱 Iniciando seed do banco de dados...");
    
    // Insert movies
    console.log("📽️ Inserindo filmes...");
    for (const movie of sampleMovies) {
      await db.insert(movies).values(movie);
    }
    console.log(`✅ ${sampleMovies.length} filmes inseridos!`);
    
    // Insert series
    console.log("📺 Inserindo séries...");
    for (const s of sampleSeries) {
      await db.insert(series).values(s);
    }
    console.log(`✅ ${sampleSeries.length} séries inseridas!`);
    
    console.log("🎉 Seed concluído com sucesso!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro ao fazer seed:", error);
    process.exit(1);
  }
}

seed();
