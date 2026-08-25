// IDs oficiales de directores en la API de TMDb (Curaduría Cine de Autor y Culto)
export const CULT_DIRECTORS = [
  // --- LOS FAVORITOS DE INICIO ---
  { id: 138, name: "Quentin Tarantino" },
  { id: 7467, name: "David Fincher" },
  { id: 4248, name: "Gaspar Noé" },
  { id: 240, name: "Stanley Kubrick" },
  { id: 1032, name: "Martin Scorsese" },
  { id: 5655, name: "Wes Anderson" },
  { id: 11654, name: "Denis Villeneuve" },
  { id: 1532, name: "Terry Gilliam" },

  // --- CINE DE CULTO E INDEPENDIENTE AMERICANO ---
  { id: 5602, name: "David Lynch" },
  { id: 2416, name: "Jim Jarmusch" },
  { id: 4810, name: "Darren Aronofsky" },
  { id: 3211, name: "Paul Thomas Anderson" },
  { id: 11352, name: "Joel Coen" },
  { id: 4635, name: "Richard Linklater" },
  { id: 1401344, name: "Robert Eggers" },
  { id: 2041253, name: "Ari Aster" },

  // --- VANGUARDIA Y CINE DE AUTOR EUROPEO ---
  { id: 12499, name: "Lars von Trier" },
  { id: 21501, name: "Yorgos Lanthimos" },
  { id: 423, name: "Pedro Almodóvar" },
  { id: 494, name: "Ingmar Bergman" },
  { id: 3316, name: "Jean-Luc Godard" },
  { id: 2532, name: "François Truffaut" },
  { id: 12151, name: "Michael Haneke" },
  { id: 2458, name: "Krzysztof Kieślowski" },
  { id: 62771, name: "Béla Tarr" },

  // --- MAESTROS Y CULTO ASIÁTICO ---
  { id: 5026, name: "Akira Kurosawa" },
  { id: 12453, name: "Wong Kar-wai" },
  { id: 10255, name: "Park Chan-wook" },
  { id: 21684, name: "Bong Joon Ho" },
  { id: 31505, name: "Satoshi Kon" },
  { id: 608, name: "Hayao Miyazaki" },
  { id: 3127, name: "Takeshi Kitano" },
];
export const EUROPEAN_DIRECTORS = [
  { id: 12499, name: "Lars von Trier" },
  { id: 21501, name: "Yorgos Lanthimos" },
  { id: 423, name: "Pedro Almodóvar" },
  { id: 494, name: "Ingmar Bergman" },
  { id: 3316, name: "Jean-Luc Godard" },
  { id: 2532, name: "François Truffaut" },
  { id: 12151, name: "Michael Haneke" },
  { id: 2458, name: "Krzysztof Kieślowski" },
  { id: 62771, name: "Béla Tarr" },
];

export const ASIAN_DIRECTORS = [
  { id: 5026, name: "Akira Kurosawa" },
  { id: 12453, name: "Wong Kar-wai" },
  { id: 10255, name: "Park Chan-wook" },
  { id: 21684, name: "Bong Joon Ho" },
  { id: 31505, name: "Satoshi Kon" },
  { id: 608, name: "Hayao Miyazaki" },
  { id: 3127, name: "Takeshi Kitano" },
];

export const WOMEN_DIRECTORS = [
  { id: 1530907, name: "Julia Ducournau" },
  { id: 1827402, name: "Coralie Fargeat" },
  { id: 10764, name: "Claire Denis" },
  { id: 54930, name: "Célence Sciamma" },
  { id: 2168, name: "Sofia Coppola" },
  { id: 137427, name: "Greta Gerwig" },
  { id: 85094, name: "Lynne Ramsay" },
  { id: 68886, name: "Agnès Varda" },
];
export const MASTER_DIRECTORS = [
  { id: 240, name: "Stanley Kubrick" },
  { id: 5602, name: "David Lynch" },
  { id: 224, name: "David Cronenberg" },
  { id: 3776, name: "Michael Haneke" },
  { id: 1032, name: "Martin Scorsese" },
  { id: 138, name: "Quentin Tarantino" },
  { id: 1243, name: "David Fincher" },
  { id: 11825, name: "Gaspar Noé" },
  { id: 7229, name: "Yorgos Lanthimos" },
  { id: 21684, name: "Lars von Trier" },
];
export const INDIE_COMPANIES = [
  { id: 41077, name: "A24" },
  { id: 91918, name: "NEON" },
];

