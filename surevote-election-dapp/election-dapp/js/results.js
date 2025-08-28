
import { getChain } from './blockchain.js';

function tally(){
  // Count votes from the chain (source of truth)
  const chain = getChain();
  const voteEvents = chain.filter(b => b.eventType === "vote_cast");
  const counts = { A:0, B:0, C:0 };
  voteEvents.forEach(v => { if(counts[v.payload.candidate] !== undefined) counts[v.payload.candidate]++; });
  const registered = Object.keys(JSON.parse(localStorage.getItem("surevote_demo_users_v1") || "{}"))
    .filter(nin => JSON.parse(localStorage.getItem("surevote_demo_users_v1"))[nin].role === "voter").length || 1;
  const turnout = Math.round((voteEvents.length / registered) * 100);

  document.getElementById("votesA").textContent = counts.A;
  document.getElementById("votesB").textContent = counts.B;
  document.getElementById("votesC").textContent = counts.C;
  document.getElementById("totalVotes").textContent = voteEvents.length;
  document.getElementById("turnout").textContent = turnout + "%";
}
tally();
