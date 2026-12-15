// The three scenes and every hidden difference between the twins.
// Coordinates live in scene space (620 x 520); r is the generous click radius
// around each changed object, so a find never needs pixel-perfect aim.
export const SCENE_W = 620;
export const SCENE_H = 520;

export const LEVELS = [
  {
    id: 'harbour',
    name: 'Dawn Harbour',
    tagline: 'Two dawns over the same little port — twelve things drifted overnight.',
    par: 150,
    differences: [
      { x: 104, y: 92, r: 42, label: 'the sun shrank and blushed pink' },
      { x: 438, y: 64, r: 38, label: 'a fat extra cloud moved in' },
      { x: 292, y: 74, r: 36, label: 'one gull left the flock' },
      { x: 544, y: 70, r: 32, label: 'the lighthouse flag changed colour' },
      { x: 528, y: 188, r: 40, label: 'the lighthouse stripes turned teal' },
      { x: 325, y: 192, r: 38, label: 'the middle roof was repainted' },
      { x: 150, y: 268, r: 32, label: 'a window went dark' },
      { x: 430, y: 338, r: 38, label: 'the pier number changed' },
      { x: 205, y: 352, r: 42, label: 'the big sail turned golden' },
      { x: 96, y: 410, r: 32, label: 'the dock lantern went out' },
      { x: 452, y: 452, r: 34, label: 'the harbour cat wandered off' },
      { x: 558, y: 446, r: 32, label: 'an extra barrel appeared' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    tagline: 'Lanterns, steam and eleven quiet swaps under a market moon.',
    par: 170,
    differences: [
      { x: 540, y: 72, r: 38, label: 'the moon lost a bite' },
      { x: 330, y: 68, r: 34, label: 'the big centre lantern vanished' },
      { x: 150, y: 107, r: 34, label: 'a bulb on the string went missing' },
      { x: 70, y: 152, r: 32, label: 'an upstairs window lit up' },
      { x: 452, y: 152, r: 40, label: 'one balloon floated away' },
      { x: 310, y: 182, r: 42, label: 'the stall sign changed its dish' },
      { x: 128, y: 238, r: 42, label: 'the left awning changed stripes' },
      { x: 520, y: 300, r: 40, label: 'the parasol turned violet' },
      { x: 300, y: 386, r: 38, label: 'the soup pot changed colour' },
      { x: 430, y: 410, r: 38, label: 'oranges became green apples' },
      { x: 96, y: 432, r: 34, label: 'the market cat slipped away' },
    ],
  },
  {
    id: 'park',
    name: 'City Park',
    tagline: 'A Sunday park, twice — eleven differences hiding in plain sight.',
    par: 160,
    differences: [
      { x: 150, y: 86, r: 38, label: 'the kite changed colour' },
      { x: 380, y: 150, r: 36, label: 'a balloon left the bunch' },
      { x: 521, y: 186, r: 40, label: 'the clock tells a different hour' },
      { x: 108, y: 240, r: 42, label: 'the apple tree lost its fruit' },
      { x: 252, y: 252, r: 36, label: 'the path sign was reworded' },
      { x: 150, y: 352, r: 38, label: 'the picnic blanket changed pattern' },
      { x: 310, y: 332, r: 44, label: 'the fountain lost its side jets' },
      { x: 566, y: 277, r: 34, label: 'the lamppost switched on early' },
      { x: 180, y: 444, r: 36, label: 'the little dog ran off' },
      { x: 330, y: 464, r: 40, label: 'the tulips changed colour' },
      { x: 520, y: 462, r: 36, label: 'a duck left the pond' },
    ],
  },
];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}
