import { useState, useEffect, useRef } from "react";
import { createClient } from "@supabase/supabase-js";

// ─────────────────────────────────────────────
// STAP 1: Vul hier jouw Supabase gegevens in
// Haal deze op via: supabase.com → jouw project → Settings → API
// ─────────────────────────────────────────────
const SUPABASE_URL  = "https://btobepwesyhaaopgjac.supabase.co";
const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ0b2JlcHJ3ZXN5aGFhb3BnamFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMzNTM3MTMsImV4cCI6MjA4ODkyOTcxM30.h7B0s7R-c3dFQXdyDu1aX3dMAyPKfskqFQcuZWCKXls";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

// ─────────────────────────────────────────────
// STIJLEN
// ─────────────────────────────────────────────
const authStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

  :root {
    --bg:      #0b0d14;
    --surface: #111420;
    --surface2:#171b27;
    --border:  #1f2436;
    --accent:  #6366f1;
    --accent2: #3b82f6;
    --success: #10b981;
    --danger:  #ef4444;
    --text:    #e8eaf0;
    --text2:   #8b92a5;
    --text3:   #3d4460;
  }

  body { background: var(--bg); }

  .auth-root {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-family: 'Sora', sans-serif;
  }

  /* LEFT PANEL */
  .auth-left {
    background: linear-gradient(145deg, #0d0f1e 0%, #111730 50%, #0d1529 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding: 64px;
    position: relative;
    overflow: hidden;
  }

  .auth-left::before {
    content: '';
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%);
    top: -150px; left: -150px;
    pointer-events: none;
  }

  .auth-left::after {
    content: '';
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%);
    bottom: -100px; right: -50px;
    pointer-events: none;
  }

  .auth-brand {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 64px;
    position: relative;
    z-index: 1;
  }

  .auth-logo {
    width: 48px; height: 48px;
    border-radius: 14px;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Sora', sans-serif;
    font-size: 18px; font-weight: 800;
    color: white; letter-spacing: -1px;
    box-shadow: 0 8px 32px rgba(99,102,241,0.4);
  }

  .auth-brand-name {
    font-size: 26px; font-weight: 800;
    color: var(--text); letter-spacing: -1px;
  }

  .auth-brand-sub {
    font-size: 12px; color: var(--text2);
    letter-spacing: 1px; text-transform: uppercase;
    font-weight: 500;
  }

  .auth-tagline {
    position: relative; z-index: 1;
    max-width: 380px;
  }

  .auth-tagline h1 {
    font-size: 38px; font-weight: 800;
    line-height: 1.15; letter-spacing: -1.5px;
    color: var(--text);
    margin-bottom: 16px;
  }

  .auth-tagline h1 span {
    background: linear-gradient(90deg, #6366f1, #3b82f6, #06b6d4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .auth-tagline p {
    font-size: 15px; color: var(--text2);
    line-height: 1.7; font-weight: 400;
  }

  .auth-features {
    position: relative; z-index: 1;
    margin-top: 48px;
    display: flex; flex-direction: column; gap: 14px;
  }

  .auth-feature {
    display: flex; align-items: center; gap: 12px;
    font-size: 13px; color: var(--text2);
  }

  .auth-feature-dot {
    width: 28px; height: 28px; border-radius: 8px;
    background: rgba(99,102,241,0.12);
    border: 1px solid rgba(99,102,241,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; flex-shrink: 0;
  }

  /* RIGHT PANEL */
  .auth-right {
    background: var(--bg);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
  }

  .auth-box {
    width: 100%;
    max-width: 420px;
  }

  .auth-box-title {
    font-size: 26px; font-weight: 800;
    letter-spacing: -0.8px; color: var(--text);
    margin-bottom: 6px;
  }

  .auth-box-sub {
    font-size: 13px; color: var(--text2);
    margin-bottom: 32px;
    line-height: 1.6;
  }

  .auth-tabs {
    display: grid; grid-template-columns: 1fr 1fr;
    background: var(--surface);
    border-radius: 12px; padding: 4px;
    margin-bottom: 28px;
    border: 1px solid var(--border);
  }

  .auth-tab {
    padding: 9px;
    text-align: center;
    font-size: 13px; font-weight: 600;
    cursor: pointer;
    border-radius: 9px;
    color: var(--text2);
    transition: all 0.2s;
  }

  .auth-tab.active {
    background: var(--surface2);
    color: var(--text);
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  }

  .auth-field { margin-bottom: 16px; }

  .auth-label {
    display: block;
    font-size: 12px; font-weight: 600;
    color: var(--text2);
    margin-bottom: 6px;
    letter-spacing: 0.3px;
  }

  .auth-input {
    width: 100%;
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    color: var(--text);
    font-family: 'Sora', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .auth-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
  }

  .auth-input::placeholder { color: var(--text3); }

  .auth-btn {
    width: 100%; padding: 13px;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    border: none; border-radius: 10px;
    color: white; font-family: 'Sora', sans-serif;
    font-size: 14px; font-weight: 700;
    cursor: pointer; margin-top: 8px;
    transition: opacity 0.2s, transform 0.15s;
    letter-spacing: 0.2px;
  }

  .auth-btn:hover { opacity: 0.9; transform: translateY(-1px); }
  .auth-btn:active { transform: translateY(0); }
  .auth-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .auth-divider {
    display: flex; align-items: center; gap: 12px;
    margin: 20px 0; color: var(--text3); font-size: 12px;
  }
  .auth-divider::before, .auth-divider::after {
    content: ''; flex: 1; height: 1px; background: var(--border);
  }

  .auth-alert {
    padding: 11px 14px; border-radius: 9px;
    font-size: 13px; margin-bottom: 16px;
    display: flex; align-items: flex-start; gap: 8px;
    line-height: 1.5;
  }

  .auth-alert.error   { background: rgba(239,68,68,0.1);  border: 1px solid rgba(239,68,68,0.25);  color: #f87171; }
  .auth-alert.success { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.25); color: #34d399; }
  .auth-alert.info    { background: rgba(99,102,241,0.1); border: 1px solid rgba(99,102,241,0.25); color: #a5b4fc; }

  .auth-footer {
    text-align: center; margin-top: 24px;
    font-size: 12px; color: var(--text3);
  }

  .auth-loading {
    display: flex; gap: 5px; justify-content: center; align-items: center;
  }
  .auth-loading span {
    width: 6px; height: 6px; border-radius: 50%;
    background: white; animation: abounce 1.2s infinite;
  }
  .auth-loading span:nth-child(2) { animation-delay: 0.15s; }
  .auth-loading span:nth-child(3) { animation-delay: 0.3s; }
  @keyframes abounce {
    0%,60%,100% { transform: translateY(0); opacity:0.5; }
    30% { transform: translateY(-5px); opacity:1; }
  }

  .auth-check-email {
    text-align: center; padding: 32px 0;
  }
  .auth-check-icon {
    width: 72px; height: 72px; border-radius: 50%;
    background: rgba(16,185,129,0.12);
    border: 2px solid rgba(16,185,129,0.3);
    margin: 0 auto 20px;
    display: flex; align-items: center; justify-content: center;
    font-size: 32px;
  }
  .auth-check-title { font-size: 20px; font-weight: 700; margin-bottom: 10px; }
  .auth-check-sub   { font-size: 13px; color: var(--text2); line-height: 1.6; }

  .auth-forgot { text-align: right; margin-top: -8px; margin-bottom: 16px; }
  .auth-forgot button {
    background: none; border: none; color: var(--accent);
    font-size: 12px; cursor: pointer; font-family: 'Sora', sans-serif;
    padding: 0;
  }
  .auth-forgot button:hover { text-decoration: underline; }

  @media (max-width: 768px) {
    .auth-root { grid-template-columns: 1fr; }
    .auth-left  { display: none; }
    .auth-right { padding: 24px; }
  }

  /* USER MENU in topbar */
  .user-dropdown {
    position: absolute; top: 52px; right: 0;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 8px;
    min-width: 200px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    z-index: 500;
    animation: fadeIn 0.15s ease;
  }

  @keyframes fadeIn {
    from { opacity:0; transform: translateY(-6px); }
    to   { opacity:1; transform: translateY(0); }
  }

  .user-dropdown-item {
    padding: 9px 12px; border-radius: 8px;
    font-size: 13px; cursor: pointer; color: var(--text2);
    transition: background 0.15s;
    display: flex; align-items: center; gap: 8px;
  }

  .user-dropdown-item:hover { background: var(--surface2); color: var(--text); }
  .user-dropdown-item.danger { color: var(--danger); }
  .user-dropdown-item.danger:hover { background: rgba(239,68,68,0.1); }

  .user-dropdown-divider { height: 1px; background: var(--border); margin: 6px 0; }
`;

// ─────────────────────────────────────────────
// LOGIN / REGISTER SCHERM
// ─────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode]           = useState("login"); // login | register | forgot | check
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [naam, setNaam]           = useState("");
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [info, setInfo]           = useState("");

  const handleLogin = async () => {
    if (!email || !password) return setError("Vul e-mail en wachtwoord in.");
    setError(""); setLoading(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) return setError(err.message === "Invalid login credentials"
      ? "Onbekend e-mailadres of wachtwoord. Controleer uw gegevens."
      : err.message);
    onAuth(data.user);
  };

  const handleRegister = async () => {
    if (!naam || !email || !password) return setError("Vul alle velden in.");
    if (password.length < 8) return setError("Wachtwoord moet minimaal 8 tekens zijn.");
    setError(""); setLoading(true);
    const { error: err } = await supabase.auth.signUp({
      email, password,
      options: { data: { naam, rol: "Medewerker" } }
    });
    setLoading(false);
    if (err) return setError(err.message);
    setMode("check");
  };

  const handleForgot = async () => {
    if (!email) return setError("Vul uw e-mailadres in.");
    setError(""); setLoading(true);
    const { error: err } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "?reset=true"
    });
    setLoading(false);
    if (err) return setError(err.message);
    setInfo("Wachtwoord reset e-mail verstuurd. Check uw inbox.");
    setMode("login");
  };

  const handleKey = (e) => {
    if (e.key === "Enter") mode === "login" ? handleLogin() : handleRegister();
  };

  return (
    <>
      <style>{authStyle}</style>
      <div className="auth-root">
        {/* LEFT */}
        <div className="auth-left">
          <div className="auth-brand">
            <div className="auth-logo">Cl</div>
            <div>
              <div className="auth-brand-name">Claym</div>
              <div className="auth-brand-sub">Claim Management</div>
            </div>
          </div>

          <div className="auth-tagline">
            <h1>Letselschade<br/><span>slimmer beheren</span></h1>
            <p>Het complete platform voor dossiers, financiën, tijdregistratie en debiteurenbeheer — met ingebouwde AI-assistent.</p>
          </div>

          <div className="auth-features">
            {[
              ["📁", "Volledige dossier- en klantregistratie"],
              ["⏱",  "Tijdregistratie per 6-minuten eenheden"],
              ["💶", "Automatisch debiteurenbeheer & facturering"],
              ["✦",  "AI-assistent voor concepten en analyses"],
              ["🔐", "Rolgebaseerde toegang per medewerker"],
            ].map(([icon, label]) => (
              <div key={label} className="auth-feature">
                <div className="auth-feature-dot">{icon}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="auth-right">
          <div className="auth-box">

            {mode === "check" ? (
              <div className="auth-check-email">
                <div className="auth-check-icon">✉️</div>
                <div className="auth-check-title">Check uw inbox</div>
                <div className="auth-check-sub">
                  Wij hebben een bevestigingsmail verstuurd naar<br/>
                  <strong style={{color:"var(--text)"}}>{email}</strong><br/><br/>
                  Klik op de link in de e-mail om uw account te activeren en in te loggen.
                </div>
                <button className="auth-btn" style={{marginTop:28}} onClick={()=>setMode("login")}>
                  Terug naar inloggen
                </button>
              </div>
            ) : (
              <>
                <div className="auth-box-title">
                  {mode === "forgot" ? "Wachtwoord vergeten" : "Welkom bij Claym"}
                </div>
                <div className="auth-box-sub">
                  {mode === "login"  && "Log in met uw account om door te gaan."}
                  {mode === "register" && "Maak een account aan om toegang te krijgen."}
                  {mode === "forgot" && "Vul uw e-mailadres in, dan sturen wij een reset link."}
                </div>

                {mode !== "forgot" && (
                  <div className="auth-tabs">
                    <div className={`auth-tab ${mode==="login"?"active":""}`} onClick={()=>{setMode("login");setError("")}}>Inloggen</div>
                    <div className={`auth-tab ${mode==="register"?"active":""}`} onClick={()=>{setMode("register");setError("")}}>Registreren</div>
                  </div>
                )}

                {error && <div className="auth-alert error">⚠ {error}</div>}
                {info  && <div className="auth-alert success">✓ {info}</div>}

                {mode === "register" && (
                  <div className="auth-field">
                    <label className="auth-label">Volledige naam</label>
                    <input className="auth-input" placeholder="Jan de Vries" value={naam} onChange={e=>setNaam(e.target.value)} onKeyDown={handleKey}/>
                  </div>
                )}

                <div className="auth-field">
                  <label className="auth-label">E-mailadres</label>
                  <input className="auth-input" type="email" placeholder="u@kantoor.nl" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={handleKey}/>
                </div>

                {mode !== "forgot" && (
                  <div className="auth-field">
                    <label className="auth-label">Wachtwoord</label>
                    <input className="auth-input" type="password" placeholder={mode==="register"?"Minimaal 8 tekens":"••••••••"} value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={handleKey}/>
                  </div>
                )}

                {mode === "login" && (
                  <div className="auth-forgot">
                    <button onClick={()=>{setMode("forgot");setError("")}}>Wachtwoord vergeten?</button>
                  </div>
                )}

                <button className="auth-btn" disabled={loading}
                  onClick={mode==="login" ? handleLogin : mode==="register" ? handleRegister : handleForgot}>
                  {loading ? <div className="auth-loading"><span/><span/><span/></div>
                    : mode==="login" ? "Inloggen →"
                    : mode==="register" ? "Account aanmaken →"
                    : "Reset link versturen →"}
                </button>

                {mode === "forgot" && (
                  <button style={{width:"100%",padding:"11px",background:"transparent",border:"1px solid var(--border)",borderRadius:10,color:"var(--text2)",fontFamily:"Sora,sans-serif",fontSize:13,cursor:"pointer",marginTop:10}}
                    onClick={()=>setMode("login")}>
                    ← Terug naar inloggen
                  </button>
                )}

                <div className="auth-footer">
                  Claym is beveiligd met 256-bit encryptie.<br/>
                  <span style={{color:"var(--text3)"}}>© 2024 Claym · Alle rechten voorbehouden</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// USER MENU (bovenin topbar)
// ─────────────────────────────────────────────
function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const naam = user?.user_metadata?.naam || user?.email?.split("@")[0] || "Gebruiker";
  const initials = naam.split(" ").map(n=>n[0]).join("").slice(0,2).toUpperCase();

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} style={{position:"relative"}}>
      <div onClick={()=>setOpen(o=>!o)}
        style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",padding:"4px 10px",borderRadius:8,border:"1px solid var(--border)",background:"var(--surface)",transition:"background 0.15s"}}
        onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
        onMouseLeave={e=>e.currentTarget.style.background="var(--surface)"}>
        <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#6366f1,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"white",flexShrink:0}}>
          {initials}
        </div>
        <span style={{fontSize:12,fontWeight:600,color:"var(--text)",maxWidth:100,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{naam}</span>
        <span style={{fontSize:10,color:"var(--text3)"}}>{open?"▲":"▼"}</span>
      </div>

      {open && (
        <div className="user-dropdown" style={{"--surface":"#171b27","--surface2":"#1e2333","--border":"#2a2f42","--text":"#e8eaf0","--text2":"#8b92a5","--danger":"#ef4444"}}>
          <div style={{padding:"8px 12px 10px",borderBottom:"1px solid var(--border)",marginBottom:6}}>
            <div style={{fontSize:13,fontWeight:600,color:"var(--text)"}}>{naam}</div>
            <div style={{fontSize:11,color:"var(--text2)",marginTop:2}}>{user?.email}</div>
          </div>
          <div className="user-dropdown-item">👤 Mijn profiel</div>
          <div className="user-dropdown-item">🔐 Wachtwoord wijzigen</div>
          <div className="user-dropdown-item">⚙️ Instellingen</div>
          <div className="user-dropdown-divider"/>
          <div className="user-dropdown-item danger" onClick={onLogout}>↩ Uitloggen</div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// HOOFD APP WRAPPER — verbindt auth met Claym
// ─────────────────────────────────────────────
export default function ClaymApp() {
  const [user, setUser]       = useState(null);
  const [checking, setChecking] = useState(true);

  // Check of er al een sessie actief is
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setChecking(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // Laden
  if (checking) return (
    <>
      <style>{authStyle}</style>
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0b0d14",flexDirection:"column",gap:16}}>
        <div style={{width:48,height:48,borderRadius:14,background:"linear-gradient(135deg,#6366f1,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"white",fontFamily:"Sora,sans-serif"}}>Cl</div>
        <div style={{display:"flex",gap:6}}>
          {[0,1,2].map(i=>(
            <div key={i} style={{width:8,height:8,borderRadius:"50%",background:"#6366f1",animation:"abounce 1.2s infinite",animationDelay:`${i*0.15}s`}}/>
          ))}
        </div>
      </div>
    </>
  );

  // Niet ingelogd → toon loginscherm
  if (!user) return <AuthScreen onAuth={setUser} />;

  // Ingelogd → toon Claym portaal
  // Importeer hier je ClaymPortaal component (zie README)
  return (
    <div>
      {/* USER MENU — wordt geïnjecteerd in de topbar van Claym */}
      <div id="claym-user-menu" style={{position:"fixed",top:9,right:16,zIndex:1000}}>
        <UserMenu user={user} onLogout={handleLogout} />
      </div>
      {/* CLAYM PORTAAL */}
      <ClaymPortaal />
    </div>
  );
}

// ─────────────────────────────────────────────
import { useState, useRef, useEffect } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #0f1117;
    --surface: #171b27;
    --surface2: #1e2333;
    --border: #2a2f42;
    --accent: #3b82f6;
    --accent2: #6366f1;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --text: #e8eaf0;
    --text2: #8b92a5;
    --text3: #5a6078;
  }

  .crm-root {
    font-family: 'Sora', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    display: flex;
    font-size: 14px;
  }

  /* SIDEBAR */
  .sidebar {
    width: 220px;
    min-height: 100vh;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    position: fixed;
    left: 0; top: 0; bottom: 0;
    z-index: 100;
  }

  .sidebar-logo {
    padding: 24px 20px 20px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-icon {
    width: 32px; height: 32px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }

  .logo-text {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.3px;
  }

  .logo-sub {
    font-size: 10px;
    color: var(--text2);
    font-weight: 400;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .sidebar-nav {
    flex: 1;
    padding: 16px 0;
    overflow-y: auto;
  }

  .nav-section-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--text3);
    padding: 12px 20px 6px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 20px;
    cursor: pointer;
    transition: all 0.15s;
    color: var(--text2);
    border-left: 2px solid transparent;
    margin: 1px 0;
  }

  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active {
    background: rgba(59, 130, 246, 0.1);
    color: var(--accent);
    border-left-color: var(--accent);
  }

  .nav-icon { font-size: 16px; width: 20px; text-align: center; }
  .nav-label { font-size: 13px; font-weight: 500; }

  .nav-badge {
    margin-left: auto;
    background: var(--accent);
    color: white;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 10px;
    font-family: 'JetBrains Mono', monospace;
  }

  .nav-badge.warn { background: var(--warning); color: #000; }
  .nav-badge.success { background: var(--success); }

  .sidebar-footer {
    padding: 16px 20px;
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .avatar {
    width: 32px; height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700; color: white;
    flex-shrink: 0;
  }

  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-role { font-size: 10px; color: var(--text3); }

  /* MAIN */
  .main {
    margin-left: 220px;
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
  }

  .topbar {
    height: 56px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    padding: 0 28px;
    gap: 16px;
    position: sticky; top: 0; z-index: 50;
  }

  .topbar-title {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.3px;
    flex: 1;
  }

  .topbar-search {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 7px 14px;
    color: var(--text);
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    width: 220px;
    outline: none;
    transition: border-color 0.2s;
  }

  .topbar-search:focus { border-color: var(--accent); }
  .topbar-search::placeholder { color: var(--text3); }

  .btn {
    padding: 8px 16px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    font-family: 'Sora', sans-serif;
    font-size: 12px;
    font-weight: 600;
    transition: all 0.15s;
    display: inline-flex; align-items: center; gap: 6px;
  }

  .btn-primary {
    background: var(--accent);
    color: white;
  }
  .btn-primary:hover { background: #2563eb; }

  .btn-ghost {
    background: transparent;
    color: var(--text2);
    border: 1px solid var(--border);
  }
  .btn-ghost:hover { background: var(--surface2); color: var(--text); }

  .content {
    flex: 1;
    padding: 28px;
    overflow-y: auto;
  }

  /* CARDS */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
  }

  .card-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 16px;
  }

  .card-title {
    font-size: 14px;
    font-weight: 600;
  }

  .card-subtitle { font-size: 12px; color: var(--text2); margin-top: 2px; }

  /* STAT CARDS */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 20px;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }

  .stat-card.blue::before { background: var(--accent); }
  .stat-card.green::before { background: var(--success); }
  .stat-card.orange::before { background: var(--warning); }
  .stat-card.red::before { background: var(--danger); }

  .stat-icon {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .stat-value {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -1px;
    font-family: 'JetBrains Mono', monospace;
  }

  .stat-label {
    font-size: 12px;
    color: var(--text2);
    margin-top: 4px;
  }

  .stat-change {
    font-size: 11px;
    color: var(--success);
    margin-top: 8px;
    display: flex; align-items: center; gap: 4px;
  }

  /* TABLE */
  .table-wrap { overflow-x: auto; }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th {
    text-align: left;
    padding: 10px 14px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--text3);
    border-bottom: 1px solid var(--border);
  }

  td {
    padding: 12px 14px;
    font-size: 13px;
    border-bottom: 1px solid rgba(42, 47, 66, 0.5);
    vertical-align: middle;
  }

  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--surface2); }

  /* BADGES */
  .badge {
    display: inline-flex; align-items: center;
    padding: 3px 9px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
  }

  .badge-blue { background: rgba(59,130,246,0.15); color: #60a5fa; }
  .badge-green { background: rgba(16,185,129,0.15); color: #34d399; }
  .badge-orange { background: rgba(245,158,11,0.15); color: #fbbf24; }
  .badge-red { background: rgba(239,68,68,0.15); color: #f87171; }
  .badge-gray { background: rgba(139,146,165,0.15); color: var(--text2); }

  /* GRID */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }

  /* PROGRESS */
  .progress-bar {
    height: 6px;
    background: var(--surface2);
    border-radius: 3px;
    overflow: hidden;
    margin-top: 6px;
  }

  .progress-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
    transition: width 0.3s;
  }

  /* TASK ITEMS */
  .task-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid rgba(42,47,66,0.5);
  }

  .task-item:last-child { border-bottom: none; }

  .task-check {
    width: 18px; height: 18px;
    border-radius: 50%;
    border: 2px solid var(--border);
    cursor: pointer;
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }

  .task-check.done {
    background: var(--success);
    border-color: var(--success);
    color: white;
    font-size: 10px;
  }

  .task-text { flex: 1; font-size: 13px; }
  .task-text.done { text-decoration: line-through; color: var(--text3); }
  .task-meta { font-size: 11px; color: var(--text3); }

  /* MESSAGE */
  .msg-item {
    display: flex; gap: 12px;
    padding: 12px 0;
    border-bottom: 1px solid rgba(42,47,66,0.5);
    cursor: pointer;
    transition: all 0.15s;
  }

  .msg-item:hover { background: var(--surface2); margin: 0 -20px; padding: 12px 20px; border-radius: 8px; }
  .msg-item:last-child { border-bottom: none; }

  .msg-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; font-weight: 700; color: white;
    flex-shrink: 0;
  }

  .msg-content { flex: 1; min-width: 0; }
  .msg-header { display: flex; justify-content: space-between; margin-bottom: 3px; }
  .msg-name { font-size: 13px; font-weight: 600; }
  .msg-time { font-size: 11px; color: var(--text3); }
  .msg-preview { font-size: 12px; color: var(--text2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .msg-unread { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-top: 4px; flex-shrink: 0; }

  /* CHART MOCK */
  .chart-bars {
    display: flex; align-items: flex-end; gap: 6px;
    height: 100px;
    padding-top: 8px;
  }

  .chart-bar {
    flex: 1;
    background: linear-gradient(180deg, var(--accent), rgba(59,130,246,0.2));
    border-radius: 4px 4px 0 0;
    position: relative;
    transition: opacity 0.2s;
    cursor: pointer;
    min-width: 0;
  }

  .chart-bar:hover { opacity: 0.8; }

  .chart-labels {
    display: flex; gap: 6px;
    margin-top: 6px;
  }

  .chart-label {
    flex: 1;
    text-align: center;
    font-size: 10px;
    color: var(--text3);
    font-family: 'JetBrains Mono', monospace;
    min-width: 0;
  }

  /* DOCUMENT ITEM */
  .doc-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.15s;
    border: 1px solid transparent;
  }

  .doc-item:hover { background: var(--surface2); border-color: var(--border); }

  .doc-icon {
    width: 36px; height: 36px; border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .doc-icon.pdf { background: rgba(239,68,68,0.15); }
  .doc-icon.word { background: rgba(59,130,246,0.15); }
  .doc-icon.img { background: rgba(16,185,129,0.15); }

  .doc-info { flex: 1; min-width: 0; }
  .doc-name { font-size: 13px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .doc-meta { font-size: 11px; color: var(--text3); margin-top: 2px; }

  /* REPORT */
  .report-item {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid rgba(42,47,66,0.5);
  }

  .report-item:last-child { border-bottom: none; }
  .report-name { font-size: 13px; font-weight: 500; }
  .report-meta { font-size: 11px; color: var(--text3); margin-top: 3px; }

  /* EMPTY STATE */
  .empty { text-align: center; padding: 40px; color: var(--text3); }
  .empty-icon { font-size: 32px; margin-bottom: 12px; }
  .empty-text { font-size: 13px; }

  /* FORM ELEMENTS */
  .form-group { margin-bottom: 16px; }
  .form-label { font-size: 12px; font-weight: 600; color: var(--text2); margin-bottom: 6px; display: block; }
  .form-input {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 9px 12px;
    color: var(--text);
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
  }

  .form-input:focus { border-color: var(--accent); }

  select.form-input { cursor: pointer; }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.7);
    display: flex; align-items: center; justify-content: center;
    z-index: 200;
    backdrop-filter: blur(4px);
  }

  .modal {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
    width: 480px;
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
  }

  .modal-title { font-size: 18px; font-weight: 700; margin-bottom: 20px; letter-spacing: -0.3px; }
  .modal-footer { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; }

  /* AI ASSISTANT */
  .ai-fab {
    position: fixed;
    bottom: 28px; right: 28px;
    width: 56px; height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 24px;
    box-shadow: 0 4px 24px rgba(99,102,241,0.5);
    z-index: 300;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .ai-fab:hover { transform: scale(1.08); box-shadow: 0 6px 32px rgba(99,102,241,0.7); }
  .ai-fab.open { background: linear-gradient(135deg, #ef4444, #f97316); }

  .ai-panel {
    position: fixed;
    bottom: 96px; right: 28px;
    width: 420px;
    max-height: 72vh;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    display: flex; flex-direction: column;
    z-index: 300;
    box-shadow: 0 8px 48px rgba(0,0,0,0.5);
    overflow: hidden;
    animation: slideUp 0.25s ease;
  }

  @keyframes slideUp {
    from { opacity:0; transform: translateY(20px); }
    to   { opacity:1; transform: translateY(0); }
  }

  .ai-panel-header {
    padding: 16px 20px;
    background: linear-gradient(135deg, rgba(99,102,241,0.15), rgba(59,130,246,0.1));
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }

  .ai-panel-title { font-size: 15px; font-weight: 700; flex:1; letter-spacing: -0.3px; }
  .ai-panel-sub   { font-size: 11px; color: var(--text2); margin-top: 1px; }

  .ai-messages {
    flex: 1; overflow-y: auto;
    padding: 16px;
    display: flex; flex-direction: column; gap: 12px;
  }

  .ai-msg {
    display: flex; gap: 10px;
  }

  .ai-msg.user { flex-direction: row-reverse; }

  .ai-msg-avatar {
    width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }

  .ai-msg-avatar.ai-side {
    background: linear-gradient(135deg, #6366f1, #3b82f6);
  }

  .ai-msg-avatar.user-side {
    background: var(--surface2);
    border: 1px solid var(--border);
  }

  .ai-msg-bubble {
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 14px;
    font-size: 13px;
    line-height: 1.6;
  }

  .ai-msg.ai   .ai-msg-bubble { background: var(--surface2); border: 1px solid var(--border); border-radius: 4px 14px 14px 14px; }
  .ai-msg.user .ai-msg-bubble { background: rgba(99,102,241,0.2); border: 1px solid rgba(99,102,241,0.3); border-radius: 14px 4px 14px 14px; }

  .ai-msg-bubble pre {
    background: rgba(0,0,0,0.3);
    border-radius: 8px;
    padding: 10px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    white-space: pre-wrap;
    margin-top: 8px;
    border: 1px solid var(--border);
  }

  .ai-action-bar {
    padding: 12px 16px;
    border-top: 1px solid var(--border);
    display: flex; flex-wrap: wrap; gap: 6px;
  }

  .ai-chip {
    padding: 5px 11px;
    border-radius: 20px;
    background: var(--surface2);
    border: 1px solid var(--border);
    color: var(--text2);
    font-size: 11px;
    cursor: pointer;
    transition: all 0.15s;
    font-family: 'Sora', sans-serif;
  }

  .ai-chip:hover { background: rgba(99,102,241,0.15); border-color: var(--accent2); color: var(--text); }

  .ai-input-row {
    padding: 12px 16px;
    border-top: 1px solid var(--border);
    display: flex; gap: 8px;
    background: var(--surface);
  }

  .ai-input {
    flex: 1;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 9px 14px;
    color: var(--text);
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s;
    resize: none;
  }

  .ai-input:focus { border-color: var(--accent2); }

  .ai-send {
    width: 38px; height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    transition: opacity 0.2s;
    align-self: flex-end;
  }
  .ai-send:hover { opacity: 0.85; }
  .ai-send:disabled { opacity: 0.4; cursor: not-allowed; }

  .ai-typing {
    display: flex; gap: 4px; align-items: center; padding: 4px 0;
  }
  .ai-typing span {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--accent2);
    animation: bounce 1.2s infinite;
  }
  .ai-typing span:nth-child(2) { animation-delay: 0.2s; }
  .ai-typing span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes bounce {
    0%,60%,100% { transform: translateY(0); opacity:0.6; }
    30% { transform: translateY(-6px); opacity:1; }
  }

  .ai-apply-btn {
    margin-top: 8px;
    padding: 6px 12px;
    border-radius: 8px;
    background: rgba(99,102,241,0.2);
    border: 1px solid rgba(99,102,241,0.4);
    color: var(--accent2);
    font-size: 11px;
    font-family: 'Sora', sans-serif;
    cursor: pointer;
    transition: all 0.15s;
  }
  .ai-apply-btn:hover { background: rgba(99,102,241,0.3); }


  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;

// ── DATA ──────────────────────────────────────────────────────
const dossiers = [
  { id: "D-2401", naam: "Jan de Vries", type: "Verkeersongeval", status: "Actief", aangemaakt: "12 jan 2024", bedrag: "€ 28.500", prioriteit: "hoog" },
  { id: "D-2402", naam: "Maria Janssen", type: "Arbeidsongeval", status: "In behandeling", aangemaakt: "18 jan 2024", bedrag: "€ 14.200", prioriteit: "normaal" },
  { id: "D-2403", naam: "Pieter Smit", type: "Medische fout", status: "Wacht op reactie", aangemaakt: "22 jan 2024", bedrag: "€ 67.000", prioriteit: "hoog" },
  { id: "D-2404", naam: "Linda Bakker", type: "Verkeersongeval", status: "Afgerond", aangemaakt: "05 feb 2024", bedrag: "€ 9.800", prioriteit: "laag" },
  { id: "D-2405", naam: "Tom Visser", type: "Arbeidsongeval", status: "Actief", aangemaakt: "11 feb 2024", bedrag: "€ 33.400", prioriteit: "normaal" },
  { id: "D-2406", naam: "Sophie Berg", type: "Valpartij", status: "Nieuw", aangemaakt: "15 feb 2024", bedrag: "€ 5.600", prioriteit: "laag" },
];

const klanten = [
  { id: "K-001", naam: "Jan de Vries", email: "j.devries@email.nl", tel: "06-12345678", dossiers: 2, status: "Actief", laatste: "2 uur geleden" },
  { id: "K-002", naam: "Maria Janssen", email: "m.janssen@email.nl", tel: "06-23456789", dossiers: 1, status: "Actief", laatste: "1 dag geleden" },
  { id: "K-003", naam: "Pieter Smit", email: "p.smit@email.nl", tel: "06-34567890", dossiers: 1, status: "Actief", laatste: "3 dagen geleden" },
  { id: "K-004", naam: "Linda Bakker", email: "l.bakker@email.nl", tel: "06-45678901", dossiers: 1, status: "Inactief", laatste: "2 weken geleden" },
  { id: "K-005", naam: "Tom Visser", email: "t.visser@email.nl", tel: "06-56789012", dossiers: 1, status: "Actief", laatste: "5 uur geleden" },
];

const takenData = [
  { id: 1, text: "Medisch rapport opvragen bij Jan de Vries", prioriteit: "Hoog", deadline: "Vandaag", gedaan: false, dossier: "D-2401" },
  { id: 2, text: "Contra-expertise plannen voor D-2403", prioriteit: "Hoog", deadline: "Morgen", gedaan: false, dossier: "D-2403" },
  { id: 3, text: "Schadeberekening controleren Maria Janssen", prioriteit: "Normaal", deadline: "14 mrt", gedaan: false, dossier: "D-2402" },
  { id: 4, text: "Brief versturen naar verzekeraar", prioriteit: "Normaal", deadline: "15 mrt", gedaan: true, dossier: "D-2401" },
  { id: 5, text: "Intakegesprek Sophie Berg inplannen", prioriteit: "Laag", deadline: "18 mrt", gedaan: false, dossier: "D-2406" },
  { id: 6, text: "Factuur opstellen dossier D-2404", prioriteit: "Laag", deadline: "20 mrt", gedaan: true, dossier: "D-2404" },
];

const documentenData = [
  { naam: "Medisch rapport de Vries.pdf", type: "pdf", size: "2.4 MB", datum: "10 mrt 2024", dossier: "D-2401" },
  { naam: "Schadeberekening Janssen.docx", type: "word", size: "840 KB", datum: "12 mrt 2024", dossier: "D-2402" },
  { naam: "Foto's ongeluk Smit.zip", type: "img", size: "18.2 MB", datum: "08 mrt 2024", dossier: "D-2403" },
  { naam: "Expertise rapport extern.pdf", type: "pdf", size: "5.1 MB", datum: "06 mrt 2024", dossier: "D-2403" },
  { naam: "Politierapport D-2401.pdf", type: "pdf", size: "1.2 MB", datum: "03 mrt 2024", dossier: "D-2401" },
  { naam: "Arbeidscontract Visser.docx", type: "word", size: "420 KB", datum: "01 mrt 2024", dossier: "D-2405" },
];

const berichtenData = [
  { naam: "Jan de Vries", initials: "JV", preview: "Heeft u al nieuws over mijn dossier?", tijd: "09:14", ongelezen: true },
  { naam: "Rechtbank Amsterdam", initials: "RA", preview: "Zitting gepland op 22 april 2024 om 10:00", tijd: "Gisteren", ongelezen: true },
  { naam: "Verzekeraar Achmea", initials: "AC", preview: "Aanbod: wij bieden €24.000 als eindvergoeding", tijd: "Gisteren", ongelezen: false },
  { naam: "Maria Janssen", initials: "MJ", preview: "Bedankt voor uw inzet, wanneer hoor ik meer?", tijd: "12 mrt", ongelezen: false },
  { naam: "Dr. Peters (expert)", initials: "DP", preview: "Ik stuur het rapport eind van de week op", tijd: "11 mrt", ongelezen: false },
];

const emailTemplates = [
  { id: 1, naam: "Bevestiging intake", onderwerp: "Bevestiging van uw aanmelding – Dossier [DOSSIER_NR]", body: `Geachte [NAAM],\n\nHartelijk dank voor uw aanmelding bij ons kantoor. Wij bevestigen hierbij de ontvangst van uw dossier ([DOSSIER_NR]).\n\nWij zullen uw zaak zorgvuldig bestuderen en nemen binnen 3 werkdagen contact met u op.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym` },
  { id: 2, naam: "Aanvraag medische informatie", onderwerp: "Verzoek medische informatie – [NAAM]", body: `Geachte behandelend arts,\n\nIn het kader van de letselschadezaak van onze cliënt [NAAM] (geb. [GEBOORTEDATUM]) verzoeken wij u vriendelijk ons de relevante medische informatie te verstrekken.\n\nU kunt de informatie sturen naar: info@claym.io\n\nMet vriendelijke groet,\nM. van Dijk\nClaym` },
  { id: 3, naam: "Schadeaanbod reactie", onderwerp: "Reactie op schadeaanbod – Dossier [DOSSIER_NR]", body: `Geachte heer/mevrouw,\n\nWij hebben uw schadeaanbod van [BEDRAG] in goede orde ontvangen.\n\nNa zorgvuldige bestudering van dit aanbod, moeten wij u helaas mededelen dat dit aanbod niet aanvaardbaar is voor onze cliënt. Wij verwijzen u naar onze eerder ingediende schadeberekening.\n\nWij verzoeken u een reëel aanbod te doen binnen 14 dagen.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym` },
  { id: 4, naam: "Zitting bevestiging", onderwerp: "Bevestiging zittingsdatum – [NAAM]", body: `Geachte [NAAM],\n\nHierbij bevestigen wij de geplande zitting in uw letselschadezaak:\n\nDatum: [DATUM]\nTijd: [TIJD]\nLocatie: [LOCATIE]\n\nWij adviseren u om 15 minuten voor aanvang aanwezig te zijn. Wij zullen u van tevoren nogmaals bellen.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym` },
];

const emailsData = {
  inbox: [
    { id: 1, van: "Jan de Vries", email: "j.devries@email.nl", initials: "JV", onderwerp: "Heeft u al nieuws over mijn dossier?", preview: "Goedemiddag, ik wilde even informeren naar de stand van zaken...", tijd: "09:14", datum: "Vandaag", ongelezen: true, dossier: "D-2401", body: "Goedemiddag,\n\nIk wilde even informeren naar de stand van zaken in mijn dossier. Het is alweer een tijdje geleden dat ik iets gehoord heb en ik maak me toch wat zorgen.\n\nKunt u mij een update geven?\n\nMet vriendelijke groet,\nJan de Vries" },
    { id: 2, van: "Rechtbank Amsterdam", email: "info@rechtbank-amsterdam.nl", initials: "RA", onderwerp: "Zitting gepland op 22 april 2024", preview: "Geachte heer/mevrouw, Hierbij bevestigen wij de zittingsdatum...", tijd: "08:30", datum: "Vandaag", ongelezen: true, dossier: "D-2403", body: "Geachte heer/mevrouw,\n\nHierbij bevestigen wij de zittingsdatum in de zaak Smit vs. UMC Utrecht:\n\nDatum: 22 april 2024\nTijd: 10:00\nZaal: B-14\n\nVerzoek om uiterlijk 14 april de stukken in te dienen.\n\nMet vriendelijke groet,\nGriffie Rechtbank Amsterdam" },
    { id: 3, van: "Verzekeraar Achmea", email: "schade@achmea.nl", initials: "AC", onderwerp: "Eindaanbod schaderegeling D-2401", preview: "Wij bieden als eindvergoeding een bedrag van €24.000...", tijd: "Gisteren", datum: "12 mrt", ongelezen: false, dossier: "D-2401", body: "Geachte mevrouw Van Dijk,\n\nNa bestudering van het dossier doen wij hierbij een eindaanbod:\n\nSchadevergoeding: €24.000\nInclusief: smartengeld, medische kosten, gederfde inkomsten\n\nDit aanbod staat open tot 27 maart 2024.\n\nMet vriendelijke groet,\nAfdeling Schaderegeling\nAchmea" },
    { id: 4, van: "Maria Janssen", email: "m.janssen@email.nl", initials: "MJ", onderwerp: "Re: Stand van zaken", preview: "Bedankt voor uw inzet, wanneer hoor ik meer?", tijd: "12 mrt", datum: "12 mrt", ongelezen: false, dossier: "D-2402", body: "Geachte mevrouw Van Dijk,\n\nBedankt voor uw laatste update. Ik hoop dat de expertise snel kan plaatsvinden.\n\nKunt u mij laten weten wanneer ik meer nieuws kan verwachten?\n\nMet vriendelijke groet,\nMaria Janssen" },
    { id: 5, van: "Dr. Peters", email: "peters@medisch-expert.nl", initials: "DP", preview: "Ik stuur het rapport eind van de week op", onderwerp: "Medisch rapport bijna gereed", tijd: "11 mrt", datum: "11 mrt", ongelezen: false, dossier: "D-2403", body: "Geachte mevrouw Van Dijk,\n\nHet medisch rapport voor dossier D-2403 is bijna afgerond. Ik verwacht het eind van deze week te kunnen versturen.\n\nMet vriendelijke groet,\nDr. R. Peters\nMedisch Expert" },
  ],
  verzonden: [
    { id: 10, van: "Jij", email: "mvandijk@claym.io", initials: "MV", onderwerp: "Update dossier D-2402", preview: "Geachte mevrouw Janssen, hierbij een update...", tijd: "11 mrt", datum: "11 mrt", ongelezen: false, dossier: "D-2402", body: "Geachte mevrouw Janssen,\n\nHierbij een update over uw dossier. De expertise is ingepland voor volgende maand.\n\nWij houden u op de hoogte.\n\nMet vriendelijke groet,\nM. van Dijk" },
    { id: 11, van: "Jij", email: "mvandijk@claym.io", initials: "MV", onderwerp: "Aanvraag medisch rapport Smit", preview: "Geachte dr. Peters, wij verzoeken u...", tijd: "08 mrt", datum: "08 mrt", ongelezen: false, dossier: "D-2403", body: "Geachte dr. Peters,\n\nWij verzoeken u vriendelijk het medisch rapport op te stellen voor onze cliënt de heer Smit.\n\nMet vriendelijke groet,\nM. van Dijk" },
  ],
  concepten: [
    { id: 20, van: "Concept", email: "", initials: "✏", onderwerp: "Reactie op aanbod Achmea (concept)", preview: "Geachte heer/mevrouw, wij hebben uw aanbod...", tijd: "Vandaag", datum: "Vandaag", ongelezen: false, dossier: "D-2401", body: "Geachte heer/mevrouw,\n\nWij hebben uw aanbod van €24.000 ontvangen en bestuderen dit momenteel." },
  ],
};

// ── COMPONENTS ────────────────────────────────────────────────

function StatusBadge({ status }) {
  const map = {
    "Actief": "badge-green", "Nieuw": "badge-blue",
    "In behandeling": "badge-orange", "Wacht op reactie": "badge-orange",
    "Afgerond": "badge-gray", "Inactief": "badge-gray",
  };
  return <span className={`badge ${map[status] || "badge-gray"}`}>{status}</span>;
}

function PrioBadge({ p }) {
  const map = { hoog: "badge-red", normaal: "badge-blue", laag: "badge-gray", Hoog: "badge-red", Normaal: "badge-blue", Laag: "badge-gray" };
  return <span className={`badge ${map[p] || "badge-gray"}`}>{p}</span>;
}

// ── PAGES ─────────────────────────────────────────────────────

function Dashboard() {
  const chartHeights = [40, 65, 55, 80, 70, 90, 75, 85, 60, 95, 80, 100];
  const months = ["Jan","Feb","Mrt","Apr","Mei","Jun","Jul","Aug","Sep","Okt","Nov","Dec"];
  return (
    <div>
      <div className="stats-grid">
        {[
          { icon: "📁", value: "47", label: "Actieve dossiers", change: "+3 deze maand", cls: "blue" },
          { icon: "👥", value: "124", label: "Totaal klanten", change: "+12 dit kwartaal", cls: "green" },
          { icon: "⏰", value: "8", label: "Taken vandaag", change: "3 voltooid", cls: "orange" },
          { icon: "💰", value: "€2.4M", label: "Totale schadewaarde", change: "+€180K deze maand", cls: "red" },
        ].map(s => (
          <div className={`stat-card ${s.cls}`} key={s.label}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-change">↗ {s.change}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{marginBottom: 20}}>
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Nieuwe dossiers per maand</div><div className="card-subtitle">2024</div></div>
          </div>
          <div className="chart-bars">
            {chartHeights.map((h,i) => <div key={i} className="chart-bar" style={{height: h + "%"}} />)}
          </div>
          <div className="chart-labels">
            {months.map(m => <div key={m} className="chart-label">{m}</div>)}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Recente activiteit</div></div>
          {[
            { icon: "📁", text: "Nieuw dossier aangemaakt voor Sophie Berg", tijd: "10 min geleden" },
            { icon: "✅", text: "Taak voltooid: Brief verzekeraar D-2401", tijd: "1 uur geleden" },
            { icon: "💬", text: "Nieuw bericht van Rechtbank Amsterdam", tijd: "2 uur geleden" },
            { icon: "📄", text: "Document geüpload: Medisch rapport de Vries", tijd: "3 uur geleden" },
            { icon: "👤", text: "Klant Tom Visser bijgewerkt", tijd: "Gisteren" },
          ].map((a, i) => (
            <div key={i} style={{display:"flex", gap:10, padding:"10px 0", borderBottom: i<4 ? "1px solid rgba(42,47,66,0.5)" : "none"}}>
              <span style={{fontSize:16}}>{a.icon}</span>
              <div style={{flex:1}}><div style={{fontSize:13}}>{a.text}</div><div style={{fontSize:11, color:"var(--text3)", marginTop:2}}>{a.tijd}</div></div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Dossiers per type</div></div>
          {[
            { label: "Verkeersongevallen", count: 22, pct: 47 },
            { label: "Arbeidsongevallen", count: 13, pct: 28 },
            { label: "Medische fouten", count: 8, pct: 17 },
            { label: "Overig", count: 4, pct: 8 },
          ].map(r => (
            <div key={r.label} style={{marginBottom:12}}>
              <div style={{display:"flex", justifyContent:"space-between", fontSize:13}}>
                <span>{r.label}</span><span style={{color:"var(--text2)", fontFamily:"'JetBrains Mono',monospace"}}>{r.count}</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{width: r.pct + "%"}} /></div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Urgente taken</div></div>
          {takenData.filter(t => !t.gedaan && t.prioriteit === "Hoog").map(t => (
            <div key={t.id} className="task-item">
              <div className="task-check">!</div>
              <div style={{flex:1}}><div className="task-text">{t.text}</div><div className="task-meta">{t.dossier} · {t.deadline}</div></div>
              <PrioBadge p={t.prioriteit} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Dossiers({ onNew }) {
  const [search, setSearch] = useState("");
  const filtered = dossiers.filter(d =>
    d.naam.toLowerCase().includes(search.toLowerCase()) ||
    d.id.toLowerCase().includes(search.toLowerCase()) ||
    d.type.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div style={{display:"flex", gap:12, marginBottom:20, alignItems:"center"}}>
        <input className="topbar-search" style={{width:260}} placeholder="Zoek dossier, naam, type..." value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="btn btn-primary" onClick={onNew}>+ Nieuw dossier</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Dossier</th><th>Naam</th><th>Type</th><th>Status</th><th>Aangemaakt</th><th>Schadebedrag</th><th>Prioriteit</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id} style={{cursor:"pointer"}}>
                  <td><span style={{fontFamily:"'JetBrains Mono',monospace", color:"var(--accent)", fontSize:12}}>{d.id}</span></td>
                  <td style={{fontWeight:500}}>{d.naam}</td>
                  <td style={{color:"var(--text2)"}}>{d.type}</td>
                  <td><StatusBadge status={d.status} /></td>
                  <td style={{color:"var(--text2)", fontSize:12}}>{d.aangemaakt}</td>
                  <td style={{fontFamily:"'JetBrains Mono',monospace", fontWeight:600}}>{d.bedrag}</td>
                  <td><PrioBadge p={d.prioriteit} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Klanten({ onNew }) {
  const [search, setSearch] = useState("");
  const filtered = klanten.filter(k =>
    k.naam.toLowerCase().includes(search.toLowerCase()) ||
    k.email.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      <div style={{display:"flex", gap:12, marginBottom:20, alignItems:"center"}}>
        <input className="topbar-search" style={{width:260}} placeholder="Zoek klant, e-mail..." value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="btn btn-primary" onClick={onNew}>+ Nieuwe klant</button>
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Naam</th><th>E-mail</th><th>Telefoon</th><th>Dossiers</th><th>Status</th><th>Laatste contact</th></tr>
            </thead>
            <tbody>
              {filtered.map(k => (
                <tr key={k.id} style={{cursor:"pointer"}}>
                  <td><span style={{fontFamily:"'JetBrains Mono',monospace", color:"var(--accent)", fontSize:12}}>{k.id}</span></td>
                  <td>
                    <div style={{display:"flex", alignItems:"center", gap:8}}>
                      <div className="avatar" style={{width:28, height:28, fontSize:11}}>{k.naam.split(" ").map(n=>n[0]).join("").slice(0,2)}</div>
                      <span style={{fontWeight:500}}>{k.naam}</span>
                    </div>
                  </td>
                  <td style={{color:"var(--text2)"}}>{k.email}</td>
                  <td style={{fontFamily:"'JetBrains Mono',monospace", fontSize:12}}>{k.tel}</td>
                  <td><span className="badge badge-blue">{k.dossiers}</span></td>
                  <td><StatusBadge status={k.status} /></td>
                  <td style={{color:"var(--text2)", fontSize:12}}>{k.laatste}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Taken() {
  const [taken, setTaken] = useState(takenData);
  const toggle = id => setTaken(t => t.map(x => x.id===id ? {...x, gedaan: !x.gedaan} : x));
  const open = taken.filter(t => !t.gedaan);
  const done = taken.filter(t => t.gedaan);
  return (
    <div className="grid-2">
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Openstaand</div><div className="card-subtitle">{open.length} taken</div></div>
          <button className="btn btn-primary">+ Taak</button>
        </div>
        {open.map(t => (
          <div key={t.id} className="task-item">
            <div className="task-check" onClick={() => toggle(t.id)} />
            <div style={{flex:1}}>
              <div className="task-text">{t.text}</div>
              <div className="task-meta">{t.dossier} · Deadline: {t.deadline}</div>
            </div>
            <PrioBadge p={t.prioriteit} />
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Voltooid</div><div className="card-subtitle">{done.length} taken</div></div>
        </div>
        {done.map(t => (
          <div key={t.id} className="task-item">
            <div className="task-check done" onClick={() => toggle(t.id)}>✓</div>
            <div style={{flex:1}}>
              <div className="task-text done">{t.text}</div>
              <div className="task-meta">{t.dossier}</div>
            </div>
          </div>
        ))}
        {done.length === 0 && <div className="empty"><div className="empty-text">Nog niets voltooid</div></div>}
      </div>
    </div>
  );
}

function Documenten() {
  const icons = { pdf: "📄", word: "📝", img: "🖼️" };
  return (
    <div>
      <div style={{display:"flex", gap:12, marginBottom:20}}>
        <input className="topbar-search" style={{width:260}} placeholder="Zoek document..." />
        <button className="btn btn-primary">⬆ Upload</button>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Recente documenten</div></div>
          {documentenData.map((d, i) => (
            <div key={i} className="doc-item">
              <div className={`doc-icon ${d.type}`}>{icons[d.type]}</div>
              <div className="doc-info">
                <div className="doc-name">{d.naam}</div>
                <div className="doc-meta">{d.dossier} · {d.size} · {d.datum}</div>
              </div>
              <button className="btn btn-ghost" style={{padding:"4px 10px", fontSize:11}}>↓</button>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Opslag overzicht</div></div>
          {[
            { label: "PDF documenten", count: 18, pct: 60, color: "#ef4444" },
            { label: "Word documenten", count: 9, pct: 30, color: "#3b82f6" },
            { label: "Afbeeldingen", count: 3, pct: 10, color: "#10b981" },
          ].map(r => (
            <div key={r.label} style={{marginBottom:14}}>
              <div style={{display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:5}}>
                <span>{r.label}</span><span style={{fontFamily:"'JetBrains Mono',monospace", fontSize:12, color:"var(--text2)"}}>{r.count} bestanden</span>
              </div>
              <div className="progress-bar">
                <div style={{height:"100%", borderRadius:3, background: r.color, width: r.pct + "%", transition:"width 0.3s"}} />
              </div>
            </div>
          ))}
          <div style={{marginTop:20, padding:"14px 0", borderTop:"1px solid var(--border)"}}>
            <div style={{fontSize:12, color:"var(--text2)", marginBottom:6}}>Totale opslag gebruikt</div>
            <div style={{fontSize:24, fontWeight:700, fontFamily:"'JetBrains Mono',monospace"}}>2.4 GB <span style={{fontSize:13, color:"var(--text3)", fontWeight:400}}>/ 10 GB</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── EMAIL COMPOSE MODAL ───────────────────────────────────────
function ComposeModal({ onClose, replyTo, defaultBody }) {
  const [aan, setAan] = useState(replyTo?.email || "");
  const [onderwerp, setOnderwerp] = useState(replyTo ? `Re: ${replyTo.onderwerp}` : "");
  const [body, setBody] = useState(defaultBody || "");
  const [dossier, setDossier] = useState(replyTo?.dossier || "");
  const [showTemplates, setShowTemplates] = useState(false);
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);

  const applyTemplate = (t) => {
    setOnderwerp(t.onderwerp);
    setBody(t.body);
    setShowTemplates(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{width:600}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20}}>
          <div className="modal-title" style={{margin:0}}>✉ Nieuwe e-mail</div>
          <div style={{display:"flex", gap:8}}>
            <button className="btn btn-ghost" style={{fontSize:12}} onClick={() => setShowTemplates(!showTemplates)}>
              📋 Templates
            </button>
            <button className="btn btn-ghost" style={{padding:"6px 10px"}} onClick={onClose}>✕</button>
          </div>
        </div>

        {showTemplates && (
          <div style={{background:"var(--surface2)", border:"1px solid var(--border)", borderRadius:10, padding:12, marginBottom:16}}>
            <div style={{fontSize:12, fontWeight:600, color:"var(--text2)", marginBottom:10}}>Kies een template:</div>
            {emailTemplates.map(t => (
              <div key={t.id} onClick={() => applyTemplate(t)}
                style={{padding:"8px 12px", borderRadius:7, cursor:"pointer", fontSize:13, transition:"background 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.background="rgba(59,130,246,0.1)"}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                <div style={{fontWeight:500}}>{t.naam}</div>
                <div style={{fontSize:11, color:"var(--text3)"}}>{t.onderwerp}</div>
              </div>
            ))}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Aan</label>
          <input className="form-input" value={aan} onChange={e=>setAan(e.target.value)} placeholder="ontvanger@email.nl" />
        </div>
        <div className="form-group">
          <label className="form-label">Onderwerp</label>
          <input className="form-input" value={onderwerp} onChange={e=>setOnderwerp(e.target.value)} placeholder="Onderwerp van uw e-mail..." />
        </div>
        <div className="form-group">
          <label className="form-label">Koppel aan dossier</label>
          <select className="form-input" value={dossier} onChange={e=>setDossier(e.target.value)}>
            <option value="">— Geen koppeling —</option>
            {dossiers.map(d => <option key={d.id} value={d.id}>{d.id} – {d.naam}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Bericht</label>
          <div style={{border:"1px solid var(--border)", borderRadius:8, overflow:"hidden"}}>
            <div style={{background:"var(--surface2)", padding:"6px 10px", display:"flex", gap:6, borderBottom:"1px solid var(--border)"}}>
              {[["B","bold","font-weight:700"], ["I","italic","font-style:italic"], ["U","underline","text-decoration:underline"]].map(([lbl,cmd]) => (
                <button key={cmd} className="btn btn-ghost" style={{padding:"3px 9px", fontSize:13, fontWeight:lbl==="B"?700:400, fontStyle:lbl==="I"?"italic":"normal", minWidth:28}}
                  onMouseDown={e=>{e.preventDefault(); document.execCommand(cmd);}}>
                  {lbl}
                </button>
              ))}
              <div style={{width:1, background:"var(--border)", margin:"0 4px"}} />
              {[["•","insertUnorderedList"], ["1.","insertOrderedList"]].map(([lbl,cmd]) => (
                <button key={cmd} className="btn btn-ghost" style={{padding:"3px 9px", fontSize:12}}
                  onMouseDown={e=>{e.preventDefault(); document.execCommand(cmd);}}>
                  {lbl}
                </button>
              ))}
            </div>
            <div
              contentEditable
              suppressContentEditableWarning
              style={{minHeight:160, padding:"12px", fontSize:13, outline:"none", color:"var(--text)", lineHeight:1.6, whiteSpace:"pre-wrap"}}
              onInput={e=>setBody(e.currentTarget.innerText)}
              dangerouslySetInnerHTML={{__html: body.replace(/\n/g,"<br/>")}}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Annuleren</button>
          <button className="btn btn-ghost">💾 Concept opslaan</button>
          <button className="btn btn-primary" onClick={onClose}>✈ Versturen</button>
        </div>
      </div>
    </div>
  );
}

// ── BERICHTEN / EMAIL ─────────────────────────────────────────
function Berichten() {
  const [map, setMap] = useState("inbox");
  const [geselecteerd, setGeselecteerd] = useState(null);
  const [compose, setCompose] = useState(false);
  const [replyTo, setReplyTo] = useState(null);

  const mappen = [
    { id: "inbox", label: "Inbox", icon: "📥", badge: emailsData.inbox.filter(e=>e.ongelezen).length },
    { id: "verzonden", label: "Verzonden", icon: "📤" },
    { id: "concepten", label: "Concepten", icon: "✏️", badge: emailsData.concepten.length },
  ];

  const emails = emailsData[map] || [];

  const handleReply = (email) => {
    setReplyTo(email);
    setCompose(true);
  };

  return (
    <>
    <div style={{display:"grid", gridTemplateColumns:"200px 320px 1fr", gap:16, height:"calc(100vh - 160px)"}}>

      {/* MAPPEN SIDEBAR */}
      <div className="card" style={{padding:"12px 0"}}>
        <div style={{padding:"0 16px 12px", borderBottom:"1px solid var(--border)", marginBottom:8}}>
          <button className="btn btn-primary" style={{width:"100%", justifyContent:"center"}}
            onClick={() => { setReplyTo(null); setCompose(true); }}>
            ✏ Opstellen
          </button>
        </div>
        {mappen.map(m => (
          <div key={m.id}
            onClick={() => { setMap(m.id); setGeselecteerd(null); }}
            style={{display:"flex", alignItems:"center", gap:10, padding:"9px 16px", cursor:"pointer",
              background: map===m.id ? "rgba(59,130,246,0.1)" : "transparent",
              borderLeft: map===m.id ? "2px solid var(--accent)" : "2px solid transparent",
              color: map===m.id ? "var(--accent)" : "var(--text2)", transition:"all 0.15s"}}>
            <span style={{fontSize:15}}>{m.icon}</span>
            <span style={{fontSize:13, fontWeight:500, flex:1}}>{m.label}</span>
            {m.badge ? <span className="nav-badge">{m.badge}</span> : null}
          </div>
        ))}
        <div style={{padding:"16px 16px 4px", fontSize:11, fontWeight:600, color:"var(--text3)", textTransform:"uppercase", letterSpacing:"0.8px", marginTop:8}}>
          Dossiers
        </div>
        {dossiers.slice(0,4).map(d => (
          <div key={d.id} style={{display:"flex", alignItems:"center", gap:8, padding:"7px 16px", cursor:"pointer", color:"var(--text2)", fontSize:12,
            transition:"background 0.15s"}}
            onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <span style={{width:8, height:8, borderRadius:"50%", background:"var(--accent)", flexShrink:0}} />
            <span style={{overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}>{d.id}</span>
          </div>
        ))}
      </div>

      {/* EMAIL LIJST */}
      <div className="card" style={{padding:0, overflow:"hidden", display:"flex", flexDirection:"column"}}>
        <div style={{padding:"14px 16px", borderBottom:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
          <span style={{fontWeight:600, fontSize:14, textTransform:"capitalize"}}>{map}</span>
          <span style={{fontSize:11, color:"var(--text3)"}}>{emails.length} berichten</span>
        </div>
        <div style={{flex:1, overflowY:"auto"}}>
          {emails.map((e) => (
            <div key={e.id} onClick={() => setGeselecteerd(e)}
              style={{padding:"12px 16px", cursor:"pointer", borderBottom:"1px solid rgba(42,47,66,0.4)",
                background: geselecteerd?.id===e.id ? "rgba(59,130,246,0.08)" : "transparent",
                borderLeft: geselecteerd?.id===e.id ? "3px solid var(--accent)" : "3px solid transparent",
                transition:"all 0.15s"}}>
              <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:5}}>
                <div className="msg-avatar" style={{width:30, height:30, fontSize:11}}>{e.initials}</div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <span style={{fontSize:13, fontWeight: e.ongelezen ? 700 : 500,
                      color: e.ongelezen ? "var(--text)" : "var(--text2)"}}>{e.van}</span>
                    <span style={{fontSize:10, color:"var(--text3)"}}>{e.tijd}</span>
                  </div>
                  <div style={{fontSize:12, fontWeight: e.ongelezen ? 600 : 400,
                    color: e.ongelezen ? "var(--text)" : "var(--text2)",
                    whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{e.onderwerp}</div>
                </div>
                {e.ongelezen && <div style={{width:7, height:7, borderRadius:"50%", background:"var(--accent)", flexShrink:0}} />}
              </div>
              <div style={{fontSize:11, color:"var(--text3)", marginLeft:40, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis"}}>{e.preview}</div>
              {e.dossier && (
                <div style={{marginLeft:40, marginTop:4}}>
                  <span style={{fontSize:10, background:"rgba(59,130,246,0.12)", color:"var(--accent)", padding:"2px 7px", borderRadius:10, fontFamily:"'JetBrains Mono',monospace"}}>{e.dossier}</span>
                </div>
              )}
            </div>
          ))}
          {emails.length === 0 && <div className="empty"><div className="empty-icon">📭</div><div className="empty-text">Geen berichten</div></div>}
        </div>
      </div>

      {/* EMAIL DETAIL */}
      <div className="card" style={{display:"flex", flexDirection:"column", overflow:"hidden"}}>
        {geselecteerd ? (
          <>
            <div style={{borderBottom:"1px solid var(--border)", paddingBottom:16, marginBottom:0}}>
              <div style={{fontSize:18, fontWeight:700, letterSpacing:"-0.3px", marginBottom:12}}>{geselecteerd.onderwerp}</div>
              <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
                <div style={{display:"flex", alignItems:"center", gap:10}}>
                  <div className="msg-avatar">{geselecteerd.initials}</div>
                  <div>
                    <div style={{fontSize:13, fontWeight:600}}>{geselecteerd.van}</div>
                    <div style={{fontSize:11, color:"var(--text3)"}}>{geselecteerd.email} · {geselecteerd.datum}</div>
                  </div>
                </div>
                <div style={{display:"flex", gap:8, alignItems:"center"}}>
                  {geselecteerd.dossier && (
                    <span style={{fontSize:11, background:"rgba(59,130,246,0.12)", color:"var(--accent)", padding:"4px 10px", borderRadius:10, fontFamily:"'JetBrains Mono',monospace", fontWeight:600}}>
                      📁 {geselecteerd.dossier}
                    </span>
                  )}
                  <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>handleReply(geselecteerd)}>↩ Beantwoorden</button>
                  <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>{ setReplyTo({...geselecteerd, onderwerp: `Fwd: ${geselecteerd.onderwerp}`}); setCompose(true); }}>→ Doorsturen</button>
                </div>
              </div>
            </div>
            <div style={{flex:1, overflowY:"auto", padding:"20px 0", fontSize:13, lineHeight:1.8, color:"var(--text)", whiteSpace:"pre-wrap"}}>
              {geselecteerd.body}
            </div>
            <div style={{borderTop:"1px solid var(--border)", paddingTop:16}}>
              <div style={{fontSize:12, color:"var(--text3)", marginBottom:8}}>Snel beantwoorden:</div>
              <div style={{display:"flex", gap:8, flexWrap:"wrap"}}>
                {["Bedankt voor uw bericht, wij nemen dit in behandeling.", "Wij bellen u zo snel mogelijk terug.", "Kunt u meer informatie toesturen?"].map(s => (
                  <button key={s} className="btn btn-ghost" style={{fontSize:11, padding:"5px 10px"}}
                    onClick={() => { setReplyTo({...geselecteerd, body: s}); setCompose(true); }}>
                    {s.slice(0,30)}…
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="empty" style={{margin:"auto"}}>
            <div className="empty-icon">✉️</div>
            <div className="empty-text">Selecteer een e-mail om te lezen</div>
          </div>
        )}
      </div>
    </div>

    {compose && <ComposeModal onClose={() => { setCompose(false); setReplyTo(null); }} replyTo={replyTo} defaultBody={replyTo?.body || ""} />}
    </>
  );
}

function Rapportages() {
  const chartData = [
    { label: "Jan", h: 60 }, { label: "Feb", h: 75 }, { label: "Mrt", h: 90 },
    { label: "Apr", h: 70 }, { label: "Mei", h: 85 }, { label: "Jun", h: 100 },
  ];
  return (
    <div>
      <div className="stats-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
        {[
          { label: "Gem. doorlooptijd", value: "4.2 mnd", icon: "⏱" },
          { label: "Succesratio", value: "87%", icon: "🎯" },
          { label: "Gem. schade", value: "€ 24.800", icon: "💰" },
        ].map(s => (
          <div className="stat-card blue" key={s.label}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Uitbetaalde schadevergoeding per maand</div></div>
          <div className="chart-bars">
            {chartData.map((b,i) => <div key={i} className="chart-bar" style={{height: b.h + "%"}} />)}
          </div>
          <div className="chart-labels">
            {chartData.map(b => <div key={b.label} className="chart-label">{b.label}</div>)}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Beschikbare rapporten</div></div>
          {[
            { naam: "Maandrapportage maart 2024", type: "PDF", datum: "1 mrt 2024" },
            { naam: "Kwartaalanalyse Q1 2024", type: "Excel", datum: "1 jan 2024" },
            { naam: "Jaaroverzicht 2023", type: "PDF", datum: "1 jan 2023" },
            { naam: "Schadestatistieken YTD", type: "PDF", datum: "13 mrt 2024" },
          ].map((r, i) => (
            <div key={i} className="report-item">
              <div>
                <div className="report-name">{r.naam}</div>
                <div className="report-meta">{r.type} · {r.datum}</div>
              </div>
              <button className="btn btn-ghost" style={{fontSize:12}}>↓ Download</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MODAL ─────────────────────────────────────────────────────
function NieuwDossierModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-title">📁 Nieuw dossier aanmaken</div>
        <div className="form-group"><label className="form-label">Naam cliënt</label><input className="form-input" placeholder="Volledige naam..." /></div>
        <div className="grid-2">
          <div className="form-group"><label className="form-label">Type letsel</label>
            <select className="form-input">
              <option>Verkeersongeval</option><option>Arbeidsongeval</option><option>Medische fout</option><option>Valpartij</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Prioriteit</label>
            <select className="form-input"><option>Normaal</option><option>Hoog</option><option>Laag</option></select>
          </div>
        </div>
        <div className="form-group"><label className="form-label">Geschat schadebedrag (€)</label><input className="form-input" type="number" placeholder="0" /></div>
        <div className="form-group"><label className="form-label">Omschrijving</label><textarea className="form-input" rows={3} placeholder="Korte omschrijving van het incident..." style={{resize:"vertical"}} /></div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Annuleren</button>
          <button className="btn btn-primary" onClick={onClose}>Dossier aanmaken</button>
        </div>
      </div>
    </div>
  );
}

function NieuweKlantModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-title">👤 Nieuwe klant toevoegen</div>
        <div className="grid-2">
          <div className="form-group"><label className="form-label">Voornaam</label><input className="form-input" placeholder="Jan" /></div>
          <div className="form-group"><label className="form-label">Achternaam</label><input className="form-input" placeholder="de Vries" /></div>
        </div>
        <div className="form-group"><label className="form-label">E-mailadres</label><input className="form-input" type="email" placeholder="jan@email.nl" /></div>
        <div className="form-group"><label className="form-label">Telefoonnummer</label><input className="form-input" placeholder="06-12345678" /></div>
        <div className="form-group"><label className="form-label">Geboortedatum</label><input className="form-input" type="date" /></div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Annuleren</button>
          <button className="btn btn-primary" onClick={onClose}>Klant opslaan</button>
        </div>
      </div>
    </div>
  );
}

// ── FINANCIEEL DATA ───────────────────────────────────────────
const initFacturen = [
  { id:"F-2024-001", dossier:"D-2401", klant:"Jan de Vries",    omschrijving:"Honorarium intake & advies",          bedrag:1250,  btw:262.50, totaal:1512.50, datum:"01 mrt 2024", vervaldatum:"15 mrt 2024", status:"Vervallen",    betaald:0 },
  { id:"F-2024-002", dossier:"D-2402", klant:"Maria Janssen",   omschrijving:"Honorarium dossierbehandeling Q1",    bedrag:2400,  btw:504,    totaal:2904,    datum:"05 mrt 2024", vervaldatum:"19 mrt 2024", status:"Openstaand",   betaald:0 },
  { id:"F-2024-003", dossier:"D-2403", klant:"Pieter Smit",     omschrijving:"Honorarium expertise begeleiding",   bedrag:3600,  btw:756,    totaal:4356,    datum:"08 mrt 2024", vervaldatum:"22 mrt 2024", status:"Openstaand",   betaald:0 },
  { id:"F-2024-004", dossier:"D-2401", klant:"Jan de Vries",    omschrijving:"Voorschot proceskosten rechtbank",   bedrag:800,   btw:0,      totaal:800,     datum:"10 feb 2024", vervaldatum:"24 feb 2024", status:"Betaald",      betaald:800 },
  { id:"F-2024-005", dossier:"D-2404", klant:"Linda Bakker",    omschrijving:"Honorarium afronding dossier",       bedrag:950,   btw:199.50, totaal:1149.50, datum:"20 feb 2024", vervaldatum:"05 mrt 2024", status:"Betaald",      betaald:1149.50 },
  { id:"F-2024-006", dossier:"D-2405", klant:"Tom Visser",      omschrijving:"Honorarium arbeidsongeschiktheid",   bedrag:1800,  btw:378,    totaal:2178,    datum:"11 mrt 2024", vervaldatum:"25 mrt 2024", status:"Concept",      betaald:0 },
];

const initVerschotten = [
  { id:"V-001", dossier:"D-2401", klant:"Jan de Vries",  omschrijving:"Griffierecht Rechtbank Amsterdam", bedrag:314,  datum:"01 mrt 2024", categorie:"Griffierecht",   status:"Doorbelast" },
  { id:"V-002", dossier:"D-2403", klant:"Pieter Smit",   omschrijving:"Kosten medisch expert dr. Peters", bedrag:1200, datum:"08 mrt 2024", categorie:"Expertisekosten", status:"Openstaand" },
  { id:"V-003", dossier:"D-2402", klant:"Maria Janssen", omschrijving:"Kosten medisch dossier opvragen",  bedrag:45,   datum:"05 mrt 2024", categorie:"Administratie",   status:"Doorbelast" },
  { id:"V-004", dossier:"D-2403", klant:"Pieter Smit",   omschrijving:"Reiskosten rechtbank Utrecht",     bedrag:78,   datum:"12 mrt 2024", categorie:"Reiskosten",      status:"Openstaand" },
  { id:"V-005", dossier:"D-2405", klant:"Tom Visser",    omschrijving:"Deurwaarderskosten dagvaarding",   bedrag:225,  datum:"10 mrt 2024", categorie:"Deurwaarder",     status:"Openstaand" },
];

const initBetalingen = [
  { id:"B-001", factuur:"F-2024-004", klant:"Jan de Vries",  bedrag:800,     datum:"20 feb 2024", methode:"Bankoverschrijving", ref:"NL91ABNA0417164300" },
  { id:"B-002", factuur:"F-2024-005", klant:"Linda Bakker",  bedrag:1149.50, datum:"01 mrt 2024", methode:"iDEAL",              ref:"IDL-20240301-8821" },
];

const initHerinneringen = [
  { id:"H-001", factuur:"F-2024-001", klant:"Jan de Vries",  type:"2e Herinnering", verzonden:"10 mrt 2024", status:"Verzonden", dossier:"D-2401" },
  { id:"H-002", factuur:"F-2024-001", klant:"Jan de Vries",  type:"1e Herinnering", verzonden:"22 feb 2024", status:"Verzonden", dossier:"D-2401" },
  { id:"H-003", factuur:"F-2024-002", klant:"Maria Janssen", type:"Gepland",        verzonden:"20 mrt 2024", status:"Gepland",   dossier:"D-2402" },
];

// ── FINANCIEEL COMPONENT ──────────────────────────────────────
function Financieel() {
  const [tab, setTab] = useState("overzicht");
  const [facturen, setFacturen] = useState(initFacturen);
  const [verschotten, setVerschotten] = useState(initVerschotten);
  const [betalingen, setBetalingen] = useState(initBetalingen);
  const [herinneringen, setHerinneringen] = useState(initHerinneringen);
  const [selectedDossier, setSelectedDossier] = useState("alle");
  const [showNieuweFactuur, setShowNieuweFactuur] = useState(false);
  const [showNieuwVerschot, setShowNieuwVerschot] = useState(false);
  const [showBetaling, setShowBetaling] = useState(null);
  const [showHerinneringModal, setShowHerinneringModal] = useState(null);

  const gefilterd = (arr) => selectedDossier === "alle" ? arr : arr.filter(x => x.dossier === selectedDossier);

  const openstaand = facturen.filter(f => f.status === "Openstaand" || f.status === "Vervallen");
  const vervallen  = facturen.filter(f => f.status === "Vervallen");
  const totaalOpenstaand = openstaand.reduce((s,f) => s + f.totaal - f.betaald, 0);
  const totaalBetaald    = betalingen.reduce((s,b) => s + b.bedrag, 0);
  const totaalVerschotten = verschotten.filter(v=>v.status==="Openstaand").reduce((s,v)=>s+v.bedrag,0);

  const statusKleur = { "Betaald":"badge-green","Openstaand":"badge-orange","Vervallen":"badge-red","Concept":"badge-gray","Doorbelast":"badge-green" };

  const stuurHerinnering = (factuur) => {
    const type = herinneringen.filter(h=>h.factuur===factuur.id).length === 0 ? "1e Herinnering"
               : herinneringen.filter(h=>h.factuur===factuur.id).length === 1 ? "2e Herinnering" : "Aanmaning";
    setHerinneringen(prev => [...prev, {
      id: "H-" + String(prev.length+1).padStart(3,"0"),
      factuur: factuur.id, klant: factuur.klant, type,
      verzonden: "13 mrt 2024", status: "Verzonden", dossier: factuur.dossier
    }]);
    setShowHerinneringModal(null);
  };

  const registreerBetaling = (factuur, bedrag, methode) => {
    setFacturen(prev => prev.map(f => f.id===factuur.id
      ? {...f, betaald: f.betaald+bedrag, status: f.betaald+bedrag >= f.totaal ? "Betaald" : "Openstaand"}
      : f));
    setBetalingen(prev => [...prev, {
      id: "B-" + String(prev.length+1).padStart(3,"0"),
      factuur: factuur.id, klant: factuur.klant, bedrag,
      datum: "13 mrt 2024", methode, ref: "MAN-" + Date.now()
    }]);
    setShowBetaling(null);
  };

  const tabs = [
    { id:"overzicht",     label:"Overzicht",        icon:"📊" },
    { id:"facturen",      label:"Facturen",          icon:"🧾", badge: facturen.filter(f=>f.status==="Openstaand"||f.status==="Vervallen").length },
    { id:"verschotten",   label:"Verschotten",       icon:"📋", badge: verschotten.filter(v=>v.status==="Openstaand").length },
    { id:"betalingen",    label:"Betalingen",        icon:"💳" },
    { id:"debiteuren",    label:"Debiteurenbeheer",  icon:"🔔", badge: vervallen.length },
  ];

  return (
    <div>
      {/* TABS */}
      <div style={{display:"flex", gap:4, marginBottom:24, borderBottom:"1px solid var(--border)", paddingBottom:0}}>
        {tabs.map(t => (
          <div key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"10px 18px", cursor:"pointer", fontSize:13, fontWeight:500,
            color: tab===t.id ? "var(--accent)" : "var(--text2)",
            borderBottom: tab===t.id ? "2px solid var(--accent)" : "2px solid transparent",
            marginBottom:-1, display:"flex", alignItems:"center", gap:7, transition:"all 0.15s",
            whiteSpace:"nowrap"
          }}>
            {t.icon} {t.label}
            {t.badge ? <span className="nav-badge" style={{background: t.id==="debiteuren"?"var(--danger)":"var(--warning)", color: t.id==="debiteuren"?"white":"#000"}}>{t.badge}</span> : null}
          </div>
        ))}
        <div style={{marginLeft:"auto", display:"flex", gap:8, alignItems:"center", paddingBottom:8}}>
          <select className="form-input" style={{width:160, padding:"6px 10px"}} value={selectedDossier} onChange={e=>setSelectedDossier(e.target.value)}>
            <option value="alle">Alle dossiers</option>
            {dossiers.map(d=><option key={d.id} value={d.id}>{d.id} – {d.naam}</option>)}
          </select>
        </div>
      </div>

      {/* OVERZICHT */}
      {tab==="overzicht" && (
        <div>
          <div className="stats-grid" style={{marginBottom:24}}>
            {[
              {icon:"⚠️", value:`€ ${totaalOpenstaand.toLocaleString("nl-NL",{minimumFractionDigits:2})}`, label:"Openstaand incl. BTW", cls:"orange"},
              {icon:"✅", value:`€ ${totaalBetaald.toLocaleString("nl-NL",{minimumFractionDigits:2})}`,    label:"Ontvangen betalingen", cls:"green"},
              {icon:"🔴", value:vervallen.length,  label:"Vervallen facturen",   cls:"red"},
              {icon:"📋", value:`€ ${totaalVerschotten.toLocaleString("nl-NL",{minimumFractionDigits:2})}`, label:"Openstaande verschotten", cls:"blue"},
            ].map(s=>(
              <div key={s.label} className={`stat-card ${s.cls}`}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value" style={{fontSize:20}}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="card">
              <div className="card-header"><div className="card-title">Factuurstatus verdeling</div></div>
              {[
                {label:"Betaald",    count:facturen.filter(f=>f.status==="Betaald").length,    cls:"var(--success)"},
                {label:"Openstaand", count:facturen.filter(f=>f.status==="Openstaand").length, cls:"var(--warning)"},
                {label:"Vervallen",  count:facturen.filter(f=>f.status==="Vervallen").length,  cls:"var(--danger)"},
                {label:"Concept",    count:facturen.filter(f=>f.status==="Concept").length,    cls:"var(--text3)"},
              ].map(r=>(
                <div key={r.label} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}>
                    <span>{r.label}</span>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--text2)"}}>{r.count}</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{height:"100%",borderRadius:3,background:r.cls,width:`${(r.count/facturen.length)*100}%`,transition:"width 0.3s"}}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">Recente betalingen</div></div>
              {betalingen.slice().reverse().map(b=>(
                <div key={b.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid rgba(42,47,66,0.5)"}}>
                  <div style={{width:36,height:36,borderRadius:8,background:"rgba(16,185,129,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>💳</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{b.klant}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{b.factuur} · {b.methode} · {b.datum}</div>
                  </div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,color:"var(--success)"}}>+€ {b.bedrag.toLocaleString("nl-NL",{minimumFractionDigits:2})}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FACTUREN */}
      {tab==="facturen" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:20}}>
            <button className="btn btn-primary" onClick={()=>setShowNieuweFactuur(true)}>+ Nieuwe factuur</button>
            <button className="btn btn-ghost">⬇ Exporteer</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Factuur</th><th>Dossier</th><th>Klant</th><th>Omschrijving</th><th>Bedrag excl.</th><th>BTW</th><th>Totaal</th><th>Vervaldatum</th><th>Status</th><th>Acties</th></tr></thead>
                <tbody>
                  {gefilterd(facturen).map(f=>(
                    <tr key={f.id}>
                      <td><span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--accent)",fontSize:12}}>{f.id}</span></td>
                      <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"var(--text2)"}}>{f.dossier}</span></td>
                      <td style={{fontWeight:500}}>{f.klant}</td>
                      <td style={{color:"var(--text2)",fontSize:12,maxWidth:180}}>{f.omschrijving}</td>
                      <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>€ {f.bedrag.toLocaleString("nl-NL",{minimumFractionDigits:2})}</td>
                      <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text3)"}}>€ {f.btw.toLocaleString("nl-NL",{minimumFractionDigits:2})}</td>
                      <td style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>€ {f.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}</td>
                      <td style={{fontSize:12,color: f.status==="Vervallen"?"var(--danger)":"var(--text2)"}}>{f.vervaldatum}</td>
                      <td><span className={`badge ${statusKleur[f.status]||"badge-gray"}`}>{f.status}</span></td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          {(f.status==="Openstaand"||f.status==="Vervallen") && (
                            <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 8px"}} onClick={()=>setShowBetaling(f)}>💳 Betaling</button>
                          )}
                          {(f.status==="Openstaand"||f.status==="Vervallen") && (
                            <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 8px"}} onClick={()=>setShowHerinneringModal(f)}>🔔</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VERSCHOTTEN */}
      {tab==="verschotten" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:20}}>
            <button className="btn btn-primary" onClick={()=>setShowNieuwVerschot(true)}>+ Verschot registreren</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>ID</th><th>Dossier</th><th>Klant</th><th>Omschrijving</th><th>Categorie</th><th>Bedrag</th><th>Datum</th><th>Status</th></tr></thead>
                <tbody>
                  {gefilterd(verschotten).map(v=>(
                    <tr key={v.id}>
                      <td><span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--accent2)",fontSize:12}}>{v.id}</span></td>
                      <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"var(--text2)"}}>{v.dossier}</span></td>
                      <td style={{fontWeight:500}}>{v.klant}</td>
                      <td style={{color:"var(--text2)",fontSize:12}}>{v.omschrijving}</td>
                      <td><span className="badge badge-blue" style={{fontSize:10}}>{v.categorie}</span></td>
                      <td style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:600}}>€ {v.bedrag.toLocaleString("nl-NL",{minimumFractionDigits:2})}</td>
                      <td style={{fontSize:12,color:"var(--text2)"}}>{v.datum}</td>
                      <td><span className={`badge ${v.status==="Doorbelast"?"badge-green":"badge-orange"}`}>{v.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* BETALINGEN */}
      {tab==="betalingen" && (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Factuur</th><th>Klant</th><th>Bedrag</th><th>Datum</th><th>Methode</th><th>Referentie</th></tr></thead>
              <tbody>
                {gefilterd(betalingen).map(b=>(
                  <tr key={b.id}>
                    <td><span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--success)",fontSize:12}}>{b.id}</span></td>
                    <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--accent)"}}>{b.factuur}</span></td>
                    <td style={{fontWeight:500}}>{b.klant}</td>
                    <td style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,color:"var(--success)"}}>€ {b.bedrag.toLocaleString("nl-NL",{minimumFractionDigits:2})}</td>
                    <td style={{fontSize:12,color:"var(--text2)"}}>{b.datum}</td>
                    <td><span className="badge badge-green" style={{fontSize:10}}>{b.methode}</span></td>
                    <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:"var(--text3)"}}>{b.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DEBITEURENBEHEER */}
      {tab==="debiteuren" && (
        <div>
          {vervallen.length > 0 && (
            <div style={{background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.3)",borderRadius:10,padding:"14px 18px",marginBottom:20,display:"flex",gap:12,alignItems:"center"}}>
              <span style={{fontSize:20}}>🚨</span>
              <div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--danger)"}}>Let op: {vervallen.length} vervallen factuur{vervallen.length>1?"en":""}</div>
                <div style={{fontSize:12,color:"var(--text2)",marginTop:2}}>Totaal openstaand: € {vervallen.reduce((s,f)=>s+f.totaal,0).toLocaleString("nl-NL",{minimumFractionDigits:2})}</div>
              </div>
              <button className="btn btn-primary" style={{marginLeft:"auto",background:"var(--danger)"}} onClick={()=>vervallen.forEach(f=>setShowHerinneringModal(f))}>
                🔔 Stuur alle herinneringen
              </button>
            </div>
          )}

          <div className="grid-2" style={{marginBottom:20}}>
            <div className="card">
              <div className="card-header"><div className="card-title">Openstaande debiteuren</div></div>
              {openstaand.map(f=>{
                const dagen = f.status==="Vervallen" ? Math.floor(Math.random()*20)+5 : 0;
                return (
                  <div key={f.id} style={{padding:"12px 0",borderBottom:"1px solid rgba(42,47,66,0.5)"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                      <div>
                        <span style={{fontSize:13,fontWeight:600}}>{f.klant}</span>
                        <span style={{fontSize:11,color:"var(--text3)",marginLeft:8}}>{f.id} · {f.dossier}</span>
                      </div>
                      <span className={`badge ${statusKleur[f.status]||"badge-gray"}`}>{f.status}</span>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <span style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:15}}>€ {f.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}</span>
                      {f.status==="Vervallen" && <span style={{fontSize:11,color:"var(--danger)"}}>⚠ {dagen} dagen te laat</span>}
                    </div>
                    <div style={{display:"flex",gap:8,marginTop:8}}>
                      <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 10px"}} onClick={()=>setShowHerinneringModal(f)}>
                        🔔 Herinnering sturen
                      </button>
                      <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 10px"}} onClick={()=>setShowBetaling(f)}>
                        💳 Betaling registreren
                      </button>
                    </div>
                  </div>
                );
              })}
              {openstaand.length===0 && <div className="empty"><div className="empty-icon">🎉</div><div className="empty-text">Geen openstaande facturen</div></div>}
            </div>

            <div className="card">
              <div className="card-header"><div className="card-title">Verstuurde herinneringen</div></div>
              {herinneringen.map(h=>(
                <div key={h.id} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:"1px solid rgba(42,47,66,0.5)"}}>
                  <div style={{width:34,height:34,borderRadius:8,flexShrink:0,
                    background: h.type==="Aanmaning"?"rgba(239,68,68,0.15)":h.status==="Gepland"?"rgba(245,158,11,0.15)":"rgba(59,130,246,0.15)",
                    display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>
                    {h.type==="Aanmaning"?"🚨":h.status==="Gepland"?"⏰":"📧"}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500}}>{h.klant} <span style={{fontSize:11,color:"var(--text3)"}}>({h.factuur})</span></div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{h.type} · {h.verzonden}</div>
                  </div>
                  <span className={`badge ${h.status==="Verzonden"?"badge-green":h.status==="Gepland"?"badge-orange":"badge-gray"}`} style={{fontSize:10}}>{h.status}</span>
                </div>
              ))}
              {herinneringen.length===0 && <div className="empty"><div className="empty-text">Geen herinneringen verstuurd</div></div>}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Automatische herinneringsplanning</div>
              <span className="badge badge-green" style={{fontSize:11}}>✓ Actief</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
              {[
                {dag:"Dag 0",  label:"Factuur verstuurd",      icon:"📧", kleur:"var(--accent)",  actief:true},
                {dag:"Dag 14", label:"1e Betalingsherinnering", icon:"🔔", kleur:"var(--warning)", actief:true},
                {dag:"Dag 21", label:"2e Herinnering",          icon:"🔔", kleur:"var(--warning)", actief:true},
                {dag:"Dag 28", label:"Aanmaning",               icon:"🚨", kleur:"var(--danger)",  actief:true},
                {dag:"Dag 42", label:"Incasso overdracht",      icon:"⚖️", kleur:"var(--danger)",  actief:false},
                {dag:"Dag 60", label:"Deurwaarder",             icon:"📋", kleur:"var(--text3)",   actief:false},
              ].map(s=>(
                <div key={s.dag} style={{background:"var(--surface2)",borderRadius:10,padding:"14px",border:`1px solid ${s.actief?"var(--border)":"rgba(42,47,66,0.3)"}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                    <span style={{fontSize:18}}>{s.icon}</span>
                    <span className={`badge ${s.actief?"badge-green":"badge-gray"}`} style={{fontSize:10}}>{s.actief?"Aan":"Uit"}</span>
                  </div>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:s.kleur,fontWeight:700,marginBottom:4}}>{s.dag}</div>
                  <div style={{fontSize:12,color: s.actief?"var(--text)":"var(--text3)"}}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      {showNieuweFactuur && (
        <div className="modal-overlay" onClick={()=>setShowNieuweFactuur(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-title">🧾 Nieuwe factuur aanmaken</div>
            <div className="form-group"><label className="form-label">Dossier</label>
              <select className="form-input">{dossiers.map(d=><option key={d.id}>{d.id} – {d.naam}</option>)}</select>
            </div>
            <div className="form-group"><label className="form-label">Omschrijving</label><input className="form-input" placeholder="Honorarium dossierbehandeling..."/></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Bedrag excl. BTW (€)</label><input className="form-input" type="number" placeholder="0.00"/></div>
              <div className="form-group"><label className="form-label">BTW %</label>
                <select className="form-input"><option>21%</option><option>9%</option><option>0% (verschot)</option></select>
              </div>
            </div>
            <div className="form-group"><label className="form-label">Vervaldatum</label><input className="form-input" type="date"/></div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setShowNieuweFactuur(false)}>Annuleren</button>
              <button className="btn btn-ghost" onClick={()=>setShowNieuweFactuur(false)}>💾 Concept</button>
              <button className="btn btn-primary" onClick={()=>setShowNieuweFactuur(false)}>📤 Verstuur factuur</button>
            </div>
          </div>
        </div>
      )}

      {showNieuwVerschot && (
        <div className="modal-overlay" onClick={()=>setShowNieuwVerschot(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-title">📋 Verschot registreren</div>
            <div className="form-group"><label className="form-label">Dossier</label>
              <select className="form-input">{dossiers.map(d=><option key={d.id}>{d.id} – {d.naam}</option>)}</select>
            </div>
            <div className="form-group"><label className="form-label">Categorie</label>
              <select className="form-input"><option>Griffierecht</option><option>Expertisekosten</option><option>Deurwaarder</option><option>Reiskosten</option><option>Administratie</option><option>Overig</option></select>
            </div>
            <div className="form-group"><label className="form-label">Omschrijving</label><input className="form-input" placeholder="Kosten omschrijving..."/></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Bedrag (€)</label><input className="form-input" type="number" placeholder="0.00"/></div>
              <div className="form-group"><label className="form-label">Datum</label><input className="form-input" type="date"/></div>
            </div>
            <div className="form-group"><label className="form-label">Bon / bewijsstuk uploaden</label><input className="form-input" type="file" style={{paddingTop:6}}/></div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setShowNieuwVerschot(false)}>Annuleren</button>
              <button className="btn btn-primary" onClick={()=>setShowNieuwVerschot(false)}>✓ Registreren</button>
            </div>
          </div>
        </div>
      )}

      {showBetaling && (
        <BetalingModal factuur={showBetaling} onClose={()=>setShowBetaling(null)} onSave={registreerBetaling} />
      )}

      {showHerinneringModal && (
        <HerinneringModal factuur={showHerinneringModal} herinneringen={herinneringen} onClose={()=>setShowHerinneringModal(null)} onSend={stuurHerinnering} />
      )}
    </div>
  );
}

function BetalingModal({ factuur, onClose, onSave }) {
  const [bedrag, setBedrag] = useState(factuur.totaal - factuur.betaald);
  const [methode, setMethode] = useState("Bankoverschrijving");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-title">💳 Betaling registreren</div>
        <div style={{background:"var(--surface2)",borderRadius:10,padding:"14px 16px",marginBottom:20}}>
          <div style={{fontSize:12,color:"var(--text2)",marginBottom:4}}>{factuur.id} · {factuur.klant}</div>
          <div style={{fontSize:13}}>{factuur.omschrijving}</div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:18,fontWeight:700,marginTop:8}}>
            Openstaand: € {(factuur.totaal-factuur.betaald).toLocaleString("nl-NL",{minimumFractionDigits:2})}
          </div>
        </div>
        <div className="form-group"><label className="form-label">Ontvangen bedrag (€)</label>
          <input className="form-input" type="number" value={bedrag} onChange={e=>setBedrag(Number(e.target.value))} step="0.01"/>
        </div>
        <div className="form-group"><label className="form-label">Betaalmethode</label>
          <select className="form-input" value={methode} onChange={e=>setMethode(e.target.value)}>
            <option>Bankoverschrijving</option><option>iDEAL</option><option>Contant</option><option>Creditcard</option>
          </select>
        </div>
        <div className="form-group"><label className="form-label">Boekingsdatum</label><input className="form-input" type="date" defaultValue="2024-03-13"/></div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Annuleren</button>
          <button className="btn btn-primary" onClick={()=>onSave(factuur, bedrag, methode)}>✓ Betaling registreren</button>
        </div>
      </div>
    </div>
  );
}

