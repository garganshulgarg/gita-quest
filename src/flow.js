// The order of screens inside a story, kept free of any page code so it can be tested.
export const startFlow = (together = false) => ({
  step: 'setup',
  together,
  picks: { grownup: null, child: null },
  choice: null,
});

const RULES = {
  setup: { done: () => ({ step: 'feel' }) },
  feel: { next: () => ({ step: 'breathe' }) },
  breathe: { next: (s) => ({ step: s.together ? 'pickGrownup' : 'choose' }) },
  choose: { pick: (s, e) => ({ step: 'path', choice: e.id }) },
  pickGrownup: { pick: (s, e) => ({ step: 'handover', picks: { ...s.picks, grownup: e.id } }) },
  handover: { next: () => ({ step: 'pickChild' }) },
  pickChild: { pick: (s, e) => ({ step: 'reveal', picks: { ...s.picks, child: e.id } }) },
  reveal: { next: (s) => ({ step: 'path', choice: s.picks.child }) },
  path: { done: () => ({ step: 'reflect' }) },
  reflect: {
    game: () => ({ step: 'game' }),
    retry: () => ({ step: 'choose', choice: null }),
    next: () => ({ step: 'wisdom' }),
  },
  game: { next: () => ({ step: 'reflect' }) },
  wisdom: { done: () => ({ step: 'verse' }) },
  verse: { next: () => ({ step: 'mission' }) },
  mission: {},
};

export function advance(state, event) {
  const rule = RULES[state.step]?.[event.type];
  return rule ? { ...state, ...rule(state, event) } : state;
}
