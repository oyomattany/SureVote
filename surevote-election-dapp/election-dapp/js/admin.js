
import { appendBlock } from './blockchain.js';

const APPS_KEY = "surevote_contest_apps_v1";
const ELEC_KEY = "surevote_election_on_v1";
function getApps(){ try{ return JSON.parse(localStorage.getItem(APPS_KEY) || "[]"); }catch(e){ return []; } }
function setApps(a){ localStorage.setItem(APPS_KEY, JSON.stringify(a)); }
function isOn(){ return localStorage.getItem(ELEC_KEY) === "1"; }
function setOn(v){ localStorage.setItem(ELEC_KEY, v ? "1":"0"); }

const table = document.getElementById("appsTable").querySelector("tbody");
const status = document.getElementById("electionStatus");

function renderApps(){
  const apps = getApps();
  table.innerHTML = "";
  apps.forEach((a, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${a.name}</td><td>${a.nin}</td><td>${a.manifesto}</td>
      <td><span class="tag ${a.status==='approved'?'success':(a.status==='pending'?'warn':'')}">${a.status}</span></td>
      <td>
        <button class="btn small" data-idx="${idx}" data-act="approve">Approve</button>
        <button class="btn small" data-idx="${idx}" data-act="reject">Reject</button>
      </td>`;
    table.appendChild(tr);
  });
}

document.getElementById("toggleElection").addEventListener("click", async () => {
  const newState = !isOn();
  setOn(newState);
  status.textContent = newState ? "running" : "stopped";
  status.className = "tag " + (newState ? "success":"");
  await appendBlock(newState ? "election_started" : "election_stopped", {});
});

table.addEventListener("click", async (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const idx = +btn.dataset.idx;
  const act = btn.dataset.act;
  const apps = getApps();
  if (!apps[idx]) return;
  apps[idx].status = act === "approve" ? "approved" : "rejected";
  setApps(apps);
  await appendBlock("application_" + apps[idx].status, { nin: apps[idx].nin });
  renderApps();
});

// init
status.textContent = isOn() ? "running" : "stopped";
status.className = "tag " + (isOn() ? "success" : "");
renderApps();
