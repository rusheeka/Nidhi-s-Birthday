
// script.js
// Map of pageId -> {hash, next}
const CLUES = {
  "clue1": { hash: "092c79e8f80e559e404bcf660c48f3522b67aba9ff1484b0367e1a4ddef7431d", next: "clue2.html" }, // echo
  "clue2": { hash: "d8198efa3604d164853468608c55efa148bc56e3564d5a30232bf98b8ab43aeb", next: "clue3.html" }, // clock
  "clue3": { hash: "0bb09d80600eec3eb9d7793a6f859bedde2a2d83899b70bd78e961ed674b32f4", next: "clue4.html" }, // shadow
  "clue4": { hash: "60be9861750facbfad8758254a2f76c0cfe78d54459a3bc187d49b1401fcd8e8", next: "final.html" }, // map
};

function normalize(s){
  return (s || "")
    .toLowerCase()
    .normalize('NFKC')
    .replace(/\s+/g,'') // remove all spaces
    .replace(/[\p{P}\p{S}]/gu,''); // strip punctuation/symbols
}

// SHA-256 hex using Web Crypto API
async function sha256Hex(str){
  const enc = new TextEncoder();
  const buf = await crypto.subtle.digest('SHA-256', enc.encode(str));
  const arr = Array.from(new Uint8Array(buf));
  return arr.map(b => b.toString(16).padStart(2,'0')).join('');
}

async function checkAnswer(pageId){
  const inputEl = document.querySelector('#answer');
  const msgEl = document.querySelector('#message');
  const btn = document.querySelector('#submitBtn');
  const val = normalize(inputEl.value);
  if(!val){ msgEl.textContent = "Type your guess ✍️"; return; }

  btn.disabled = true;
  msgEl.textContent = "Checking...";
  try{
    const hash = await sha256Hex(val);
    const expected = CLUES[pageId]?.hash;
    if(hash === expected){
      msgEl.textContent = "Yesss! That’s correct 🎉";
      setTimeout(() => window.location.href = CLUES[pageId].next, 600);
    }else{
      msgEl.textContent = "Close, but not quite. Try again 😉";
    }
  }catch(e){
    msgEl.textContent = "Oops, something went wrong. Try again.";
  }finally{
    btn.disabled = false;
  }
}

function wireEnterToSubmit(pageId){
  const inputEl = document.querySelector('#answer');
  if(!inputEl) return;
  inputEl.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
      checkAnswer(pageId);
    }
  });
}

window.addEventListener('DOMContentLoaded', ()=>{
  const host = document.body?.dataset?.page;
  wireEnterToSubmit(host);
});
