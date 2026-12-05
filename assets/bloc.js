/* Motor comú dels blocs: generador d'exercicis i test tipus PAU.
   Cada bloc defineix window.BLOC = {titol, tipus:{clau:{nom,nivell,gen()}}, test:[[pregunta,[opcions],correcta]]} */
(function(){
'use strict';
function $(id){return document.getElementById(id)}
var U={
 rnd:function(a){return a[Math.floor(Math.random()*a.length)]},
 f4:function(x){if(!isFinite(x))return '—';if(Math.abs(x)<1e-12)return '0';var d=Math.max(0,3-Math.floor(Math.log10(Math.abs(x))));d=Math.min(d,7);var s=x.toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',').replace('-','−')},
 n:function(x){return String(x).replace('.',',')},
 R:function(v){return '<span class="res">'+v+'</span>'},
 // pas explicat: títol, per què, fórmula, substitució, resultat
 pas:function(t,why,f,sb,res){return '<div class="pas"><div class="pt">'+t+'</div>'+(why?'<div class="why">'+why+'</div>':'')+(f?'<div><span class="lb">Fórmula:</span> '+f+'</div>':'')+(sb?'<div><span class="lb">Substituïm:</span> '+sb+'</div>':'')+(res?'<div><span class="lb">Resultat:</span> <span class="res">'+res+'</span></div>':'')+'</div>'}
};
window.U=U;
var LV={b:['b','bàsic'],p:['p','nivell PAU'],s:['s','per sobre de PAU']},uid=0;
function card(t,ex,interactive){var id='g'+(++uid),lv=LV[t.nivell];
 var h='<div class="card"><h3 style="margin-top:0">'+ex.tit+' <span class="lvl '+lv[0]+'">'+lv[1]+'</span></h3><p>'+ex.enun+'</p><p style="margin:0 0 6px">Calcula:</p>';
 if(interactive){h+='<div class="tablewrap"><table class="ftab">';ex.ans.forEach(function(a,i){h+='<tr><td>'+a[0]+'</td><td><input class="inp'+(a[3]?' wide':'')+'" '+(a[3]?'autocapitalize="off" spellcheck="false"':'inputmode="decimal"')+' id="'+id+'_'+i+'" autocomplete="off"'+(a[3]&&a[3].bool?' placeholder="ex.: a\'·b + c"':'')+'> '+a[1]+'</td><td id="'+id+'_m'+i+'"></td></tr>'});h+='</table></div><button class="btn" data-chk="'+id+'">Comprova</button>'}
 else{h+='<ol class="ap" type="a">';ex.ans.forEach(function(a){h+='<li>'+a[0]+(a[1]?' ('+a[1]+')':'')+'</li>'});h+='</ol>'}
 h+='<details class="sol"><summary>Solució pas a pas</summary><div>'+ex.sol.join('')+'</div></details></div>';return {html:h,id:id}}
function check(id,ex){ex.ans.forEach(function(a,i){var raw=$(id+'_'+i).value,v=raw.replace(',','.').replace('−','-').trim(),m=$(id+'_m'+i);if(v===''){m.innerHTML='';return}
 if(a[3]==='txt'){var nz=function(z){return String(z).replace(/\s+/g,'').replace(/^0+(?=\d)/,'').toUpperCase()};m.innerHTML=nz(raw)===nz(a[2])?'<span class="ok">✔</span>':'<span class="bad">✘ revisa-ho</span>';return}
 if(a[3]&&a[3].bool){var L=window.LG;try{var f=L.parse(raw,a[3].bool),t=L.tt(f,a[3].bool.length);m.innerHTML=t.join('')===a[3].tt.join('')?'<span class="ok">✔ equivalent</span>':'<span class="bad">✘ no és equivalent</span>'}catch(e){m.innerHTML='<span class="bad">'+e.message+'</span>'}return}
 var x=parseFloat(v);
 m.innerHTML=(!isNaN(x)&&Math.abs(x-a[2])<=Math.max(Math.abs(a[2])*0.01,0.005))?'<span class="ok">✔</span>':'<span class="bad">✘ revisa-ho</span>'})}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
document.addEventListener('DOMContentLoaded',function(){
 var B=window.BLOC;if(!B)return;if(B.eso)LV={b:['b','bàsic'],p:['p','mitjà'],s:['s','repte']};var gb=$('genBtns'),go=$('genOut');
 if(gb){Object.keys(B.tipus).forEach(function(k){var b=document.createElement('button');b.className='btn';b.textContent=B.tipus[k].nom;
  b.onclick=function(){var t=B.tipus[k],ex=t.gen(),c=card(t,ex,true);go.innerHTML=c.html;go.querySelector('[data-chk]').onclick=function(){check(c.id,ex)};go.scrollIntoView({behavior:'smooth',block:'start'})};gb.appendChild(b)});
  $('btnFitxa').onclick=function(){var h='<div class="card"><h3 style="margin-top:0">Fitxa d\'exercicis · '+B.titol+'</h3><p style="margin:0">'+(B.capca||'Tecnologia i Enginyeria II · 2n BAT · INS Montserrat Roig')+'</p></div>';Object.keys(B.tipus).forEach(function(k){h+=card(B.tipus[k],B.tipus[k].gen(),false).html});$('fitxaOut').innerHTML=h};
  $('btnPrint').onclick=function(){$('fitxaOut').querySelectorAll('details').forEach(function(d){d.open=true});window.print()}}
 var cur=null;
 function pick8(bank){var key='tq_'+location.pathname,st;try{st=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){st=null}
 if(!st||!st.pool||st.n!==bank.length)st={n:bank.length,pool:[],last:[]};var idx=function(a){return a.filter(function(i){return i<bank.length})};st.pool=idx(st.pool);st.last=idx(st.last);
 var sel=[],fresh=function(i){return sel.indexOf(i)<0&&st.last.indexOf(i)<0};st.pool=st.pool.filter(fresh);
 var NQ=(window.BLOC&&window.BLOC.eso)?10:8;while(sel.length<NQ){var cand=st.pool.filter(fresh);if(!cand.length){var all=[];for(var i=0;i<bank.length;i++)if(fresh(i))all.push(i);if(!all.length){for(var k=0;k<bank.length;k++)if(sel.indexOf(k)<0)all.push(k)}if(!all.length)break;st.pool=shuffle(all);continue}
  var x=cand[0];st.pool.splice(st.pool.indexOf(x),1);sel.push(x)}
 st.last=sel;try{sessionStorage.setItem(key,JSON.stringify(st))}catch(e){}return sel.map(function(i){return bank[i]})}
 function newTest(){var qs=pick8(B.test).map(function(q){return typeof q==='function'?q():q}).map(function(q){return {q:q[0],o:shuffle(q[1].map(function(t,i){return {t:t,c:i===q[2]}}))}});cur=qs;
  var h='';qs.forEach(function(q,i){h+='<div class="q"><b>'+(i+1)+'.</b> '+q.q;q.o.forEach(function(o,j){h+='<label><input type="radio" name="tq'+i+'" value="'+j+'"> '+String.fromCharCode(97+j)+') '+o.t+'</label>'});h+='<div id="tf'+i+'"></div></div>'});
  h+='<button class="btn" id="btnCorr">Corregeix</button><div id="tRes" class="card" hidden></div>';$('testOut').innerHTML=h;$('btnCorr').onclick=corr}
function markQ(i,q,s){document.querySelectorAll('input[name=tq'+i+']').forEach(function(inp,j){var l=inp.parentNode,old=l.querySelector('.mk');if(old)old.remove();l.classList.remove('opt-ok','opt-bad');
 var t=null;if(q.o[j].c){l.classList.add('opt-ok');t=(s&&+s.value===j)?'✔':''}else if(s&&+s.value===j){l.classList.add('opt-bad');t='✘'}
 if(t){var m=document.createElement('span');m.className='mk';m.textContent=' '+t;l.appendChild(m)}})}
 function corr(){var count=0,c=0,w=0;cur.forEach(function(q,i){var s=document.querySelector('input[name=tq'+i+']:checked'),fb=$('tf'+i),right=q.o.findIndex(function(o){return o.c});markQ(i,q,s);
   var txt='Correcta: '+String.fromCharCode(97+right)+') '+q.o[right].t;if(!s){fb.innerHTML='<small style="color:var(--mute)">En blanc · la correcta és la marcada en verd</small>';return}
   count++;var counted=B.eso||count<=5,good=q.o[+s.value].c;if(counted){if(good)c++;else w++}
   fb.innerHTML=(good?'<span class="ok">✔ Correcta</span>':'<span class="bad">✘ Incorrecta</span> · <small>la correcta és la marcada en verd</small>')+(counted?'':' <small>(no compta: ja n\'havies contestat 5)</small>')});
  var r=$('tRes');r.hidden=false;if(B.eso){r.innerHTML='<b>Nota: '+U.f4(c*10/cur.length)+' / 10</b> · encerts: '+c+' de '+cur.length+(count<cur.length?' · en blanc: '+(cur.length-count):'');return}
  var nota=Math.max(0,c*0.5-w*0.16);
  r.innerHTML='<b>Puntuació: '+U.f4(nota)+' / 2,5 punts</b> · encerts comptats: '+c+' · errors comptats: '+w+(count>5?'<br><small>Has contestat '+count+' preguntes: a la PAU només es corregeixen les 5 primeres.</small>':'')+(count<5?'<br><small>Només has contestat '+count+' de les 5 que pots contestar.</small>':'')}
 if($('btnTest')){$('btnTest').onclick=newTest;newTest()}
});
})();
