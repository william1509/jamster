export function AdminLoginPage(props: {
  password: string;
  setPassword: (value: string) => void;
  busy: boolean;
  error: string;
  onSubmit: () => void;
  onBack: () => void;
}) {
  return <main className="landing">
    <header className="brand"><span className="brand-icon" aria-hidden="true">&#9673;</span><span>JAMSTER</span><span className="brand-note">ADMIN ACCESS</span></header>
    <section className="admin-login-wrap">
      <div className="admin-login-heading"><div className="eyebrow">HOST CONTROLS</div><h1>Welcome <em>back.</em></h1><p>Sign in to host a game and manage your playlists.</p></div>
      <form className="entry-card admin-login-card" onSubmit={(event) => { event.preventDefault(); props.onSubmit(); }}>
        <div className="admin-lock" aria-hidden="true">A</div>
        <div className="eyebrow">ADMIN LOGIN</div>
        <label htmlFor="admin-password">Password</label>
        <input id="admin-password" type="password" autoComplete="current-password" autoFocus value={props.password} onChange={(event) => props.setPassword(event.target.value)} maxLength={128} />
        {props.error && <div className="error error-banner" role="alert">{props.error}</div>}
        <button className="primary admin-submit" type="submit" disabled={props.busy || !props.password}>{props.busy ? "PLEASE WAIT..." : <>LOG IN <span aria-hidden="true">&#8599;</span></>}</button>
        <button className="admin-back" type="button" onClick={props.onBack}><span aria-hidden="true">&#8592;</span> Back to start</button>
      </form>
      <div className="admin-login-note"><span className="admin-note-dot" />Host access is protected by your admin password.</div>
    </section>
  </main>;
}
