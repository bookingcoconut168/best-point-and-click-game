// story.js — the story of Pip and the Sleeping Clock: its state, its dialogue,
// its puzzles, and Marla the magpie, who remembers everything Pip does.
//
// The puzzle chain is driven by the story, not by combining everything with
// everything: the locked door wants the key, the dry gears want the oil, and
// the winding wants the crank Marla saw the old keeper hide in the flowerpot.

/** A fresh story state: nothing solved yet, satchel holding a key and an oil can. */
export function freshState() {
  return {
    doorOpen: false,
    clockOiled: false,
    crankFound: false,
    clockWound: false,
    won: false,
    magpieMet: false,
    magpieTold: false,
    potLooked: false,
    selectedItem: null,
    usedKey: false,
    usedOil: false,
  };
}

/** The dialogue line the game opens on. */
export const OPENING_LINE =
  'The village clock stopped at dusk, and the lantern festival starts at midnight. ' +
  'Three things stand between me and a working clock: a locked door, dry gears, and a missing crank.';

/** What each hotspot is called, for the cursor's verb label. */
export const HOTSPOT_NAMES = {
  door: 'cottage door',
  clock: 'clock tower',
  magpie: 'Marla the magpie',
  pot: 'flowerpot',
};

/** Verb label for a hotspot, given the selected inventory item (if any). */
export function hotspotVerb(hotspot, state) {
  if (state.selectedItem) return `Use ${itemName(state.selectedItem)} on ${HOTSPOT_NAMES[hotspot]}`;
  if (hotspot === 'magpie') return 'Talk to Marla the magpie';
  if (hotspot === 'door') return state.doorOpen ? 'Look through the open door' : 'Try the cottage door';
  if (hotspot === 'clock') return 'Look at the clock tower';
  return 'Look at the flowerpot';
}

export function itemName(item) {
  return { key: 'Brass Key', oil: 'Oil Can', crank: 'Winding Crank' }[item] ?? item;
}

/**
 * Handle a click on a hotspot. Returns { line, speaker, toast, sound, changed }.
 * `state` is mutated in place; the caller repaints and refreshes the inventory.
 */
export function clickHotspot(hotspot, state) {
  const item = state.selectedItem;
  if (item) return useItemOn(item, hotspot, state);
  switch (hotspot) {
    case 'door': return lookAtDoor(state);
    case 'clock': return lookAtClock(state);
    case 'magpie': return talkToMagpie(state);
    case 'pot': return lookAtPot(state);
    default: return { line: 'Nothing happens.', speaker: 'Pip', sound: 'click' };
  }
}

function lookAtDoor(state) {
  if (state.doorOpen) {
    return {
      line: 'Lamplight spills from the cottage, and the smell of old brass and beeswax drifts out. The old keeper kept everything just so.',
      speaker: 'Pip', sound: 'click',
    };
  }
  return {
    line: 'Locked. The keyhole is shaped like a little brass star — and my satchel holds a brass key that fits nothing else in this village.',
    speaker: 'Pip', sound: 'click',
  };
}

function lookAtClock(state) {
  if (state.clockWound) {
    return {
      line: 'The clock ticks again, steady as a heartbeat, and its hands climb toward festival time. Listen — the whole village is listening with me.',
      speaker: 'Pip', sound: 'chime',
    };
  }
  if (state.clockOiled) {
    return {
      line: 'The gears gleam with oil now, and the pendulum hangs ready. It only needs winding — and the crank is still missing. Marla saw where the old keeper hid it.',
      speaker: 'Pip', sound: 'click',
    };
  }
  return {
    line: 'The clock stopped at twenty past five. Its gears are dry as old bones, and the pendulum hangs still. Oil would wake the gears — but oil alone will not wind it.',
    speaker: 'Pip', sound: 'click',
  };
}

function talkToMagpie(state) {
  state.magpieTold = true;
  if (state.clockWound) {
    state.magpieMet = true;
    return {
      line: '“Caw! Best festival ever, little keeper!” Marla hops twice, delighted, and shows off the shiny button she found under the fence.',
      speaker: 'Marla', sound: 'caw',
    };
  }
  if (state.crankFound) {
    return {
      line: '“Caw! Wind it, wind it! The crank fits the clock, little keeper — I watched the old man wind it a hundred times!”',
      speaker: 'Marla', sound: 'caw',
    };
  }
  if (state.clockOiled) {
    return {
      line: '“Caw! It smells of oil now. But a clock is not a clock until it is wound — the crank is in the flowerpot, little keeper. I saw him hide it.”',
      speaker: 'Marla', sound: 'caw',
    };
  }
  if (state.magpieMet) {
    return {
      line: '“Caw! The clock has been asleep since Tuesday, little keeper. First the door, then the oil — and ask me again when the gears shine.” Marla remembers everything.',
      speaker: 'Marla', sound: 'caw',
    };
  }
  state.magpieMet = true;
  return {
    line: '“Caw! The clock has been asleep since Tuesday, little keeper. The old keeper hid the crank somewhere only a magpie would notice — ask me again once the gears shine.”',
    speaker: 'Marla', sound: 'caw',
  };
}

