
// Simple append-only blockchain log (MVP). Uses SubtleCrypto for SHA-256 and localStorage for persistence.
const CHAIN_KEY = "surevote_chain_v1";

function getNowISO(){ return new Date().toISOString(); }

async function sha256Hex(str){
  const enc = new TextEncoder().encode(str);
  const buff = await crypto.subtle.digest("SHA-256", enc);
  return Array.from(new Uint8Array(buff)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function loadChain(){
  try{ return JSON.parse(localStorage.getItem(CHAIN_KEY) || "[]"); }
  catch(e){ return []; }
}

function saveChain(chain){ localStorage.setItem(CHAIN_KEY, JSON.stringify(chain)); }

export async function appendBlock(eventType, payload){
  const chain = loadChain();
  const prevHash = chain.length ? chain[chain.length-1].hash : "GENESIS";
  const index = chain.length;
  const body = { index, prevHash, eventType, payload, ts: getNowISO() };
  const hash = await sha256Hex(JSON.stringify(body));
  chain.push({ ...body, hash });
  saveChain(chain);
  return { ...body, hash };
}

export function getChain(){ return loadChain(); }