function HerinneringModal({ factuur, herinneringen, onClose, onSend }) {
  const eerder = herinneringen.filter(h=>h.factuur===factuur.id);
  const type = eerder.length===0?"1e Herinnering":eerder.length===1?"2e Herinnering":"Aanmaning";
  const templates = {
    "1e Herinnering": `Geachte ${factuur.klant},\n\nWij attenderen u vriendelijk op onze factuur ${factuur.id} d.d. ${factuur.datum} ten bedrage van € ${factuur.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}.\n\nDeze factuur had betaald moeten zijn op ${factuur.vervaldatum}. Wij verzoeken u het openstaande bedrag binnen 7 dagen te voldoen.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym`,
    "2e Herinnering": `Geachte ${factuur.klant},\n\nOndanks onze eerdere herinnering heeft u factuur ${factuur.id} (€ ${factuur.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}) nog niet voldaan.\n\nWij verzoeken u dringend dit bedrag binnen 5 werkdagen te betalen, bij voorkeur onder vermelding van het factuurnummer.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym`,
    "Aanmaning": `Geachte ${factuur.klant},\n\nUw factuur ${factuur.id} (€ ${factuur.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}) is ernstig achterstallig. Wij hebben u reeds tweemaal herinnerd.\n\nIndien betaling niet binnen 3 werkdagen ontvangen wordt, zijn wij genoodzaakt incassomaatregelen te treffen. Alle bijkomende kosten zijn voor uw rekening.\n\nMet vriendelijke groet,\nM. van Dijk\nClaym`,
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{width:560}} onClick={e=>e.stopPropagation()}>
        <div className="modal-title">🔔 {type} versturen</div>
        <div style={{background:"rgba(245,158,11,0.08)",border:"1px solid rgba(245,158,11,0.3)",borderRadius:10,padding:"12px 16px",marginBottom:20,fontSize:13}}>
          <strong>{factuur.klant}</strong> · {factuur.id} · Openstaand: € {factuur.totaal.toLocaleString("nl-NL",{minimumFractionDigits:2})}
          {eerder.length>0 && <div style={{fontSize:11,color:"var(--warning)",marginTop:4}}>Eerder verstuurd: {eerder.map(h=>h.type).join(", ")}</div>}
        </div>
        <div className="form-group"><label className="form-label">Aan</label>
          <input className="form-input" defaultValue={klanten.find(k=>k.naam===factuur.klant)?.email||""}/>
        </div>
        <div className="form-group"><label className="form-label">Type</label>
          <input className="form-input" value={type} readOnly style={{color:"var(--warning)",fontWeight:600}}/>
        </div>
        <div className="form-group"><label className="form-label">Berichttekst</label>
          <textarea className="form-input" rows={8} defaultValue={templates[type]} style={{resize:"vertical",lineHeight:1.6,fontSize:12}}/>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Annuleren</button>
          <button className="btn btn-ghost">💾 Bewaar als concept</button>
          <button className="btn btn-primary" style={{background:"var(--warning)",color:"#000"}} onClick={()=>onSend(factuur)}>📧 Verstuur {type}</button>
        </div>
      </div>
    </div>
  );
}