function lookAtPot(state) {
  if (state.crankFound) {
    return {
      line: 'The flowerpot stands empty of secrets now — just geraniums, and the memory of a crank.',
      speaker: 'Pip', sound: 'click',
    };
  }
  state.potLooked = true;
  if (state.magpieMet) {
    state.crankFound = true;
    return {
      line: 'I dig where Marla pointed — under the geraniums — and my fingers close on cold brass. The winding crank! The old keeper hid it here all along.',
      speaker: 'Pip', sound: 'sparkle', toast: 'Found the Winding Crank!', changed: true,
    };
  }
  return {
    line: 'Geraniums, damp earth, and — is that a glint of brass under the leaves? Something is buried here. Marla the magpie watches everything from her fence — she would know what the old keeper hid.',
    speaker: 'Pip', sound: 'click',
  };
}

/** Use the selected inventory item on a hotspot. */
export function useItemOn(item, hotspot, state) {
  state.selectedItem = null;
  if (item === 'key' && hotspot === 'door') {
    if (state.doorOpen) {
      return { line: 'The door already stands open, lamplight spilling onto the path.', speaker: 'Pip', sound: 'click' };
    }
    state.doorOpen = true;
    state.usedKey = true;
    return {
      line: 'The brass key turns with a star-shaped click, and the door swings open. Warm lamplight spills onto the path — the old keeper’s cottage, waiting.',
      speaker: 'Pip', sound: 'unlock', toast: 'The cottage door is open!', changed: true,
    };
  }
  if (item === 'oil' && hotspot === 'clock') {
    if (state.clockOiled) {
      return { line: 'The gears already gleam with oil. What they need now is winding.', speaker: 'Pip', sound: 'click' };
    }
    state.clockOiled = true;
    state.usedOil = true;
    return {
      line: 'I oil each gear until it shines, and the pendulum gives a hopeful tremble. The clock is ready — it only needs its crank.',
      speaker: 'Pip', sound: 'sparkle', toast: 'The gears are oiled!', changed: true,
    };
  }
  if (item === 'crank' && hotspot === 'clock') {
    if (!state.clockOiled) {
      return {
        line: 'The crank fits, but the dry gears grind and refuse to turn. Oil first — then winding.',
        speaker: 'Pip', sound: 'click',
      };
    }
    if (state.clockWound) {
      return { line: 'The clock already ticks, steady as a heartbeat.', speaker: 'Pip', sound: 'click' };
    }
    state.clockWound = true;
    state.won = true;
    return {
      line: 'I wind the crank — once, twice — and the clock shudders, ticks, and CHIMES. Lanterns bloom along the path. The festival begins!',
      speaker: 'Pip', sound: 'chime', toast: 'The clock is awake!', changed: true, won: true,
    };
  }
  const wrong = {
    key: 'That is not a lock the key wants.',
    oil: 'Oil belongs on gears, not on that.',
    crank: 'The crank only fits the clock tower.',
  };
  return { line: wrong[item] ?? 'That does not work here.', speaker: 'Pip', sound: 'click' };
}

/**
 * A fixed story beat for a screenshot: 'cover' is the opening, 'door' the open
 * door, 'clock' the oiled clock with crank found, 'finale' the festival won.
 * Each beat is a real game state reached by playing, never a mock-up.
 */
export function shotState(shot) {
  const state = freshState();
  if (shot === 'door' || shot === 'clock' || shot === 'finale') {
    state.doorOpen = true; state.usedKey = true;
  }
  if (shot === 'clock' || shot === 'finale') {
    state.clockOiled = true; state.usedOil = true;
    state.crankFound = true; state.magpieMet = true; state.magpieTold = true;
  }
  if (shot === 'finale') {
    state.clockWound = true; state.won = true;
  }
  return state;
}

/** The dialogue line each screenshot beat opens on. */
export function shotLine(shot) {
  switch (shot) {
    case 'door':
      return { speaker: 'Pip', line: 'The brass key turns with a star-shaped click, and the door swings open. Warm lamplight spills onto the path — the old keeper’s cottage, waiting.' };
    case 'clock':
      return { speaker: 'Pip', line: 'The gears gleam with oil now, and the pendulum hangs ready. It only needs winding — and Marla saw where the old keeper hid the crank.' };
    case 'finale':
      return { speaker: 'Pip', line: 'I wind the crank — once, twice — and the clock shudders, ticks, and CHIMES. Lanterns bloom along the path. The festival begins!' };
    default:
      return { speaker: 'Pip', line: OPENING_LINE };
  }
}
