import type { Game } from "../types";
import { getBonusChallengeDetails } from "../bonusChallenges";

export function BonusChallengeBanner({ challenge }: { challenge?: Game["bonusChallenge"] }) {
  const details = getBonusChallengeDetails(challenge);
  if (!details) return null;

  return <aside className="bonus-challenge-banner" aria-label={`${details.name} bonus challenge`}>
    <span className="bonus-challenge-icon" aria-hidden="true">{details.icon}</span>
    <div className="bonus-challenge-copy">
      <span className="bonus-challenge-kicker">BONUS CHALLENGE</span>
      <strong className="bonus-challenge-name">{details.name}</strong>
      <p className="bonus-challenge-description">{details.description}</p>
    </div>
  </aside>;
}
