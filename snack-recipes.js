const extraSnackRecipes = {
  cupcake: {
    name: 'Strawberry cupcakes',
    servingName: 'cupcake',
    traits: 'Soft · Sweet',
    refill: 'Bake more cupcakes',
    cue: 'Nom!',
    steps: [
      { label: 'Fill', sound: 'fill', action: 'Pour batter', gesture: 'drag', toolArt: 'batter-pitcher', station: 'board', stageArt: 'public/gen/prep/cupcake-liner.png', workingArt: 'public/gen/prep/cupcake-batter.png', fx: 'pour', pourVessel: 'pitcher', fxColor: '#fae0a0', working: 'Pouring creamy vanilla batter into both liners…', instruction: 'Drag the vanilla batter pitcher to fill both pleated pink liners.' },
      { label: 'Open oven', sound: '@cookies-press', action: 'Open oven', gesture: 'tap', toolArt: 'oven-door', station: 'oven', applianceState: 'closed', fx: 'door-open', working: 'Swinging the little oven door open…', instruction: 'Open the little pastel oven door to get ready to bake.' },
      { label: 'Bake', sound: 'bake', action: 'Bake in oven', gesture: 'drag', toolImg: 'public/gen/prep/cupcake-batter.png', station: 'oven', applianceState: 'open', workingArt: 'public/gen/prep/cupcake-baked.png', fx: 'bake', working: 'Oven door shut! Baking golden cupcakes…', instruction: 'Drag the filled cupcake liners into the open oven to bake golden.' },
      { label: 'Frost', sound: 'frost', action: 'Pipe frosting', gesture: 'drag', toolArt: 'piping-bag', station: 'board', stageArt: 'public/gen/prep/cupcake-baked.png', fx: 'frost', fxColor: '#ff9ec0', revealSprite: true, working: 'Swirling strawberry frosting and sprinkles…', instruction: 'Drag the strawberry piping bag to swirl pink frosting and sprinkles.' }
    ],
    tastes: {
      dokkaebi: { level: 'indifferent', note: 'Thought the cupcake was okay', pose: 'thoughtful', reaction: 'Dokkaebi tastes the frosting, then looks around for something crunchy.' },
      imugi: { level: 'like', note: 'Liked the soft strawberry frosting', pose: 'sway', reaction: 'Imugi sways happily with a dab of strawberry frosting.' }
    }
  },
  chips: {
    name: 'Potato chips',
    servingName: 'stack of chips',
    traits: 'Salty · Crunchy',
    refill: 'Make more chips',
    cue: 'Crack!',
    steps: [
      { label: 'Slice', sound: 'slice', action: 'Slice potatoes', gesture: 'swipe', toolArt: 'knife', station: 'board', stageArt: 'public/gen/prep/potato-whole.png', workingArt: 'public/gen/prep/potato-slices.png', fx: 'slice', working: 'Slicing thin wavy potato rounds…', instruction: 'Swipe the knife across the cutting board to slice thin ridged rounds.' },
      { label: 'Heat pan', sound: '@menu-nuggets-step-1', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pan', applianceState: 'off', fx: 'ignite', working: 'Igniting the gas burner…', instruction: 'Turn the stove knob to ignite the burner and heat the frying pan.' },
      { label: 'Fry', sound: 'fry', action: 'Fry slices', gesture: 'drag', toolImg: 'public/gen/prep/potato-slices.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/chips-fried.png', fx: 'fry', working: 'Sizzling potato slices in hot oil…', instruction: 'Drag the raw potato slices into the sizzling frying pan.' },
      { label: 'Salt', sound: 'salt', action: 'Shake salt', gesture: 'drag', toolArt: 'salt-shaker', station: 'board', stageArt: 'public/gen/prep/chips-fried.png', fx: 'sprinkle', fxColor: '#fffdf2', revealSprite: true, working: 'Shaking crisp sea salt over both stacks…', instruction: 'Drag the salt shaker over the golden chips to season them.' }
    ],
    tastes: {
      dokkaebi: { level: 'love', note: 'Loved the crisp potato chips', pose: 'happy', reaction: 'Dokkaebi hears the chips crack and does a delighted hop!' },
      imugi: { level: 'indifferent', note: 'Thought the chips were a little too crisp', pose: 'thoughtful', reaction: 'Imugi takes a small bite and lets out a thoughtful bubble.' }
    }
  },
  candy: {
    name: 'Fruit gummies',
    servingName: 'handful of gummies',
    traits: 'Fruity · Chewy',
    refill: 'Make more gummies',
    cue: 'Chew!',
    steps: [
      { label: 'Pour', sound: 'pour', action: 'Fill the mold', gesture: 'drag', toolArt: 'syrup-pitcher', station: 'board', stageArt: 'public/gen/prep/candy-mold-empty.png', workingArt: 'public/gen/prep/candy-mold-filled.png', stageCount: 1, fx: 'pour', pourVessel: 'pitcher', fxColor: '#f26b95', working: 'Pouring sweet fruit syrup into the mold…', instruction: 'Drag the fruit syrup pitcher to fill the pastel gummy mold.' },
      { label: 'Open fridge', sound: '@menu-ramune-step-1', action: 'Open fridge', gesture: 'tap', toolArt: 'fridge-door', station: 'fridge', applianceState: 'closed', fx: 'door-open', working: 'Swinging the cool mini-fridge door open…', instruction: 'Open the little sky-blue mini-fridge door.' },
      { label: 'Chill', sound: 'chill', action: 'Chill mold', gesture: 'drag', toolImg: 'public/gen/prep/candy-mold-filled.png', station: 'fridge', applianceState: 'open', workingArt: 'public/gen/prep/candy-mold-filled.png', stageCount: 1, fx: 'chill', working: 'Door shut! Chilling the gummies until bouncy…', instruction: 'Drag the filled gummy mold onto the chilled fridge shelf.' },
      { label: 'Pop', sound: 'pop', action: 'Pop gummies', gesture: 'tap', toolArt: 'sparkle-pop', station: 'board', stageArt: 'public/gen/prep/candy-mold-filled.png', stageCount: 1, fx: 'pop', fxColor: '#f593b8', revealSprite: true, working: 'Popping bouncy fruit gummies from the mold…', instruction: 'Tap to pop the glossy ruby, peach, and lavender gummies out.' }
    ],
    tastes: {
      dokkaebi: { level: 'indifferent', note: 'Found the gummies a little too chewy', pose: 'thoughtful', reaction: 'Dokkaebi gives the gummy a long chew and tilts its head.' },
      imugi: { level: 'love', note: 'Loved the chewy fruit gummies', pose: 'happy', reaction: 'Imugi bounces with delight at the springy, chewy gummies!' }
    }
  },
  'corn-dog': {
    name: 'Mini corn dogs',
    servingName: 'mini corn dog',
    traits: 'Savory · Crisp',
    refill: 'Make more corn dogs',
    cue: 'Crunch!',
    steps: [
      { label: 'Skewer', sound: 'skewer', action: 'Add sticks', gesture: 'drag', toolArt: 'skewer', station: 'board', stageArt: 'public/gen/prep/corndog-sausage.png', workingArt: 'public/gen/prep/corndog-skewered.png', fx: 'drop', working: 'Pushing wooden sticks into both sausages…', instruction: 'Drag the wooden sticks into the mini sausages on the cutting board.' },
      { label: 'Dip', sound: 'dip', action: 'Dip in batter', gesture: 'drag', toolArt: 'batter-bowl', station: 'board', stageArt: 'public/gen/prep/corndog-skewered.png', workingArt: 'public/gen/prep/corndog-battered.png', fx: 'pour', pourVessel: 'ladle', fxColor: '#f5d27a', working: 'Pouring golden cornmeal batter over both skewers…', instruction: 'Drag the cornmeal batter bowl to coat both skewers.' },
      { label: 'Heat pan', sound: '@menu-tempura-step-1', action: 'Turn on stove', gesture: 'tap', toolArt: 'stove-knob', station: 'pan', applianceState: 'off', fx: 'ignite', working: 'Heating oil in the frying pan…', instruction: 'Turn the stove knob to heat the frying pan oil.' },
      { label: 'Fry', sound: 'fry', action: 'Fry corn dogs', gesture: 'drag', toolImg: 'public/gen/prep/corndog-battered.png', station: 'pan', applianceState: 'hot', workingArt: 'public/gen/prep/corndog-battered.png', fx: 'fry', revealSprite: true, working: 'Frying golden mini corn dogs with a mustard drizzle…', instruction: 'Drag the battered skewers into the sizzling frying pan.' }
    ],
    tastes: {
      dokkaebi: { level: 'love', note: 'Loved the crispy corn dog coating', pose: 'happy', reaction: 'Dokkaebi hops for the crunchy coating and savory center!' },
      imugi: { level: 'like', note: 'Liked the soft corn dog center', pose: 'sway', reaction: 'Imugi nibbles through the coating and sways for the soft center.' }
    }
  }
};
