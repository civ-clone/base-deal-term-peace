"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PeaceTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** Peace between the two players. Each signs it, so a deal has one from each. */
class PeaceTerm extends Term_1.default {
    isTreaty() {
        return true;
    }
}
exports.PeaceTerm = PeaceTerm;
exports.default = PeaceTerm;
//# sourceMappingURL=PeaceTerm.js.map