// ── TIJDREGISTRATIE DATA ──────────────────────────────────────
const ACTIVITEIT_TYPES = [
  { id:"correspondentie",  label:"Correspondentie",       icon:"✉️",  tarief:195 },
  { id:"dossierwerk",      label:"Dossierwerk",            icon:"📁",  tarief:195 },
  { id:"overleg",          label:"Overleg / bespreking",  icon:"💬",  tarief:195 },
  { id:"rechtszitting",    label:"Rechtszitting",          icon:"⚖️",  tarief:245 },
  { id:"expertise",        label:"Expertise begeleiding", icon:"🔬",  tarief:195 },
  { id:"reistijd",         label:"Reistijd",               icon:"🚗",  tarief:98  },
  { id:"administratie",    label:"Administratie",          icon:"📋",  tarief:125 },
  { id:"onderhandeling",   label:"Onderhandeling",         icon:"🤝",  tarief:225 },
];

// 6-minuten eenheden → uren
const eenhedenNaarUren = (e) => (e * 6) / 60;
const formatTijd = (e) => {
  const mins = e * 6;
  const h = Math.floor(mins/60), m = mins % 60;
  return h > 0 ? `${h}u ${m>0?m+"m":""}` : `${m}m`;
};
const formatBedrag = (n) => "€\u00A0" + n.toLocaleString("nl-NL",{minimumFractionDigits:2});

