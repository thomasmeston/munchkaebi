const starterCravings = {
  dokkaebi: ['kimbap', 'cookies', 'chips', 'corn-dog'],
  imugi: ['boba', 'cookies', 'candy']
};

const folkloreGuests = {
  gumiho: {
    name: 'Gumiho', nameKo: '구미호', alt: 'A pink fox cub with a fan of fluffy tails',
    craving: 'Something sweet and fruity…', favorites: ['candy', 'cupcake'], likes: ['boba'],
    favoriteMove: 'sway', favoriteLine: 'Gumiho sways and fans out its fluffy tails.', palette: '#f3bbbc',
    eyes: '#ffd0b5', face: { 'mouth-y': 50.5, 'eye-y': 46, 'left-eye-x': 37, 'right-eye-x': 61.5, 'eye-width': 12, 'eye-height': 13 }, giggleRate: 1.12
  },
  haetae: {
    name: 'Haetae', nameKo: '해태', alt: 'A golden lion cub with a teal mane and a little horn',
    craving: 'Something savory with a crisp edge!', favorites: ['corn-dog', 'chips'], likes: ['kimbap'],
    favoriteMove: 'happy', favoriteLine: 'Haetae gives the crispiest bite a proud little hop.', palette: '#f5cc9d',
    eyes: '#ffd478', face: { 'mouth-y': 46.5, 'eye-y': 41, 'left-eye-x': 35.5, 'right-eye-x': 63.5 }, giggleRate: 0.98
  },
  bulgasari: {
    name: 'Bulgasari', nameKo: '불가사리', alt: 'A round purple creature with little bronze scales',
    craving: 'Something that makes a loud crunch!', favorites: ['chips', 'cookies'], likes: ['corn-dog'],
    favoriteMove: 'happy', favoriteLine: 'Bulgasari bounces at the sound of that crunch.', palette: '#d5c0ea',
    eyes: '#ba82ab', face: { 'mouth-y': 47.5, 'eye-y': 41, 'left-eye-x': 36, 'right-eye-x': 64 }, giggleRate: 0.86
  },
  samjokgu: {
    name: 'Samjokgu', nameKo: '삼족구', alt: 'A floppy-eared blue and cream puppy with three paws',
    craving: 'Something savory I can nibble!', favorites: ['kimbap', 'corn-dog'], likes: ['chips'],
    favoriteMove: 'happy', favoriteLine: 'Samjokgu does a puppy bounce for another bite.', palette: '#c7dcf4',
    eyes: '#fff0d3', face: { 'mouth-y': 46, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 62.5 }, giggleRate: 1.07
  },
  oktokki: {
    name: 'Oktokki', nameKo: '옥토끼', alt: 'A white moon rabbit with lavender ears and a crescent mark',
    craving: 'Something soft and sweet…', favorites: ['cupcake'], likes: ['cookies', 'boba'],
    favoriteMove: 'happy', favoriteLine: 'Oktokki gives a tiny moon-hop for the soft bite.', palette: '#e1d5f8',
    eyes: '#fff1ef', face: { 'mouth-y': 52.5, 'eye-y': 47.5, 'left-eye-x': 35.5, 'right-eye-x': 63, 'eye-width': 13 }, giggleRate: 1.17
  },
  baekho: {
    name: 'Baekho', nameKo: '백호', alt: 'A white tiger cub with deep blue stripes',
    craving: 'Something salty and crunchy!', favorites: ['chips', 'kimbap'], likes: ['corn-dog'],
    favoriteMove: 'happy', favoriteLine: 'Baekho perks up and hops at the savory crunch.', palette: '#ceddf2',
    eyes: '#fff5f2', face: { 'mouth-y': 47, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 62.5 }, giggleRate: 1.02
  },
  cheongnyong: {
    name: 'Cheongnyong', nameKo: '청룡', alt: 'A blue cloud dragon with pearly horns',
    craving: 'Something cool with a chewy surprise…', favorites: ['boba'], likes: ['candy', 'kimbap'],
    favoriteMove: 'sway', favoriteLine: 'Cheongnyong rocks happily after finding a pearl in the sip.', palette: '#bbdfef',
    eyes: '#60c5f7', face: { 'mouth-y': 47.5, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 63.5 }, giggleRate: 0.91
  },
  jujak: {
    name: 'Jujak', nameKo: '주작', alt: 'A little vermilion bird with golden wing feathers',
    craving: 'Something golden and warm!', favorites: ['cookies', 'corn-dog'], likes: ['cupcake', 'chips'],
    favoriteMove: 'happy', favoriteLine: 'Jujak does a fluttering hop for the golden bite.', palette: '#f8bd9a',
    eyes: '#fc704b', face: { 'mouth-y': 46.5, 'eye-y': 41, 'left-eye-x': 36, 'right-eye-x': 63.6 }, giggleRate: 1.19
  },
  hyeonmu: {
    name: 'Hyeonmu', nameKo: '현무', alt: 'A round lavender turtle with a mint serpent around its shell',
    craving: 'Something chewy I can take my time with…', favorites: ['candy', 'cookies'], likes: ['cupcake', 'boba'],
    favoriteMove: 'sway', favoriteLine: 'Hyeonmu takes its time, then settles into a pleased sway.', palette: '#cbd0ed',
    eyes: '#cdc5fa', face: { 'mouth-y': 48.5, 'eye-y': 42.5, 'left-eye-x': 36, 'right-eye-x': 63.2 }, giggleRate: 0.83
  },
  yeongno: {
    name: 'Yeongno', nameKo: '영노', alt: 'A round lime and lilac cloud creature with a coral crest',
    craving: 'Something chewy with a little bounce!', favorites: ['boba', 'candy'], likes: ['corn-dog', 'cupcake'],
    favoriteMove: 'happy', favoriteLine: 'Yeongno bobs up like a little cloud at the chewy treat.', palette: '#d6e9bd',
    eyes: '#e2f1a7', face: { 'mouth-y': 47, 'eye-y': 41.2, 'left-eye-x': 35.5, 'right-eye-x': 63.5 }, giggleRate: 1.1
  }
};
