import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {getFirestore,doc,onSnapshot,setDoc} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';
import {firebaseConfig} from './config.js';
export const app=initializeApp(firebaseConfig);export const db=getFirestore(app);export const signDoc=doc(db,'signs','richard-office');
export const states={available:['#167348','AVAILABLE','Feel free to come in'],meeting:['#a32932','IN A MEETING','Please come back later'],focus:['#702d69','DO NOT DISTURB','Please send an email'],away:['#986000','AWAY','Back soon'],remote:['#175e88','WORKING REMOTELY','Available on Microsoft Teams'],out:['#46576b','OUT OF OFFICE','Please contact me by email']};