export const CULT_GENRES = [
  { id: 18, name: "Drama" },
  { id: 53, name: "Thriller" },
  { id: 80, name: "Crimen" },
  { id: 27, name: "Terror" },
  { id: 9648, name: "Misterio" },
  { id: 28, name: "Acción" },
];
export const CATEGORIES = [
  { id: "18", label: "Drama", type: "genre" },
  { id: "53", label: "Thriller / Suspenso", type: "genre" },
  { id: "878", label: "Ciencia Ficción", type: "genre" },
  { id: "27", label: "Terror", type: "genre" },
  {
    id: "dark-comedy",
    label: "Comedia Oscura",
    type: "keyword",
    keywordId: "10183",
  },
  {
    id: "psychological-horror",
    label: "Terror Psicológico",
    type: "keyword",
    keywordId: "233238",
  },
  {
    id: "cult-classic",
    label: "Cine de Culto",
    type: "keyword",
    keywordId: "9840",
  },
  { id: "a24", label: "A24 Studio", type: "company", companyId: "41077" },
  { id: "neon", label: "NEON", type: "company", companyId: "7405" },
  { id: "master-directors", label: "Directores Consagrados", type: "masters" },
  {
    id: "asian-masters",
    label: "Maestros y Culto Asiático",
    type: "asian_masters",
  },
  {
    id: "women-directors",
    label: "Directoras de Culto",
    type: "women_directors",
  },
];

import fightClubImg from "../images/fight-club.jpg";
import spaceOdiseyImg from "../images/space-odisey.jpg";
import midSommarImg from "../images/midsommar.jpg";
import fearImg from "../images/fear.jpg";

export const FEATURED_CULT_MOVIES = [
  {
    id: 2001,
    title: "2001: A Space Odyssey",
    director: "Stanley Kubrick",
    tag: "OBRA MAESTRA",
    overview:
      "Una odisea visual que redefinió los límites del cine de ciencia ficción y la narrativa existencial.",
    description:
      "Una odisea visual que redefinió los límites del cine de ciencia ficción y la narrativa existencial.",
    backdrop: spaceOdiseyImg,
    release_date: "1968-04-02",
    vote_average: 8.3,
  },
  {
    id: 493922,
    title: "Midsommar",
    director: "Ari Aster",
    tag: "HORROR PSICOLÓGICO",
    overview:
      "El terror no siempre se esconde en la oscuridad. Un ritual pagano bajo el sol de medianoche sueco.",
    description:
      "El terror no siempre se esconde en la oscuridad. Un ritual pagano bajo el sol de medianoche sueco.",
    backdrop: midSommarImg,
    release_date: "2019-07-03",
    vote_average: 7.2,
  },
  {
    id: 550,
    title: "Fight Club",
    director: "David Fincher",
    tag: "CINE DE CULTO",
    overview:
      "Un viaje caótico a través de la insatisfacción consumista y el nacimiento de una anarquía psicológica.",
    description:
      "Un viaje caótico a través de la insatisfacción consumista y el nacimiento de una anarquía psicológica.",
    backdrop: fightClubImg,
    release_date: "1999-10-15",
    vote_average: 8.4,
  },
  {
    id: 1878,
    title: "Fear and Loathing in Las Vegas",
    director: "Terry Gilliam",
    tag: "CINE PSICODÉLICO",
    overview:
      "Un periodista y su psicótico abogado viajan a Las Vegas en un descapotable rojo, propulsados por un arsenal de sustancias y un salvaje cinismo americano.",
    description:
      "Un periodista y su psicótico abogado viajan a Las Vegas en un descapotable rojo, propulsados por un arsenal de sustancias y un salvaje cinismo americano.",
    backdrop: fearImg,
    release_date: "1998-05-22",
    vote_average: 7.2,
  },
];
