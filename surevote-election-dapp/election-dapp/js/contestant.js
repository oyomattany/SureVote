
import { appendBlock } from './blockchain.js';

const SESSION_KEY = "surevote_session_v1";
const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");

const APPS_KEY = "surevote_contest_apps_v1";
function getApps(){ try{ return JSON.parse(localStorage.getItem(APPS_KEY) || "[]"); }catch(e){ return []; } }
function setApps(a){ localStorage.setItem(APPS_KEY, JSON.stringify(a)); }

const statusTag = document.getElementById("applyStatus");
document.getElementById("applyBtn").addEventListener("click", async () => {
  const headline = document.getElementById("manifesto").value.trim();
  if (!headline){ alert("Please add your manifesto headline."); return; }
  const apps = getApps();
  const existing = apps.find(a => a.nin === s.nin);
  if (existing){ alert("You already applied. Current status: " + existing.status); return; }
  const rec = { nin: s.nin, name: s.full, manifesto: headline, status: "pending" };
  apps.push(rec); setApps(apps);
  statusTag.style.display = "inline-block";
  await appendBlock("contestant_apply", { nin:s.nin, manifesto: headline });
  alert("Application submitted!");
});
