import type { Player } from "../types";

export function GameOverPage({ sorted, host, error, onNewGame, onJoinAnotherGame }: { sorted: Player[]; host: boolean; error: string; onNewGame: () => void; onJoinAnotherGame: () => void }) {
  return <section className="reveal-view game-over-view">{error && <div className="error error-banner" role="alert">{error}</div>}<div className="eyebrow">THAT'S A WRAP</div><h1>What a <em>set.</em></h1><div className="winner">✳ &nbsp; {sorted[0]?.name} takes the crown!</div>
    <div className="leaderboard">{sorted.map((player, index) => <div className="player-row game-over-row" key={player.id} style={{ animationDelay: `${Math.min(index * 110, 770)}ms` }}><span className="rank">{String(index + 1).padStart(2, "0")}</span><span>{player.name}</span><strong>{player.score}</strong></div>)}</div>{host && <button className="primary wide" onClick={onNewGame}>START A NEW GAME ↗</button>}
    <button className={host ? "secondary wide" : "primary wide"} onClick={onJoinAnotherGame}>JOIN ANOTHER GAME</button>
  </section>;
}
