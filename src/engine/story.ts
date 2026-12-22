export interface Beat {
  id: string;
  /** What happened, as a note to the model. Not a script. */
  facts: string;
  /** Media tags that belong to this beat. */
  photoTag?: string;
  clipTag?: string;
}

export interface StoryState {
  /** Index of the current beat. */
  index: number;
  /** Local date on which the current beat was told, or null if it was not told yet. */
  toldOn: string | null;
}

/**
 * Moves on at most one beat per day on which the user writes, so nobody misses the story by being away.
 * Call it only while answering the user.
 */
export function advanceStory(state: StoryState, today: string, total: number): StoryState {
  if (state.toldOn === null || state.toldOn === today || state.index >= total) return state;
  return { index: state.index + 1, toldOn: null };
}
