// One real-life problem in City Quest. `right` and `wrong` are [choice, what happens].
import { t } from '../episodes/kit.js';

const option = (id, emoji, [label, result], right = false) => ({ id, emoji, label: t(...label), result: t(...result), right });

export const hurdle = ({ id, spot, who, power, concept, problem, right, wrong, ref, lesson }) => ({
  id, spot, who, power, ref,
  concept: t(...concept),
  problem: t(...problem),
  lesson: t(...lesson),
  options: [option('a', right[0], right.slice(1), true), ...wrong.map((w, i) => option(`w${i}`, w[0], w.slice(1)))],
});