const initRegels = [
  { id:"TR-001", dossier:"D-2401", klant:"Jan de Vries",    datum:"13 mrt 2024", type:"correspondentie", eenheden:3, omschrijving:"E-mailcorrespondentie verzekeraar Achmea over schadeaanbod", gefactureerd:false, behandelaar:"M. van Dijk" },
  { id:"TR-002", dossier:"D-2401", klant:"Jan de Vries",    datum:"13 mrt 2024", type:"dossierwerk",     eenheden:5, omschrijving:"Bestudering medisch rapport en opstellen schadeberekening", gefactureerd:false, behandelaar:"M. van Dijk" },
  { id:"TR-003", dossier:"D-2403", klant:"Pieter Smit",     datum:"12 mrt 2024", type:"overleg",         eenheden:4, omschrijving:"Telefonisch overleg met dr. Peters over inhoud expertise rapport", gefactureerd:false, behandelaar:"M. van Dijk" },
  { id:"TR-004", dossier:"D-2402", klant:"Maria Janssen",   datum:"12 mrt 2024", type:"dossierwerk",     eenheden:6, omschrijving:"Doornemen arbeidsrechtelijke stukken en opstellen advies arbeidsongeschiktheid", gefactureerd:false, behandelaar:"J. Bakker" },
  { id:"TR-005", dossier:"D-2403", klant:"Pieter Smit",     datum:"11 mrt 2024", type:"rechtszitting",   eenheden:10,omschrijving:"Bijwonen voorzitting Rechtbank Amsterdam inzake voorlopig getuigenverhoor", gefactureerd:false, behandelaar:"J. Bakker" },
  { id:"TR-006", dossier:"D-2401", klant:"Jan de Vries",    datum:"11 mrt 2024", type:"reistijd",        eenheden:5, omschrijving:"Reistijd heen en terug voor bespreking cliënt te Utrecht", gefactureerd:false, behandelaar:"M. van Dijk" },
  { id:"TR-007", dossier:"D-2405", klant:"Tom Visser",      datum:"10 mrt 2024", type:"administratie",   eenheden:2, omschrijving:"Aanleggen dossier en registreren cliëntgegevens in portaal", gefactureerd:true,  behandelaar:"S. Peters" },
  { id:"TR-008", dossier:"D-2402", klant:"Maria Janssen",   datum:"10 mrt 2024", type:"onderhandeling",  eenheden:8, omschrijving:"Onderhandelingsgesprek met verzekeraar over schadevergoeding arbeidsongeschiktheid", gefactureerd:true,  behandelaar:"J. Bakker" },
];

