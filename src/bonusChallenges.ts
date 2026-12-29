import type { Game } from "./types";

type BonusChallenge = NonNullable<Game["bonusChallenge"]>;

const bonusChallengeDetails: Record<BonusChallenge, { name: string; icon: string; description: string }> = {
  SLOWED_MUSIC: { name: "SLOW MOTION", icon: "🐢", description: "Listen to the song slowed down." },
  STUTTERED_MUSIC: { name: "TRACK GLITCH", icon: "⚡", description: "The song cuts in and out." },
  TELEPHONE_FILTER: { name: "PHONE LINE", icon: "☎", description: "The song sounds like it’s coming through a phone." },
};

export function getBonusChallengeName(challenge?: Game["bonusChallenge"]): string {
  return challenge ? bonusChallengeDetails[challenge].name : "";
}

export function getBonusChallengeDetails(challenge?: Game["bonusChallenge"]) {
  return challenge ? bonusChallengeDetails[challenge] : undefined;
}
