/* Corrent continu: generador d'exercicis i test tipus PAU */
(function(){
'use strict';
function $(id){return document.getElementById(id)}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
// format: 4 xifres significatives, coma decimal
function f4(x){if(!isFinite(x))return '—';if(x===0)return '0';var d=Math.max(0,3-Math.floor(Math.log10(Math.abs(x))));d=Math.min(d,6);var s=x.toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',')}
function n(x){return String(x).replace('.',',')}
var uid=0;

/* ---------- tipus d'exercici ---------- */
var TYPES={
 mixt:{nom:'Circuit mixt',nivell:'p',gen:function(){
   var R1=rnd([2,3,4,5,6,8,10,12,15]),R2=rnd([6,8,10,12,15,20,30]),R3=rnd([3,4,5,6,10,12,15,20]);
   var U=rnd([12,24,30,36,42,48,60]);
   var Rp=1/(1/R2+1/R3),Req=R1+Rp,I=U/Req,Up=Rp*I,I2=Up/R2,I3=Up/R3,P=U*I;
   return {tit:'Circuit mixt',
    enun:'Una font de <b>'+U+' V</b> alimenta una resistència R<sub>1</sub> = '+R1+' Ω en sèrie amb un paral·lel format per R<sub>2</sub> = '+R2+' Ω i R<sub>3</sub> = '+R3+' Ω.',
    ans:[['R<sub>eq</sub>','Ω',Req],['I total','A',I],['U del paral·lel','V',Up],['I<sub>2</sub>','A',I2],['I<sub>3</sub>','A',I3],['P de la font','W',P]],
    sol:['1/R<sub>p</sub> = 1/'+R2+' + 1/'+R3+' = '+f4(1/R2+1/R3)+' Ω⁻¹ → R<sub>p</sub> = '+f4(Rp)+' Ω',
     'R<sub>eq</sub> = '+R1+' + '+f4(Rp)+' = <span class="res">'+f4(Req)+' Ω</span>',
     'I = U/R<sub>eq</sub> = '+U+' / '+f4(Req)+' = <span class="res">'+f4(I)+' A</span>',
     'U<sub>p</sub> = R<sub>p</sub>·I = '+f4(Rp)+' · '+f4(I)+' = <span class="res">'+f4(Up)+' V</span>',
     'I<sub>2</sub> = '+f4(Up)+' / '+R2+' = <span class="res">'+f4(I2)+' A</span> · I<sub>3</sub> = '+f4(Up)+' / '+R3+' = <span class="res">'+f4(I3)+' A</span>',
     'P = U·I = '+U+' · '+f4(I)+' = <span class="res">'+f4(P)+' W</span>']};
 }},
 cable:{nom:'Línia i resistivitat',nivell:'p',gen:function(){
   var m=rnd([['coure',0.0171],['alumini',0.0282]]),d=rnd([15,20,25,30,40,50,60]),S=rnd([1.5,2.5,4,6]),R=rnd([10,15,20,25,30,40]),U=230;
   var L=2*d,RL=m[1]*L/S,I=U/(R+RL),Ur=R*I,dU=RL*I,Pr=R*I*I,PL=RL*I*I,eta=Pr/(Pr+PL)*100;
   return {tit:'Línia d\'alimentació',
    enun:'Un receptor resistiu de <b>'+R+' Ω</b> està a <b>'+d+' m</b> d\'un quadre de 230 V. S\'alimenta amb una mànega de dos conductors de '+m[0]+' (ρ = '+n(m[1])+' Ω·mm²/m) de <b>'+n(S)+' mm²</b>.',
    ans:[['R de la línia','Ω',RL],['I','A',I],['U al receptor','V',Ur],['Pèrdues a la línia','W',PL],['Rendiment','%',eta]],
    sol:['L = 2 · '+d+' = '+L+' m (anada i tornada)',
     'R<sub>L</sub> = ρ·L/S = '+n(m[1])+' · '+L+' / '+n(S)+' = <span class="res">'+f4(RL)+' Ω</span>',
     'I = U/(R + R<sub>L</sub>) = 230 / ('+R+' + '+f4(RL)+') = 230 / '+f4(R+RL)+' = <span class="res">'+f4(I)+' A</span>',
     'U<sub>receptor</sub> = R·I = '+R+' · '+f4(I)+' = <span class="res">'+f4(Ur)+' V</span> (caiguda a la línia: '+f4(dU)+' V)',
     'P<sub>L</sub> = R<sub>L</sub>·I² = '+f4(RL)+' · '+f4(I)+'² = <span class="res">'+f4(PL)+' W</span>',
     'P<sub>receptor</sub> = R·I² = '+R+' · '+f4(I)+'² = '+f4(Pr)+' W','P<sub>total</sub> = P<sub>receptor</sub> + P<sub>L</sub> = '+f4(Pr)+' + '+f4(PL)+' = '+f4(Pr+PL)+' W (també U·I = 230 · '+f4(I)+')','η = P<sub>receptor</sub> / P<sub>total</sub> = '+f4(Pr)+' / '+f4(Pr+PL)+' = <span class="res">'+f4(eta)+' %</span>']};
 }},
 seccio:{nom:'Secció del cable',nivell:'p',gen:function(){
   var m=rnd([['coure',0.0171],['alumini',0.0282]]),P=rnd([1150,2300,3450,4600,5750]),U=230,d=rnd([15,20,25,30,40,50]),pc=rnd([1.5,2,3,5]);
   var I=P/U,dU=pc*U/100,L=2*d,S=m[1]*L*I/dU,COM=[1.5,2.5,4,6,10,16,25,35,50],Sc=COM.find(function(x){return x>=S-1e-9})||S,RL=m[1]*L/Sc,dUr=RL*I;
   return {tit:'Secció d\'una línia',
    enun:'Un receptor de <b>'+P+' W</b> a 230 V és a <b>'+d+' m</b> del quadre. La línia és de dos conductors de '+m[0]+' (ρ = '+n(m[1])+' Ω·mm²/m) i la caiguda de tensió màxima admesa és del <b>'+n(pc)+' %</b>. Seccions comercials: 1,5 · 2,5 · 4 · 6 · 10 · 16 · 25 · 35 · 50 mm².',
    ans:[['I del receptor','A',I],['ΔU màxima','V',dU],['Secció mínima','mm²',S],['Secció comercial','mm²',Sc],['Caiguda real amb la secció comercial','V',dUr]],
    sol:['I = P/U = '+P+' / 230 = <span class="res">'+f4(I)+' A</span>',
     'ΔU = '+n(pc)+' · 230 / 100 = <span class="res">'+f4(dU)+' V</span>',
     'L = 2 · '+d+' = '+L+' m · S = ρ·L·I/ΔU = '+n(m[1])+' · '+L+' · '+f4(I)+' / '+f4(dU)+' = <span class="res">'+f4(S)+' mm²</span>',
     'Secció comercial immediatament superior: <span class="res">'+n(Sc)+' mm²</span>',
     'R<sub>L</sub> = '+n(m[1])+' · '+L+' / '+n(Sc)+' = '+f4(RL)+' Ω → ΔU = '+f4(RL)+' · '+f4(I)+' = <span class="res">'+f4(dUr)+' V</span> ('+f4(dUr/U*100)+' %)']};
 }},
 energia:{nom:'Potència, energia i cost',nivell:'b',gen:function(){
   var ap=rnd([['Una estufa',2100],['Un forn',2500],['Un assecador de cabells',1800],['Una planxa',2200],['Un escalfador',1500]]);
   var h=rnd([0.5,1,1.5,2,3]),dies=rnd([20,30,60,90]),preu=rnd([0.14,0.16,0.18,0.20,0.22]),U=230;
   var P=ap[1],I=P/U,R=U*U/P,E=P/1000*h*dies,EJ=E*3.6e6,cost=E*preu;
   return {tit:'Potència, energia i cost',
    enun:ap[0]+' de <b>'+P+' W</b> es connecta a 230 V i funciona <b>'+n(h)+' h al dia</b> durant <b>'+dies+' dies</b>. El preu de l\'energia és '+n(preu)+' €/kWh.',
    ans:[['I','A',I],['R','Ω',R],['Energia','kWh',E],['Energia','MJ',EJ/1e6],['Cost','€',cost]],
    sol:['I = P/U = '+P+' / 230 = <span class="res">'+f4(I)+' A</span>',
     'R = U²/P = 230² / '+P+' = <span class="res">'+f4(R)+' Ω</span>',
     'E = P·t = '+n(P/1000)+' kW · ('+n(h)+' · '+dies+') h = <span class="res">'+f4(E)+' kWh</span>',
     'E = '+f4(E)+' · 3,6 MJ = <span class="res">'+f4(EJ/1e6)+' MJ</span>',
     'cost = '+f4(E)+' · '+n(preu)+' = <span class="res">'+f4(cost)+' €</span>']};
 }},
 diametre:{nom:'Fil donat el diàmetre',nivell:'b',gen:function(){
   var m=rnd([['constantà',0.49,'el reòstat d\'un laboratori'],['ferro',0.1,'una tanca elèctrica'],['tungstè',0.055,'una resistència de prova'],['manganina',0.43,'una resistència de precisió']]);
   var d=rnd([0.3,0.4,0.5,0.6,1,1.2]),L=rnd([2,3,4,6,8,12,15]),U=rnd([6,9,12,24]);
   var S=Math.PI*d*d/4,R=m[1]*L/S,I=U/R,P=U*I;
   return {tit:'Fil de '+m[0],
    enun:'Per a '+m[2]+' es fa servir un fil de <b>'+m[0]+'</b> (ρ = '+n(m[1])+' Ω·mm²/m) de <b>'+L+' m</b> de llargada i <b>'+n(d)+' mm</b> de diàmetre, connectat a una font de <b>'+U+' V</b>.',
    ans:[['Secció','mm²',S],['Resistència','Ω',R],['Intensitat','A',I],['Potència','W',P]],
    sol:['S = π·d²/4 = π · '+n(d)+'² / 4 = <span class="res">'+f4(S)+' mm²</span> (el diàmetre en mm dona la secció en mm²)',
     'R = ρ·L/S = '+n(m[1])+' · '+L+' / '+f4(S)+' = <span class="res">'+f4(R)+' Ω</span>',
     'I = U/R = '+U+' / '+f4(R)+' = <span class="res">'+f4(I)+' A</span>',
     'P = U·I = '+U+' · '+f4(I)+' = <span class="res">'+f4(P)+' W</span>']};
 }},
 deduir:{nom:'Troba la resistència que falta',nivell:'p',gen:function(){
   var R1=rnd([2,6,7,9,10]),R2=rnd([10,15,20,30,40]),Rp=rnd([4,6,8]);if(Rp>=R2)R2=Rp*rnd([2,3,5]);var R3=1/(1/Rp-1/R2),I=rnd([0.5,1.5,2,2.5]);var U=I*(R1+Rp),Up=Rp*I,I2=Up/R2,I3=Up/R3;
   return {tit:'Troba la resistència que falta',
    enun:'Una resistència R<sub>1</sub> = '+R1+' Ω està en sèrie amb un paral·lel format per R<sub>2</sub> = '+R2+' Ω i una resistència R<sub>3</sub> desconeguda. Tot el conjunt està connectat a <b>'+f4(U)+' V</b> i un amperímetre a la sortida de la font marca <b>'+n(I)+' A</b>.',
    ans:[['Tensió a R<sub>1</sub>','V',R1*I],['Tensió al paral·lel','V',Up],['I<sub>2</sub>','A',I2],['I<sub>3</sub>','A',I3],['R<sub>3</sub>','Ω',R3]],
    sol:['U<sub>1</sub> = R<sub>1</sub>·I = '+R1+' · '+n(I)+' = <span class="res">'+f4(R1*I)+' V</span>',
     'Kirchhoff de malla: U<sub>p</sub> = U − U<sub>1</sub> = '+f4(U)+' − '+f4(R1*I)+' = <span class="res">'+f4(Up)+' V</span>',
     'I<sub>2</sub> = U<sub>p</sub>/R<sub>2</sub> = '+f4(Up)+' / '+R2+' = <span class="res">'+f4(I2)+' A</span>',
     'Nus: I<sub>3</sub> = I − I<sub>2</sub> = '+n(I)+' − '+f4(I2)+' = <span class="res">'+f4(I3)+' A</span>',
     'R<sub>3</sub> = U<sub>p</sub>/I<sub>3</sub> = '+f4(Up)+' / '+f4(I3)+' = <span class="res">'+f4(R3)+' Ω</span>']};
 }},
 calor:{nom:'Energia i calor en un circuit',nivell:'p',gen:function(){
   var U=rnd([18,30,36,40,54]),R1=rnd([3,4.5,6,9]),R2=rnd([15,18,30,45]),R3=rnd([10,20,36,90]);
   var Rp=1/(1/R2+1/R3),Req=R1+Rp,I=U/Req,Up=Rp*I,P1=R1*I*I,P2=Up*Up/R2,P3=Up*Up/R3,Pt=U*I,h=rnd([1.5,3,4,5]),mi=rnd([5,15,20,30]);
   var E=Pt*h/1000,Q=P1*mi*60/1000;
   return {tit:'Energia i calor en un circuit mixt',
    enun:'Un equip de <b>'+U+' V</b> té una resistència R<sub>1</sub> = '+n(R1)+' Ω en sèrie amb un paral·lel de R<sub>2</sub> = '+R2+' Ω i R<sub>3</sub> = '+R3+' Ω. Funciona <b>'+n(h)+' h</b> seguides.',
    ans:[['Intensitat total','A',I],['Potència de R<sub>1</sub>','W',P1],['Potència total','W',Pt],['Energia consumida','kWh',E],['Calor de R<sub>1</sub> en '+mi+' min','kJ',Q]],
    sol:['R<sub>p</sub> = 1/(1/'+R2+' + 1/'+R3+') = '+f4(Rp)+' Ω · R<sub>eq</sub> = '+n(R1)+' + '+f4(Rp)+' = '+f4(Req)+' Ω',
     'I = U/R<sub>eq</sub> = '+U+' / '+f4(Req)+' = <span class="res">'+f4(I)+' A</span>',
     'P<sub>1</sub> = R<sub>1</sub>·I² = '+n(R1)+' · '+f4(I)+'² = <span class="res">'+f4(P1)+' W</span>','U<sub>p</sub> = R<sub>p</sub>·I = '+f4(Rp)+' · '+f4(I)+' = '+f4(Up)+' V → P<sub>2</sub> = U<sub>p</sub>²/R<sub>2</sub> = '+f4(Up)+'²/'+R2+' = '+f4(P2)+' W · P<sub>3</sub> = '+f4(Up)+'²/'+R3+' = '+f4(P3)+' W',
     'P<sub>total</sub> = U·I = '+U+' · '+f4(I)+' = <span class="res">'+f4(Pt)+' W</span> (= P<sub>1</sub> + P<sub>2</sub> + P<sub>3</sub>)',
     'E = P·t = '+f4(Pt/1000)+' kW · '+n(h)+' h = <span class="res">'+f4(E)+' kWh</span>',
     'Q = R<sub>1</sub>·I²·t = '+f4(P1)+' W · '+(mi*60)+' s = '+f4(P1*mi*60)+' J = <span class="res">'+f4(Q)+' kJ</span>']};
 }},
 generador:{nom:'Generador real',nivell:'b',gen:function(){
   var e=rnd([4.5,6,9,12,24]),r=rnd([0.2,0.4,0.6,1.5]),R=rnd([2.5,3.5,4.5,6.5,7.5,11]);
   var I=e/(R+r),U=e-r*I,eta=U/e*100,Pr=r*I*I;
   return {tit:'Generador real',
    enun:'Un generador de fem <b>ε = '+n(e)+' V</b> i resistència interna <b>r = '+n(r)+' Ω</b> alimenta una resistència <b>R = '+n(R)+' Ω</b>.',
    ans:[['I','A',I],['U als borns','V',U],['Rendiment','%',eta],['P perduda a r','W',Pr]],
    sol:['I = ε/(R + r) = '+n(e)+' / '+f4(R+r)+' = <span class="res">'+f4(I)+' A</span>',
     'U = ε − r·I = '+n(e)+' − '+n(r)+' · '+f4(I)+' = <span class="res">'+f4(U)+' V</span>',
     'η = U/ε = '+f4(U)+' / '+n(e)+' = <span class="res">'+f4(eta)+' %</span>',
     'P<sub>r</sub> = r·I² = '+n(r)+' · '+f4(I)+'² = <span class="res">'+f4(Pr)+' W</span>']};
 }}
};
var LV={b:['b','bàsic'],p:['p','nivell PAU'],s:['s','per sobre de PAU']};

function card(t,ex,interactive){var id='g'+(++uid),lv=LV[t.nivell];
 var h='<div class="card"><h3 style="margin-top:0">'+ex.tit+' <span class="lvl '+lv[0]+'">'+lv[1]+'</span></h3><p>'+ex.enun+'</p><p style="margin:0 0 6px">Calcula:</p>';
 if(interactive){h+='<div class="tablewrap"><table class="ftab">';
  ex.ans.forEach(function(a,i){h+='<tr><td>'+a[0]+'</td><td><input class="inp" inputmode="decimal" id="'+id+'_'+i+'" autocomplete="off"> '+a[1]+'</td><td id="'+id+'_m'+i+'"></td></tr>'});
  h+='</table></div><button class="btn" data-chk="'+id+'">Comprova</button>';
 } else {h+='<ol class="ap" type="a">';ex.ans.forEach(function(a){h+='<li>'+a[0]+' ('+a[1]+')</li>'});h+='</ol>'}
 h+='<details class="sol"><summary>Solució pas a pas</summary><div>'+ex.sol.map(function(s){return '<div class="step">'+s+'</div>'}).join('')+'</div></details></div>';
 return {html:h,id:id};
}
function check(id,ex){var ok=0;ex.ans.forEach(function(a,i){var v=$(id+'_'+i).value.replace(',','.').replace('−','-').trim(),m=$(id+'_m'+i);
  if(v===''){m.innerHTML='';return}var x=parseFloat(v);
  if(!isNaN(x)&&Math.abs(x-a[2])<=Math.max(Math.abs(a[2])*0.01,0.005)){ok++;m.innerHTML='<span class="ok">✔</span>'}else m.innerHTML='<span class="bad">✘</span>'});
 return ok}

var gb=$('genBtns'),go=$('genOut');
if(gb){Object.keys(TYPES).forEach(function(k){var b=document.createElement('button');b.className='btn';b.textContent=TYPES[k].nom;
  b.onclick=function(){var t=TYPES[k],ex=t.gen(),c=card(t,ex,true);go.innerHTML=c.html;
   go.querySelector('[data-chk]').onclick=function(){check(c.id,ex)};go.scrollIntoView({behavior:'smooth',block:'start'})};gb.appendChild(b)});
 $('btnFitxa').onclick=function(){var h='<div class="card"><h3 style="margin-top:0">Fitxa d\'exercicis · Corrent continu</h3><p style="margin:0">Tecnologia i Enginyeria II · 2n BAT · INS Montserrat Roig</p></div>';
  Object.keys(TYPES).forEach(function(k){h+=card(TYPES[k],TYPES[k].gen(),false).html});$('fitxaOut').innerHTML=h};
 $('btnPrint').onclick=function(){$('fitxaOut').querySelectorAll('details').forEach(function(d){d.open=true});window.print()};
}

/* ---------- test ---------- */
var BANK=[
 ['Dues resistències iguals de valor R connectades en paral·lel equivalen a:',['R/2','2R','R','R²'],0],
 ['Si dupliquem la longitud d\'un fil i també en dupliquem la secció, la resistència:',['Es manté igual','Es duplica','Es redueix a la meitat','Es multiplica per 4'],0],
 ['Un amperímetre ideal es connecta:',['En sèrie i té resistència nul·la','En paral·lel i té resistència nul·la','En sèrie i té resistència infinita','En paral·lel i té resistència infinita'],0],
 ['Un voltímetre ideal es connecta:',['En paral·lel i té resistència infinita','En sèrie i té resistència infinita','En paral·lel i té resistència nul·la','En sèrie i té resistència nul·la'],0],
 ['1 kWh equival a:',['3,6 MJ','3,6 kJ','1000 J','36 MJ'],0],
 ['Una làmpada de 60 W a 230 V es connecta a 115 V. Suposant R constant, la potència que consumeix és:',['15 W','30 W','60 W','120 W'],0],
 ['En un circuit sèrie de resistències diferents, la que dissipa més potència és:',['La de més resistència','La de menys resistència','Totes dissipen el mateix','La primera que troba el corrent'],0],
 ['En un circuit de resistències diferents en paral·lel, la que dissipa més potència és:',['La de menys resistència','La de més resistència','Totes dissipen el mateix','Depèn de l\'ordre'],0],
 ['La unitat de la resistivitat en el SI és:',['Ω·m','Ω/m','Ω·m²','Ω'],0],
 ['Si tripliquem la tensió aplicada a una resistència, la potència que dissipa:',['Es multiplica per 9','Es multiplica per 3','Es manté','Es divideix per 3'],0],
 ['La resistència equivalent de 6 Ω i 3 Ω en paral·lel és:',['2 Ω','9 Ω','4,5 Ω','18 Ω'],0],
 ['Un fil de coure (ρ = 0,0171 Ω·mm²/m) de 100 m i 1 mm² té una resistència de:',['1,71 Ω','0,171 Ω','17,1 Ω','0,0171 Ω'],0],
 ['Un aparell de 2 kW que funciona 30 min consumeix:',['1 kWh','60 kWh','2 kWh','0,5 kWh'],0],
 ['Si la intensitat que passa per una resistència es duplica, la calor per efecte Joule en el mateix temps:',['Es multiplica per 4','Es duplica','Es manté','Es redueix a la meitat'],0],
 ['Si a un circuit hi afegim una resistència en paral·lel, la resistència equivalent:',['Disminueix','Augmenta','No canvia','Es duplica'],0],
 ['Per una resistència de 47 Ω amb una tensió de 9,4 V hi passa una intensitat de:',['0,2 A','5 A','441,8 A','2 A'],0],
 ['Dues resistències de 10 Ω i 40 Ω en sèrie connectades a 100 V. La tensió de la de 40 Ω és:',['80 V','20 V','50 V','100 V'],0],
 ['Un generador real (ε = 4,5 V, r = 0,8 Ω) en circuit obert té als borns una tensió de:',['4,5 V','3,7 V','0 V','5,3 V'],0],
['Dues resistències de 6 Ω en paral·lel equivalen a:',['3 Ω','12 Ω','6 Ω','36 Ω'],0],
['Un voltímetre ideal es connecta…',['en paral·lel i té resistència infinita','en sèrie i té resistència nul·la','en sèrie i té resistència infinita','en paral·lel i té resistència nul·la'],0],
['Si es duplica la longitud d\'un cable, la seva resistència…',['es duplica','es redueix a la meitat','no canvia','es quadruplica'],0],
['Un aparell de 1000 W funciona 30 min. Consumeix:',['0,5 kWh','30 kWh','2 kWh','500 kWh'],0],
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([6,9,12,24,230]),R=p([10,20,47,100,220]);return T.q('Una resistència de '+R+' Ω connectada a '+U+' V. Intensitat:',U/R,[U*R,R/U,U/R*1000],'A')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var a=p([10,22,47]),b=p([15,33,68]),c=p([4.7,12,100]);return T.q('Resistència equivalent de '+a+' Ω, '+b+' Ω i '+n(c)+' Ω en sèrie:',a+b+c,[1/(1/a+1/b+1/c),(a+b+c)/3,a*b*c/(a+b+c)],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var a=p([6,10,12,20,30]),b=p([3,15,20,40,60]);return T.q('Resistència equivalent de '+a+' Ω i '+b+' Ω en paral·lel:',1/(1/a+1/b),[a+b,(a+b)/2,1/a+1/b],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([12,24,230]),R=p([6,12,23,46,100]);return T.q('Potència que dissipa una resistència de '+R+' Ω a '+U+' V:',U*U/R,[U*R,U/R,U*U*R],'W')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var P=p([1000,1500,2000,2500]),h=p([2,3,5]),pr=p([0.15,0.2]);return T.q('Un radiador de '+P+' W funciona '+h+' h a '+n(pr)+' €/kWh. Cost:',P/1000*h*pr,[P*h*pr,P/1000*h,P*h*pr/100],'€')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var rho=p([0.0172,0.028]),L=p([10,25,50,100]),S=p([1.5,2.5,4]);return T.q('Resistència d\'un fil de '+L+' m i '+n(S)+' mm² (ρ = '+n(rho)+' Ω·mm²/m):',rho*L/S,[rho*S/L,L/(rho*S),rho*L*S],'Ω')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var E=p([6,9,12,24]),r=p([0.1,0.2,0.5,1]),I=p([1,2,3,4]);return T.q('Generador de fem '+E+' V i r = '+n(r)+' Ω que dona '+I+' A. Tensió als borns:',E-r*I,[E+r*I,E,r*I],'V')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([12,24,36]),a=p([10,20,30]),b=p([20,30,60]);return T.q('Divisor de tensió: '+U+' V sobre '+a+' Ω i '+b+' Ω en sèrie. Tensió a la de '+b+' Ω:',U*b/(a+b),[U*a/(a+b),U/2,U*b/a],'V')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var I=p([2,3,5,10]),R=p([5,10,20]),t=p([5,10,30]);return T.q('Calor per efecte Joule en una resistència de '+R+' Ω amb '+I+' A durant '+t+' min:',I*I*R*t*60/1000,[I*R*t*60/1000,I*I*R*t/1000,I*I*R*t*60],'kJ')},
function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var P=p([2000,3000,3450,5000]),U=230,d=p([15,20,30]),e=p([0.03,0.05]),I=P/U,S=0.0172*2*d*I/(e*U);return T.q('Secció mínima de coure (ρ = 0,0172 Ω·mm²/m) per a '+P+' W a 230 V, a '+d+' m, amb una caiguda del '+(e*100)+' %:',S,[S/2,0.0172*d*I/(e*U)*4,S*U/100],'mm²')}
];
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var cur=null;
function pick8(bank){var key='tq_'+location.pathname,st;try{st=JSON.parse(sessionStorage.getItem(key)||'null')}catch(e){st=null}
 if(!st||!st.pool||st.n!==bank.length)st={n:bank.length,pool:[],last:[]};var idx=function(a){return a.filter(function(i){return i<bank.length})};st.pool=idx(st.pool);st.last=idx(st.last);
 var sel=[],fresh=function(i){return sel.indexOf(i)<0&&st.last.indexOf(i)<0};st.pool=st.pool.filter(fresh);
 while(sel.length<8){var cand=st.pool.filter(fresh);if(!cand.length){var all=[];for(var i=0;i<bank.length;i++)if(fresh(i))all.push(i);if(!all.length){for(var k=0;k<bank.length;k++)if(sel.indexOf(k)<0)all.push(k)}if(!all.length)break;st.pool=shuffle(all);continue}
  var x=cand[0];st.pool.splice(st.pool.indexOf(x),1);sel.push(x)}
 st.last=sel;try{sessionStorage.setItem(key,JSON.stringify(st))}catch(e){}return sel.map(function(i){return bank[i]})}
function newTest(){var qs=pick8(BANK).map(function(q){return typeof q==='function'?q():q}).map(function(q){var o=q[1].map(function(t,i){return {t:t,c:i===q[2]}});return {q:q[0],o:shuffle(o)}});cur=qs;
 var h='';qs.forEach(function(q,i){h+='<div class="q"><b>'+(i+1)+'.</b> '+q.q;q.o.forEach(function(o,j){h+='<label><input type="radio" name="tq'+i+'" value="'+j+'"> '+String.fromCharCode(97+j)+') '+o.t+'</label>'});h+='<div id="tf'+i+'"></div></div>'});
 h+='<button class="btn" id="btnCorr">Corregeix</button><div id="tRes" class="card" hidden></div>';$('testOut').innerHTML=h;$('btnCorr').onclick=corr}
function markQ(i,q,s){document.querySelectorAll('input[name=tq'+i+']').forEach(function(inp,j){var l=inp.parentNode,old=l.querySelector('.mk');if(old)old.remove();l.classList.remove('opt-ok','opt-bad');
 var t=null;if(q.o[j].c){l.classList.add('opt-ok');t=(s&&+s.value===j)?'✔':''}else if(s&&+s.value===j){l.classList.add('opt-bad');t='✘'}
 if(t){var m=document.createElement('span');m.className='mk';m.textContent=' '+t;l.appendChild(m)}})}
function corr(){var count=0,c=0,w=0;cur.forEach(function(q,i){var s=document.querySelector('input[name=tq'+i+']:checked'),fb=$('tf'+i),right=q.o.findIndex(function(o){return o.c});markQ(i,q,s);
  var txt='Correcta: '+String.fromCharCode(97+right)+') '+q.o[right].t;
  if(!s){fb.innerHTML='<small style="color:var(--mute)">En blanc · la correcta és la marcada en verd</small>';return}
  count++;var counted=count<=5,good=q.o[+s.value].c;
  if(counted){if(good)c++;else w++}
  fb.innerHTML=(good?'<span class="ok">✔ Correcta</span>':'<span class="bad">✘ Incorrecta</span> · <small>la correcta és la marcada en verd</small>')+(counted?'':' <small>(no compta: ja n\'havies contestat 5)</small>')});
 var nota=Math.max(0,c*0.5-w*0.16),r=$('tRes');r.hidden=false;
 r.innerHTML='<b>Puntuació: '+f4(nota)+' / 2,5 punts</b> · encerts comptats: '+c+' · errors comptats: '+w+(count>5?'<br><small>Has contestat '+count+' preguntes: a la PAU només es corregeixen les 5 primeres.</small>':'')+(count<5?'<br><small>Només has contestat '+count+' de les 5 que pots contestar.</small>':'')}
if($('btnTest')){$('btnTest').onclick=newTest;newTest()}
})();