// Drempelwaarde (instelbaar door beheerder): bij openstaand > X euro → signaal
const DREMPEL_BEDRAG = 500;

// ── TIJDREGISTRATIE COMPONENT ─────────────────────────────────
function Tijdregistratie() {
  const [tab, setTab] = useState("registreren");
  const [regels, setRegels] = useState(initRegels);
  const [timer, setTimer] = useState({ actief:false, start:null, elapsed:0, dossier:"D-2401", type:"dossierwerk", omschrijving:"" });
  const [timerInterval, setTimerInterval] = useState(null);
  const [showNieuw, setShowNieuw] = useState(false);
  const [nieuw, setNieuw] = useState({ dossier:"D-2401", type:"dossierwerk", eenheden:1, omschrijving:"", datum: new Date().toISOString().slice(0,10) });
  const [geselecteerd, setGeselecteerd] = useState([]);
  const [filterDossier, setFilterDossier] = useState("alle");
  const [drempel, setDrempel] = useState(DREMPEL_BEDRAG);
  const [bulkDossiers, setBulkDossiers] = useState([]);
  const [showBulkPreview, setShowBulkPreview] = useState(false);
  const [bulkVerzonden, setBulkVerzonden] = useState(false);
  const timerRef = useRef(null);

  // Live timer tick
  useEffect(() => {
    if (timer.actief) {
      timerRef.current = setInterval(() => {
        setTimer(t => ({ ...t, elapsed: Math.floor((Date.now() - t.start) / 1000) }));
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timer.actief]);

  // Bereken openstaand per dossier
  const openstaandPerDossier = dossiers.map(d => {
    const ongefc = regels.filter(r => r.dossier === d.id && !r.gefactureerd);
    const totaal = ongefc.reduce((s,r) => {
      const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
      return s + eenhedenNaarUren(r.eenheden) * (type?.tarief||195);
    }, 0);
    return { ...d, openstaandBedrag: totaal, aantalRegels: ongefc.length };
  }).filter(d => d.openstaandBedrag > 0);

  const signalen = openstaandPerDossier.filter(d => d.openstaandBedrag >= drempel);

  const startTimer = () => setTimer(t => ({ ...t, actief:true, start:Date.now() - t.elapsed*1000 }));
  const stopTimer  = () => {
    setTimer(t => ({ ...t, actief:false }));
    // Bereken eenheden (afgerond op 6min)
    const mins = Math.ceil(timer.elapsed / 60);
    const eenheden = Math.max(1, Math.ceil(mins / 6));
    const type = ACTIVITEIT_TYPES.find(t=>t.id===timer.type);
    const nieuwRegel = {
      id: "TR-" + String(regels.length+1).padStart(3,"0"),
      dossier: timer.dossier,
      klant: dossiers.find(d=>d.id===timer.dossier)?.naam || "",
      datum: new Date().toISOString().slice(0,10).split("-").reverse().join(" ").replace(/-/g," "),
      type: timer.type,
      eenheden,
      omschrijving: timer.omschrijving || `${type?.label} - ${timer.dossier}`,
      gefactureerd: false,
      behandelaar: "M. van Dijk",
    };
    setRegels(prev => [nieuwRegel, ...prev]);
    setTimer({ actief:false, start:null, elapsed:0, dossier:"D-2401", type:"dossierwerk", omschrijving:"" });
  };

  const resetTimer = () => { clearInterval(timerRef.current); setTimer({ actief:false, start:null, elapsed:0, dossier:"D-2401", type:"dossierwerk", omschrijving:"" }); };

  const voegHandmatigToe = () => {
    setRegels(prev => [{
      id: "TR-" + String(prev.length+1).padStart(3,"0"),
      ...nieuw,
      klant: dossiers.find(d=>d.id===nieuw.dossier)?.naam || "",
      datum: nieuw.datum.split("-").reverse().join(" mrt ").slice(0,2) + " mrt 2024",
      eenheden: Number(nieuw.eenheden),
      gefactureerd: false,
      behandelaar: "M. van Dijk",
    }, ...prev]);
    setShowNieuw(false);
    setNieuw({ dossier:"D-2401", type:"dossierwerk", eenheden:1, omschrijving:"", datum: new Date().toISOString().slice(0,10) });
  };

  const toggleSelecteer = (id) => setGeselecteerd(prev => prev.includes(id) ? prev.filter(x=>x!==id) : [...prev, id]);
  const selectAlles = (lijst) => {
    const ids = lijst.map(r=>r.id);
    const alleGeselecteerd = ids.every(id=>geselecteerd.includes(id));
    setGeselecteerd(prev => alleGeselecteerd ? prev.filter(id=>!ids.includes(id)) : [...new Set([...prev, ...ids])]);
  };

  const maakFactuurVanSelectie = () => {
    setRegels(prev => prev.map(r => geselecteerd.includes(r.id) ? {...r, gefactureerd:true} : r));
    setGeselecteerd([]);
  };

  const berekenBedrag = (r) => {
    const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
    return eenhedenNaarUren(r.eenheden) * (type?.tarief||195);
  };

  const gefilterd = regels.filter(r => filterDossier === "alle" || r.dossier === filterDossier);
  const onGefactureerd = gefilterd.filter(r => !r.gefactureerd);
  const welGefactureerd = gefilterd.filter(r => r.gefactureerd);

  const timerDisplay = () => {
    const s = timer.elapsed % 60, m = Math.floor(timer.elapsed/60) % 60, h = Math.floor(timer.elapsed/3600);
    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  };
  const timerEenheden = Math.max(1, Math.ceil(Math.ceil(timer.elapsed/60)/6));

  // Bulk facturering data
  const bulkData = openstaandPerDossier.map(d => ({
    ...d,
    regels: regels.filter(r=>r.dossier===d.id&&!r.gefactureerd),
    geselecteerd: bulkDossiers.includes(d.id),
  }));

  const tabs = [
    { id:"registreren",  label:"⏱ Tijdregistratie",          badge: signalen.length > 0 ? `${signalen.length}` : null },
    { id:"overzicht",    label:"📋 Urenoverzicht" },
    { id:"factureerklaar",label:"🧾 Factuur voorbereiden",     badge: signalen.length > 0 ? signalen.length : null },
    { id:"bulk",         label:"📤 Bulk facturering",         badge: openstaandPerDossier.length },
    { id:"instellingen", label:"⚙️ Instellingen" },
  ];

  return (
    <div>
      {/* SIGNAAL BANNER */}
      {signalen.length > 0 && (
        <div style={{background:"rgba(245,158,11,0.1)",border:"1px solid rgba(245,158,11,0.35)",borderRadius:12,padding:"12px 18px",marginBottom:20,display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:22}}>🔔</span>
          <div style={{flex:1}}>
            <div style={{fontSize:13,fontWeight:700,color:"var(--warning)"}}>
              {signalen.length} dossier{signalen.length>1?"s":"" } overschrijden de factuurdrempel van {formatBedrag(drempel)}
            </div>
            <div style={{fontSize:12,color:"var(--text2)",marginTop:2}}>
              {signalen.map(s=>`${s.id} – ${s.naam} (${formatBedrag(s.openstaandBedrag)})`).join(" · ")}
            </div>
          </div>
          <button className="btn btn-primary" style={{background:"var(--warning)",color:"#000",fontSize:12}} onClick={()=>setTab("factureerklaar")}>
            Facturen voorbereiden →
          </button>
        </div>
      )}

      {/* TABS */}
      <div style={{display:"flex",gap:2,marginBottom:24,borderBottom:"1px solid var(--border)"}}>
        {tabs.map(t=>(
          <div key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"10px 16px",cursor:"pointer",fontSize:13,fontWeight:500,whiteSpace:"nowrap",
            color:tab===t.id?"var(--accent)":"var(--text2)",
            borderBottom:tab===t.id?"2px solid var(--accent)":"2px solid transparent",
            marginBottom:-1,display:"flex",alignItems:"center",gap:7,transition:"all 0.15s"
          }}>
            {t.label}
            {t.badge ? <span className="nav-badge" style={{background:"var(--warning)",color:"#000"}}>{t.badge}</span> : null}
          </div>
        ))}
      </div>

      {/* ── TAB: TIJDREGISTRATIE ── */}
      {tab==="registreren" && (
        <div>
          <div className="grid-2" style={{marginBottom:20}}>
            {/* STOPWATCH */}
            <div className="card" style={{textAlign:"center"}}>
              <div style={{fontSize:13,fontWeight:600,color:"var(--text2)",marginBottom:16,textAlign:"left"}}>⏱ Stopwatch – automatische registratie</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:52,fontWeight:700,letterSpacing:2,
                color:timer.actief?"var(--accent)":"var(--text)",marginBottom:4,
                textShadow:timer.actief?"0 0 20px rgba(59,130,246,0.4)":"none",transition:"all 0.3s"}}>
                {timerDisplay()}
              </div>
              <div style={{fontSize:13,color:"var(--text2)",marginBottom:20}}>
                = <strong style={{color:"var(--text)"}}>{timerEenheden}</strong> eenhe{timerEenheden===1?"id":"den"} van 6 min
                {" · "}<strong style={{color:"var(--text)"}}>
                  {formatBedrag(eenhedenNaarUren(timerEenheden) * (ACTIVITEIT_TYPES.find(t=>t.id===timer.type)?.tarief||195))}
                </strong>
              </div>

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14,textAlign:"left"}}>
                <div className="form-group" style={{marginBottom:0}}>
                  <label className="form-label">Dossier</label>
                  <select className="form-input" value={timer.dossier} onChange={e=>setTimer(t=>({...t,dossier:e.target.value}))} disabled={timer.actief}>
                    {dossiers.map(d=><option key={d.id} value={d.id}>{d.id} – {d.naam}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{marginBottom:0}}>
                  <label className="form-label">Type activiteit</label>
                  <select className="form-input" value={timer.type} onChange={e=>setTimer(t=>({...t,type:e.target.value}))} disabled={timer.actief}>
                    {ACTIVITEIT_TYPES.map(t=><option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group" style={{textAlign:"left",marginBottom:14}}>
                <label className="form-label">Omschrijving (voor debiteur)</label>
                <input className="form-input" placeholder="Bijv. bestudering medisch rapport en opstellen reactie..." value={timer.omschrijving} onChange={e=>setTimer(t=>({...t,omschrijving:e.target.value}))} />
              </div>

              <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                {!timer.actief ? (
                  <button className="btn btn-primary" style={{padding:"10px 28px",fontSize:14}} onClick={startTimer}>▶ Start</button>
                ) : (
                  <button className="btn btn-primary" style={{padding:"10px 28px",fontSize:14,background:"var(--danger)"}} onClick={stopTimer}>⏹ Stop & Registreer</button>
                )}
                <button className="btn btn-ghost" onClick={resetTimer} disabled={timer.actief}>↺ Reset</button>
              </div>
            </div>

            {/* HANDMATIG */}
            <div className="card">
              <div style={{fontSize:13,fontWeight:600,color:"var(--text2)",marginBottom:16}}>✏️ Handmatige invoer</div>
              <div className="form-group">
                <label className="form-label">Dossier</label>
                <select className="form-input" value={nieuw.dossier} onChange={e=>setNieuw(p=>({...p,dossier:e.target.value}))}>
                  {dossiers.map(d=><option key={d.id} value={d.id}>{d.id} – {d.naam}</option>)}
                </select>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label">Type activiteit</label>
                  <select className="form-input" value={nieuw.type} onChange={e=>setNieuw(p=>({...p,type:e.target.value}))}>
                    {ACTIVITEIT_TYPES.map(t=><option key={t.id} value={t.id}>{t.icon} {t.label}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Eenheden (× 6 min)</label>
                  <input className="form-input" type="number" min="1" max="60" value={nieuw.eenheden} onChange={e=>setNieuw(p=>({...p,eenheden:e.target.value}))} />
                </div>
              </div>
              <div style={{background:"var(--surface2)",borderRadius:8,padding:"8px 12px",marginBottom:12,fontSize:12,color:"var(--text2)",display:"flex",justifyContent:"space-between"}}>
                <span>{formatTijd(nieuw.eenheden)} · {ACTIVITEIT_TYPES.find(t=>t.id===nieuw.type)?.label}</span>
                <strong style={{color:"var(--text)"}}>{formatBedrag(eenhedenNaarUren(nieuw.eenheden) * (ACTIVITEIT_TYPES.find(t=>t.id===nieuw.type)?.tarief||195))}</strong>
              </div>
              <div className="form-group">
                <label className="form-label">Omschrijving (voor debiteur)</label>
                <textarea className="form-input" rows={3} placeholder="Begrijpelijke omschrijving van de werkzaamheid voor de cliënt..." value={nieuw.omschrijving} onChange={e=>setNieuw(p=>({...p,omschrijving:e.target.value}))} style={{resize:"none"}} />
              </div>
              <div className="form-group">
                <label className="form-label">Datum</label>
                <input className="form-input" type="date" value={nieuw.datum} onChange={e=>setNieuw(p=>({...p,datum:e.target.value}))}/>
              </div>
              <button className="btn btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={voegHandmatigToe} disabled={!nieuw.omschrijving}>
                + Registreer handeling
              </button>
            </div>
          </div>

          {/* VANDAAG */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Vandaag geregistreerd</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:13,color:"var(--text2)"}}>
                Totaal: <strong style={{color:"var(--text)"}}>
                  {formatBedrag(regels.filter(r=>!r.gefactureerd).slice(0,4).reduce((s,r)=>s+berekenBedrag(r),0))}
                </strong>
              </div>
            </div>
            {regels.filter(r=>!r.gefactureerd).slice(0,5).map(r=>{
              const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
              return (
                <div key={r.id} style={{display:"flex",alignItems:"center",gap:14,padding:"11px 0",borderBottom:"1px solid rgba(42,47,66,0.5)"}}>
                  <div style={{width:36,height:36,borderRadius:8,background:"rgba(59,130,246,0.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                    {type?.icon}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:500,marginBottom:2}}>{r.omschrijving}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{r.dossier} · {r.klant} · {type?.label} · {formatTijd(r.eenheden)} · {r.behandelaar}</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700,fontSize:13}}>{formatBedrag(berekenBedrag(r))}</div>
                    <div style={{fontSize:10,color:"var(--text3)"}}>{r.eenheden}× · €{type?.tarief}/u</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── TAB: URENOVERZICHT ── */}
      {tab==="overzicht" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center"}}>
            <select className="form-input" style={{width:200,padding:"7px 10px"}} value={filterDossier} onChange={e=>setFilterDossier(e.target.value)}>
              <option value="alle">Alle dossiers</option>
              {dossiers.map(d=><option key={d.id} value={d.id}>{d.id} – {d.naam}</option>)}
            </select>
            <div style={{marginLeft:"auto",display:"flex",gap:8}}>
              {geselecteerd.length > 0 && (
                <button className="btn btn-primary" onClick={maakFactuurVanSelectie}>
                  🧾 Factureer selectie ({geselecteerd.length})
                </button>
              )}
            </div>
          </div>

          {/* NIET GEFACTUREERD */}
          <div className="card" style={{marginBottom:16}}>
            <div className="card-header">
              <div>
                <div className="card-title">Nog te factureren</div>
                <div className="card-subtitle">{onGefactureerd.length} handelingen · {formatBedrag(onGefactureerd.reduce((s,r)=>s+berekenBedrag(r),0))}</div>
              </div>
              <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>selectAlles(onGefactureerd)}>
                {onGefactureerd.every(r=>geselecteerd.includes(r.id))?"☑ Deselecteer alles":"☐ Selecteer alles"}
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th style={{width:32}}></th><th>Datum</th><th>Dossier</th><th>Activiteit</th><th>Omschrijving</th><th>Tijd</th><th>Tarief</th><th>Bedrag</th><th>Behandelaar</th></tr></thead>
                <tbody>
                  {onGefactureerd.map(r=>{
                    const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
                    const sel = geselecteerd.includes(r.id);
                    return (
                      <tr key={r.id} style={{background:sel?"rgba(59,130,246,0.06)":"transparent",cursor:"pointer"}} onClick={()=>toggleSelecteer(r.id)}>
                        <td><div style={{width:16,height:16,border:`2px solid ${sel?"var(--accent)":"var(--border)"}`,borderRadius:3,background:sel?"var(--accent)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:10}}>{sel?"✓":""}</div></td>
                        <td style={{fontSize:11,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace"}}>{r.datum}</td>
                        <td><span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--accent)",fontSize:12}}>{r.dossier}</span></td>
                        <td><span style={{fontSize:12}}>{type?.icon} {type?.label}</span></td>
                        <td style={{fontSize:12,color:"var(--text2)",maxWidth:220}}>{r.omschrijving}</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{formatTijd(r.eenheden)} <span style={{color:"var(--text3)",fontSize:10}}>({r.eenheden}×)</span></td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text3)"}}>€{type?.tarief}/u</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>{formatBedrag(berekenBedrag(r))}</td>
                        <td style={{fontSize:12,color:"var(--text2)"}}>{r.behandelaar}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* WEL GEFACTUREERD */}
          <div className="card">
            <div className="card-header">
              <div><div className="card-title" style={{color:"var(--text3)"}}>Reeds gefactureerd</div>
              <div className="card-subtitle">{welGefactureerd.length} handelingen</div></div>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Datum</th><th>Dossier</th><th>Activiteit</th><th>Omschrijving</th><th>Tijd</th><th>Bedrag</th></tr></thead>
                <tbody>
                  {welGefactureerd.map(r=>{
                    const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
                    return (
                      <tr key={r.id} style={{opacity:0.55}}>
                        <td style={{fontSize:11,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace"}}>{r.datum}</td>
                        <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{r.dossier}</span></td>
                        <td style={{fontSize:12}}>{type?.icon} {type?.label}</td>
                        <td style={{fontSize:12,color:"var(--text2)",maxWidth:220}}>{r.omschrijving}</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{formatTijd(r.eenheden)}</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{formatBedrag(berekenBedrag(r))}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: FACTUUR VOORBEREIDEN ── */}
      {tab==="factureerklaar" && (
        <div>
          <div style={{fontSize:13,color:"var(--text2)",marginBottom:20}}>
            Dossiers die de factuurdrempel van <strong style={{color:"var(--warning)"}}>{formatBedrag(drempel)}</strong> overschrijden. Controleer en keur de regelspecificatie goed voordat u factureert.
          </div>
          {signalen.length === 0 ? (
            <div className="empty card"><div className="empty-icon">✅</div><div className="empty-text">Geen dossiers overschrijden de ingestelde drempel</div></div>
          ) : signalen.map(d => {
            const dosRegels = regels.filter(r=>r.dossier===d.id&&!r.gefactureerd);
            const subtotaal = dosRegels.reduce((s,r)=>s+berekenBedrag(r),0);
            const btw = subtotaal * 0.21;
            return (
              <div key={d.id} className="card" style={{marginBottom:16}}>
                <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16,paddingBottom:14,borderBottom:"1px solid var(--border)"}}>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:15}}>{d.naam} <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:13,color:"var(--accent)",fontWeight:400}}>{d.id}</span></div>
                    <div style={{fontSize:12,color:"var(--text2)",marginTop:3}}>{dosRegels.length} handelingen · {d.type}</div>
                  </div>
                  <div style={{textAlign:"right"}}>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:20,fontWeight:700}}>{formatBedrag(subtotaal + btw)}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>incl. 21% BTW</div>
                  </div>
                </div>

                {/* FACTUURSPECIFICATIE PREVIEW */}
                <div style={{background:"var(--surface2)",borderRadius:10,padding:"14px",marginBottom:14}}>
                  <div style={{fontSize:11,fontWeight:600,color:"var(--text3)",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:10}}>Factuurregels (zichtbaar voor debiteur)</div>
                  {dosRegels.map(r=>{
                    const type = ACTIVITEIT_TYPES.find(t=>t.id===r.type);
                    return (
                      <div key={r.id} style={{display:"flex",gap:10,fontSize:12,padding:"7px 0",borderBottom:"1px solid rgba(42,47,66,0.3)"}}>
                        <span style={{color:"var(--text3)",width:70,flexShrink:0,fontFamily:"'JetBrains Mono',monospace"}}>{r.datum.slice(0,6)}</span>
                        <span style={{flex:1,color:"var(--text)"}}>{r.omschrijving}</span>
                        <span style={{color:"var(--text2)",width:60,textAlign:"right",flexShrink:0}}>{formatTijd(r.eenheden)}</span>
                        <span style={{color:"var(--text3)",width:55,textAlign:"right",flexShrink:0,fontFamily:"'JetBrains Mono',monospace"}}>€{type?.tarief}/u</span>
                        <span style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:600,width:70,textAlign:"right",flexShrink:0}}>{formatBedrag(berekenBedrag(r))}</span>
                      </div>
                    );
                  })}
                  <div style={{display:"flex",justifyContent:"flex-end",gap:32,marginTop:12,paddingTop:10,borderTop:"1px solid var(--border)",fontSize:12}}>
                    <div style={{textAlign:"right",color:"var(--text2)"}}>
                      <div>Subtotaal</div><div>BTW 21%</div>
                      <div style={{fontWeight:700,color:"var(--text)",marginTop:4,fontSize:14}}>Totaal</div>
                    </div>
                    <div style={{textAlign:"right",fontFamily:"'JetBrains Mono',monospace"}}>
                      <div>{formatBedrag(subtotaal)}</div><div>{formatBedrag(btw)}</div>
                      <div style={{fontWeight:700,color:"var(--text)",marginTop:4,fontSize:14}}>{formatBedrag(subtotaal+btw)}</div>
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:10}}>
                  <button className="btn btn-ghost" style={{fontSize:12}}>✏️ Regels bewerken</button>
                  <button className="btn btn-primary" style={{fontSize:12}} onClick={()=>{ setRegels(prev=>prev.map(r=>r.dossier===d.id?{...r,gefactureerd:true}:r)); }}>
                    ✅ Goedkeuren & Factureer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── TAB: BULK FACTURERING ── */}
      {tab==="bulk" && (
        <div>
          <div style={{background:"rgba(99,102,241,0.08)",border:"1px solid rgba(99,102,241,0.25)",borderRadius:12,padding:"14px 18px",marginBottom:20,display:"flex",gap:12,alignItems:"center"}}>
            <span style={{fontSize:22}}>📤</span>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700}}>Bulk facturering — {openstaandPerDossier.length} dossiers klaar</div>
              <div style={{fontSize:12,color:"var(--text2)",marginTop:2}}>
                Totaal openstaand: <strong style={{color:"var(--text)"}}>{formatBedrag(openstaandPerDossier.reduce((s,d)=>s+d.openstaandBedrag,0))}</strong>
              </div>
            </div>
            <button className="btn btn-primary" style={{fontSize:13}} onClick={()=>{ setBulkDossiers(openstaandPerDossier.map(d=>d.id)); setShowBulkPreview(true); }}>
              ⚡ Selecteer alle & verstuur
            </button>
          </div>

          {bulkVerzonden && (
            <div style={{background:"rgba(16,185,129,0.1)",border:"1px solid rgba(16,185,129,0.3)",borderRadius:10,padding:"12px 18px",marginBottom:20,fontSize:13,color:"var(--success)",fontWeight:600}}>
              ✅ {bulkDossiers.length} facturen succesvol verzonden naar klanten!
            </div>
          )}

          <div className="card">
            <div className="card-header">
              <div className="card-title">Dossiers met openstaande uren</div>
              <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>setBulkDossiers(d=>d.length===openstaandPerDossier.length?[]:openstaandPerDossier.map(x=>x.id))}>
                {bulkDossiers.length===openstaandPerDossier.length?"☑ Deselecteer alles":"☐ Selecteer alles"}
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th style={{width:32}}></th><th>Dossier</th><th>Klant</th><th>Handelingen</th><th>Excl. BTW</th><th>BTW 21%</th><th>Totaal</th><th>Behandelaar</th></tr></thead>
                <tbody>
                  {openstaandPerDossier.map(d=>{
                    const sel = bulkDossiers.includes(d.id);
                    const excl = d.openstaandBedrag;
                    const btw = excl*0.21;
                    const behandelaar = regels.find(r=>r.dossier===d.id)?.behandelaar || "–";
                    return (
                      <tr key={d.id} style={{background:sel?"rgba(99,102,241,0.05)":"transparent",cursor:"pointer"}} onClick={()=>setBulkDossiers(prev=>prev.includes(d.id)?prev.filter(x=>x!==d.id):[...prev,d.id])}>
                        <td><div style={{width:16,height:16,border:`2px solid ${sel?"var(--accent2)":"var(--border)"}`,borderRadius:3,background:sel?"var(--accent2)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:10}}>{sel?"✓":""}</div></td>
                        <td><span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--accent)",fontSize:12}}>{d.id}</span></td>
                        <td style={{fontWeight:500}}>{d.naam}</td>
                        <td><span className="badge badge-blue">{d.aantalRegels}</span></td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{formatBedrag(excl)}</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text3)"}}>{formatBedrag(btw)}</td>
                        <td style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>{formatBedrag(excl+btw)}</td>
                        <td style={{fontSize:12,color:"var(--text2)"}}>{behandelaar}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{borderTop:"1px solid var(--border)",paddingTop:16,marginTop:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{fontSize:13,color:"var(--text2)"}}>
                <strong style={{color:"var(--text)"}}>{bulkDossiers.length}</strong> van {openstaandPerDossier.length} dossiers geselecteerd
              </div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:14,fontWeight:700}}>
                  Totaal: {formatBedrag(openstaandPerDossier.filter(d=>bulkDossiers.includes(d.id)).reduce((s,d)=>s+(d.openstaandBedrag*1.21),0))}
                </div>
                <button className="btn btn-ghost" style={{fontSize:12}} disabled={bulkDossiers.length===0} onClick={()=>setShowBulkPreview(true)}>
                  👁 Preview facturen
                </button>
                <button className="btn btn-primary" style={{fontSize:12}} disabled={bulkDossiers.length===0}
                  onClick={()=>{ setRegels(prev=>prev.map(r=>bulkDossiers.includes(r.dossier)?{...r,gefactureerd:true}:r)); setBulkVerzonden(true); setBulkDossiers([]); }}>
                  📤 Verstuur {bulkDossiers.length} facturen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: INSTELLINGEN ── */}
      {tab==="instellingen" && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header"><div className="card-title">⚙️ Factuurdrempel & signalering</div></div>
            <div className="form-group">
              <label className="form-label">Signaleer behandelaar wanneer openstaand bedrag ≥</label>
              <div style={{display:"flex",gap:10,alignItems:"center"}}>
                <input className="form-input" type="number" value={drempel} onChange={e=>setDrempel(Number(e.target.value))} style={{width:140}} step="50"/>
                <span style={{fontSize:13,color:"var(--text2)"}}>euro (excl. BTW)</span>
              </div>
              <div style={{fontSize:12,color:"var(--text3)",marginTop:6}}>Huidig: behandelaar ontvangt signaal bij openstaand ≥ {formatBedrag(drempel)}</div>
            </div>
            <div className="form-group">
              <label className="form-label">Factuurfrequentie</label>
              <select className="form-input"><option>Per dossier – op aanvraag</option><option>Maandelijks automatisch</option><option>Per kwartaal</option></select>
            </div>
            <div className="form-group">
              <label className="form-label">Standaard betalingstermijn factuur</label>
              <select className="form-input"><option>14 dagen</option><option>21 dagen</option><option>30 dagen</option></select>
            </div>
            <button className="btn btn-primary">💾 Opslaan</button>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">💰 Tarieven per activiteit</div></div>
            {ACTIVITEIT_TYPES.map(t=>(
              <div key={t.id} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
                <span style={{fontSize:18,width:28}}>{t.icon}</span>
                <span style={{flex:1,fontSize:13}}>{t.label}</span>
                <div style={{display:"flex",alignItems:"center",gap:6}}>
                  <span style={{fontSize:12,color:"var(--text3)"}}>€</span>
                  <input className="form-input" type="number" defaultValue={t.tarief} style={{width:80,padding:"5px 8px",textAlign:"right"}}/>
                  <span style={{fontSize:12,color:"var(--text3)"}}>/uur</span>
                </div>
              </div>
            ))}
            <button className="btn btn-primary" style={{marginTop:8}}>💾 Tarieven opslaan</button>
          </div>
        </div>
      )}

      {/* BULK PREVIEW MODAL */}
      {showBulkPreview && (
        <div className="modal-overlay" onClick={()=>setShowBulkPreview(false)}>
          <div className="modal" style={{width:580,maxHeight:"80vh"}} onClick={e=>e.stopPropagation()}>
            <div className="modal-title">👁 Preview — {bulkDossiers.length} facturen</div>
            <div style={{maxHeight:"55vh",overflowY:"auto"}}>
              {openstaandPerDossier.filter(d=>bulkDossiers.includes(d.id)).map(d=>{
                const dosRegels = regels.filter(r=>r.dossier===d.id&&!r.gefactureerd);
                const subtotaal = d.openstaandBedrag;
                return (
                  <div key={d.id} style={{marginBottom:16,background:"var(--surface2)",borderRadius:10,padding:"14px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                      <div>
                        <div style={{fontWeight:700}}>{d.naam}</div>
                        <div style={{fontSize:11,color:"var(--text3)"}}>{d.id} · {dosRegels.length} regelregels</div>
                      </div>
                      <div style={{fontFamily:"'JetBrains Mono',monospace",fontWeight:700}}>{formatBedrag(subtotaal*1.21)}</div>
                    </div>
                    {dosRegels.slice(0,3).map(r=>(
                      <div key={r.id} style={{fontSize:11,color:"var(--text2)",padding:"3px 0",borderTop:"1px solid rgba(42,47,66,0.4)"}}>
                        {r.datum.slice(0,6)} · {r.omschrijving.slice(0,55)}… · {formatBedrag(berekenBedrag(r))}
                      </div>
                    ))}
                    {dosRegels.length>3&&<div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>+{dosRegels.length-3} meer regelregels</div>}
                  </div>
                );
              })}
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setShowBulkPreview(false)}>Annuleren</button>
              <button className="btn btn-primary" onClick={()=>{
                setRegels(prev=>prev.map(r=>bulkDossiers.includes(r.dossier)?{...r,gefactureerd:true}:r));
                setBulkVerzonden(true); setBulkDossiers([]); setShowBulkPreview(false); setTab("bulk");
              }}>📤 Bevestig & verstuur alle facturen</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── BEHEER DATA ───────────────────────────────────────────────
const initGebruikers = [
  { id:"U-001", naam:"M. van Dijk",     email:"mvandijk@claym.io",   rol:"Dossierbehandelaar", afdeling:"Letselschade",  status:"Actief",   laatstActief:"Vandaag",       avatar:"MV", rechten:["dossiers","klanten","taken","documenten","berichten","financieel","rapportages"] },
  { id:"U-002", naam:"J. Bakker",       email:"jbakker@claym.io",    rol:"Advocaat",           afdeling:"Letselschade",  status:"Actief",   laatstActief:"Vandaag",       avatar:"JB", rechten:["dossiers","klanten","taken","documenten","berichten","financieel","rapportages","beheer"] },
  { id:"U-003", naam:"S. Peters",       email:"speters@claym.io",    rol:"Paralegal",          afdeling:"Administratie", status:"Actief",   laatstActief:"Gisteren",      avatar:"SP", rechten:["dossiers","klanten","taken","documenten"] },
  { id:"U-004", naam:"R. Visser",       email:"rvisser@claym.io",    rol:"Financieel Admin",   afdeling:"Financiën",     status:"Actief",   laatstActief:"2 dagen geleden",avatar:"RV", rechten:["financieel","rapportages","dossiers"] },
  { id:"U-005", naam:"L. Smit",         email:"lsmit@claym.io",      rol:"Stagiair",           afdeling:"Letselschade",  status:"Inactief", laatstActief:"2 weken geleden",avatar:"LS", rechten:["dossiers","taken"] },
  { id:"U-006", naam:"A. de Boer",      email:"adeboer@claym.io",    rol:"Beheerder",          afdeling:"IT",            status:"Actief",   laatstActief:"Vandaag",       avatar:"AB", rechten:["dossiers","klanten","taken","documenten","berichten","financieel","rapportages","beheer"] },
];

const rollenConfig = [
  { naam:"Beheerder",          kleur:"badge-red",    beschrijving:"Volledige toegang tot alle modules en instellingen" },
  { naam:"Advocaat",           kleur:"badge-blue",   beschrijving:"Alle modules inclusief financieel, geen systeembeheer" },
  { naam:"Dossierbehandelaar", kleur:"badge-green",  beschrijving:"Dossiers, klanten, taken, documenten en berichten" },
  { naam:"Financieel Admin",   kleur:"badge-orange", beschrijving:"Financiële module, rapportages en dossierinzage" },
  { naam:"Paralegal",          kleur:"badge-blue",   beschrijving:"Dossiers, klanten, taken en documenten" },
  { naam:"Stagiair",           kleur:"badge-gray",   beschrijving:"Beperkte toegang: alleen dossiers lezen en taken" },
];

const modulesList = [
  { id:"dossiers",    label:"Dossiers",       icon:"📁" },
  { id:"klanten",     label:"Klanten",        icon:"👥" },
  { id:"taken",       label:"Taken",          icon:"✅" },
  { id:"documenten",  label:"Documenten",     icon:"📄" },
  { id:"berichten",   label:"E-mail",         icon:"✉️" },
  { id:"financieel",  label:"Financieel",     icon:"💶" },
  { id:"rapportages", label:"Rapportages",    icon:"📊" },
  { id:"beheer",      label:"Instellingen",   icon:"⚙️" },
];

const initWorkflows = [
  { id:"WF-001", naam:"Nieuw dossier intake",       stappen:["Intake gesprek plannen","Documenten opvragen","Dossier aanmaken","Klant aanmelden","Eerste brief opstellen"],             actief:true,  triggerEvent:"Nieuw dossier",       categorie:"Dossier" },
  { id:"WF-002", naam:"Schadeberekening traject",   stappen:["Medisch rapport aanvragen","Expert inschakelen","Schadeberekening opstellen","Aanbod beoordelen","Onderhandelen"],      actief:true,  triggerEvent:"Status: In behandeling",categorie:"Schade" },
  { id:"WF-003", naam:"Betaling herinnering reeks", stappen:["Factuur versturen","Dag 14: 1e herinnering","Dag 21: 2e herinnering","Dag 28: Aanmaning","Dag 42: Incasso"],            actief:true,  triggerEvent:"Factuur onbetaald",    categorie:"Financieel" },
  { id:"WF-004", naam:"Dossier afsluiting",         stappen:["Einddeclaratie opstellen","Finale betaling ontvangen","Dossier archiveren","Tevredenheidsenquête sturen","Afsluiten"],  actief:false, triggerEvent:"Status: Afgerond",     categorie:"Dossier" },
  { id:"WF-005", naam:"Zitting voorbereiding",      stappen:["Pleitnota opstellen","Getuigen informeren","Documenten bundelen","Rechtbank bevestigen","Dag voor zitting: check"],     actief:true,  triggerEvent:"Zitting ingepland",    categorie:"Juridisch" },
];

const mgmtKPIs = [
  { label:"Omzet YTD",         value:"€ 284.500",  change:"+18%",  positief:true,  icon:"💰" },
  { label:"Actieve dossiers",  value:"47",          change:"+3",    positief:true,  icon:"📁" },
  { label:"Gem. behandeltijd", value:"4.2 mnd",     change:"-0.3",  positief:true,  icon:"⏱" },
  { label:"Succesratio",       value:"87%",         change:"+2%",   positief:true,  icon:"🎯" },
  { label:"Openstaand",        value:"€ 12.240",    change:"+€800", positief:false, icon:"⚠️" },
  { label:"NPS score",         value:"8.4",         change:"+0.3",  positief:true,  icon:"⭐" },
];

const auditLog = [
  { tijd:"13 mrt 09:14", user:"M. van Dijk",  actie:"Dossier D-2406 aangemaakt",             type:"create" },
  { tijd:"13 mrt 08:55", user:"J. Bakker",    actie:"Factuur F-2024-003 verstuurd",           type:"finance" },
  { tijd:"12 mrt 16:30", user:"R. Visser",    actie:"Betaling geregistreerd F-2024-005",      type:"finance" },
  { tijd:"12 mrt 14:10", user:"S. Peters",    actie:"Document geüpload: Medisch rapport",     type:"document" },
  { tijd:"12 mrt 11:00", user:"A. de Boer",   actie:"Gebruiker L. Smit gedeactiveerd",        type:"admin" },
  { tijd:"11 mrt 15:45", user:"M. van Dijk",  actie:"Workflow WF-004 uitgeschakeld",          type:"admin" },
  { tijd:"11 mrt 10:20", user:"J. Bakker",    actie:"Herinnering verstuurd aan Jan de Vries", type:"email" },
];

// ── BEHEER COMPONENT ──────────────────────────────────────────
function Beheer() {
  const [tab, setTab] = useState("gebruikers");
  const [gebruikers, setGebruikers] = useState(initGebruikers);
  const [workflows, setWorkflows] = useState(initWorkflows);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showNieuweUser, setShowNieuweUser] = useState(false);
  const [showRolModal, setShowRolModal] = useState(null);
  const [kantoorNaam, setKantoorNaam] = useState("Claym");
  const [kantoorEmail, setKantoorEmail] = useState("info@claym.io");
  const [kantoorTel, setKantoorTel] = useState("020-1234567");
  const [savedNotif, setSavedNotif] = useState(false);

  const tabs = [
    { id:"gebruikers",  label:"Gebruikers & Toegang", icon:"👥" },
    { id:"rollen",      label:"Rollen & Rechten",      icon:"🔐" },
    { id:"workflows",   label:"Processen & Workflows", icon:"⚙️" },
    { id:"management",  label:"Managementinfo",        icon:"📊" },
    { id:"kantoor",     label:"Kantoorinstellingen",   icon:"🏢" },
    { id:"audit",       label:"Audit Log",             icon:"📋" },
  ];

  const toggleRecht = (userId, module) => {
    setGebruikers(prev => prev.map(u => {
      if (u.id !== userId) return u;
      const has = u.rechten.includes(module);
      return { ...u, rechten: has ? u.rechten.filter(r=>r!==module) : [...u.rechten, module] };
    }));
  };

  const toggleWorkflow = (id) => setWorkflows(prev => prev.map(w => w.id===id ? {...w, actief:!w.actief} : w));

  const saveKantoor = () => { setSavedNotif(true); setTimeout(()=>setSavedNotif(false), 2500); };

  const auditKleur = { create:"var(--success)", finance:"var(--warning)", document:"var(--accent)", admin:"var(--danger)", email:"var(--accent2)" };

  return (
    <div>
      {/* TABS */}
      <div style={{display:"flex",gap:2,marginBottom:24,borderBottom:"1px solid var(--border)",paddingBottom:0,flexWrap:"wrap"}}>
        {tabs.map(t=>(
          <div key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"10px 16px",cursor:"pointer",fontSize:13,fontWeight:500,whiteSpace:"nowrap",
            color:tab===t.id?"var(--accent)":"var(--text2)",
            borderBottom:tab===t.id?"2px solid var(--accent)":"2px solid transparent",
            marginBottom:-1,display:"flex",alignItems:"center",gap:6,transition:"all 0.15s"
          }}>
            {t.icon} {t.label}
          </div>
        ))}
      </div>

      {/* ── GEBRUIKERS ── */}
      {tab==="gebruikers" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:20,alignItems:"center"}}>
            <div style={{flex:1,fontSize:13,color:"var(--text2)"}}>
              {gebruikers.filter(u=>u.status==="Actief").length} actieve gebruikers · {gebruikers.filter(u=>u.status==="Inactief").length} inactief
            </div>
            <button className="btn btn-primary" onClick={()=>setShowNieuweUser(true)}>+ Gebruiker toevoegen</button>
          </div>
          <div className="card" style={{marginBottom:20}}>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Gebruiker</th><th>E-mail</th><th>Rol</th><th>Afdeling</th><th>Laatste activiteit</th><th>Status</th><th>Acties</th></tr></thead>
                <tbody>
                  {gebruikers.map(u=>(
                    <tr key={u.id}>
                      <td>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <div className="avatar" style={{width:32,height:32,fontSize:12,flexShrink:0}}>{u.avatar}</div>
                          <div>
                            <div style={{fontWeight:600,fontSize:13}}>{u.naam}</div>
                            <div style={{fontSize:11,color:"var(--text3)"}}>{u.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{fontSize:12,color:"var(--text2)"}}>{u.email}</td>
                      <td>
                        <span className={`badge ${rollenConfig.find(r=>r.naam===u.rol)?.kleur||"badge-gray"}`} style={{fontSize:11}}>{u.rol}</span>
                      </td>
                      <td style={{fontSize:12,color:"var(--text2)"}}>{u.afdeling}</td>
                      <td style={{fontSize:12,color:"var(--text3)"}}>{u.laatstActief}</td>
                      <td>
                        <span className={`badge ${u.status==="Actief"?"badge-green":"badge-gray"}`}>{u.status}</span>
                      </td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 8px"}} onClick={()=>setSelectedUser(u)}>🔐 Rechten</button>
                          <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 8px"}}
                            onClick={()=>setGebruikers(prev=>prev.map(x=>x.id===u.id?{...x,status:x.status==="Actief"?"Inactief":"Actief"}:x))}>
                            {u.status==="Actief"?"⛔ Blokkeer":"✅ Activeer"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* RECHTEN EDITOR */}
          {selectedUser && (
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">🔐 Module-toegang — {selectedUser.naam}</div>
                  <div className="card-subtitle">{selectedUser.rol} · {selectedUser.afdeling}</div>
                </div>
                <button className="btn btn-ghost" style={{fontSize:12}} onClick={()=>setSelectedUser(null)}>✕ Sluiten</button>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12}}>
                {modulesList.map(m=>{
                  const heeft = selectedUser.rechten.includes(m.id);
                  return (
                    <div key={m.id}
                      onClick={()=>{ toggleRecht(selectedUser.id, m.id); setSelectedUser(prev=>({...prev,rechten:heeft?prev.rechten.filter(r=>r!==m.id):[...prev.rechten,m.id]})); }}
                      style={{
                        padding:"14px",borderRadius:10,cursor:"pointer",border:`2px solid ${heeft?"var(--accent)":"var(--border)"}`,
                        background:heeft?"rgba(59,130,246,0.08)":"var(--surface2)",transition:"all 0.2s",
                        display:"flex",flexDirection:"column",alignItems:"center",gap:6
                      }}>
                      <span style={{fontSize:22}}>{m.icon}</span>
                      <span style={{fontSize:12,fontWeight:600,color:heeft?"var(--accent)":"var(--text2)"}}>{m.label}</span>
                      <span style={{fontSize:10,color:heeft?"var(--success)":"var(--text3)"}}>{heeft?"✓ Toegang":"✗ Geblokkeerd"}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── ROLLEN & RECHTEN ── */}
      {tab==="rollen" && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header"><div className="card-title">Rollen overzicht</div><button className="btn btn-primary" style={{fontSize:12}}>+ Nieuwe rol</button></div>
            {rollenConfig.map(r=>(
              <div key={r.naam} style={{padding:"14px 0",borderBottom:"1px solid rgba(42,47,66,0.5)",display:"flex",alignItems:"flex-start",gap:12}}>
                <span className={`badge ${r.kleur}`} style={{flexShrink:0,marginTop:2}}>{r.naam}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:12,color:"var(--text2)",marginBottom:6}}>{r.beschrijving}</div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    {modulesList.filter(m=>{
                      const voorbeeldRechten = {
                        "Beheerder": modulesList.map(x=>x.id),
                        "Advocaat": ["dossiers","klanten","taken","documenten","berichten","financieel","rapportages"],
                        "Dossierbehandelaar": ["dossiers","klanten","taken","documenten","berichten"],
                        "Financieel Admin": ["financieel","rapportages","dossiers"],
                        "Paralegal": ["dossiers","klanten","taken","documenten"],
                        "Stagiair": ["dossiers","taken"],
                      };
                      return (voorbeeldRechten[r.naam]||[]).includes(m.id);
                    }).map(m=>(
                      <span key={m.id} style={{fontSize:10,background:"rgba(59,130,246,0.1)",color:"var(--accent)",padding:"2px 7px",borderRadius:10}}>{m.icon} {m.label}</span>
                    ))}
                  </div>
                </div>
                <button className="btn btn-ghost" style={{fontSize:11,padding:"4px 8px",flexShrink:0}} onClick={()=>setShowRolModal(r)}>✏ Bewerk</button>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Gebruikers per rol</div></div>
            {rollenConfig.map(r=>{
              const count = gebruikers.filter(u=>u.rol===r.naam).length;
              return (
                <div key={r.naam} style={{marginBottom:14}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}>
                    <span className={`badge ${r.kleur}`}>{r.naam}</span>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",color:"var(--text2)",fontSize:12}}>{count} gebruiker{count!==1?"s":""}</span>
                  </div>
                  <div className="progress-bar"><div style={{height:"100%",borderRadius:3,background:"var(--accent)",width:`${(count/gebruikers.length)*100}%`}}/></div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── WORKFLOWS ── */}
      {tab==="workflows" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:20}}>
            <button className="btn btn-primary">+ Nieuwe workflow</button>
            <button className="btn btn-ghost">📋 Templates</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {workflows.map(wf=>(
              <div key={wf.id} className="card">
                <div style={{display:"flex",alignItems:"flex-start",gap:16}}>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <div style={{fontWeight:700,fontSize:15}}>{wf.naam}</div>
                      <span className={`badge ${wf.actief?"badge-green":"badge-gray"}`}>{wf.actief?"Actief":"Inactief"}</span>
                      <span className="badge badge-blue" style={{fontSize:10}}>{wf.categorie}</span>
                    </div>
                    <div style={{fontSize:12,color:"var(--text2)",marginBottom:14}}>
                      ⚡ Trigger: <strong style={{color:"var(--text)"}}>{wf.triggerEvent}</strong>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:0,flexWrap:"wrap"}}>
                      {wf.stappen.map((s,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"center",gap:0}}>
                          <div style={{
                            background: wf.actief?"rgba(59,130,246,0.1)":"var(--surface2)",
                            border:`1px solid ${wf.actief?"var(--accent)":"var(--border)"}`,
                            borderRadius:8,padding:"6px 12px",fontSize:12,
                            color:wf.actief?"var(--text)":"var(--text3)",
                            whiteSpace:"nowrap"
                          }}>
                            <span style={{fontSize:10,color:"var(--text3)",marginRight:5,fontFamily:"'JetBrains Mono',monospace"}}>{i+1}.</span>
                            {s}
                          </div>
                          {i < wf.stappen.length-1 && <span style={{color:"var(--text3)",fontSize:16,padding:"0 4px"}}>→</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:8,flexShrink:0}}>
                    <button className="btn btn-ghost" style={{fontSize:12}}>✏ Bewerk</button>
                    <button className={`btn ${wf.actief?"btn-ghost":"btn-primary"}`} style={{fontSize:12}}
                      onClick={()=>toggleWorkflow(wf.id)}>
                      {wf.actief?"⏸ Pauzeer":"▶ Activeer"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── MANAGEMENT INFO ── */}
      {tab==="management" && (
        <div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginBottom:24}}>
            {mgmtKPIs.map(k=>(
              <div key={k.label} className="stat-card blue">
                <div className="stat-icon">{k.icon}</div>
                <div className="stat-value" style={{fontSize:22}}>{k.value}</div>
                <div className="stat-label">{k.label}</div>
                <div style={{fontSize:11,marginTop:6,color:k.positief?"var(--success)":"var(--danger)"}}>
                  {k.positief?"↗":"↘"} {k.change} t.o.v. vorige periode
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{marginBottom:20}}>
            <div className="card">
              <div className="card-header"><div className="card-title">Productiviteit per medewerker</div></div>
              {gebruikers.filter(u=>u.status==="Actief").map(u=>{
                const score = Math.floor(Math.random()*40)+60;
                return (
                  <div key={u.id} style={{marginBottom:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5,alignItems:"center"}}>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <div className="avatar" style={{width:24,height:24,fontSize:10}}>{u.avatar}</div>
                        <span>{u.naam}</span>
                      </div>
                      <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text2)"}}>{score}%</span>
                    </div>
                    <div className="progress-bar"><div style={{height:"100%",borderRadius:3,background:score>80?"var(--success)":score>60?"var(--warning)":"var(--danger)",width:`${score}%`}}/></div>
                  </div>
                );
              })}
            </div>

            <div className="card">
              <div className="card-header"><div className="card-title">Dossiers per status</div></div>
              {[
                {label:"Actief",           count:22, kleur:"var(--success)"},
                {label:"In behandeling",   count:12, kleur:"var(--warning)"},
                {label:"Wacht op reactie", count:8,  kleur:"var(--accent)"},
                {label:"Nieuw",            count:5,  kleur:"var(--accent2)"},
              ].map(r=>(
                <div key={r.label} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5}}>
                    <span>{r.label}</span><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text2)"}}>{r.count}</span>
                  </div>
                  <div className="progress-bar"><div style={{height:"100%",borderRadius:3,background:r.kleur,width:`${(r.count/47)*100}%`}}/></div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title">Omzet per maand 2024</div>
              <button className="btn btn-ghost" style={{fontSize:12}}>⬇ Exporteer</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
              {[{m:"Jan",v:38400},{m:"Feb",v:42100},{m:"Mrt",v:51800},{m:"Apr",v:0},{m:"Mei",v:0},{m:"Jun",v:0}].map(({m,v})=>(
                <div key={m} style={{textAlign:"center"}}>
                  <div style={{height:80,display:"flex",alignItems:"flex-end",justifyContent:"center",marginBottom:6}}>
                    <div style={{width:36,background:v?`linear-gradient(180deg,var(--accent),rgba(59,130,246,0.2))`:"var(--surface2)",
                      borderRadius:"4px 4px 0 0",height:v?`${(v/55000)*100}%`:"20%",transition:"height 0.3s",
                      border:v?"none":"1px dashed var(--border)"}}/>
                  </div>
                  <div style={{fontSize:11,color:"var(--text3)",fontFamily:"'JetBrains Mono',monospace"}}>{m}</div>
                  {v>0&&<div style={{fontSize:11,color:"var(--text2)",marginTop:2}}>€{(v/1000).toFixed(0)}K</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── KANTOORINSTELLINGEN ── */}
      {tab==="kantoor" && (
        <div className="grid-2">
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div className="card">
              <div className="card-header"><div className="card-title">🏢 Kantoorgegevens</div></div>
              <div className="form-group"><label className="form-label">Kantoornaam</label>
                <input className="form-input" value={kantoorNaam} onChange={e=>setKantoorNaam(e.target.value)}/>
              </div>
              <div className="form-group"><label className="form-label">E-mailadres</label>
                <input className="form-input" value={kantoorEmail} onChange={e=>setKantoorEmail(e.target.value)}/>
              </div>
              <div className="form-group"><label className="form-label">Telefoonnummer</label>
                <input className="form-input" value={kantoorTel} onChange={e=>setKantoorTel(e.target.value)}/>
              </div>
              <div className="form-group"><label className="form-label">Adres</label>
                <input className="form-input" defaultValue="Herengracht 182, 1016 BP Amsterdam"/></div>
              <div className="form-group"><label className="form-label">KvK-nummer</label>
                <input className="form-input" defaultValue="12345678"/></div>
              <div className="form-group"><label className="form-label">BTW-nummer</label>
                <input className="form-input" defaultValue="NL123456789B01"/></div>
              <div className="form-group"><label className="form-label">IBAN</label>
                <input className="form-input" defaultValue="NL91 ABNA 0417 1643 00"/></div>
              <button className="btn btn-primary" onClick={saveKantoor}>
                {savedNotif ? "✓ Opgeslagen!" : "💾 Opslaan"}
              </button>
            </div>

            <div className="card">
              <div className="card-header"><div className="card-title">📧 E-mailinstellingen</div></div>
              <div className="form-group"><label className="form-label">SMTP server</label><input className="form-input" defaultValue="smtp.claym.io"/></div>
              <div className="form-group"><label className="form-label">SMTP poort</label><input className="form-input" defaultValue="587"/></div>
              <div className="form-group"><label className="form-label">Afzendernaam</label><input className="form-input" defaultValue="Claym"/></div>
              <div className="form-group"><label className="form-label">Handtekening</label>
                <textarea className="form-input" rows={3} defaultValue="Met vriendelijke groet,\nClaym\nT: 020-1234567 | E: info@claym.io"/>
              </div>
              <button className="btn btn-ghost">🔗 Verbinding testen</button>
            </div>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div className="card">
              <div className="card-header"><div className="card-title">🔔 Notificatie-instellingen</div></div>
              {[
                ["Nieuwe dossiers",           true],
                ["Vervallen facturen",        true],
                ["Nieuwe berichten",          true],
                ["Taak herinneringen",        true],
                ["Workflow voltooiing",       false],
                ["Wekelijks rapportage",      true],
                ["Systeemmeldingen",          false],
              ].map(([label, def])=>{
                const [aan, setAan] = useState(def);
                return (
                  <div key={label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid rgba(42,47,66,0.4)"}}>
                    <span style={{fontSize:13}}>{label}</span>
                    <div onClick={()=>setAan(a=>!a)} style={{
                      width:40,height:22,borderRadius:11,cursor:"pointer",transition:"background 0.2s",
                      background:aan?"var(--accent)":"var(--border)",position:"relative"
                    }}>
                      <div style={{
                        position:"absolute",top:3,left:aan?19:3,width:16,height:16,borderRadius:"50%",
                        background:"white",transition:"left 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.3)"
                      }}/>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="card">
              <div className="card-header"><div className="card-title">💰 Factuurinstellingen</div></div>
              <div className="form-group"><label className="form-label">Standaard BTW</label>
                <select className="form-input"><option>21%</option><option>9%</option><option>0%</option></select>
              </div>
              <div className="form-group"><label className="form-label">Betalingstermijn (dagen)</label>
                <input className="form-input" type="number" defaultValue="14"/>
              </div>
              <div className="form-group"><label className="form-label">Factuurnummer prefix</label>
                <input className="form-input" defaultValue="F-2024-"/>
              </div>
              <div className="form-group"><label className="form-label">Factuurvoettekst</label>
                <textarea className="form-input" rows={2} defaultValue="Betaling onder vermelding van factuurnummer. Bij niet tijdige betaling is wettelijke rente verschuldigd."/>
              </div>
              <button className="btn btn-primary" onClick={saveKantoor}>💾 Opslaan</button>
            </div>
          </div>
        </div>
      )}

      {/* ── AUDIT LOG ── */}
      {tab==="audit" && (
        <div>
          <div style={{display:"flex",gap:10,marginBottom:20,alignItems:"center"}}>
            <select className="form-input" style={{width:160,padding:"7px 10px"}}>
              <option>Alle types</option><option>Aanmaken</option><option>Financieel</option><option>Beheer</option><option>E-mail</option>
            </select>
            <select className="form-input" style={{width:160,padding:"7px 10px"}}>
              <option>Alle gebruikers</option>
              {gebruikers.map(u=><option key={u.id}>{u.naam}</option>)}
            </select>
            <button className="btn btn-ghost">⬇ Exporteer log</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Tijdstip</th><th>Gebruiker</th><th>Actie</th><th>Type</th></tr></thead>
                <tbody>
                  {auditLog.map((a,i)=>(
                    <tr key={i}>
                      <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:"var(--text3)"}}>{a.tijd}</td>
                      <td>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <div className="avatar" style={{width:24,height:24,fontSize:10,background:"var(--surface2)",border:"1px solid var(--border)",color:"var(--text2)"}}>
                            {a.user.split(" ").map(n=>n[0]).join("").slice(0,2)}
                          </div>
                          <span style={{fontSize:13}}>{a.user}</span>
                        </div>
                      </td>
                      <td style={{fontSize:13}}>{a.actie}</td>
                      <td>
                        <span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:auditKleur[a.type],marginRight:6}}/>
                        <span style={{fontSize:12,color:"var(--text2)",textTransform:"capitalize"}}>{a.type}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      {showNieuweUser && (
        <div className="modal-overlay" onClick={()=>setShowNieuweUser(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-title">👤 Nieuwe gebruiker toevoegen</div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Voornaam + tussenvoegsel</label><input className="form-input" placeholder="Jan"/></div>
              <div className="form-group"><label className="form-label">Achternaam</label><input className="form-input" placeholder="de Vries"/></div>
            </div>
            <div className="form-group"><label className="form-label">E-mailadres (login)</label><input className="form-input" type="email" placeholder="j.devries@claym.io"/></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Rol</label>
                <select className="form-input">{rollenConfig.map(r=><option key={r.naam}>{r.naam}</option>)}</select>
              </div>
              <div className="form-group"><label className="form-label">Afdeling</label>
                <select className="form-input"><option>Letselschade</option><option>Administratie</option><option>Financiën</option><option>IT</option></select>
              </div>
            </div>
            <div className="form-group"><label className="form-label">Tijdelijk wachtwoord</label>
              <input className="form-input" type="password" defaultValue="Tijdelijk@2024"/>
            </div>
            <div style={{background:"rgba(59,130,246,0.08)",border:"1px solid rgba(59,130,246,0.2)",borderRadius:8,padding:"10px 14px",fontSize:12,color:"var(--text2)"}}>
              ℹ️ De gebruiker ontvangt een uitnodigingsmail met instructies om het wachtwoord in te stellen.
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setShowNieuweUser(false)}>Annuleren</button>
              <button className="btn btn-primary" onClick={()=>setShowNieuweUser(false)}>✉️ Uitnodiging versturen</button>
            </div>
          </div>
        </div>
      )}

      {showRolModal && (
        <div className="modal-overlay" onClick={()=>setShowRolModal(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div className="modal-title">✏️ Rol bewerken — {showRolModal.naam}</div>
            <div className="form-group"><label className="form-label">Rolnaam</label><input className="form-input" defaultValue={showRolModal.naam}/></div>
            <div className="form-group"><label className="form-label">Beschrijving</label><textarea className="form-input" rows={2} defaultValue={showRolModal.beschrijving}/></div>
            <div className="form-group"><label className="form-label">Module-toegang</label>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:8}}>
                {modulesList.map(m=>(
                  <label key={m.id} style={{display:"flex",alignItems:"center",gap:8,fontSize:13,cursor:"pointer",padding:"6px",borderRadius:6,background:"var(--surface2)"}}>
                    <input type="checkbox" defaultChecked style={{accentColor:"var(--accent)"}}/>
                    {m.icon} {m.label}
                  </label>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={()=>setShowRolModal(null)}>Annuleren</button>
              <button className="btn btn-primary" onClick={()=>setShowRolModal(null)}>💾 Opslaan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── AI ASSISTENT ──────────────────────────────────────────────
const AI_QUICK_ACTIONS = [
  { label: "✍️ Concept brief", prompt: "Schrijf een professionele brief aan de verzekeraar voor dossier D-2401 (Jan de Vries, verkeersongeval, schade €28.500) om het aanbod van €24.000 af te wijzen en een tegenvoorstel van €28.500 te doen." },
  { label: "📋 Dossier samenvatting", prompt: "Maak een beknopte professionele samenvatting van dossier D-2403 (Pieter Smit, medische fout, UMC Utrecht, schade €67.000, zitting 22 april). Inclusief status, openstaande acties en advies." },
  { label: "💰 Schadeberekening", prompt: "Help mij een schadeberekening opstellen voor een verkeersongeval slachtoffer: 38 jaar oud, bruto jaarsalaris €52.000, 40% arbeidsongeschikt, herstelperiode 18 maanden, smartengeld categorie zwaar letsel. Geef een gedetailleerde berekening." },
  { label: "📧 Herinnering email", prompt: "Schrijf een formele maar vriendelijke 2e betalingsherinnering voor factuur F-2024-002 aan Maria Janssen, openstaand bedrag €2.904, 5 dagen te laat." },
  { label: "⚖️ Juridisch advies", prompt: "Geef een juridisch advies over de haalbaarheid van een letselschadeclaim bij een arbeidsongeval waarbij de werkgever geen veiligheidsbril verstrekte, wat leidde tot oogletsel bij een 45-jarige medewerker." },
  { label: "📊 Rapportage kwartaal", prompt: "Genereer een professionele kwartaalrapportage Q1 2024 voor Claym op basis van: 47 actieve dossiers, 6 nieuwe dossiers, €2.4M totale schadewaarde, 87% succesratio, gem. doorlooptijd 4.2 maanden." },
];

const SYSTEEM_PROMPT = `Je bent een gespecialiseerde AI-assistent voor Claym, een letselschade advocatenkantoor. 
Je helpt juridische professionals met:
- Het opstellen van professionele brieven, e-mails en juridische documenten in het Nederlands
- Schadeberekeningen en financiële analyses voor letselschadeclaims
- Dossiersamenvattingen en statusupdates
- Juridisch advies rondom letselschadezaken
- Debiteurenbeheer teksten en herinneringen
- Rapportages en analyses

Schrijf altijd in formeel, professioneel Nederlands. Gebruik de juiste juridische terminologie. 
Wees concreet en praktisch. Structureer je antwoorden overzichtelijk met kopjes waar relevant.
Bij brieven en e-mails: geef de volledige tekst inclusief aanhef en afsluiting.`;

function AIAssistent({ activePage }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", content: "Goedemiddag! Ik ben uw AI-assistent voor Claym. Ik kan concepten schrijven, dossiers analyseren, schadeberekeningen maken en juridisch advies geven. Waarmee kan ik u helpen?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const apiMessages = newMessages
        .filter(m => m.role !== "ai" || newMessages.indexOf(m) > 0)
        .map(m => ({ role: m.role === "ai" ? "assistant" : "user", content: m.content }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEEM_PROMPT,
          messages: apiMessages,
        }),
      });

      const data = await res.json();
      const reply = data.content?.find(b => b.type === "text")?.text || "Er is een fout opgetreden.";
      setMessages(prev => [...prev, { role: "ai", content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "ai", content: "⚠️ Verbindingsfout. Controleer uw verbinding en probeer opnieuw." }]);
    }
    setLoading(false);
  };

  const copyText = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopied(idx);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const formatMessage = (text) => {
    // Split on code blocks
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith("```")) {
        const code = part.replace(/```\w*\n?/, "").replace(/```$/, "");
        return <pre key={i}>{code}</pre>;
      }
      // Bold **text**
      const lines = part.split("\n").map((line, j) => {
        const bolded = line.split(/\*\*(.*?)\*\*/g).map((seg, k) =>
          k % 2 === 1 ? <strong key={k}>{seg}</strong> : seg
        );
        return <span key={j}>{bolded}{j < part.split("\n").length - 1 && <br/>}</span>;
      });
      return <span key={i}>{lines}</span>;
    });
  };

  return (
    <>
      {open && (
        <div className="ai-panel">
          <div className="ai-panel-header">
            <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#6366f1,#3b82f6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>✦</div>
            <div>
              <div className="ai-panel-title">Claym AI Assistent</div>
              <div className="ai-panel-sub">Claude · Claim Management AI</div>
            </div>
            <div style={{display:"flex",gap:6,marginLeft:"auto"}}>
              <button className="btn btn-ghost" style={{padding:"4px 8px",fontSize:11}} onClick={()=>setMessages([{role:"ai",content:"Hoe kan ik u helpen?"}])}>↺ Reset</button>
            </div>
          </div>

          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.role}`}>
                <div className={`ai-msg-avatar ${m.role === "ai" ? "ai-side" : "user-side"}`}>
                  {m.role === "ai" ? "✦" : "👤"}
                </div>
                <div className="ai-msg-bubble">
                  {formatMessage(m.content)}
                  {m.role === "ai" && i > 0 && (
                    <button className="ai-apply-btn" onClick={() => copyText(m.content, i)}>
                      {copied === i ? "✓ Gekopieerd!" : "📋 Kopieer tekst"}
                    </button>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="ai-msg ai">
                <div className="ai-msg-avatar ai-side">✦</div>
                <div className="ai-msg-bubble">
                  <div className="ai-typing"><span/><span/><span/></div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="ai-action-bar">
            {AI_QUICK_ACTIONS.map(a => (
              <button key={a.label} className="ai-chip" onClick={() => sendMessage(a.prompt)}>{a.label}</button>
            ))}
          </div>

          <div className="ai-input-row">
            <textarea
              className="ai-input"
              rows={2}
              placeholder="Stel een vraag of vraag een concept aan..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button className="ai-send" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
              ✈
            </button>
          </div>
        </div>
      )}

      <button className={`ai-fab ${open ? "open" : ""}`} onClick={() => setOpen(o => !o)}>
        {open ? "✕" : "✦"}
      </button>
    </>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────
const navItems = [
  { id: "dashboard", icon: "⊞", label: "Dashboard" },
  { id: "dossiers", icon: "📁", label: "Dossiers", badge: "6" },
  { id: "klanten", icon: "👥", label: "Klanten", badge: "5" },
  { id: "taken", icon: "✅", label: "Taken", badge: "4", badgeCls: "warn" },
  { id: "documenten", icon: "📄", label: "Documenten" },
  { id: "berichten", icon: "✉️", label: "E-mail", badge: "2" },
  { id: "financieel", icon: "💶", label: "Financieel", badge: "3", badgeCls: "warn" },
  { id: "tijdregistratie", icon: "⏱", label: "Tijdregistratie", badge: "!", badgeCls: "warn" },
  { id: "rapportages", icon: "📊", label: "Rapportages" },
  { id: "__sep__", icon: "", label: "───────────", disabled: true },
  { id: "beheer", icon: "⚙️", label: "Kantoorinstellingen" },
];

const pageTitles = {
  dashboard: "Dashboard",
  dossiers: "Dossiers",
  klanten: "Klanten & Contacten",
  taken: "Taken & Planning",
  documenten: "Documenten",
  berichten: "E-mailportaal",
  financieel: "Financiële Administratie",
  tijdregistratie: "Tijdregistratie & Facturering",
  rapportages: "Rapportages",
  beheer: "Kantoorinstellingen",
};

function ClaymPortaal() {
  const [activePage, setActivePage] = useState("dashboard");
  const [modal, setModal] = useState(null);

  return (
    <>
      <style>{style}</style>
      <div className="crm-root">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-icon" style={{background:"linear-gradient(135deg,#6366f1,#3b82f6)",fontSize:15,fontWeight:800,letterSpacing:"-1px",fontFamily:"Sora,sans-serif",color:"white"}}>Cl</div>
            <div>
              <div className="logo-text">Claym</div>
              <div className="logo-sub">Claim Management</div>
            </div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section-label">Navigatie</div>
            {navItems.map(n => n.id === "__sep__"
              ? <div key="sep" style={{margin:"8px 20px",borderTop:"1px solid var(--border)"}}/>
              : (
              <div key={n.id} className={`nav-item ${activePage===n.id ? "active" : ""}`} onClick={() => !n.disabled && setActivePage(n.id)}>
                <span className="nav-icon">{n.icon}</span>
                <span className="nav-label">{n.label}</span>
                {n.badge && <span className={`nav-badge ${n.badgeCls||""}`}>{n.badge}</span>}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="avatar">MV</div>
            <div className="user-info">
              <div className="user-name">M. van Dijk</div>
              <div className="user-role">Dossierbehandelaar</div>
            </div>
          </div>
        </aside>

        <div className="main">
          <header className="topbar">
            <div className="topbar-title">{pageTitles[activePage]}</div>
            <input className="topbar-search" placeholder="Zoek..." />
            <button className="btn btn-ghost">🔔</button>
            <button className="btn btn-ghost">⚙</button>
          </header>
          <main className="content">
            {activePage === "dashboard" && <Dashboard />}
            {activePage === "dossiers" && <Dossiers onNew={() => setModal("dossier")} />}
            {activePage === "klanten" && <Klanten onNew={() => setModal("klant")} />}
            {activePage === "taken" && <Taken />}
            {activePage === "documenten" && <Documenten />}
            {activePage === "berichten" && <Berichten />}
            {activePage === "financieel" && <Financieel />}
            {activePage === "tijdregistratie" && <Tijdregistratie />}
            {activePage === "rapportages" && <Rapportages />}
            {activePage === "beheer" && <Beheer />}
          </main>
        </div>

        {modal === "dossier" && <NieuwDossierModal onClose={() => setModal(null)} />}
        {modal === "klant" && <NieuweKlantModal onClose={() => setModal(null)} />}
        <AIAssistent activePage={activePage} />
      </div>
    </>
  );
}
