const starterCravings = {
  dokkaebi: ['kimbap', 'cookies', 'chips', 'corn-dog'],
  imugi: ['boba', 'cookies', 'candy']
};

const starterMasterCravings = {
  dokkaebi: {
    masterCraving: 'Check my Journal favorites: not rolled, not baked, and shaped like an ancient creature.',
    masterTarget: 'dino-nuggets'
  },
  imugi: {
    masterCraving: 'Among the chewy treats I love in the Journal, bring the fiery red one cooked on the stove.',
    masterTarget: 'spicy-tteokbokki'
  }
};

const folkloreGuests = {
  gumiho: {
    name: 'Gumiho', nameKo: '구미호', alt: 'A pink fox cub with a fan of fluffy tails',
    craving: 'Something sweet and fruity…', favorites: ['candy', 'cupcake'], likes: ['boba'],
    masterCraving: 'Forget fruit and frosting—check my Journal favorites for the fizzy treat with a glass secret!',
    masterTarget: 'ramune',
    favoriteMove: 'sway', favoriteLine: 'Gumiho sways and fans out its fluffy tails.', palette: '#f3bbbc',
    eyes: '#ffd0b5', face: { 'mouth-y': 50.5, 'eye-y': 46, 'left-eye-x': 37, 'right-eye-x': 61.5, 'eye-width': 12, 'eye-height': 13 }, giggleRate: 1.12
  },
  haetae: {
    name: 'Haetae', nameKo: '해태', alt: 'A golden lion cub with a teal mane and a little horn',
    craving: 'Something savory with a crisp edge!', favorites: ['corn-dog', 'chips'], likes: ['kimbap'],
    masterCraving: 'Look at my crisp favorites in the Journal—this one comes from the sea with a lacy golden coat.',
    masterTarget: 'shrimp-tempura',
    favoriteMove: 'happy', favoriteLine: 'Haetae gives the crispiest bite a proud little hop.', palette: '#f5cc9d',
    eyes: '#ffd478', face: { 'mouth-y': 46.5, 'eye-y': 41, 'left-eye-x': 35.5, 'right-eye-x': 63.5 }, giggleRate: 0.98
  },
  bulgasari: {
    name: 'Bulgasari', nameKo: '불가사리', alt: 'A round purple creature with little bronze scales',
    craving: 'Something that makes a loud crunch!', favorites: ['chips', 'cookies'], likes: ['corn-dog'],
    masterCraving: 'Not a loud crunch this time! Check what else I love in the Journal—bring the steaming red bowl.',
    masterTarget: 'spicy-ramen',
    favoriteMove: 'happy', favoriteLine: 'Bulgasari bounces at the sound of that crunch.', palette: '#d5c0ea',
    eyes: '#ba82ab', face: { 'mouth-y': 47.5, 'eye-y': 41, 'left-eye-x': 36, 'right-eye-x': 64 }, giggleRate: 0.86
  },
  samjokgu: {
    name: 'Samjokgu', nameKo: '삼족구', alt: 'A floppy-eared blue and cream puppy with three paws',
    craving: 'Something savory I can nibble!', favorites: ['kimbap', 'corn-dog'], likes: ['chips'],
    masterCraving: 'Among my Journal favorites, skip the sea and the stove—bring the creamy triangle on soft bread.',
    masterTarget: 'egg-sandwich',
    favoriteMove: 'happy', favoriteLine: 'Samjokgu does a puppy bounce for another bite.', palette: '#c7dcf4',
    eyes: '#fff0d3', face: { 'mouth-y': 46, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 62.5 }, giggleRate: 1.07
  },
  oktokki: {
    name: 'Oktokki', nameKo: '옥토끼', alt: 'A white moon rabbit with lavender ears and a crescent mark',
    craving: 'Something soft and sweet…', favorites: ['cupcake'], likes: ['cookies', 'boba'],
    masterCraving: 'Not my sweet baked favorite! Check the Journal for the green-layered triangle I love.',
    masterTarget: 'cucumber-sandwich',
    favoriteMove: 'happy', favoriteLine: 'Oktokki gives a tiny moon-hop for the soft bite.', palette: '#e1d5f8',
    eyes: '#fff1ef', face: { 'mouth-y': 52.5, 'eye-y': 47.5, 'left-eye-x': 35.5, 'right-eye-x': 63, 'eye-width': 13 }, giggleRate: 1.17
  },
  baekho: {
    name: 'Baekho', nameKo: '백호', alt: 'A white tiger cub with deep blue stripes',
    craving: 'Something salty and crunchy!', favorites: ['chips', 'kimbap'], likes: ['corn-dog'],
    masterCraving: 'Skip the salty crunch—check my Journal favorites for a chilled rice bowl topped with coral fish.',
    masterTarget: 'salmon-poke',
    favoriteMove: 'happy', favoriteLine: 'Baekho perks up and hops at the savory crunch.', palette: '#ceddf2',
    eyes: '#fff5f2', face: { 'mouth-y': 47, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 62.5 }, giggleRate: 1.02
  },
  cheongnyong: {
    name: 'Cheongnyong', nameKo: '청룡', alt: 'A blue cloud dragon with pearly horns',
    craving: 'Something cool with a chewy surprise…', favorites: ['boba'], likes: ['candy', 'kimbap'],
    masterCraving: 'Not my drink with pearls! Check my Journal favorites for the ruby-topped bowl in a teal dish.',
    masterTarget: 'tuna-poke',
    favoriteMove: 'sway', favoriteLine: 'Cheongnyong rocks happily after finding a pearl in the sip.', palette: '#bbdfef',
    eyes: '#60c5f7', face: { 'mouth-y': 47.5, 'eye-y': 40.5, 'left-eye-x': 36, 'right-eye-x': 63.5 }, giggleRate: 0.91
  },
  jujak: {
    name: 'Jujak', nameKo: '주작', alt: 'A little vermilion bird with golden wing feathers',
    craving: 'Something golden and warm!', favorites: ['cookies', 'corn-dog'], likes: ['cupcake', 'chips'],
    masterCraving: 'From my Journal favorites, bring the hottest one of all—simmered in a pot with curly strands.',
    masterTarget: 'spicy-ramen',
    favoriteMove: 'happy', favoriteLine: 'Jujak does a fluttering hop for the golden bite.', palette: '#f8bd9a',
    eyes: '#fc704b', face: { 'mouth-y': 46.5, 'eye-y': 41, 'left-eye-x': 36, 'right-eye-x': 63.6 }, giggleRate: 1.19
  },
  hyeonmu: {
    name: 'Hyeonmu', nameKo: '현무', alt: 'A round lavender turtle with a mint serpent around its shell',
    craving: 'Something chewy I can take my time with…', favorites: ['candy', 'cookies'], likes: ['cupcake', 'boba'],
    masterCraving: 'Not candy, not bread—check my Journal favorites for the fresh savory bowl with green toppings.',
    masterTarget: 'tuna-poke',
    favoriteMove: 'sway', favoriteLine: 'Hyeonmu takes its time, then settles into a pleased sway.', palette: '#cbd0ed',
    eyes: '#cdc5fa', face: { 'mouth-y': 48.5, 'eye-y': 42.5, 'left-eye-x': 36, 'right-eye-x': 63.2 }, giggleRate: 0.83
  },
  yeongno: {
    name: 'Yeongno', nameKo: '영노', alt: 'A round lime and lilac cloud creature with a coral crest',
    craving: 'Something chewy with a little bounce!', favorites: ['boba', 'candy'], likes: ['corn-dog', 'cupcake'],
    masterCraving: 'Skip the chewy treats! Check my Journal favorites for the pale-blue sparkling sip.',
    masterTarget: 'ramune',
    favoriteMove: 'happy', favoriteLine: 'Yeongno bobs up like a little cloud at the chewy treat.', palette: '#d6e9bd',
    eyes: '#e2f1a7', face: { 'mouth-y': 47, 'eye-y': 41.2, 'left-eye-x': 35.5, 'right-eye-x': 63.5 }, giggleRate: 1.1
  },
  samjogo: {
    name: 'Samjogo', nameKo: '삼족오', alt: 'A plump plum-charcoal three-legged sun crow with a glowing golden sun halo',
    craving: 'Something piping hot and extra spicy!', favorites: ['spicy-ramen', 'spicy-tteokbokki'], likes: ['corn-dog', 'shrimp-tempura', 'chips'],
    masterCraving: 'Of my two fiery favorites in the Journal, skip the broth pot—bring the glossy skillet cylinders.',
    masterTarget: 'spicy-tteokbokki',
    favoriteMove: 'happy', favoriteLine: 'Samjogo puffs out its sunny chest feathers with a warm chirp!', palette: '#f5cf93',
    eyes: '#694573', face: { 'mouth-y': 48.4, 'eye-y': 42.3, 'left-eye-x': 36.4, 'right-eye-x': 63.6, 'eye-width': 14, 'eye-height': 15 }, giggleRate: 1.14
  },
  bonghwang: {
    name: 'Bonghwang', nameKo: '봉황', alt: 'A pastel rose-gold and turquoise royal phoenix chick with curling head plumes',
    craving: 'Something light, golden, and airy-crisp!', favorites: ['shrimp-tempura', 'sweet-potato-tempura'], likes: ['cupcake', 'star-nuggets', 'cookies'],
    masterCraving: 'Of my two airy fried favorites in the Journal, skip the seafood—bring the purple-edged slices.',
    masterTarget: 'sweet-potato-tempura',
    favoriteMove: 'sway', favoriteLine: 'Bonghwang fans its pastel tail plumes in a graceful sway.', palette: '#f8c6be',
    eyes: '#ffc8b7', face: { 'mouth-y': 46.5, 'eye-y': 40.9, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 1.18
  },
  girin: {
    name: 'Girin', nameKo: '기린', alt: 'A buttercream and sage spotted unicorn-fawn with a tiny striped coral horn',
    craving: 'Something fresh and green on soft bread…', favorites: ['cucumber-sandwich', 'cucumber-maki'], likes: ['kimbap', 'egg-sandwich', 'tuna-poke'],
    masterCraving: 'Of my green favorites in the Journal, skip the bread—bring the bite wrapped in dark seaweed.',
    masterTarget: 'cucumber-maki',
    favoriteMove: 'sway', favoriteLine: 'Girin gives a gentle woodland nod and sways its leafy ruff.', palette: '#d8ecc7',
    eyes: '#ffebb8', face: { 'mouth-y': 47, 'eye-y': 40.9, 'left-eye-x': 36.1, 'right-eye-x': 63.9, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 1.05
  },
  inmyeonjo: {
    name: 'Inmyeonjo', nameKo: '인면조', alt: 'A pastel lavender mythical songbird spirit with a warm peach face and teal-gold crest',
    craving: 'Something cool, fizzy, and sparkling!', favorites: ['ramune', 'boba'], likes: ['candy', 'cupcake', 'salmon-poke'],
    masterCraving: 'Of my two chilled favorites in the Journal, skip the fizz—bring the caramel cup with a domed lid.',
    masterTarget: 'boba',
    favoriteMove: 'sway', favoriteLine: 'Inmyeonjo hums a cheerful little melody after every sip.', palette: '#dfd2f4',
    eyes: '#ffe7d6', face: { 'mouth-y': 46.5, 'eye-y': 40, 'left-eye-x': 36.1, 'right-eye-x': 63.9, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 1.21
  },
  jangsanbeom: {
    name: 'Jangsanbeom', nameKo: '장산범', alt: 'A snowy white and icy-blue mountain lynx cub with tufted ears and pink paw pads',
    craving: 'Something fresh from the sea over warm rice!', favorites: ['salmon-nigiri', 'salmon-poke'], likes: ['tuna-poke', 'shrimp-tempura', 'kimbap'],
    masterCraving: 'Of my coral-fish favorites in the Journal, skip the bowl—bring the glazed oval bed of rice.',
    masterTarget: 'salmon-nigiri',
    favoriteMove: 'happy', favoriteLine: 'Jangsanbeom purrs softly and hops on snowy paws!', palette: '#d2e4f4',
    eyes: '#eef6ff', face: { 'mouth-y': 48.7, 'eye-y': 42.2, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 0.96
  },
  sapsali: {
    name: 'Sapsali', nameKo: '삽살이', alt: 'A fluffy honey-caramel shaggy spirit-dog puppy with floppy ears and a red bell collar',
    craving: 'Something crispy shaped like a fun friend!', favorites: ['dino-nuggets', 'star-nuggets'], likes: ['corn-dog', 'chips', 'cookies'],
    masterCraving: 'Of my crispy shaped favorites in the Journal, skip the reptiles—bring the ones from the night sky.',
    masterTarget: 'star-nuggets',
    favoriteMove: 'happy', favoriteLine: 'Sapsali wags so hard its little golden collar bell jingles!', palette: '#efd2aa',
    eyes: '#f0bb7d', face: { 'mouth-y': 46.5, 'eye-y': 40.9, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 1.03
  },
  kkachihorangi: {
    name: 'Kkachi Horangi', nameKo: '까치호랑이', alt: 'A marigold folk-art tiger cub with plum stripes, a sky scarf, and a magpie feather tuft',
    craving: 'Something creamy tucked inside fluffy bread…', favorites: ['egg-sandwich', 'cucumber-sandwich'], likes: ['cookies', 'cupcake', 'star-nuggets'],
    masterCraving: 'Of my two fluffy bread favorites in the Journal, skip the golden filling—bring the cool green rounds.',
    masterTarget: 'cucumber-sandwich',
    favoriteMove: 'happy', favoriteLine: 'Kkachi Horangi grins wide and bounces like a folk painting come alive!', palette: '#f7ce97',
    eyes: '#ffbe57', face: { 'mouth-y': 45.7, 'eye-y': 39.1, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 0.99
  },
  dukkeobi: {
    name: 'Dukkeobi', nameKo: '두꺼비', alt: 'A plump sage-jade Korean folklore lucky toad with a golden coin charm on its forehead',
    craving: 'Something colorful rolled up in seaweed!', favorites: ['kimbap', 'cucumber-maki'], likes: ['salmon-nigiri', 'tuna-poke', 'ramune'],
    masterCraving: 'Of my two seaweed-wrapped favorites in the Journal, bring the one with three colorful fillings inside.',
    masterTarget: 'kimbap',
    favoriteMove: 'happy', favoriteLine: 'Dukkeobi puffs its rosy cheeks and gives a lucky little toad-hop!', palette: '#cdebc4',
    eyes: '#a4df9a', face: { 'mouth-y': 44.8, 'eye-y': 37.8, 'left-eye-x': 35.7, 'right-eye-x': 65.2, 'eye-width': 15, 'eye-height': 17 }, giggleRate: 0.95
  },
  eoduksini: {
    name: 'Eoduksini', nameKo: '어둑시니', alt: 'A cuddly starry twilight-indigo shadow puff sprite with golden eyes and a crescent moon collar',
    craving: 'Something hot, red, and chewy in glossy sauce!', favorites: ['spicy-tteokbokki', 'spicy-ramen'], likes: ['candy', 'boba', 'corn-dog'],
    masterCraving: 'Of my two fiery favorites in the Journal, skip the skillet—bring the soup bowl with a soft egg.',
    masterTarget: 'spicy-ramen',
    favoriteMove: 'happy', favoriteLine: 'Eoduksini puffs up happily with twinkling little star freckles!', palette: '#cbc5ed',
    eyes: '#574982', face: { 'mouth-y': 46.7, 'eye-y': 38.6, 'left-eye-x': 34.5, 'right-eye-x': 65.5, 'eye-width': 16, 'eye-height': 18 }, giggleRate: 0.88
  },
  cheonma: {
    name: 'Cheonma', nameKo: '천마', alt: 'A pearly-white Silla heavenly winged horse cub with a lavender cloud mane and pastel wings',
    craving: 'A colorful rice bowl packed with ruby fish!', favorites: ['tuna-poke', 'salmon-poke'], likes: ['salmon-nigiri', 'ramune', 'cupcake'],
    masterCraving: 'Of my two colorful bowls in the Journal, skip the ruby fish—bring the sage bowl with mango bits.',
    masterTarget: 'salmon-poke',
    favoriteMove: 'sway', favoriteLine: 'Cheonma flutters its cloud-soft wings and prances in the air!', palette: '#e4d6f8',
    eyes: '#faf5ff', face: { 'mouth-y': 49.2, 'eye-y': 42.2, 'left-eye-x': 35.7, 'right-eye-x': 63.8, 'eye-width': 14, 'eye-height': 16 }, giggleRate: 1.13
  },
  jara: {
    name: 'Jara', nameKo: '자라', alt: 'A Sea Palace aqua-mint softshell turtle cub with a golden-rimmed shell and pink ribbon bow',
    craving: 'Something chilled, sweet, and full of pearls!', favorites: ['boba', 'ramune'], likes: ['salmon-poke', 'cucumber-maki', 'candy'],
    masterCraving: 'Of my two cool drinks in the Journal, skip the tapioca pearls—bring the bottle sealed with a marble.',
    masterTarget: 'ramune',
    favoriteMove: 'sway', favoriteLine: 'Jara tucks its little flippers and sways like a wave in the Sea Palace!', palette: '#bfeae3',
    eyes: '#94e6db', face: { 'mouth-y': 46.5, 'eye-y': 38.7, 'left-eye-x': 35.2, 'right-eye-x': 65.2, 'eye-width': 15, 'eye-height': 17 }, giggleRate: 1.06
  },
  bandalgom: {
    name: 'Bandalgom', nameKo: '반달곰', alt: 'A cuddly plum-cocoa Korean Asiatic moon bear cub with a bright golden crescent chest mark and tiny leaf sprout',
    craving: 'Something warm and gooey fresh from the oven!', favorites: ['cookies', 'cupcake'], likes: ['sweet-potato-tempura', 'egg-sandwich', 'corn-dog'],
    masterCraving: 'Of my two oven-baked favorites in the Journal, skip the chocolate chips—bring the pink-swirled wrapper.',
    masterTarget: 'cupcake',
    favoriteMove: 'happy', favoriteLine: 'Bandalgom pats its crescent-moon belly and does a cozy bear hop!', palette: '#dcd0df',
    eyes: '#705973', face: { 'mouth-y': 47.8, 'eye-y': 41.3, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 14, 'eye-height': 16 }, giggleRate: 0.9
  },
  dokkaebibul: {
    name: 'Dokkaebibul', nameKo: '도깨비불', alt: 'A playful pastel cerulean and mint blue will-o-the-wisp flame spirit with a lilac crest',
    craving: 'Something sweet and golden dipped in airy batter!', favorites: ['sweet-potato-tempura', 'cupcake'], likes: ['spicy-ramen', 'corn-dog', 'ramune'],
    masterCraving: 'Of my sweet favorites in the Journal, skip the frying pan—bring the frosted treat from the pastel oven.',
    masterTarget: 'cupcake',
    favoriteMove: 'happy', favoriteLine: 'Dokkaebibul flickers bright aqua and floats into a joyful hop!', palette: '#bfe3f5',
    eyes: '#86d8f2', face: { 'mouth-y': 46.1, 'eye-y': 40.9, 'left-eye-x': 36.5, 'right-eye-x': 63.5, 'eye-width': 15, 'eye-height': 16 }, giggleRate: 1.16
  }
};
