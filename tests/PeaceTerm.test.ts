import Deal from '@civ-clone/core-deal/Deal';
import Effect from '@civ-clone/core-rule/Effect';
import Game from '@civ-clone/core-game/Game';
import PeaceTerm from '../PeaceTerm';
import Player from '@civ-clone/core-player/Player';
import Term from '@civ-clone/core-deal/Term';
import TermCarriedOut from '@civ-clone/core-deal/Rules/TermCarriedOut';
import TermInRules from '@civ-clone/core-deal/Rules/TermInRules';
import { carryOut } from '@civ-clone/core-deal/carryOut';
import { checkDeal } from '@civ-clone/core-deal/settle';
import { choicesOf } from '@civ-clone/core-deal/terms';
import { expect } from 'chai';
import register from '../registerRules';
import { termIs } from '@civ-clone/core-deal/criteria';

class OtherTerm extends Term {}

const setUp = () => {
  const game = new Game(),
    log: string[] = [],
    note = new Effect((term: Term) => void log.push(term.constructor.name)),
    a = new Player(game.rules),
    b = new Player(game.rules);

  register(game);

  game.rules.register(
    new TermInRules(new Effect((): boolean => true)),
    new TermCarriedOut(termIs(PeaceTerm), note),
    new TermCarriedOut(termIs(OtherTerm), note)
  );

  return { a, b, game, log };
};

describe('PeaceTerm', (): void => {
  it('is for both to sign', (): void => {
    const { a, b, game } = setUp();

    expect(
      checkDeal(new Deal(a, b, new PeaceTerm(a, b)), game.rules)!.reason
    ).equal('treaty');
    expect(
      checkDeal(
        new Deal(a, b, new PeaceTerm(a, b), new PeaceTerm(b, a)),
        game.rules
      )
    ).null;
  });

  it('is made once, before anything is handed over', async (): Promise<void> => {
    const { a, b, game, log } = setUp();

    await carryOut(
      new Deal(
        a,
        b,
        new OtherTerm(a, b),
        new PeaceTerm(a, b),
        new PeaceTerm(b, a)
      ),
      game.rules
    );

    expect(log).eql(['PeaceTerm', 'OtherTerm']);
  });

  it('can be chosen by either', (): void => {
    const { a, b, game } = setUp(),
      choices = choicesOf(b, a, PeaceTerm, game.rules);

    expect(choices).length(1);
    expect(choices[0]).instanceof(PeaceTerm);
    expect(choices[0].from()).equal(b);
  });

  it('is known to a saved game', (): void => {
    expect(setUp().game.classes.get('PeaceTerm')).equal(PeaceTerm);
  });
});
