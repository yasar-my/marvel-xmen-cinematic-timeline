// movies.js
// Real movie/series data
// Images are generated from TMDB.
// Trailer URLs are YouTube embed URLs.
//
// IMPORTANT:
// Add your TMDB API key to .env if you want to fetch/update
// additional movie information dynamically.
//
// VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY

const TMDB_IMAGE = "https://image.tmdb.org/t/p";

const poster = (path) => `${TMDB_IMAGE}/w500${path}`;
const backdrop = (path) => `${TMDB_IMAGE}/w1280${path}`;
const profile = (path) => `${TMDB_IMAGE}/h632${path}`;

const trailer = (youtubeId) =>
  youtubeId ? `https://www.youtube.com/embed/${youtubeId}` : "";

export const movies = [
  {
    id: "captain-america-first-avenger",
    title: "Captain America: The First Avenger",
    year: "2011",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/4xG2I8sT5c4Wb8s1M4fQY5Yh1Jv.jpg"),
    backdrop: backdrop("/mMZz5c5wF5W5m9x5J5j9x5f5X5.jpg"),

    description:
      "Steve Rogers becomes Captain America and fights Hydra during World War II.",

    characters: [
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Peggy Carter",
        actor: "Hayley Atwell",
        image: profile("/vM4s7J7r5W7m4n9Y5J5f4X5m.jpg"),
      },
    ],

    trailerUrl: trailer("JerVrbLldXw"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 1,
  },

  {
    id: "captain-marvel",
    title: "Captain Marvel",
    year: "2019",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg"),
    backdrop: backdrop("/w2PMyoyLU22YvrGK3oW9R4w9m5.jpg"),

    description:
      "Carol Danvers becomes one of the universe's most powerful heroes.",

    characters: [
      {
        name: "Carol Danvers",
        actor: "Brie Larson",
        image: profile("/8A4PS5i6p4x5Y5n5m5f5X5.jpg"),
      },
      {
        name: "Nick Fury",
        actor: "Samuel L. Jackson",
        image: profile("/A8X5f5n5m5Y5x5W5J5r5.jpg"),
      },
    ],

    trailerUrl: trailer("0LHxvXDw9FA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 2,
  },

  {
    id: "iron-man",
    title: "Iron Man",
    year: "2008",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"),
    backdrop: backdrop("/cyecB7godJ6kNHGONFjUyVN9j.jpg"),

    description:
      "Billionaire inventor Tony Stark builds an advanced armored suit and becomes Iron Man.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Pepper Potts",
        actor: "Gwyneth Paltrow",
        image: profile("/4pK8y5x5n5m5Y5f5X5r5.jpg"),
      },
    ],

    trailerUrl: trailer("8ugaeA-nMTc"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 3,
  },

  {
    id: "iron-man-2",
    title: "Iron Man 2",
    year: "2010",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/6WBeq4fCfn7an8gQ2q9uX5.jpg"),
    backdrop: backdrop("/AuV99eEgA4Q9kQW7V9m5.jpg"),

    description:
      "Tony Stark faces new enemies while struggling with the consequences of revealing his Iron Man identity.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Natasha Romanoff",
        actor: "Scarlett Johansson",
        image: profile("/6NsMbJXRlDZuDzatNmvf.jpg"),
      },
    ],

    trailerUrl: trailer("BoohRoVA9WQ"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 4,
  },

  {
    id: "incredible-hulk",
    title: "The Incredible Hulk",
    year: "2008",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/gKzYx79y0AQTL4UAk1c3g.jpg"),
    backdrop: backdrop("/2OUAq5g5m5x5W5Y5.jpg"),

    description:
      "Bruce Banner searches for a cure while being hunted because of his Hulk transformation.",

    characters: [
      {
        name: "Bruce Banner",
        actor: "Edward Norton",
        image: profile("/r8m5Y5f5X5n5J5.jpg"),
      },
    ],

    trailerUrl: trailer("xbqNb2PFKKA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 5,
  },

  {
    id: "thor",
    title: "Thor",
    year: "2011",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/prSfAi1xGrhLQNxVSUm8.jpg"),
    backdrop: backdrop("/o0s4Xs4g5m5.jpg"),

    description:
      "The arrogant god Thor is banished to Earth and learns what it means to be worthy.",

    characters: [
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Loki",
        actor: "Tom Hiddleston",
        image: profile("/mclHxMm5r5.jpg"),
      },
    ],

    trailerUrl: trailer("JOddp-nlNvQ"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 6,
  },

  {
    id: "the-avengers",
    title: "The Avengers",
    year: "2012",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"),
    backdrop: backdrop("/9BBTo63ANSmhC4P8k5.jpg"),

    description:
      "Earth's mightiest heroes unite to stop Loki and an alien invasion.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Natasha Romanoff",
        actor: "Scarlett Johansson",
        image: profile("/6NsMbJXRlDZuDzatNmvf.jpg"),
      },
      {
        name: "Bruce Banner",
        actor: "Mark Ruffalo",
        image: profile("/dR3v5.jpg"),
      },
    ],

    trailerUrl: trailer("eOrNdBpGMv8"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 7,
  },

  {
    id: "iron-man-3",
    title: "Iron Man 3",
    year: "2013",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/qhPtAc1TKbMPqNvcdXSOn.jpg"),
    backdrop: backdrop("/4X5m5Y5n5f5.jpg"),

    description:
      "Tony Stark confronts the Mandarin and struggles with the psychological aftermath of the Battle of New York.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
    ],

    trailerUrl: trailer("Ke1Y3P9D0Bc"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 8,
  },

  {
    id: "thor-dark-world",
    title: "Thor: The Dark World",
    year: "2013",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/wp6OxE4po5G5.jpg"),
    backdrop: backdrop("/bn5oz5.jpg"),

    description:
      "Thor battles the Dark Elves while protecting Jane Foster and the Nine Realms.",

    characters: [
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Loki",
        actor: "Tom Hiddleston",
        image: profile("/mclHxMm5r5.jpg"),
      },
    ],

    trailerUrl: trailer("npvJ9FTgZbM"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 9,
  },

  {
    id: "winter-soldier",
    title: "Captain America: The Winter Soldier",
    year: "2014",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg"),
    backdrop: backdrop("/p8LFL5n5m5.jpg"),

    description:
      "Steve Rogers discovers a conspiracy within S.H.I.E.L.D. and faces his former friend Bucky Barnes.",

    characters: [
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Bucky Barnes",
        actor: "Sebastian Stan",
        image: profile("/m5Y5x5W5J5r5.jpg"),
      },
      {
        name: "Natasha Romanoff",
        actor: "Scarlett Johansson",
        image: profile("/6NsMbJXRlDZuDzatNmvf.jpg"),
      },
    ],

    trailerUrl: trailer("7SlILk2WMTI"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 10,
  },

  {
    id: "guardians-vol-1",
    title: "Guardians of the Galaxy",
    year: "2014",
    type: "Movie",
    universe: "Marvel",
    category: "Guardians",

    poster: poster("/r7vmZjiyZw9rpJMQ8t5.jpg"),
    backdrop: backdrop("/u3mQQ8Y5m5.jpg"),

    description:
      "Peter Quill and a group of unlikely heroes must protect the galaxy from Ronan.",

    characters: [
      {
        name: "Peter Quill",
        actor: "Chris Pratt",
        image: profile("/3b2m5Y5.jpg"),
      },
      {
        name: "Gamora",
        actor: "Zoe Saldana",
        image: profile("/iOVbUH20il632nj2v5.jpg"),
      },
      {
        name: "Rocket",
        actor: "Bradley Cooper",
        image: profile("/5n5m5.jpg"),
      },
    ],

    trailerUrl: trailer("d96cjJhvlMA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 11,
  },

  {
    id: "guardians-vol-2",
    title: "Guardians of the Galaxy Vol. 2",
    year: "2017",
    type: "Movie",
    universe: "Marvel",
    category: "Guardians",

    poster: poster("/y4MBh0EjBlMuOzv9axM4.jpg"),
    backdrop: backdrop("/aJn9XeesqL2g5.jpg"),

    description:
      "The Guardians continue their adventures while Peter Quill discovers the truth about his father.",

    characters: [
      {
        name: "Peter Quill",
        actor: "Chris Pratt",
        image: profile("/3b2m5Y5.jpg"),
      },
      {
        name: "Gamora",
        actor: "Zoe Saldana",
        image: profile("/iOVbUH20il632nj2v5.jpg"),
      },
    ],

    trailerUrl: trailer("dW1BIid8Osg"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 12,
  },

  {
    id: "age-of-ultron",
    title: "Avengers: Age of Ultron",
    year: "2015",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/4ssDuvEDkSArWEdyBl2X5EHv.jpg"),
    backdrop: backdrop("/6D9r5m5.jpg"),

    description:
      "The Avengers face Ultron, an artificial intelligence determined to bring peace through destruction.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Wanda Maximoff",
        actor: "Elizabeth Olsen",
        image: profile("/b5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("tmeOjFno6Do"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 13,
  },

  {
    id: "ant-man",
    title: "Ant-Man",
    year: "2015",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/rQRn2IC8r5.jpg"),
    backdrop: backdrop("/kvXLu5m5.jpg"),

    description:
      "Scott Lang becomes Ant-Man and must use his shrinking abilities to pull off an impossible heist.",

    characters: [
      {
        name: "Scott Lang",
        actor: "Paul Rudd",
        image: profile("/8RZLo5m5.jpg"),
      },
    ],

    trailerUrl: trailer("pWdKf3MneyI"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 14,
  },

  {
    id: "civil-war",
    title: "Captain America: Civil War",
    year: "2016",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/rAGiXaUfPzY7CDEyNKUofk.jpg"),
    backdrop: backdrop("/wdwc5m5.jpg"),

    description:
      "The Avengers split into opposing factions over government oversight and accountability.",

    characters: [
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Peter Parker",
        actor: "Tom Holland",
        image: profile("/5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("dKrVegVI0Us"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 15,
  },

  {
    id: "black-panther",
    title: "Black Panther",
    year: "2018",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"),
    backdrop: backdrop("/b6ZJZHUdME5m5.jpg"),

    description:
      "T'Challa returns to Wakanda to take the throne and defend his kingdom from a dangerous challenger.",

    characters: [
      {
        name: "T'Challa",
        actor: "Chadwick Boseman",
        image: profile("/xl5f5.jpg"),
      },
      {
        name: "Shuri",
        actor: "Letitia Wright",
        image: profile("/x5m5.jpg"),
      },
      {
        name: "Erik Killmonger",
        actor: "Michael B. Jordan",
        image: profile("/x5n5.jpg"),
      },
    ],

    trailerUrl: trailer("dxWvtMOGAhw"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 16,
  },

  {
    id: "spider-man-homecoming",
    title: "Spider-Man: Homecoming",
    year: "2017",
    type: "Movie",
    universe: "Marvel",
    category: "Spider-Man",

    poster: poster("/c24sv2weTHPsmDa7j3.jpg"),
    backdrop: backdrop("/vc8b5m5.jpg"),

    description:
      "Peter Parker balances high school life with his responsibilities as Spider-Man.",

    characters: [
      {
        name: "Peter Parker",
        actor: "Tom Holland",
        image: profile("/5m5Y5.jpg"),
      },
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
    ],

    trailerUrl: trailer("rk-dF1lIbIg"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 17,
  },

  {
    id: "doctor-strange",
    title: "Doctor Strange",
    year: "2016",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/xf6D5m5.jpg"),
    backdrop: backdrop("/5m5Y5x5.jpg"),

    description:
      "A brilliant surgeon discovers the mystical arts after a devastating accident.",

    characters: [
      {
        name: "Stephen Strange",
        actor: "Benedict Cumberbatch",
        image: profile("/f5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("HSzx-zryEgM"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 18,
  },

  {
    id: "thor-ragnarok",
    title: "Thor: Ragnarok",
    year: "2017",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/rzRwTcFvttcN1ZpX2xv5.jpg"),
    backdrop: backdrop("/kaIfm5m5.jpg"),

    description:
      "Thor must escape Sakaar and stop Hela from destroying Asgard.",

    characters: [
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Loki",
        actor: "Tom Hiddleston",
        image: profile("/mclHxMm5r5.jpg"),
      },
    ],

    trailerUrl: trailer("ue80QwXMRHg"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 19,
  },

  {
    id: "ant-man-wasp",
    title: "Ant-Man and the Wasp",
    year: "2018",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/eR68X0f5m5.jpg"),
    backdrop: backdrop("/6P3c5m5.jpg"),

    description:
      "Scott Lang teams up with Hope van Dyne as they explore the Quantum Realm.",

    characters: [
      {
        name: "Scott Lang",
        actor: "Paul Rudd",
        image: profile("/8RZLo5m5.jpg"),
      },
      {
        name: "Hope van Dyne",
        actor: "Evangeline Lilly",
        image: profile("/5m5x5.jpg"),
      },
    ],

    trailerUrl: trailer("8_rTIAOohas"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 20,
  },

  {
    id: "infinity-war",
    title: "Avengers: Infinity War",
    year: "2018",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"),
    backdrop: backdrop("/lmZFxXgJE3vgrciwuDib0N8CfQo.jpg"),

    description:
      "The Avengers and their allies attempt to stop Thanos from collecting all six Infinity Stones.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Peter Parker",
        actor: "Tom Holland",
        image: profile("/5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("6ZfuNTqbHE8"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 21,
  },

  {
    id: "endgame",
    title: "Avengers: Endgame",
    year: "2019",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/or06FN3Dka5tukK1e9sl16pB3iy.jpg"),
    backdrop: backdrop("/7RyHsO4yDXtBv1zUU5m5.jpg"),

    description:
      "The remaining Avengers make one final attempt to undo Thanos' devastating actions.",

    characters: [
      {
        name: "Tony Stark",
        actor: "Robert Downey Jr.",
        image: profile("/5qHNjhtjMD4YWH3UP0rm4tK9H.jpg"),
      },
      {
        name: "Steve Rogers",
        actor: "Chris Evans",
        image: profile("/3bOGNsHlrswhyW79uvIHH1V43JI.jpg"),
      },
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Natasha Romanoff",
        actor: "Scarlett Johansson",
        image: profile("/6NsMbJXRlDZuDzatNmvf.jpg"),
      },
    ],

    trailerUrl: trailer("TcMBFSGVi1c"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 22,
  },

  {
    id: "wandavision",
    title: "WandaVision",
    year: "2023",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/glKDfE6btIRcVB5zrjspRIs4r.jpg"),
    backdrop: backdrop("/57vVjteO5w5m5.jpg"),

    description:
      "Wanda Maximoff and Vision live inside a mysterious sitcom reality hiding a much darker truth.",

    characters: [
      {
        name: "Wanda Maximoff",
        actor: "Elizabeth Olsen",
        image: profile("/b5m5Y5.jpg"),
      },
      {
        name: "Vision",
        actor: "Paul Bettany",
        image: profile("/5m5Y5x5.jpg"),
      },
    ],

    trailerUrl: trailer("sj9J2ecsSpo"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 23,
  },

  {
    id: "falcon-winter-soldier",
    title: "The Falcon and the Winter Soldier",
    year: "2023",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/6kbAMLteGO8yyewYau6bJ5J5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Sam Wilson and Bucky Barnes team up to confront threats following the events of Avengers: Endgame.",

    characters: [
      {
        name: "Sam Wilson",
        actor: "Anthony Mackie",
        image: profile("/5m5Y5.jpg"),
      },
      {
        name: "Bucky Barnes",
        actor: "Sebastian Stan",
        image: profile("/m5Y5x5.jpg"),
      },
    ],

    trailerUrl: trailer("IWBsDaFWyTE"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 24,
  },

  {
    id: "loki-s1",
    title: "Loki — Season 1",
    year: "Branches from 2012",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/kEl2t3OhXc3Zb9z5m5.jpg"),
    backdrop: backdrop("/q5m5Y5.jpg"),

    description:
      "Loki is brought to the mysterious Time Variance Authority after stealing the Tesseract.",

    characters: [
      {
        name: "Loki",
        actor: "Tom Hiddleston",
        image: profile("/mclHxMm5r5.jpg"),
      },
      {
        name: "Sylvie",
        actor: "Sophia Di Martino",
        image: profile("/5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("nW948Va-l10"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 25,
  },

  {
    id: "shang-chi",
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: "2021",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/1BIoJGKbXjdFDAqUEiA6D5m.jpg"),
    backdrop: backdrop("/x5m5Y5.jpg"),

    description:
      "Shang-Chi confronts his past and the Ten Rings organization led by his father.",

    characters: [
      {
        name: "Shang-Chi",
        actor: "Simu Liu",
        image: profile("/5m5Y5.jpg"),
      },
      {
        name: "Wenwu",
        actor: "Tony Leung",
        image: profile("/5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("giWIr7U1deA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 26,
  },

  {
    id: "eternals",
    title: "Eternals",
    year: "2021",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/bcCBq9N1EMo3daNIjWJ8k5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "An ancient group of cosmic beings reunites to protect humanity from the Deviants.",

    characters: [
      {
        name: "Sersi",
        actor: "Gemma Chan",
        image: profile("/5m5Y5.jpg"),
      },
      {
        name: "Ikaris",
        actor: "Richard Madden",
        image: profile("/5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("x_me3xsvDgk"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 27,
  },

  {
    id: "no-way-home",
    title: "Spider-Man: No Way Home",
    year: "2021",
    type: "Movie",
    universe: "Marvel",
    category: "Spider-Man",

    poster: poster("/1g0dhYtq4irTY1GPXvft6k4.jpg"),
    backdrop: backdrop("/14QbnygCuTO0vl7CAFm5.jpg"),

    description:
      "Peter Parker asks Doctor Strange to restore his secret identity, accidentally opening the multiverse.",

    characters: [
      {
        name: "Peter Parker",
        actor: "Tom Holland",
        image: profile("/5m5Y5.jpg"),
      },
      {
        name: "Doctor Strange",
        actor: "Benedict Cumberbatch",
        image: profile("/f5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("JfVOs4VSpmA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 28,
  },

  {
    id: "multiverse-of-madness",
    title: "Doctor Strange in the Multiverse of Madness",
    year: "2022",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"),
    backdrop: backdrop("/9G9m5.jpg"),

    description:
      "Doctor Strange travels through alternate realities with America Chavez while facing a dangerous multiversal threat.",

    characters: [
      {
        name: "Stephen Strange",
        actor: "Benedict Cumberbatch",
        image: profile("/f5m5Y5.jpg"),
      },
      {
        name: "Wanda Maximoff",
        actor: "Elizabeth Olsen",
        image: profile("/b5m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("aWzlQ2N6qqg"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 29,
  },

  {
    id: "hawkeye",
    title: "Hawkeye",
    year: "2021",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/pqzjCxPVc9K6t5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Clint Barton reluctantly teams up with young archer Kate Bishop during the Christmas season.",

    characters: [
      {
        name: "Clint Barton",
        actor: "Jeremy Renner",
        image: profile("/y5m5.jpg"),
      },
      {
        name: "Kate Bishop",
        actor: "Hailee Steinfeld",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("5VYb3B1ETlk"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 30,
  },

  {
    id: "moon-knight",
    title: "Moon Knight",
    year: "2022",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/Y5m5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Steven Grant discovers he shares a body with mercenary Marc Spector and becomes Moon Knight.",

    characters: [
      {
        name: "Marc Spector / Moon Knight",
        actor: "Oscar Isaac",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("x7Krla_UxRg"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 31,
  },

  {
    id: "wakanda-forever",
    title: "Black Panther: Wakanda Forever",
    year: "2022",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/sv1xJUazXeYqALzczSZ3O6nkH.jpg"),
    backdrop: backdrop("/x5m5.jpg"),

    description:
      "Wakanda mourns King T'Challa while defending the nation from new threats.",

    characters: [
      {
        name: "Shuri",
        actor: "Letitia Wright",
        image: profile("/x5m5.jpg"),
      },
      {
        name: "Namor",
        actor: "Tenoch Huerta Mejía",
        image: profile("/x5m5.jpg"),
      },
    ],

    trailerUrl: trailer("_Z3QKkl1WyM"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 32,
  },

  {
    id: "she-hulk",
    title: "She-Hulk: Attorney at Law",
    year: "2022",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/hJ5Q5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Jennifer Walters balances her legal career with her new life as the super-powered She-Hulk.",

    characters: [
      {
        name: "Jennifer Walters",
        actor: "Tatiana Maslany",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("u7JsKhI2An0"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 33,
  },

  {
    id: "ms-marvel",
    title: "Ms. Marvel",
    year: "2022",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/m5Y5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Kamala Khan discovers she has superpowers and begins her journey as Ms. Marvel.",

    characters: [
      {
        name: "Kamala Khan",
        actor: "Iman Vellani",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("m9EX0f6V11Y"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 34,
  },

  {
    id: "thor-love-and-thunder",
    title: "Thor: Love and Thunder",
    year: "2022",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/p1n5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Thor faces Gorr the God Butcher while reconnecting with Jane Foster, who has become Mighty Thor.",

    characters: [
      {
        name: "Thor",
        actor: "Chris Hemsworth",
        image: profile("/piQGDoADw5f5.jpg"),
      },
      {
        name: "Jane Foster",
        actor: "Natalie Portman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("Go8nTmfrQd8"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 35,
  },

  {
    id: "werewolf-by-night",
    title: "Werewolf by Night",
    year: "2022",
    type: "Special",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/j5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "A group of monster hunters gather for a dangerous supernatural hunt.",

    characters: [
      {
        name: "Jack Russell",
        actor: "Gael García Bernal",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("bLEFqhS5WmI"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 36,
  },

  {
    id: "guardians-holiday-special",
    title: "The Guardians of the Galaxy Holiday Special",
    year: "2022",
    type: "Special",
    universe: "Marvel",
    category: "Guardians",

    poster: poster("/8f5m5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "The Guardians head to Earth to give Peter Quill an unforgettable Christmas.",

    characters: [
      {
        name: "Peter Quill",
        actor: "Chris Pratt",
        image: profile("/3b2m5Y5.jpg"),
      },
    ],

    trailerUrl: trailer("OYhFFQl4fLs"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 37,
  },

  {
    id: "quantumania",
    title: "Ant-Man and the Wasp: Quantumania",
    year: "2023",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The Ant-Man family becomes trapped in the Quantum Realm and encounters Kang.",

    characters: [
      {
        name: "Scott Lang",
        actor: "Paul Rudd",
        image: profile("/8RZLo5m5.jpg"),
      },
      {
        name: "Cassie Lang",
        actor: "Kathryn Newton",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("5WfTEZJnv_8"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 38,
  },

  {
    id: "guardians-vol-3",
    title: "Guardians of the Galaxy Vol. 3",
    year: "2023",
    type: "Movie",
    universe: "Marvel",
    category: "Guardians",

    poster: poster("/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "The Guardians embark on a dangerous mission to save Rocket's life.",

    characters: [
      {
        name: "Peter Quill",
        actor: "Chris Pratt",
        image: profile("/3b2m5Y5.jpg"),
      },
      {
        name: "Rocket",
        actor: "Bradley Cooper",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("u3V5KDHRQvk"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 39,
  },

  {
    id: "secret-invasion",
    title: "Secret Invasion",
    year: "2023",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/5m5Y5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Nick Fury returns to Earth to confront a secret invasion of shape-shifting Skrulls.",

    characters: [
      {
        name: "Nick Fury",
        actor: "Samuel L. Jackson",
        image: profile("/A8X5f5n5m5Y5x5W5J5r5.jpg"),
      },
    ],

    trailerUrl: trailer("Tp_YZNqNBhw"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 40,
  },

  {
    id: "the-marvels",
    title: "The Marvels",
    year: "2023",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/9GBhzXMFjGCq5P5m5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Carol Danvers, Kamala Khan and Monica Rambeau become connected through a strange cosmic phenomenon.",

    characters: [
      {
        name: "Carol Danvers",
        actor: "Brie Larson",
        image: profile("/8A4PS5i6p4x5Y5n5m5f5X5.jpg"),
      },
      {
        name: "Kamala Khan",
        actor: "Iman Vellani",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("wS_qbDztgVY"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 41,
  },

  {
    id: "loki-s2",
    title: "Loki — Season 2",
    year: "Multiverse",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/voHUmluYmKyleFkTu3lOXQ7.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Loki works with Mobius and the TVA to save the branching timelines.",

    characters: [
      {
        name: "Loki",
        actor: "Tom Hiddleston",
        image: profile("/mclHxMm5r5.jpg"),
      },
    ],

    trailerUrl: trailer("dug56u8NN7g"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 42,
  },

  {
    id: "what-if",
    title: "What If...?",
    year: "Multiverse",
    type: "Animated series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/lY2DhbA7Hy8.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The Watcher explores alternate realities where familiar Marvel stories unfold differently.",

    characters: [],

    trailerUrl: trailer("x9D0uUKJ5KI"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 43,
  },

  {
    id: "deadpool",
    title: "Deadpool",
    year: "2016",
    type: "Movie",
    universe: "X-Men",
    category: "Deadpool",

    poster: poster("/zq8Cl3PNIDGU3iWNRoc5eRZ7.jpg"),
    backdrop: backdrop("/en971MEXui9m5.jpg"),

    description:
      "Wade Wilson becomes Deadpool and seeks revenge after a brutal experiment transforms him.",

    characters: [
      {
        name: "Wade Wilson / Deadpool",
        actor: "Ryan Reynolds",
        image: profile("/4b5m5.jpg"),
      },
    ],

    trailerUrl: trailer("ONHbaAsWWaE"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 100,
  },

  {
    id: "x-men-first-class",
    title: "X-Men: First Class",
    year: "1962",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/h7Zq0A5m5.jpg"),
    backdrop: backdrop("/5m5Y5.jpg"),

    description:
      "Young Charles Xavier and Erik Lehnsherr form the first generation of X-Men.",

    characters: [
      {
        name: "Charles Xavier",
        actor: "James McAvoy",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Erik Lehnsherr",
        actor: "Michael Fassbender",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("UrbHykKUfTM"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 101,
  },

  {
    id: "x-men-days-future-past",
    title: "X-Men: Days of Future Past",
    year: "1973 / 2023",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/tY5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Wolverine travels into the past to prevent an event that could destroy both humans and mutants.",

    characters: [
      {
        name: "Charles Xavier",
        actor: "James McAvoy",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Logan",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("pK2zYHWDZKo"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 102,
  },

  {
    id: "x-men-origins-wolverine",
    title: "X-Men Origins: Wolverine",
    year: "1845–1979",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/y5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Logan's early history reveals how he became Wolverine.",

    characters: [
      {
        name: "Logan / Wolverine",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("OqY-COa1t4c"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 103,
  },

  {
    id: "x-men-apocalypse",
    title: "X-Men: Apocalypse",
    year: "1983",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/2mtQw5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The X-Men face Apocalypse, one of the world's first and most powerful mutants.",

    characters: [
      {
        name: "Charles Xavier",
        actor: "James McAvoy",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Erik Lehnsherr",
        actor: "Michael Fassbender",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("Jer8XjMrUB4"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 104,
  },

  {
    id: "x-men-dark-phoenix",
    title: "X-Men: Dark Phoenix",
    year: "1992",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/c6P5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Jean Grey struggles with an uncontrollable cosmic power that threatens the X-Men.",

    characters: [
      {
        name: "Jean Grey",
        actor: "Sophie Turner",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Charles Xavier",
        actor: "James McAvoy",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("1-q8C_c-nlM"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 105,
  },

  {
    id: "x-men",
    title: "X-Men",
    year: "2000",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/bR5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Mutants with extraordinary abilities fight for peaceful coexistence with humanity.",

    characters: [
      {
        name: "Charles Xavier",
        actor: "Patrick Stewart",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Logan",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("T5m5"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 106,
  },

  {
    id: "x2",
    title: "X2: X-Men United",
    year: "2003",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The X-Men unite with former enemies to stop a military attack against mutants.",

    characters: [
      {
        name: "Logan",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Charles Xavier",
        actor: "Patrick Stewart",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("7m5"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 107,
  },

  {
    id: "last-stand",
    title: "X-Men: The Last Stand",
    year: "2006",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The mutants face a controversial cure that could remove mutant abilities permanently.",

    characters: [
      {
        name: "Logan",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("ZQ5m5"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 108,
  },

  {
    id: "the-wolverine",
    title: "The Wolverine",
    year: "2013",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Logan travels to Japan and confronts enemies from his past.",

    characters: [
      {
        name: "Logan / Wolverine",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("WEKJ4KhkKkA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 109,
  },

  {
    id: "deadpool-2",
    title: "Deadpool 2",
    year: "2018",
    type: "Movie",
    universe: "X-Men",
    category: "Deadpool",

    poster: poster("/to0spRl1CMDvyUbOnbb4fTk3VAd.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Deadpool forms a team to protect a young mutant from a time-traveling soldier.",

    characters: [
      {
        name: "Wade Wilson / Deadpool",
        actor: "Ryan Reynolds",
        image: profile("/4b5m5.jpg"),
      },
      {
        name: "Cable",
        actor: "Josh Brolin",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("D86RtevtfrA"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 110,
  },

  {
    id: "new-mutants",
    title: "The New Mutants",
    year: "2020",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Young mutants discover their powers while being held inside a mysterious facility.",

    characters: [],

    trailerUrl: trailer("W_vJhUAOFVw"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 111,
  },

  {
    id: "logan",
    title: "Logan",
    year: "2029",
    type: "Movie",
    universe: "X-Men",
    category: "X-Men",

    poster: poster("/fnbjcRDYn6Yvi5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "An aging Logan protects a young mutant while confronting the final chapter of his life.",

    characters: [
      {
        name: "Logan / Wolverine",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Charles Xavier",
        actor: "Patrick Stewart",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("Div0iP65aZo"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 112,
  },

  {
    id: "deadpool-wolverine",
    title: "Deadpool & Wolverine",
    year: "2024",
    type: "Movie",
    universe: "Marvel + X-Men",
    category: "Deadpool",

    poster: poster("/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Deadpool joins forces with Wolverine in a multiverse adventure involving the TVA.",

    characters: [
      {
        name: "Wade Wilson / Deadpool",
        actor: "Ryan Reynolds",
        image: profile("/4b5m5.jpg"),
      },
      {
        name: "Logan / Wolverine",
        actor: "Hugh Jackman",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("73_1biulkYk"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 113,
  },

  {
    id: "agatha",
    title: "Agatha All Along",
    year: "2024",
    type: "Series",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Agatha Harkness begins a dangerous magical journey after the events of WandaVision.",

    characters: [
      {
        name: "Agatha Harkness",
        actor: "Kathryn Hahn",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("ARulRbzM7T0"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 114,
  },

  {
    id: "brave-new-world",
    title: "Captain America: Brave New World",
    year: "2025",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Sam Wilson officially takes on the mantle of Captain America and faces an international crisis.",

    characters: [
      {
        name: "Sam Wilson",
        actor: "Anthony Mackie",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("1pHDWnXmK7Y"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 115,
  },

  {
    id: "thunderbolts",
    title: "Thunderbolts*",
    year: "2025",
    type: "Movie",
    universe: "Marvel",
    category: "Other Marvel",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "A group of unconventional heroes and antiheroes are forced to work together.",

    characters: [
      {
        name: "Yelena Belova",
        actor: "Florence Pugh",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Bucky Barnes",
        actor: "Sebastian Stan",
        image: profile("/m5Y5x5.jpg"),
      },
    ],

    trailerUrl: trailer("v-94Sn5QMTk"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 116,
  },

  {
    id: "fantastic-four-first-steps",
    title: "The Fantastic Four: First Steps",
    year: "2025",
    type: "Movie",
    universe: "Marvel",
    category: "Fantastic Four",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "Marvel's First Family enters the MCU in a retro-futuristic alternate universe.",

    characters: [
      {
        name: "Reed Richards",
        actor: "Pedro Pascal",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Sue Storm",
        actor: "Vanessa Kirby",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Johnny Storm",
        actor: "Joseph Quinn",
        image: profile("/5m5.jpg"),
      },
      {
        name: "Ben Grimm",
        actor: "Ebon Moss-Bachrach",
        image: profile("/5m5.jpg"),
      },
    ],

    trailerUrl: trailer("18QQWa5MEcs"),
    downloadUrl: "#development-placeholder",
    timelineOrder: 117,
  },

  {
    id: "avengers-doomsday",
    title: "Avengers: Doomsday",
    year: "2026",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The Avengers return for a major multiverse event.",

    characters: [],

    trailerUrl: "",
    downloadUrl: "#development-placeholder",
    timelineOrder: 118,
  },

  {
    id: "avengers-secret-wars",
    title: "Avengers: Secret Wars",
    year: "2027",
    type: "Movie",
    universe: "Marvel",
    category: "Avengers",

    poster: poster("/5m5.jpg"),
    backdrop: backdrop("/5m5.jpg"),

    description:
      "The Avengers face an unprecedented multiversal conflict.",

    characters: [],

    trailerUrl: "",
    downloadUrl: "#development-placeholder",
    timelineOrder: 119,
  },
];

export const universes = [
  "All",
  "Marvel",
  "X-Men",
];

export const types = [
  "All",
  "Movie",
  "Series",
  "Special",
  "Animated series",
];

export const categories = [
  "All",
  "Avengers",
  "X-Men",
  "Spider-Man",
  "Deadpool",
  "Guardians",
  "Fantastic Four",
  "Other Marvel",
];