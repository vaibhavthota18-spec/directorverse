export interface Universe {
  id: string;
  name: string;
  image: string;
  icon: string;
}

export const universes: Universe[] = [
  {
    id: 'marvel',
    name: 'MARVEL STUDIOS',
    image: '/images/universes/marvel.jpg',
    icon: 'Ⓜ',
  },
  {
    id: 'dc',
    name: 'DC STUDIOS',
    image: '/images/universes/dc.jpg',
    icon: 'DC',
  },
  {
    id: 'starwars',
    name: 'STAR WARS',
    image: '/images/universes/starwars.jpg',
    icon: '⚔',
  },
  {
    id: 'harrypotter',
    name: 'HARRY POTTER',
    image: '/images/universes/harrypotter.jpg',
    icon: 'HP',
  },
  {
    id: 'pixar',
    name: 'PIXAR',
    image: '/images/universes/pixar.jpg',
    icon: '🎬',
  },
  {
    id: 'ghibli',
    name: 'STUDIO GHIBLI',
    image: '/images/universes/ghibli.jpg',
    icon: '🌿',
  },
  {
    id: 'animation',
    name: 'ANIMATION',
    image: '/images/universes/animation.jpg',
    icon: '🎞',
  },
  {
    id: 'oscars',
    name: 'OSCAR WINNERS',
    image: '/images/universes/oscars.jpg',
    icon: '🏆',
  },
];
