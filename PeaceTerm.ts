import Term from '@civ-clone/core-deal/Term';

/** Peace between the two players. Each signs it, so a deal has one from each. */
export class PeaceTerm extends Term {
  isTreaty(): boolean {
    return true;
  }
}

export default PeaceTerm;
