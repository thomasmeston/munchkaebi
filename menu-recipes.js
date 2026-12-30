const menuFamilies = {
  ramen: {
    name: 'Ramen', style: 'noodles', cue: 'Slurp!', traits: 'Very spicy · Chewy', hot: true,
    steps: [
      { label: 'Heat stove', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pot', applianceState: 'off', fx: 'ignite', working: 'Igniting the burner under the ramen pot…', sound: 'step-2', instruction: 'Turn the stove knob to heat the simmering ramen pot.' },
      { label: 'Broth', action: 'Pour broth', gesture: 'drag', toolArt: 'broth', station: 'pot', applianceState: 'hot', workingArt: 'public/gen/prep/ramen-broth-pot.png', stageCount: 1, fx: 'pour', pourVessel: 'ladle', fxColor: '#e65532', working: 'Pouring steaming spicy broth into the pot…', sound: 'step-2', instruction: 'Drag the spicy red-orange broth ladle into the hot pot.' },
      { label: 'Noodles', action: 'Add noodles', gesture: 'drag', toolArt: 'noodles', station: 'pot', applianceState: 'hot', stageArt: 'public/gen/prep/ramen-broth-pot.png', workingArt: 'public/gen/prep/ramen-noodles-pot.png', stageCount: 1, fx: 'drop', working: 'Dropping curly noodles into the simmering broth…', sound: 'step-1', instruction: 'Drag the curly noodles into the bubbling ramen broth.' },
      { label: 'Spice', action: 'Add chili', gesture: 'drag', toolArt: 'chili', station: 'pot', applianceState: 'hot', stageArt: 'public/gen/prep/ramen-noodles-pot.png', stageCount: 1, fx: 'sprinkle', fxColor: '#e34234', sound: 'step-3', revealSprite: true, instruction: 'Drag red chili, egg, and scallions into the simmering pot.', working: 'Simmering extra-spicy ramen in the pot…' }
    ],
    favorites: ['bulgasari', 'jujak'], likes: ['haetae', 'yeongno'],
    variants: [{ id: 'spicy-ramen', name: 'Extra-spicy ramen', label: 'Extra-spicy' }]
  },
  sushi: {
    name: 'Sushi', style: 'sushi', cue: 'Nibble!', traits: 'Fresh · Savory',
    steps: [
      { label: 'Rice', action: 'Shape rice', gesture: 'tap', toolArt: 'rice-scoop', station: 'board', workingArt: 'public/gen/prep/sushi-rice-oval.png', fx: 'drop', working: 'Shaping neat oval beds of sushi rice…', sound: 'step-1', instruction: 'Shape the white sushi rice on the wooden board.' },
      { label: 'Fill', action: 'Add topping', gesture: 'drag', toolArt: 'salmon-slice', station: 'board', stageArt: 'public/gen/prep/sushi-rice-oval.png', workingArt: 'public/gen/prep/salmon-nigiri-unplated.png', fx: 'drop', working: 'Draping glossy salmon onto the rice…', sound: 'step-2', instruction: 'Drag the topping onto the sushi rice.' },
      { label: 'Serve', action: 'Finish sushi', gesture: 'tap', toolArt: 'brush', station: 'board', stageArt: 'public/gen/prep/salmon-nigiri-unplated.png', fx: 'frost', fxColor: '#ffd79a', sound: 'step-3', revealSprite: true, instruction: 'Glaze and plate the finished sushi.', working: 'Glazing and setting the sushi on the plate…' }
    ],
    favorites: ['samjokgu', 'cheongnyong'], likes: ['dokkaebi', 'imugi', 'haetae', 'baekho'],
    variants: [
      {
        id: 'salmon-nigiri', name: 'Salmon nigiri', label: 'Salmon nigiri', color: '#f68d79',
        steps: {
          1: { label: 'Salmon', action: 'Lay salmon', gesture: 'drag', toolArt: 'salmon-slice', station: 'board', stageArt: 'public/gen/prep/sushi-rice-oval.png', workingArt: 'public/gen/prep/salmon-nigiri-unplated.png', fx: 'drop', working: 'Draping marbled coral salmon onto the rice…', sound: 'step-2', instruction: 'Drag glossy marbled salmon slices onto the shaped rice.' }
        }
      },
      {
        id: 'cucumber-maki', name: 'Cucumber maki', label: 'Cucumber maki', color: '#79ac61', favorites: ['oktokki', 'baekho'],
        steps: {
          0: { label: 'Rice', action: 'Spread rice', gesture: 'tap', toolArt: 'rice-scoop', station: 'board', workingArt: 'public/gen/prep/maki-sheet.png', stageCount: 1, fx: 'drop', working: 'Spreading sushi rice onto the dark nori sheet…', sound: 'step-1', instruction: 'Spread white sushi rice onto the dark nori sheet on the board.' },
          1: { label: 'Roll', action: 'Roll maki', gesture: 'drag', toolArt: 'cucumber-nori', station: 'board', stageArt: 'public/gen/prep/maki-sheet.png', workingArt: 'public/gen/prep/maki-roll.png', stageCount: 1, fx: 'drop', working: 'Rolling crisp cucumber inside glossy nori…', sound: 'step-2', instruction: 'Drag crisp cucumber onto the rice and roll up the nori.' },
          2: { label: 'Slice', action: 'Slice roll', gesture: 'swipe', toolArt: 'knife', station: 'board', stageArt: 'public/gen/prep/maki-roll.png', stageCount: 1, fx: 'slice', sound: 'step-3', revealSprite: true, instruction: 'Swipe the knife across the roll to slice neat cucumber maki.', working: 'Slicing the two maki bites…' }
        }
      }
    ]
  },
  nuggets: {
    name: 'Chicken nuggets', style: 'nuggets', cue: 'Crunch!', traits: 'Crisp · Savory',
    steps: [
      { label: 'Shape', action: 'Press cutter', gesture: 'tap', toolArt: 'nugget-cutter', station: 'board', workingArt: 'public/gen/prep/nugget-star-raw.png', fx: 'drop', working: 'Pressing star-shaped chicken nuggets…', sound: 'step-1', instruction: 'Press the cutter into the chicken on the cutting board.' },
      { label: 'Coat', action: 'Add crumbs', gesture: 'drag', toolArt: 'breadcrumbs', station: 'board', stageArt: 'public/gen/prep/nugget-star-raw.png', workingArt: 'public/gen/prep/nugget-star-breaded.png', fx: 'sprinkle', fxColor: '#e8b35a', working: 'Coating both shapes in golden crumbs…', sound: 'step-2', instruction: 'Drag golden breadcrumbs over both shapes.' },
      { label: 'Heat pan', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pan', applianceState: 'off', fx: 'ignite', working: 'Heating oil in the frying pan…', sound: 'step-1', instruction: 'Turn the stove knob to heat oil in the frying pan.' },
      { label: 'Fry', action: 'Fry nuggets', gesture: 'drag', toolImg: 'public/gen/prep/nugget-star-breaded.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/nugget-star-breaded.png', fx: 'fry', sound: 'step-3', revealSprite: true, instruction: 'Drag both breaded nuggets into the sizzling frying pan.', working: 'Crisping golden nuggets in the pan…' }
    ],
    favorites: ['dokkaebi', 'samjokgu', 'baekho'], likes: ['imugi', 'haetae', 'bulgasari', 'jujak'],
    variants: [
      { id: 'star-nuggets', name: 'Star-shaped chicken nuggets', label: 'Stars', shape: 'star' },
      {
        id: 'dino-nuggets', name: 'Dinosaur-shaped chicken nuggets', label: 'Dinosaurs', shape: 'dino',
        steps: {
          0: { label: 'Shape', action: 'Press cutter', gesture: 'tap', toolArt: 'nugget-cutter', station: 'board', workingArt: 'public/gen/prep/nugget-dino-raw.png', fx: 'drop', working: 'Pressing dinosaur-shaped chicken nuggets…', sound: 'step-1', instruction: 'Press the dinosaur cutter on the cutting board.' },
          1: { label: 'Coat', action: 'Add crumbs', gesture: 'drag', toolArt: 'breadcrumbs', station: 'board', stageArt: 'public/gen/prep/nugget-dino-raw.png', workingArt: 'public/gen/prep/nugget-dino-breaded.png', fx: 'sprinkle', fxColor: '#e8b35a', working: 'Coating both dinosaurs in golden crumbs…', sound: 'step-2', instruction: 'Drag golden breadcrumbs over both dinosaur shapes.' },
          3: { label: 'Fry', action: 'Fry nuggets', gesture: 'drag', toolImg: 'public/gen/prep/nugget-dino-breaded.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/nugget-dino-breaded.png', fx: 'fry', sound: 'step-3', revealSprite: true, instruction: 'Drag both breaded dino nuggets into the sizzling frying pan.', working: 'Crisping golden dinosaur nuggets in the pan…' }
        }
      }
    ]
  },
  tempura: {
    name: 'Tempura', style: 'tempura', cue: 'Crack!', traits: 'Light · Crisp',
    steps: [
      { label: 'Prep', action: 'Prep pieces', gesture: 'tap', toolImg: 'public/gen/prep/shrimp-raw.png', station: 'board', workingArt: 'public/gen/prep/shrimp-raw.png', fx: 'drop', working: 'Placing fresh shrimp on the cutting board…', sound: 'step-1', instruction: 'Lay the fresh pieces out on the wooden cutting board.' },
      { label: 'Dip', action: 'Dip batter', gesture: 'drag', toolArt: 'batter-bowl', station: 'board', stageArt: 'public/gen/prep/shrimp-raw.png', workingArt: 'public/gen/prep/shrimp-battered.png', fx: 'pour', pourVessel: 'ladle', fxColor: '#fae4ae', working: 'Coating in light airy tempura batter…', sound: 'step-2', instruction: 'Drag the airy tempura batter bowl to coat the pieces.' },
      { label: 'Heat pan', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pan', applianceState: 'off', fx: 'ignite', working: 'Heating oil in the frying pan…', sound: 'step-1', instruction: 'Turn the stove knob to heat the frying pan oil.' },
      { label: 'Fry', action: 'Fry tempura', gesture: 'drag', toolImg: 'public/gen/prep/shrimp-battered.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/shrimp-battered.png', fx: 'fry', sound: 'step-3', revealSprite: true, instruction: 'Drag the battered pieces into the sizzling frying pan.', working: 'Frying light lacy tempura in hot oil…' }
    ],
    favorites: ['dokkaebi', 'haetae', 'jujak'], likes: ['imugi', 'bulgasari', 'samjokgu'],
    variants: [
      { id: 'shrimp-tempura', name: 'Shrimp tempura', label: 'Shrimp', shape: 'shrimp', favorites: ['cheongnyong'] },
      {
        id: 'sweet-potato-tempura', name: 'Sweet potato tempura', label: 'Sweet potato', color: '#eec978', favorites: ['oktokki'],
        steps: {
          0: { label: 'Prep', action: 'Prep slices', gesture: 'tap', toolImg: 'public/gen/prep/sweet-potato-raw.png', station: 'board', workingArt: 'public/gen/prep/sweet-potato-raw.png', fx: 'drop', working: 'Placing sweet potato slices on the cutting board…', sound: 'step-1', instruction: 'Lay the purple-skinned sweet potato slices on the cutting board.' },
          1: { label: 'Dip', action: 'Dip batter', gesture: 'drag', toolArt: 'batter-bowl', station: 'board', stageArt: 'public/gen/prep/sweet-potato-raw.png', workingArt: 'public/gen/prep/sweet-potato-battered.png', fx: 'pour', pourVessel: 'ladle', fxColor: '#fae4ae', working: 'Coating sweet potato slices in airy batter…', sound: 'step-2', instruction: 'Drag the airy tempura batter bowl to coat the sweet potato slices.' },
          3: { label: 'Fry', action: 'Fry tempura', gesture: 'drag', toolImg: 'public/gen/prep/sweet-potato-battered.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/sweet-potato-battered.png', fx: 'fry', sound: 'step-3', revealSprite: true, instruction: 'Drag the battered sweet potato slices into the sizzling frying pan.', working: 'Frying golden sweet potato tempura…' }
        }
      }
    ]
  },
  sandwich: {
    name: 'Sandwiches', style: 'sandwich', cue: 'Munch!', traits: 'Soft · Savory',
    steps: [
      { label: 'Bread', action: 'Lay bread', gesture: 'tap', toolArt: 'bread', station: 'board', workingArt: 'public/gen/prep/egg-bread-base.png', fx: 'drop', working: 'Laying soft crustless bread on the board…', sound: 'step-1', instruction: 'Lay thick soft bread slices onto the cutting board.' },
      { label: 'Fill', action: 'Add filling', gesture: 'drag', toolArt: 'egg-bowl', station: 'board', stageArt: 'public/gen/prep/egg-bread-base.png', workingArt: 'public/gen/egg-sandwich.png', fx: 'drop', working: 'Spreading creamy golden egg salad onto the bread…', sound: 'step-2', instruction: 'Drag the filling onto the bread and top it.' },
      { label: 'Cut', action: 'Slice diagonally', gesture: 'swipe', toolArt: 'knife', station: 'board', stageArt: 'public/gen/egg-sandwich.png', fx: 'slice', sound: 'step-3', revealSprite: true, instruction: 'Swipe the knife diagonally across the bread to make two halves.', working: 'Slicing cleanly into sandwich halves…' }
    ],
    favorites: ['hyeonmu'], likes: ['imugi', 'gumiho', 'samjokgu'],
    variants: [
      { id: 'egg-sandwich', name: 'Egg salad sandwich', label: 'Egg salad', color: '#eac36c', favorites: ['samjokgu'] },
      {
        id: 'cucumber-sandwich', name: 'Cucumber cream cheese sandwich', label: 'Cucumber', color: '#8cb276', favorites: ['oktokki'],
        steps: {
          0: { label: 'Bread', action: 'Lay bread', gesture: 'tap', toolArt: 'bread', station: 'board', workingArt: 'public/gen/prep/cucumber-bread-base.png', fx: 'drop', working: 'Laying fluffy bread slices on the cutting board…', sound: 'step-1', instruction: 'Lay fluffy brown-edged bread slices onto the cutting board.' },
          1: { label: 'Fill', action: 'Add cucumber', gesture: 'drag', toolArt: 'cucumber-cheese', station: 'board', stageArt: 'public/gen/prep/cucumber-bread-base.png', workingArt: 'public/gen/cucumber-sandwich.png', fx: 'drop', working: 'Layering crisp cucumber and cream cheese…', sound: 'step-2', instruction: 'Drag layered cucumber rounds and cream cheese onto the bread.' },
          2: { label: 'Cut', action: 'Slice diagonally', gesture: 'swipe', toolArt: 'knife', station: 'board', stageArt: 'public/gen/cucumber-sandwich.png', fx: 'slice', sound: 'step-3', revealSprite: true, instruction: 'Swipe the knife diagonally to slice two neat cucumber sandwiches.', working: 'Slicing cleanly into sandwich halves…' }
        }
      }
    ]
  },
  ramune: {
    name: 'Japanese soda', style: 'soda', cue: 'Sip!', traits: 'Sweet · Fizzy', drink: true,
    steps: [
      { label: 'Peel', action: 'Peel seal', gesture: 'swipe', toolArt: 'seal-peel', station: 'coaster', fx: 'peel', working: 'Peeling off the aqua safety seal…', sound: 'step-1', instruction: 'Swipe to peel the aqua safety seal off the glass bottle.' },
      { label: 'Pop', action: 'Pop marble', gesture: 'tap', toolArt: 'marble-plunger', station: 'coaster', fx: 'pop', fxColor: '#a8eef8', sound: 'step-2', instruction: 'Press the plunger to pop the glass marble down.', working: 'Pop! The marble drops and soda fizzes…' },
      { label: 'Fizz', action: 'Let fizz settle', gesture: 'tap', toolArt: 'fizz-bubbles', station: 'coaster', fx: 'sprinkle', fxColor: '#c9f6ff', sound: 'step-3', revealSprite: true, instruction: 'Let the sparkling pale-blue bubbles settle before serving.', working: 'The Ramune fizz is settling…' }
    ],
    favorites: ['gumiho', 'cheongnyong', 'yeongno'], likes: ['imugi', 'oktokki', 'jujak'],
    variants: [{ id: 'ramune', name: 'Ramune Japanese soda', label: 'Ramune' }]
  },
  tteokbokki: {
    name: 'Tteokbokki', style: 'rice-cakes', cue: 'Chew!', traits: 'Spicy · Chewy', hot: true,
    steps: [
      { label: 'Heat pan', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pan', applianceState: 'off', fx: 'ignite', working: 'Warming the skillet on the gas burner…', sound: 'step-1', instruction: 'Turn the stove knob to warm the skillet on the burner.' },
      { label: 'Rice cakes', action: 'Add rice cakes', gesture: 'drag', toolImg: 'public/gen/prep/tteok-raw.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/tteok-raw.png', stageCount: 1, fx: 'drop', working: 'Tossing chewy white rice cakes into the skillet…', sound: 'step-1', instruction: 'Drag white cylindrical rice cakes into the heated pan.' },
      { label: 'Sauce', action: 'Pour sauce', gesture: 'drag', toolArt: 'chili-sauce', station: 'pan', applianceState: 'hot', stageArt: 'public/gen/prep/tteok-raw.png', workingArt: 'public/gen/prep/tteok-sauced.png', stageCount: 1, fx: 'pour', pourVessel: 'ladle', fxColor: '#d63630', working: 'Pouring glossy crimson gochujang sauce…', sound: 'step-2', instruction: 'Drag glossy crimson chili sauce over the rice cakes.' },
      { label: 'Simmer', action: 'Simmer & top', gesture: 'tap', toolArt: 'chili', station: 'pan', applianceState: 'hot', stageArt: 'public/gen/prep/tteok-sauced.png', stageCount: 1, fx: 'simmer', sound: 'step-3', revealSprite: true, instruction: 'Simmer the rice cakes with scallions and sesame seeds.', working: 'Bubbling rice cakes in glossy crimson sauce…' }
    ],
    favorites: ['imugi', 'bulgasari', 'yeongno'], likes: ['hyeonmu', 'jujak'],
    variants: [{ id: 'spicy-tteokbokki', name: 'Spicy tteokbokki', label: 'Spicy' }]
  },
  poke: {
    name: 'Poke', style: 'poke', audioGroup: 'menu-sushi', cue: 'Nibble!', traits: 'Fresh · Savory',
    steps: [
      { label: 'Rice', action: 'Scoop rice', gesture: 'drag', toolArt: 'rice-scoop', station: 'board', stageArt: 'public/gen/prep/poke-teal-empty.png', workingArt: 'public/gen/prep/poke-teal-rice.png', fx: 'drop', working: 'Scooping warm sushi rice into both bowls…', sound: 'step-1', instruction: 'Scoop warm white sushi rice into both ceramic poke bowls.' },
      { label: 'Fish', action: 'Add fish', gesture: 'drag', toolArt: 'tuna-cubes', station: 'board', stageArt: 'public/gen/prep/poke-teal-rice.png', workingArt: 'public/gen/prep/poke-teal-tuna.png', fx: 'drop', working: 'Adding glossy marinated fish cubes…', sound: 'step-2', instruction: 'Drag the marinated fish cubes onto the sushi rice.' },
      { label: 'Top', action: 'Add toppings', gesture: 'tap', toolArt: 'poke-toppings', station: 'board', stageArt: 'public/gen/prep/poke-teal-tuna.png', fx: 'sprinkle', fxColor: '#88bf5e', sound: 'step-3', revealSprite: true, instruction: 'Top with avocado, edamame, and sesame seeds.', working: 'Arranging fresh toppings on both poke bowls…' }
    ],
    favorites: ['samjokgu', 'cheongnyong', 'hyeonmu'], likes: ['dokkaebi', 'imugi', 'haetae', 'oktokki'],
    variants: [
      {
        id: 'tuna-poke', name: 'Ahi tuna poke', label: 'Ahi tuna', color: '#d9535f',
        steps: {
          1: { label: 'Tuna', action: 'Add ahi tuna', gesture: 'drag', toolArt: 'tuna-cubes', station: 'board', stageArt: 'public/gen/prep/poke-teal-rice.png', workingArt: 'public/gen/prep/poke-teal-tuna.png', fx: 'drop', working: 'Adding glossy ruby ahi tuna cubes…', sound: 'step-2', instruction: 'Drag glossy ruby ahi tuna cubes onto the sushi rice.' }
        }
      },
      {
        id: 'salmon-poke', name: 'Salmon poke', label: 'Salmon', color: '#f68d79', favorites: ['baekho'],
        steps: {
          0: { label: 'Rice', action: 'Scoop rice', gesture: 'drag', toolArt: 'rice-scoop', station: 'board', stageArt: 'public/gen/prep/poke-sage-empty.png', workingArt: 'public/gen/prep/poke-sage-rice.png', fx: 'drop', working: 'Scooping warm sushi rice into both sage bowls…', sound: 'step-1', instruction: 'Scoop warm white sushi rice into both sage ceramic poke bowls.' },
          1: { label: 'Salmon', action: 'Add salmon', gesture: 'drag', toolArt: 'salmon-cubes', station: 'board', stageArt: 'public/gen/prep/poke-sage-rice.png', workingArt: 'public/gen/prep/poke-sage-salmon.png', fx: 'drop', working: 'Adding marbled coral salmon cubes…', sound: 'step-2', instruction: 'Drag marbled coral salmon cubes onto the sushi rice.' },
          2: { label: 'Top', action: 'Add toppings', gesture: 'tap', toolArt: 'poke-toppings', station: 'board', stageArt: 'public/gen/prep/poke-sage-salmon.png', fx: 'sprinkle', fxColor: '#88bf5e', sound: 'step-3', revealSprite: true, instruction: 'Top with avocado, edamame, mango, and sesame seeds.', working: 'Arranging fresh toppings on both salmon poke bowls…' }
        }
      }
    ]
  }
};

const menuGuestNames = { dokkaebi: 'Dokkaebi', imugi: 'Imugi', ...Object.fromEntries(Object.entries(folkloreGuests).map(([id, guest]) => [id, guest.name])) };

for (const [group, family] of Object.entries(menuFamilies)) {
  for (const variant of family.variants) {
    const { id, name } = variant;
    const steps = family.steps.map((entry, index) => ({ ...(variant.steps?.[index] || entry) }));
    const tastes = {};
    for (const [guest, guestName] of Object.entries(menuGuestNames)) {
      const profile = folkloreGuests[guest];
      const level = family.favorites.includes(guest) || variant.favorites?.includes(guest) || profile?.favorites?.includes(id)
        ? 'love'
        : family.likes.includes(guest) || profile?.likes?.includes(id)
          ? 'like'
          : 'indifferent';
      const note = `${level === 'love' ? 'Loved' : level === 'like' ? 'Liked' : 'Was okay with'} ${name.toLowerCase()}`;
      const pose = family.hot ? 'hot' : level === 'love' ? (profile?.favoriteMove || 'happy') : level === 'like' ? 'sway' : 'thoughtful';
      const reaction = family.hot
        ? level === 'love' ? `${guestName} fans the heat, then grins for another bite!` : `${guestName} fans its mouth. That was spicy!`
        : level === 'love' ? (profile?.favoriteLine || `${guestName} perks up. A favorite!`) : level === 'like' ? `${guestName} gives a pleased little nod.` : `${guestName} gives it a polite taste.`;
      tastes[guest] = { level, note, pose, reaction };
    }

    extraSnackRecipes[id] = {
      name, servingName: family.drink ? 'bottle of Ramune' : 'serving', traits: family.traits,
      refill: 'Make another batch', cue: family.cue, drink: family.drink, steps, tastes,
      audioGroup: family.audioGroup || `menu-${group}`, style: family.style, shape: variant.shape, color: variant.color,
      group, groupName: family.name, variantLabel: variant.label
    };
  }
}

starterCravings.dokkaebi.push('star-nuggets', 'dino-nuggets', 'shrimp-tempura', 'sweet-potato-tempura');
starterCravings.imugi.push('spicy-tteokbokki');
