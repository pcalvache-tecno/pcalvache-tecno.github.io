/* Corrent altern: generador d'exercicis i test tipus PAU */
(function(){
'use strict';
function $(id){return document.getElementById(id)}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function f4(x){if(!isFinite(x))return '—';if(x===0)return '0';var d=Math.max(0,3-Math.floor(Math.log10(Math.abs(x))));d=Math.min(d,6);var s=x.toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
function n(x){return String(x).replace('.',',')}
function R_(v){return '<span class="res">'+v+'</span>'}
var PI2=2*Math.PI,uid=0;
function deg(x){return x*180/Math.PI}

var TYPES={
 rl:{nom:'RL sèrie',nivell:'b',gen:function(){
   var U=rnd([100,120,230]),f=50,R=rnd([10,15,20,25,30,40,50]),Lm=rnd([50,80,100,150,200]),L=Lm/1000;
   var XL=PI2*f*L,Z=Math.hypot(R,XL),I=U/Z,c=R/Z,P=R*I*I,Q=XL*I*I,S=U*I;
   return {tit:'Circuit RL sèrie',enun:'Una resistència de <b>'+R+' Ω</b> en sèrie amb una bobina de <b>'+Lm+' mH</b> es connecta a <b>'+U+' V, '+f+' Hz</b>.',
    ans:[['X<sub>L</sub>','Ω',XL],['Z','Ω',Z],['I','A',I],['cos φ','',c],['P','W',P],['Q','var',Q],['S','VA',S]],
    sol:['X<sub>L</sub> = 2·π·f·L = 2·π·'+f+'·'+n(L)+' = '+R_(f4(XL)+' Ω'),'Z = √('+R+'² + '+f4(XL)+'²) = '+R_(f4(Z)+' Ω'),'I = U/Z = '+U+' / '+f4(Z)+' = '+R_(f4(I)+' A'),
     'cos φ = R/Z = '+R+' / '+f4(Z)+' = '+R_(f4(c))+' (inductiu, φ = '+f4(deg(Math.acos(c)))+'°)','P = R·I² = '+R_(f4(P)+' W')+' · Q = X<sub>L</sub>·I² = '+R_(f4(Q)+' var')+' · S = U·I = '+R_(f4(S)+' VA')]};
 }},
 rc:{nom:'RC sèrie',nivell:'b',gen:function(){
   var U=rnd([100,120,230]),f=50,R=rnd([20,30,40,50,80,100]),Cu=rnd([22,33,47,68,100]),C=Cu*1e-6;
   var XC=1/(PI2*f*C),Z=Math.hypot(R,XC),I=U/Z,c=R/Z,P=R*I*I,Q=XC*I*I;
   return {tit:'Circuit RC sèrie',enun:'Una resistència de <b>'+R+' Ω</b> en sèrie amb un condensador de <b>'+Cu+' µF</b> es connecta a <b>'+U+' V, '+f+' Hz</b>.',
    ans:[['X<sub>C</sub>','Ω',XC],['Z','Ω',Z],['I','A',I],['cos φ','',c],['U<sub>C</sub>','V',XC*I],['P','W',P],['Q','var',Q]],
    sol:['X<sub>C</sub> = 1/(2·π·f·C) = 1/(2·π·'+f+'·'+Cu+'·10⁻⁶) = '+R_(f4(XC)+' Ω'),'Z = √('+R+'² + '+f4(XC)+'²) = '+R_(f4(Z)+' Ω'),'I = '+U+' / '+f4(Z)+' = '+R_(f4(I)+' A'),
     'cos φ = '+R+' / '+f4(Z)+' = '+R_(f4(c))+' (capacitiu)','U<sub>C</sub> = X<sub>C</sub>·I = '+R_(f4(XC*I)+' V'),'P = R·I² = '+R_(f4(P)+' W')+' · Q = X<sub>C</sub>·I² = '+R_(f4(Q)+' var')]};
 }},
 rlc:{nom:'RLC sèrie i ressonància',nivell:'p',gen:function(){
   var U=rnd([50,100,120]),f=50,R=rnd([10,15,20,25,30]),Lm=rnd([100,150,200,250]),Cu=rnd([47,68,80,100,150]),L=Lm/1000,C=Cu*1e-6;
   var XL=PI2*f*L,XC=1/(PI2*f*C),Z=Math.hypot(R,XL-XC),I=U/Z,P=R*I*I,f0=1/(PI2*Math.sqrt(L*C));
   return {tit:'Circuit RLC sèrie',enun:'Un circuit sèrie amb R = <b>'+R+' Ω</b>, L = <b>'+Lm+' mH</b> i C = <b>'+Cu+' µF</b> s\'alimenta a <b>'+U+' V, '+f+' Hz</b>.',
    ans:[['X<sub>L</sub>','Ω',XL],['X<sub>C</sub>','Ω',XC],['Z','Ω',Z],['I','A',I],['P (wattímetre)','W',P],['f<sub>0</sub>','Hz',f0],['I en ressonància','A',U/R]],
    sol:['X<sub>L</sub> = 2·π·'+f+'·'+n(L)+' = '+R_(f4(XL)+' Ω')+' · X<sub>C</sub> = 1/(2·π·'+f+'·'+Cu+'·10⁻⁶) = '+R_(f4(XC)+' Ω'),
     'Z = √('+R+'² + ('+f4(XL)+' − '+f4(XC)+')²) = '+R_(f4(Z)+' Ω')+' → '+(XL>XC?'inductiu':'capacitiu'),'I = '+U+' / '+f4(Z)+' = '+R_(f4(I)+' A')+' · P = R·I² = '+R_(f4(P)+' W'),
     'f<sub>0</sub> = 1/(2·π·√('+n(L)+'·'+Cu+'·10⁻⁶)) = '+R_(f4(f0)+' Hz'),'En ressonància Z = R: I = '+U+' / '+R+' = '+R_(f4(U/R)+' A')]};
 }},
 par:{nom:'Paral·lel R, L i C',nivell:'p',gen:function(){
   var U=rnd([100,120,230]),f=50,R=rnd([20,23,40,46,50,100]),Lm=rnd([100,150,200,300]),Cu=rnd([20,30,40,50,68]),L=Lm/1000,C=Cu*1e-6;
   var IR=U/R,XL=PI2*f*L,XC=1/(PI2*f*C),IL=U/XL,IC=U/XC,I=Math.hypot(IR,IL-IC),P=U*IR,Q=U*(IL-IC);
   return {tit:'Receptors en paral·lel',enun:'A <b>'+U+' V, '+f+' Hz</b> es connecten en paral·lel R = <b>'+R+' Ω</b>, una bobina ideal L = <b>'+Lm+' mH</b> i un condensador C = <b>'+Cu+' µF</b>.',
    ans:[['I<sub>R</sub>','A',IR],['I<sub>L</sub>','A',IL],['I<sub>C</sub>','A',IC],['I total','A',I],['P','W',P],['cos φ','',IR/I]],
    sol:['I<sub>R</sub> = '+U+' / '+R+' = '+R_(f4(IR)+' A'),'X<sub>L</sub> = '+f4(XL)+' Ω → I<sub>L</sub> = '+R_(f4(IL)+' A')+' · X<sub>C</sub> = '+f4(XC)+' Ω → I<sub>C</sub> = '+R_(f4(IC)+' A'),
     'I = √('+f4(IR)+'² + ('+f4(IL)+' − '+f4(IC)+')²) = '+R_(f4(I)+' A'),'P = U·I<sub>R</sub> = '+R_(f4(P)+' W')+' · Q = U·(I<sub>L</sub> − I<sub>C</sub>) = '+f4(Q)+' var','cos φ = I<sub>R</sub>/I = '+R_(f4(IR/I))+' ('+(IL>IC?'inductiu':'capacitiu')+')']};
 }},
 comp:{nom:'Compensació del cos φ',nivell:'p',gen:function(){
   var U=230,f=50,P=rnd([1500,2200,3000,3550,4500,5000]),c1=rnd([0.6,0.7,0.75,0.8,0.82,0.85]),c2=rnd([0.95,1]);
   var t1=Math.tan(Math.acos(c1)),t2=Math.tan(Math.acos(c2)),Q1=P*t1,Qc=P*(t1-t2),C=Qc/(PI2*f*U*U),I1=P/(U*c1),I2=P/(U*c2);
   return {tit:'Compensació del factor de potència',enun:'Una instal·lació de <b>230 V, 50 Hz</b> consumeix <b>'+P+' W</b> amb cos φ = <b>'+n(c1)+'</b> inductiu. Es vol millorar el factor de potència fins a <b>'+n(c2)+'</b>.',
    ans:[['Q inicial','var',Q1],['Q<sub>C</sub> del condensador','var',Qc],['C','µF',C*1e6],['I abans','A',I1],['I després','A',I2]],
    sol:['φ<sub>1</sub> = arccos '+n(c1)+' = '+f4(deg(Math.acos(c1)))+'° → tan φ<sub>1</sub> = '+f4(t1)+' · Q<sub>1</sub> = P·tan φ<sub>1</sub> = '+R_(f4(Q1)+' var'),
     (c2===1?'Per a cos φ = 1, tan φ<sub>2</sub> = 0':'φ<sub>2</sub> = arccos '+n(c2)+' = '+f4(deg(Math.acos(c2)))+'° → tan φ<sub>2</sub> = '+f4(t2))+' · Q<sub>C</sub> = P·(tan φ<sub>1</sub> − tan φ<sub>2</sub>) = '+R_(f4(Qc)+' var'),
     'C = Q<sub>C</sub>/(2·π·f·U²) = '+f4(Qc)+' / (2·π·50·230²) = '+R_(f4(C*1e6)+' µF'),'I<sub>1</sub> = P/(U·cos φ<sub>1</sub>) = '+R_(f4(I1)+' A')+' · I<sub>2</sub> = P/(U·cos φ<sub>2</sub>) = '+R_(f4(I2)+' A')]};
 }}
};
var LV={b:['b','bàsic'],p:['p','nivell PAU'],s:['s','per sobre de PAU']};
function card(t,ex,interactive){var id='g'+(++uid),lv=LV[t.nivell];
 var h='<div class="card"><h3 style="margin-top:0">'+ex.tit+' <span class="lvl '+lv[0]+'">'+lv[1]+'</span></h3><p>'+ex.enun+'</p><p style="margin:0 0 6px">Calcula:</p>';
 if(interactive){h+='<div class="tablewrap"><table class="ftab">';ex.ans.forEach(function(a,i){h+='<tr><td>'+a[0]+'</td><td><input class="inp" inputmode="decimal" id="'+id+'_'+i+'" autocomplete="off"> '+a[1]+'</td><td id="'+id+'_m'+i+'"></td></tr>'});h+='</table></div><button class="btn" data-chk="'+id+'">Comprova</button>'}
 else{h+='<ol class="ap" type="a">';ex.ans.forEach(function(a){h+='<li>'+a[0]+(a[1]?' ('+a[1]+')':'')+'</li>'});h+='</ol>'}
 h+='<details class="sol"><summary>Solució pas a pas</summary><div>'+ex.sol.map(function(s){return '<div class="step">'+s+'</div>'}).join('')+'</div></details></div>';return {html:h,id:id}}
function check(id,ex){ex.ans.forEach(function(a,i){var v=$(id+'_'+i).value.replace(',','.').replace('−','-').trim(),m=$(id+'_m'+i);if(v===''){m.innerHTML='';return}var x=parseFloat(v);
 m.innerHTML=(!isNaN(x)&&Math.abs(x-a[2])<=Math.max(Math.abs(a[2])*0.01,0.005))?'<span class="ok">✔</span>':'<span class="bad">✘</span>'})}
var gb=$('genBtns'),go=$('genOut');
Object.keys(TYPES).forEach(function(k){var b=document.createElement('button');b.className='btn';b.textContent=TYPES[k].nom;
 b.onclick=function(){var t=TYPES[k],ex=t.gen(),c=card(t,ex,true);go.innerHTML=c.html;go.querySelector('[data-chk]').onclick=function(){check(c.id,ex)};go.scrollIntoView({behavior:'smooth',block:'start'})};gb.appendChild(b)});
$('btnFitxa').onclick=function(){var h='<div class="card"><h3 style="margin-top:0">Fitxa d\'exercicis · Corrent altern</h3><p style="margin:0">Tecnologia i Enginyeria II · 2n BAT · INS Montserrat Roig</p></div>';Object.keys(TYPES).forEach(function(k){h+=card(TYPES[k],TYPES[k].gen(),false).html});$('fitxaOut').innerHTML=h};
$('btnPrint').onclick=function(){$('fitxaOut').querySelectorAll('details').forEach(function(d){d.open=true});window.print()};

var BANK=[
 ['Una tensió eficaç de 230 V té un valor màxim de:',['325,3 V','230 V','162,6 V','460 V'],0],
 ['Si la freqüència es duplica, la reactància d\'una bobina:',['Es duplica','Es redueix a la meitat','No canvia','Es multiplica per 4'],0],
 ['Si la freqüència es duplica, la reactància d\'un condensador:',['Es redueix a la meitat','Es duplica','No canvia','Es redueix a la quarta part'],0],
 ['En una bobina ideal, el corrent respecte de la tensió:',['Va endarrerit 90°','Va avançat 90°','Està en fase','Va endarrerit 45°'],0],
 ['En un condensador ideal, el corrent respecte de la tensió:',['Va avançat 90°','Va endarrerit 90°','Està en fase','Va avançat 180°'],0],
 ['En un circuit RLC sèrie en ressonància:',['X<sub>L</sub> = X<sub>C</sub> i Z = R','Z és màxima','La intensitat és nul·la','cos φ = 0'],0],
 ['La unitat de la potència reactiva és:',['var','W','VA','J'],0],
 ['Un wattímetre mesura:',['La potència activa','La potència aparent','La potència reactiva','La intensitat eficaç'],0],
 ['El factor de potència és:',['cos φ = P/S','cos φ = Q/S','cos φ = S/P','cos φ = Q/P'],0],
 ['La impedància d\'una R = 30 Ω en sèrie amb X<sub>L</sub> = 40 Ω és:',['50 Ω','70 Ω','10 Ω','24 Ω'],0],
 ['Per millorar el factor de potència d\'una instal·lació inductiva s\'hi connecten:',['Condensadors en paral·lel','Bobines en sèrie','Resistències en paral·lel','Bobines en paral·lel'],0],
 ['El període d\'un senyal de 50 Hz és:',['20 ms','50 ms','0,5 s','2 ms'],0],
 ['La potència activa que consumeix una bobina ideal és:',['0 W','U·I','X<sub>L</sub>·I²','U·I·sin φ'],0],
 ['Una càrrega té S = 1000 VA i cos φ = 0,8. La seva potència reactiva és:',['600 var','800 var','200 var','1000 var'],0],
 ['Un circuit RLC sèrie amb X<sub>L</sub> &gt; X<sub>C</sub> té caràcter:',['Inductiu','Capacitiu','Resistiu pur','Depèn de R'],0],
 ['En paral·lel, I<sub>R</sub> = 3 A, I<sub>L</sub> = 4 A i no hi ha condensador. La intensitat total és:',['5 A','7 A','1 A','12 A'],0],
 ['La pulsació d\'un senyal de 50 Hz és:',['314,2 rad/s','50 rad/s','157,1 rad/s','100 rad/s'],0],
 ['Si en compensar una instal·lació el cos φ passa de 0,8 a 1, la potència activa:',['No canvia','Augmenta','Disminueix','Es fa zero'],0],
['En un circuit purament resistiu de c.a., el factor de potència és:',['1','0','0,5','depèn de la freqüència'],0],
['La reactància inductiva XL = 2·π·f·L, si augmenta la freqüència…',['augmenta','disminueix','no canvia','es fa zero'],0],
['La potència aparent es mesura en…',['VA','W','var','J'],0],
['Per compensar el factor de potència d\'una instal·lació inductiva s\'afegeixen…',['condensadors en paral·lel','bobines en sèrie','resistències en sèrie','transformadors'],0],
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var f0=p([50,60]),L=p([0.05,0.1,0.2,0.3]),X=2*PI*f0*L;return T.q('Reactància d\'una bobina de '+n(L)+' H a '+f0+' Hz:',X,[f0*L,1/X,2*PI*L],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var f0=p([50,60]),C=p([10,22,47,100]),X=1/(2*PI*f0*C*1e-6);return T.q('Reactància d\'un condensador de '+C+' µF a '+f0+' Hz:',X,[2*PI*f0*C*1e-6,1/(2*PI*f0*C),X/10],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var R=p([6,8,12,30]),X=p([8,6,16,40]),Z=Math.hypot(R,X);return T.q('Impedància d\'un circuit RL sèrie amb R = '+R+' Ω i X_L = '+X+' Ω:',Z,[R+X,Math.abs(X-R),R*X/(R+X)],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([120,230]),Z=p([20,23,46,50]);return T.q('Un circuit de '+Z+' Ω d\'impedància connectat a '+U+' V. Intensitat eficaç:',U/Z,[U*Z,U/Z*Math.SQRT2,Z/U],'A')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var R=p([30,40,60,80]),X=p([40,30,80,60]),Z=Math.hypot(R,X);return T.q('Factor de potència d\'un circuit amb R = '+R+' Ω i X = '+X+' Ω:',R/Z,[X/Z,R/X,Z/R])},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=230,I=p([2,4,5,10]),c=p([0.6,0.8,0.85,0.9]);return T.q('Potència activa: 230 V, '+I+' A, cos φ = '+n(c)+':',U*I*c,[U*I,U*I/c,U*I*Math.sqrt(1-c*c)],'W')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=230,I=p([3,4,6,8]);return T.q('Potència aparent d\'un circuit de 230 V i '+I+' A:',U*I,[U/I,U*I*0.8,U*I/1000],'VA')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=230,I=p([4,5,10]),c=p([0.6,0.8]),Q=U*I*Math.sqrt(1-c*c);return T.q('Potència reactiva: 230 V, '+I+' A, cos φ = '+n(c)+':',Q,[U*I*c,U*I,U*I/c],'var')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L=p([0.1,0.15,0.2]),C=p([22,47,100]),f0=1/(2*PI*Math.sqrt(L*C*1e-6));return T.q('Freqüència de ressonància amb L = '+n(L)+' H i C = '+C+' µF:',f0,[1/Math.sqrt(L*C*1e-6),2*PI*Math.sqrt(L*C*1e-6),f0*2*PI],'Hz')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Im=p([2,5,10,14.14]);return T.q('Un corrent sinusoïdal té un valor màxim de '+n(Im)+' A. El valor eficaç és:',Im/Math.SQRT2,[Im*Math.SQRT2,Im/2,Im*0.9],'A')}
];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var cur=null;
function pick8(bank){var key='tq_'+location.pathname,st;try{st=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){st=null}
 if(!st||!st.pool||st.n!==bank.length)st={n:bank.length,pool:[],last:[]};var idx=function(a){return a.filter(function(i){return i<bank.length})};st.pool=idx(st.pool);st.last=idx(st.last);
 var sel=[],fresh=function(i){return sel.indexOf(i)<0&&st.last.indexOf(i)<0};st.pool=st.pool.filter(fresh);
 while(sel.length<8){var cand=st.pool.filter(fresh);if(!cand.length){var all=[];for(var i=0;i<bank.length;i++)if(fresh(i))all.push(i);if(!all.length){for(var k=0;k<bank.length;k++)if(sel.indexOf(k)<0)all.push(k)}if(!all.length)break;st.pool=shuffle(all);continue}
  var x=cand[0];st.pool.splice(st.pool.indexOf(x),1);sel.push(x)}
 st.last=sel;try{sessionStorage.setItem(key,JSON.stringify(st))}catch(e){}return sel.map(function(i){return bank[i]})}
function newTest(){var qs=pick8(BANK).map(function(q){return typeof q==='function'?q():q}).map(function(q){return {q:q[0],o:shuffle(q[1].map(function(t,i){return {t:t,c:i===q[2]}}))}});cur=qs;
 var h='';qs.forEach(function(q,i){h+='<div class="q"><b>'+(i+1)+'.</b> '+q.q;q.o.forEach(function(o,j){h+='<label><input type="radio" name="tq'+i+'" value="'+j+'"> '+String.fromCharCode(97+j)+') '+o.t+'</label>'});h+='<div id="tf'+i+'"></div></div>'});
 h+='<button class="btn" id="btnCorr">Corregeix</button><div id="tRes" class="card" hidden></div>';$('testOut').innerHTML=h;$('btnCorr').onclick=corr}
function markQ(i,q,s){document.querySelectorAll('input[name=tq'+i+']').forEach(function(inp,j){var l=inp.parentNode,old=l.querySelector('.mk');if(old)old.remove();l.classList.remove('opt-ok','opt-bad');
 var t=null;if(q.o[j].c){l.classList.add('opt-ok');t=(s&&+s.value===j)?'✔':''}else if(s&&+s.value===j){l.classList.add('opt-bad');t='✘'}
 if(t){var m=document.createElement('span');m.className='mk';m.textContent=' '+t;l.appendChild(m)}})}
function corr(){var count=0,c=0,w=0;cur.forEach(function(q,i){var s=document.querySelector('input[name=tq'+i+']:checked'),fb=$('tf'+i),right=q.o.findIndex(function(o){return o.c});markQ(i,q,s);
  var txt='Correcta: '+String.fromCharCode(97+right)+') '+q.o[right].t;if(!s){fb.innerHTML='<small style="color:var(--mute)">En blanc · la correcta és la marcada en verd</small>';return}
  count++;var counted=count<=5,good=q.o[+s.value].c;if(counted){if(good)c++;else w++}
  fb.innerHTML=(good?'<span class="ok">✔ Correcta</span>':'<span class="bad">✘ Incorrecta</span> · <small>la correcta és la marcada en verd</small>')+(counted?'':' <small>(no compta: ja n\'havies contestat 5)</small>')});
 var nota=Math.max(0,c*0.5-w*0.16),r=$('tRes');r.hidden=false;
 r.innerHTML='<b>Puntuació: '+f4(nota)+' / 2,5 punts</b> · encerts comptats: '+c+' · errors comptats: '+w+(count>5?'<br><small>Has contestat '+count+' preguntes: a la PAU només es corregeixen les 5 primeres.</small>':'')+(count<5?'<br><small>Només has contestat '+count+' de les 5 que pots contestar.</small>':'')}
$('btnTest').onclick=newTest;newTest();
})();
