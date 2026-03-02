export interface Exercise {
  id: string;
  prompt: string;
}

export interface Level {
  id: number;
  name: string;
  description: string;
  keys: string[];        // keys introduced in this level
  exercises: Exercise[];
}

function generateCharExercises(keys: string[], levelId: number): Exercise[] {
  const exercises: Exercise[] = [];
  for (let i = 0; i < 10; i++) {
    const chars: string[] = [];
    for (let j = 0; j < 20; j++) {
      chars.push(keys[Math.floor(Math.random() * keys.length)]);
    }
    exercises.push({
      id: `${levelId}-${i + 1}`,
      prompt: chars.join(' '),
    });
  }
  return exercises;
}

function makeExercises(levelId: number, prompts: string[]): Exercise[] {
  return prompts.map((prompt, i) => ({
    id: `${levelId}-${i + 1}`,
    prompt,
  }));
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: 'F and J',
    description: 'The home keys for your index fingers',
    keys: ['f', 'j'],
    exercises: generateCharExercises(['f', 'j'], 1),
  },
  {
    id: 2,
    name: 'D and K',
    description: 'Middle fingers join the party',
    keys: ['d', 'k'],
    exercises: generateCharExercises(['f', 'j', 'd', 'k'], 2),
  },
  {
    id: 3,
    name: 'S and L',
    description: 'Ring fingers get to work',
    keys: ['s', 'l'],
    exercises: generateCharExercises(['f', 'j', 'd', 'k', 's', 'l'], 3),
  },
  {
    id: 4,
    name: 'A and ;',
    description: 'Pinkies complete the home row',
    keys: ['a', ';'],
    exercises: generateCharExercises(['f', 'j', 'd', 'k', 's', 'l', 'a', ';'], 4),
  },
  {
    id: 5,
    name: 'Home Row Words',
    description: 'Type real words using home row keys',
    keys: [],
    exercises: makeExercises(5, [
      'sad dad lad flask',
      'fall hall shall ask',
      'salad flask glass',
      'add all fall dad',
      'lads dads flask salad',
      'shall dash flashlass',
      'glad slag flag fall',
      'dad had sad lad',
      'ash dash flash slash',
      'all hall fall shall',
    ]),
  },
  {
    id: 6,
    name: 'G and H',
    description: 'Index fingers stretch to the middle',
    keys: ['g', 'h'],
    exercises: makeExercises(6, [
      'g h g h g g h h g h',
      'h g h g h h g g h g',
      'gash hash lash gag hag',
      'flag shag glad hall hag',
      'ghash half hang glad',
      'had hag gal flag hall',
      'dash gash flash hash',
      'g h g g h h g h g h',
      'shag slag hang glad gash',
      'half hall hash dash flag',
    ]),
  },
  {
    id: 7,
    name: 'R and U',
    description: 'Index fingers reach up to the top row',
    keys: ['r', 'u'],
    exercises: makeExercises(7, [
      'r u r u r r u u r u',
      'rug fur ruff dusk rush',
      'rusk dug jug full ruler',
      'fur rug rush dusk skull',
      'dual dull gull hull full',
      'rusk rush rural fur rug',
      'ruler rural dull full',
      'drug slug shrug dug jug',
      'guard sugar argue figure',
      'r u r r u u r u r u',
    ]),
  },
  {
    id: 8,
    name: 'E and I',
    description: 'Middle fingers reach up',
    keys: ['e', 'i'],
    exercises: makeExercises(8, [
      'e i e i e e i i e i',
      'ride side like file hide',
      'fire dire hire life rife',
      'like ride side free rise',
      'idle isle said field',
      'feel feed side file life',
      'slide glide ride guide',
      'shield field diesel',
      'his her she silk lid',
      'file like ride side hide',
    ]),
  },
  {
    id: 9,
    name: 'W and O',
    description: 'Ring fingers reach up',
    keys: ['w', 'o'],
    exercises: makeExercises(9, [
      'w o w o w w o o w o',
      'word work flow slow show',
      'grow know fold gold hold',
      'wood wool good food roof',
      'low row sow how flow',
      'would world order word',
      'follow hollow window',
      'flower power shower',
      'o w o o w w o w o w',
      'show glow slow flow grow',
    ]),
  },
  {
    id: 10,
    name: 'Q and P',
    description: 'Pinkies stretch to the top row',
    keys: ['q', 'p'],
    exercises: makeExercises(10, [
      'q p q p q q p p q p',
      'quip equip grip ship',
      'quit drip skip whip flip',
      'quake squad squash',
      'put pig pop peg pig',
      'quip quad queen quest',
      'drip drop grip prop',
      'p q p p q q p q p q',
      'pad quip pig pep quest',
      'plop equip skip quest pad',
    ]),
  },
  {
    id: 11,
    name: 'Top Row Words',
    description: 'Full top row words and sentences',
    keys: [],
    exercises: makeExercises(11, [
      'the quick red wolf',
      'our power to require',
      'quiet people prefer order',
      'proper work requires effort',
      'write your words with pride',
      'powerful quest for progress',
      'question the world we see',
      'wipe out errors with work',
      'pure desire to keep going',
      'the quill writes with power',
    ]),
  },
  {
    id: 12,
    name: 'All Keys Mixed',
    description: 'Put it all together with full sentences',
    keys: [],
    exercises: makeExercises(12, [
      'the quick brown fox jumps',
      'she sells sea shells here',
      'he will go far if he works',
      'dogs like to dig up flowers',
      'four kids played in the park',
      'we should always do our best',
      'a good friend is hard to find',
      'she laughed when he fell down',
      'the world is full of wonder',
      'keep going and do not give up',
    ]),
  },
  {
    id: 13,
    name: 'Paragraphs',
    description: 'Longer passages to build real typing endurance',
    keys: [],
    exercises: makeExercises(13, [
      'the sun rose over the quiet hills and filled the air with a golden glow. birds woke up and filled the world with their songs. it was going to be a good day.',
      'she walked along the old road with her hands in her pockets. the wind was cool and the leaves were just starting to fall. she had nowhere to be and she liked it that way.',
      'he opened the door and stepped inside. the room was dark but he could hear the soft hum of a fan. he set his bag down and reached for the light.',
      'the dog ran across the field as fast as it could. its ears flapped in the wind and its tail wagged with pure joy. there was nothing quite like a good run on a cool morning.',
      'rain fell on the roof all through the night. she sat by the window with a warm cup of tea and watched the drops slide down the glass. the world outside looked fresh and clean.',
      'he picked up the old book and blew the dust off its cover. the pages were soft and worn from years of use. he turned to the first page and began to read.',
      'the park was full of people on that warm afternoon. kids played on the swings while their parents talked on the benches. a few joggers ran along the path near the lake.',
      'she typed line after line without stopping to rest. her fingers moved with a smooth and steady flow. the words appeared on the screen almost as fast as she could think of them.',
      'the train pulled into the station right on time. people rushed to find their seats and stow their bags. within a few minutes the doors closed and the train rolled forward again.',
      'learning to type well is a skill that pays off for the rest of your life. it takes practice and patience but the results are worth it. keep at it and you will see real progress.',
    ]),
  },
];

export function getLevel(id: number): Level | undefined {
  return LEVELS.find((l) => l.id === id);
}

export function getExercise(levelId: number, exerciseId: string): Exercise | undefined {
  const level = getLevel(levelId);
  return level?.exercises.find((e) => e.id === exerciseId);
}
