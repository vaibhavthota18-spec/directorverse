export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  boxOffice: string;
  poster: string;
}

export interface DirectorDetail {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  portrait: string;
  nationality: string;
  born: string;
  yearsActive: string;
  genres: string[];
  bio: string;
  totalFilms: number;
  shortFilms: number;
  avgRating: number;
  academyAwards: number;
  highestBoxOffice: string;
  filmography: Movie[];
  mostPopular: Movie[];
}

export const nolanDetail: DirectorDetail = {
  id: 'nolan',
  name: 'Christopher Nolan',
  firstName: 'CHRISTOPHER',
  lastName: 'NOLAN',
  portrait: '/images/directors/nolan.jpg',
  nationality: 'British-American',
  born: '30 July 1970',
  yearsActive: '1998 – Present',
  genres: ['Sci-Fi', 'Thriller', 'Drama'],
  bio: 'Christopher Nolan is an Academy Award-winning filmmaker known for visually spectacular films, nonlinear storytelling, and thought-provoking science fiction that challenges the boundaries of time, space, and human imagination.',
  totalFilms: 11,
  shortFilms: 1,
  avgRating: 8.7,
  academyAwards: 151,
  highestBoxOffice: '$3.1B+',
  filmography: [
    { id: 'following', title: 'Following', year: 1998, rating: 7.5, boxOffice: '70m', poster: '/images/universes/dc.jpg' },
    { id: 'memento', title: 'Memento', year: 2000, rating: 8.4, boxOffice: '113m', poster: '/images/universes/dc.jpg' },
    { id: 'insomnia', title: 'Insomnia', year: 2002, rating: 7.2, boxOffice: '118m', poster: '/images/universes/dc.jpg' },
    { id: 'batman-begins', title: 'Batman Begins', year: 2005, rating: 8.3, boxOffice: '140m', poster: '/images/universes/dc.jpg' },
    { id: 'the-prestige', title: 'The Prestige', year: 2006, rating: 8.5, boxOffice: '130m', poster: '/images/universes/marvel.jpg' },
    { id: 'the-dark-knight', title: 'The Dark Knight', year: 2008, rating: 9.0, boxOffice: '152m', poster: '/images/universes/dc.jpg' },
    { id: 'inception', title: 'Inception', year: 2010, rating: 8.8, boxOffice: '148m', poster: '/images/universes/marvel.jpg' },
    { id: 'tdkr', title: 'The Dark Knight Rises', year: 2012, rating: 8.4, boxOffice: '164m', poster: '/images/universes/dc.jpg' },
    { id: 'interstellar', title: 'Interstellar', year: 2014, rating: 8.7, boxOffice: '169m', poster: '/images/universes/starwars.jpg' },
    { id: 'dunkirk', title: 'Dunkirk', year: 2017, rating: 7.8, boxOffice: '106m', poster: '/images/universes/harrypotter.jpg' },
    { id: 'tenet', title: 'Tenet', year: 2020, rating: 7.4, boxOffice: '150m', poster: '/images/universes/pixar.jpg' },
    { id: 'oppenheimer', title: 'Oppenheimer', year: 2023, rating: 8.8, boxOffice: '180m', poster: '/images/universes/oscars.jpg' },
  ],
  mostPopular: [
    { id: 'the-dark-knight', title: 'The Dark Knight', year: 2008, rating: 9.0, boxOffice: '152m', poster: '/images/universes/dc.jpg' },
    { id: 'inception', title: 'Inception', year: 2010, rating: 8.8, boxOffice: '148m', poster: '/images/universes/marvel.jpg' },
    { id: 'oppenheimer', title: 'Oppenheimer', year: 2023, rating: 8.8, boxOffice: '180m', poster: '/images/universes/oscars.jpg' },
    { id: 'interstellar', title: 'Interstellar', year: 2014, rating: 8.7, boxOffice: '169m', poster: '/images/universes/starwars.jpg' },
    { id: 'the-prestige', title: 'The Prestige', year: 2006, rating: 8.5, boxOffice: '130m', poster: '/images/universes/marvel.jpg' },
  ],
};
