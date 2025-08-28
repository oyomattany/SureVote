
import { appendBlock, getChain } from './blockchain.js';

const s = JSON.parse(localStorage.getItem("surevote_session_v1") || "null");
const users = JSON.parse(localStorage.getItem("surevote_demo_users_v1") || "{}");
const me = s ? users[s.nin] : null;

const already = document.getElementById("alreadyVoted");
const buttons = document.querySelectorAll(".vote-btn");

function refreshChainTable(){
  const tbody = document.querySelector("#chainTable tbody");
  tbody.innerHTML = "";
  getChain().forEach((b,i)=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${i}</td><td style="font-family:monospace; font-size:12px">${b.hash.slice(0,16)}…</td><td style="font-family:monospace; font-size:12px">${String(b.prevHash).slice(0,12)}…</td><td>${b.eventType}</td><td class="small">${b.ts}</td>`;
    tbody.appendChild(tr);
  });
}

if (me && me.voted){
  already.style.display = "block";
  buttons.forEach(b=> b.disabled = true);
}

buttons.forEach(btn => {
  btn.addEventListener("click", async () => {
    if (!confirm("Cast your vote? This action cannot be undone.")) return;
    const cid = btn.dataset.id;
    // Mark voted locally
    me.voted = true; me.vote = cid;
    users[s.nin] = me;
    localStorage.setItem("surevote_demo_users_v1", JSON.stringify(users));
    already.style.display = "block";
    buttons.forEach(b=> b.disabled = true);

    await appendBlock("vote_cast", { voter: s.nin, candidate: cid });
    refreshChainTable();
  });
});

refreshChainTable();
