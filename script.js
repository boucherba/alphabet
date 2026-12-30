"use strict";
const words = ["Arbre","Ballon","Chat","Dauphin","Éléphant","Fleur","Girafe","Hibou","Igloo","Jardin","Koala","Lion","Maison","Nuage","Oiseau","Papillon","Quatre","Renard","Soleil","Tortue","Usine","Vélo","Wagon","Xylophone","Yaourt","Zèbre"];
const colors = ["#e51f41","#c92830","#e17b14","#126cbc","#ae3b89","#b049b1","#e57918","#d87020","#b07a05","#5379d2","#168b70","#de4f60","#259e7d","#9958c9","#e5447e","#507cc5","#267fc1","#9e49b9","#e34f78","#5a9f48","#e57327","#db635d","#6c55c5","#7163bb","#b68d13","#df5f43"];
const keyColors = ["#eec041","#7190de","#8996dc","#4eb2d8","#db5a8b","#bb62c8","#ec9b4e","#ff9855","#ecc04e","#7190de","#4abb9b","#e66b78","#43bca1","#bc6bd4","#e46e9f","#759ed5","#61a8cd","#a77ad5","#ec7098","#84b66d","#ef9650","#f17671","#8d7ddb","#9381d9","#e8bc4e","#f98e70"];
const alphabet = words.map((word,i)=>({letter:String.fromCharCode(65+i),word,color:colors[i],i}));
const app=document.querySelector("#app");
const page=location.pathname.split("/").pop()||"index.html";
const isGallery=page==="lettres.html", isAbout=page==="a-propos.html";
let current=0;
function parseLetter(){const raw=location.hash.slice(1)||new URLSearchParams(location.search).get("lettre")||"A";const n=alphabet.findIndex(x=>x.letter===raw.toUpperCase());return n<0?0:n}
current=parseLetter();
const brand=document.querySelector("#brand-title");
brand.textContent="";
Array.from("Mon Abécédaire").forEach((letter,i)=>{const span=document.createElement("span");span.textContent=letter;span.style.color=["#bd2763","#e82b57","#e6472c","#a43c9f","#b947a8","#f59d0d","#f0b619","#16a06d","#0c72b5","#6939a1","#a13c99","#bf2773","#e95c2a"][i%13];brand.append(span)});
document.querySelector('[data-nav="'+(isGallery?"letters":isAbout?"about":"home")+'"]').setAttribute("aria-current","page");
function illustration(item){
 const rows=[0,217,444,653,856,1045,1247],r=Math.floor(item.i/5),height=rows[r+1]-rows[r],y=rows[r]/(1247-height)*100;
 return '<div class="illustration" role="img" aria-label="'+item.word+'" style="--x:'+((item.i%5)*25)+'%;--y:'+y+'%;--ys:'+(1247/height*100)+'%;--ratio:'+(1261/5)+' / '+height+'"></div>'
}
function link(item){return "lettre.html?lettre="+item.letter}
function card(item){return '<a class="card" href="'+link(item)+'" style="--active:'+item.color+'"><span class="card-letter">'+item.letter+' '+item.letter.toLowerCase()+'</span><span class="card-name">'+item.word+'</span>'+illustration(item)+'</a>'}
function renderGallery(){document.title="Les lettres — Mon Abécédaire";app.innerHTML='<section class="gallery"><h1 class="page-title">Toutes les lettres de A à Z</h1><div class="cards">'+alphabet.map(card).join("")+'</div></section>'}
function renderAbout(){document.title="À propos — Mon Abécédaire";app.innerHTML='<section class="about"><h1 class="page-title">À propos</h1><p>Mon Abécédaire aide les enfants à découvrir les 26 lettres de l’alphabet français, les majuscules, les minuscules et de nouveaux mots illustrés.</p><ul><li>Choisis une lettre ou utilise les flèches.</li><li>Appuie sur « Écouter » pour entendre la lettre et son mot.</li><li>Retrouve toutes les illustrations dans <a href="lettres.html">Les lettres</a>.</li></ul><p>Le site fonctionne sans compte. La lecture audio utilise la synthèse vocale de ton navigateur et dépend des voix disponibles sur ton appareil.</p><a href="index.html">Revenir à l’accueil</a></section>'}
function renderLesson(){
 const item=alphabet[current];
 document.title=item.letter+" comme "+item.word+" — Mon Abécédaire";
 const keys=alphabet.map((x,i)=>'<button type="button" class="letter-key" data-letter="'+i+'" style="--key:'+keyColors[i]+'" aria-label="Lettre '+x.letter+'" '+(i===current?'aria-current="true"':'')+'>'+x.letter+'</button>').join("");
 const previews=[1,2,3].map(offset=>alphabet[(current+offset)%26]);
 app.innerHTML='<div class="learning-layout"><aside class="alphabet-panel"><h2>Choisis une lettre</h2><div class="letter-grid">'+keys+'</div></aside><section class="lesson" aria-label="Lettre '+item.letter+'" style="--active:'+item.color+'"><div class="hero"><button class="arrow previous" id="prev" aria-label="Lettre précédente" '+(current===0?'disabled':'')+'>‹</button><div class="hero-inner"><div class="word-block"><h1 class="big-letter" style="margin:0"><span>'+item.letter+'</span><small>'+item.letter.toLowerCase()+'</small></h1><div class="comme">comme</div><div class="word">'+item.word+'</div></div>'+illustration(item)+'</div><button class="arrow next" id="next" aria-label="Lettre suivante" '+(current===25?'disabled':'')+'>›</button></div><div class="lesson-tools"><button class="audio-btn" id="listen" type="button"><span aria-hidden="true">🔊</span> Écouter</button><span class="counter">Lettre '+(current+1)+' sur 26</span></div><p class="status" id="status" role="status"></p></section></div><section class="preview"><div class="preview-header"><h2>Découvre les autres lettres</h2><a class="view-all" href="lettres.html">Voir de A à Z</a></div><div class="cards">'+previews.map(card).join("")+'</div></section>';
 app.querySelectorAll("[data-letter]").forEach(b=>b.addEventListener("click",()=>select(Number(b.dataset.letter),"letter")));
 app.querySelector("#prev").addEventListener("click",()=>select(current-1,"prev"));
 app.querySelector("#next").addEventListener("click",()=>select(current+1,"next"));
 app.querySelector("#listen").addEventListener("click",listen);
}
function select(i,focus){
 if(i<0||i>25||i===current)return;
 if("speechSynthesis" in window)window.speechSynthesis.cancel();
 current=i;if(location.protocol==="file:"){try{history.pushState(null,"","#"+alphabet[i].letter)}catch{location.hash=alphabet[i].letter}}else{history.pushState(null,"",link(alphabet[i]))}renderLesson();
 const target=focus==="letter"?app.querySelector('[data-letter="'+i+'"]'):app.querySelector("#"+focus);
 if(target&&!target.disabled)target.focus({preventScroll:true});else app.querySelector("#listen").focus({preventScroll:true});
}
function listen(){
 const status=document.querySelector("#status");
 if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance!=="function"){status.textContent="La lecture audio n’est pas disponible sur ce navigateur.";return}
 try{
 const synth=window.speechSynthesis;synth.cancel();
 const item=alphabet[current],utterance=new SpeechSynthesisUtterance(item.letter+" comme "+item.word+".");
 utterance.lang="fr-FR";utterance.rate=.78;
 const voice=synth.getVoices().find(v=>v.lang.toLowerCase()==="fr-fr")||synth.getVoices().find(v=>v.lang.toLowerCase().startsWith("fr"));
 if(voice)utterance.voice=voice;
 utterance.onstart=()=>{status.textContent="Écoute : "+item.letter+" comme "+item.word+"."};
 utterance.onend=()=>{status.textContent=""};
 utterance.onerror=e=>{if(e.error!=="canceled"&&e.error!=="interrupted")status.textContent="Audio indisponible : vérifie la voix française de ton appareil."};
 synth.speak(utterance);
 }catch(e){status.textContent="La lecture audio est indisponible."}
}
if(isGallery)renderGallery();else if(isAbout)renderAbout();else {
 renderLesson();
 window.addEventListener("popstate",()=>{if("speechSynthesis" in window)window.speechSynthesis.cancel();current=parseLetter();renderLesson()});
 document.addEventListener("keydown",event=>{if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();select(current+(event.key==="ArrowLeft"?-1:1),event.key==="ArrowLeft"?"prev":"next")}});
}
