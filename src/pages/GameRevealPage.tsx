import { useEffect, useRef, useState } from "react";
import type { Game, Player } from "../types";
import { BonusChallengeBanner } from "./BonusChallengeBanner";

export function GameRevealPage({ game, sorted, tick, onScoreReveal }: { game: Game; sorted: Player[]; tick: number; onScoreReveal: () => void }) {
  const roundPoints = new Map<string, number>((game.results || []).map((result) => [result.playerId, result.points]));
  const answersByPlayer = new Map((game.results || []).map((result) => [result.playerId, result]));
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [revealedPoints, setRevealedPoints] = useState<string[]>([]);
  const scoreSoundRef = useRef(onScoreReveal);
  scoreSoundRef.current = onScoreReveal;
  const answerRevealMs = 5000;
  const answerBubbleStaggerMs = Math.min(450, Math.max(110, Math.floor(3800 / Math.max(1, game.players.length - 1))));
  const countdownLabel = game.round >= game.maxRounds ? "FINAL RESULTS IN" : "NEXT ROUND IN";

  useEffect(() => {
    setShowScoreboard(false);
    const timeout = window.setTimeout(() => setShowScoreboard(true), answerRevealMs);
    return () => window.clearTimeout(timeout);
  }, [game.round, game.revealEndsAt, answerRevealMs]);

  useEffect(() => {
    setRevealedPoints([]);
    const timeouts = game.players.map((player, index) => window.setTimeout(() => {
      setRevealedPoints((current) => current.includes(player.id) ? current : [...current, player.id]);
      if (answersByPlayer.has(player.id)) scoreSoundRef.current();
    }, 650 + Math.min(index * 220, 1540)));
    return () => timeouts.forEach(window.clearTimeout);
  }, [game.round, game.revealEndsAt]);

  return <section className={`reveal-view${showScoreboard ? " reveal-view-scoreboard" : ""}`}>
    <div className="eyebrow">THE MOMENT OF TRUTH &middot; ROUND {game.round}</div>
    <BonusChallengeBanner challenge={game.bonusChallenge} />
    <h1>The <em>answer.</em></h1>
    {!showScoreboard && <div className="answer-card">
      <span className="eyebrow">THE SONG WAS</span>
      <h2>{game.song?.title}</h2>
      <div className="artist">{game.song?.artist}</div>
      <div className="year">{game.song?.releaseYear || "Year unknown"}</div>
    </div>}
    {showScoreboard ? <div className="leaderboard reveal-scoreboard">
      <div className="panel-head"><span>GLOBAL LEADERBOARD</span><span className="reveal-round-label">ROUND</span><span className="reveal-total-label">TOTAL</span></div>
      {sorted.map((player, index) => <div className="player-row reveal-score-row" key={player.id} style={{ animationDelay: `${Math.min(index * 100, 700)}ms` }}>
        <span className="rank">{String(index + 1).padStart(2, "0")}</span>
        <span className="reveal-player-name">{player.name}</span>
        <span className="reveal-round-points">+{roundPoints.get(player.id) || 0}</span>
        <strong className="reveal-total-points">{player.score}</strong>
      </div>)}
    </div> : <div className="reveal-answers">
      <div className="panel-head"><span>PLAYER GUESSES</span><span>{game.results?.length || 0} ANSWERS</span></div>
      <div className="answer-bubbles" aria-live="polite">
        {game.players.map((player, index) => {
          const answer = answersByPlayer.get(player.id);
          const answerFields = [
            { label: "SONG", value: answer?.title || "No answer", correct: Boolean(answer?.titleCorrect) },
            ...(!game.bonusChallenge ? [
              { label: "ARTIST", value: answer?.artist || "No answer", correct: Boolean(answer?.artistCorrect) },
              { label: "YEAR", value: answer?.year ? String(answer.year) : "No answer", correct: Boolean(answer?.yearCorrect) },
            ] : []),
          ];
          const pointsRevealed = revealedPoints.includes(player.id);
          return <div className={`answer-bubble${pointsRevealed ? " points-revealed" : ""}`} key={player.id} style={{ animationDelay: `${index * answerBubbleStaggerMs}ms` }}>
            <span className="answer-bubble-player">{player.name}</span>
            {pointsRevealed && <strong className="answer-points" aria-label={`${answer?.points || 0} points`}>+{answer?.points || 0}</strong>}
            <div className="answer-bubble-fields">
              {answerFields.map((field, fieldIndex) => <div
                className={`answer-bubble-field ${field.correct ? "is-correct" : "is-incorrect"}`}
                key={field.label}
                style={{ animationDelay: `${index * answerBubbleStaggerMs + fieldIndex * 130}ms` }}
              >
                <span>{field.label}</span>
                <strong>{field.value}</strong>
              </div>)}
            </div>
          </div>;
        })}
      </div>
    </div>}
    {showScoreboard && <div className="reveal-countdown">
      <span>{countdownLabel}</span>
      <strong>00:{String(tick).padStart(2, "0")}</strong>
    </div>}
  </section>;
}
