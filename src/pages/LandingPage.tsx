export function LandingPage({ onAdmin, onGuest }: { onAdmin: () => void; onGuest: () => void }) {
  return <main className="landing">
    <header className="brand"><span className="brand-icon">◒</span><span>JAMSTER</span><span className="brand-note">THE MUSIC GUESSING GAME</span></header>
    <div className="intro"><div className="eyebrow">A PARTY GAME FOR YOUR PLAYLIST</div><h1>Know this <em>song?</em></h1><p>Listen to a clip, name the song, and take a guess at the year.</p>
      <div className="entry-card role-card"><button className="role-button role-admin" type="button" onClick={onAdmin}><span className="role-copy"><strong>Host a game</strong><small>Set up a room and invite your friends</small></span><span className="role-arrow" aria-hidden="true">&#8599;</span></button><button className="role-button role-guest" type="button" onClick={onGuest}><span className="role-copy"><strong>Join a game</strong><small>Enter a room code to play along</small></span><span className="role-arrow" aria-hidden="true">&#8594;</span></button></div>
    </div>
    <footer>GOOD SONGS. WILD GUESSES.</footer>
  </main>;
}
