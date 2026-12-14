import {signDoc,states,db} from './shared.js';import {onSnapshot} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
const box=document.getElementById('status'),head=document.getElementById('headline'),detail=document.getElementById('detail');let current={};
function render(){let expired=current.expiresAt&&Date.now()>current.expiresAt;let key=expired?'available':current.state;let s=states[key]||states.available;box.style.background=s[0];head.textContent=s[1];detail.textContent=expired?s[2]:(current.message||s[2]);}
onSnapshot(signDoc,s=>{current=s.exists()?s.data():{state:'available'};render();},e=>{head.textContent='STATUS UNAVAILABLE';detail.textContent='Connection issue';});setInterval(render,15000);
