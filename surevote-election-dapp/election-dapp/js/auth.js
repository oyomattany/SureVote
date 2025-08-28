
// Supabase Auth + role-based routing
// Replace with your project details
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

// If supabase-js isn't loaded externally, this MVP will simulate auth using localStorage.
// You can include Supabase by adding: <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
const SIM_KEY = "surevote_demo_users_v1";
const SESSION_KEY = "surevote_session_v1";

function simLoad(){ try{ return JSON.parse(localStorage.getItem(SIM_KEY) || "{}"); }catch(e){return {};} }
function simSave(db){ localStorage.setItem(SIM_KEY, JSON.stringify(db)); }
function setSession(s){ localStorage.setItem(SESSION_KEY, JSON.stringify(s)); }
function getSession(){ try{ return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch(e){ return null; } }
function clearSession(){ localStorage.removeItem(SESSION_KEY); }

function qs(id){ return document.getElementById(id); }

// Index page handlers
if (document.getElementById("loginBtn")){
  const regCard = document.getElementById("registerCard");
  const openRegister = document.getElementById("openRegister");
  const closeRegister = document.getElementById("closeRegister");
  const registerBtn = document.getElementById("registerBtn");

  openRegister?.addEventListener("click", (e)=>{ e.preventDefault(); regCard.style.display="block"; window.scrollTo({top:9999, behavior:"smooth"}); });
  closeRegister?.addEventListener("click", ()=>{ regCard.style.display="none"; });

  // Register (sim)
  registerBtn?.addEventListener("click", async () => {
    const db = simLoad();
    const email = qs("regEmail").value.trim();
    const nin = qs("regNIN").value.trim();
    const full = qs("regFullname").value.trim();
    const role = qs("regRole").value;
    const pass = qs("regPassword").value;
    if(!email || !nin || !pass){ alert("Fill all fields"); return; }
    if(db[nin]){ alert("NIN already registered"); return; }
    db[nin] = { email, full, role, pass, voted:false };
    simSave(db);
    alert("Account created! You can log in now.");
    regCard.style.display="none";
  });

  // Login (sim)
  document.getElementById("loginBtn").addEventListener("click", async () => {
    const nin = qs("nin").value.trim();
    const pass = qs("password").value;
    const db = simLoad();
    const user = db[nin];
    if(!user || user.pass !== pass){ alert("Invalid credentials"); return; }
    const session = { nin, role:user.role, full:user.full || user.email };
    setSession(session);
    if (user.role === "voter") location.href = "voter.html";
    else if (user.role === "contestant") location.href = "contestant.html";
    else location.href = "admin.html";
  });

  // Forgot (sim)
  document.getElementById("forgotLink").addEventListener("click", (e)=>{
    e.preventDefault();
    alert("For the MVP demo, use the Register flow or your known password.");
  });
}

// Navbar utilities
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn){
  logoutBtn.addEventListener("click", ()=>{ clearSession(); location.href="index.html"; });
  const s = getSession();
  const welcome = document.getElementById("welcomeText");
  if (s && welcome){ welcome.textContent = `Welcome, ${s.full || s.nin}`; }
  if (!s){ /* allow public results page without session */ 
    if (!location.pathname.endsWith("results.html")) location.href="index.html";
  }
}
