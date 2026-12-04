import { commonEventName, commonEventProperties } from '../common';
import { tagTypeEq } from '../helpers';
import { magellanAIEvent } from '../integration';

export default function MagellanAIParams() {
  const isMagellanAIEvent = tagTypeEq(magellanAIEvent);
  const onlyForMagellanAI = [isMagellanAIEvent];

  return [commonEventName(onlyForMagellanAI), commonEventProperties(onlyForMagellanAI)];
}
