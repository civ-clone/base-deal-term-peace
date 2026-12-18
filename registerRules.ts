import Effect from '@civ-clone/core-rule/Effect';
import { Order } from '@civ-clone/core-deal/carryOut';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermChoices from '@civ-clone/core-deal/Rules/TermChoices';
import TermOrder from '@civ-clone/core-deal/Rules/TermOrder';
import { choosing, termIs } from '@civ-clone/core-deal/criteria';
import Game from '@civ-clone/core-game/Game';
import PeaceTerm from './PeaceTerm';
import { defaultGame } from '@civ-clone/core-game/defaultGame';

/** Peace as a term in `game`: that it can be chosen, and when in a deal it is made. */
export const register = (game: Game): void => {
  game.classes.register(PeaceTerm);

  game.rules.register(
    new TermChoices(
      'base-deal-term-peace:choices',
      choosing(PeaceTerm),
      new Effect((from: Player, to: Player): Term[] => [
        new PeaceTerm(from, to),
      ])
    ),
    new TermOrder(
      'base-deal-term-peace:order',
      termIs(PeaceTerm),
      new Effect((): number => Order.Treaty)
    )
  );
};

// The plugin loader imports each package for this side effect.
register(defaultGame);

export default register;
