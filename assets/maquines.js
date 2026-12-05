/* Bloc de màquines elèctriques: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,PI=Math.PI;
function w(nr){return 2*PI*nr/60}
window.BLOC={titol:'Màquines elèctriques',tipus:{
 fcem:{nom:'Motor d\'imants permanents',nivell:'b',gen:function(){
  var Uv=rnd([12,24,36,48]),Ri=rnd([0.2,0.4,0.5,0.8,1.2]),I=rnd([2,3,4,6,8]);
  if(Ri*I>0.25*Uv)Ri=Math.round(0.1*Uv/I*10)/10||0.1;
  var nr=rnd([1800,2400,3000,3600]),e=Uv-Ri*I,Pa=Uv*I,Pc=Ri*I*I,Pu=e*I,eta=Pu/Pa,M=Pu/w(nr);
  return {tit:'Motor de c.c. d\'imants permanents',enun:'Un motor de c.c. d\'imants permanents s\'alimenta a <b>'+Uv+' V</b> i consumeix <b>'+I+' A</b>. La resistència de l\'induït és <b>'+n(Ri)+' Ω</b> i gira a <b>'+nr+' min⁻¹</b>. Negligiu les pèrdues mecàniques.',
   ans:[['Fcem ε\'','V',e],['Potència útil','W',Pu],['Rendiment','%',eta*100],['Parell útil','N·m',M]],
   sol:[P('Fcem','Una part de la tensió es perd a la resistència de l\'induït; la resta és la fcem.','ε\' = U − R<sub>i</sub>·I',Uv+' − '+n(Ri)+' · '+I,'ε\' = '+f4(e)+' V'),
    P('Potència útil','Sense pèrdues mecàniques, la potència útil és la interna.','P<sub>u</sub> = ε\'·I',f4(e)+' · '+I,'P<sub>u</sub> = '+f4(Pu)+' W'),
    P('Rendiment','Comprovació: P<sub>abs</sub> = U·I = '+f4(Pa)+' W i P<sub>Cu</sub> = R<sub>i</sub>·I² = '+f4(Pc)+' W.','η = P<sub>u</sub>/P<sub>abs</sub>',f4(Pu)+' / '+f4(Pa),'η = '+f4(eta*100)+' %'),
    P('Parell útil','Primer passem la velocitat a rad/s.','ω = 2·π·n/60 ; M = P<sub>u</sub>/ω','ω = 2·π·'+nr+'/60 = '+f4(w(nr))+' rad/s · M = '+f4(Pu)+' / '+f4(w(nr)),'M = '+f4(M)+' N·m')]};
 }},
 serie:{nom:'Motor sèrie',nivell:'p',gen:function(){
  var Uv=rnd([110,125,150,200,220]),Ri=rnd([0.15,0.2,0.3,0.4]),Rs=rnd([0.1,0.15,0.2,0.25]),I=rnd([14,20,24,30,36]),nr=rnd([900,1200,1350,1600]),Pm=rnd([120,180,200,300]);
  var R=Ri+Rs,e=Uv-R*I,Pa=Uv*I,Pc=R*I*I,Pi=e*I,Pu=Pi-Pm,eta=Pu/Pa,M=Pu/w(nr);
  return {tit:'Motor de c.c. d\'excitació en sèrie',enun:'Un motor de c.c. sèrie s\'alimenta a <b>'+Uv+' V</b> i consumeix <b>'+I+' A</b>. R<sub>i</sub> = <b>'+n(Ri)+' Ω</b> i R<sub>s</sub> = <b>'+n(Rs)+' Ω</b>. Gira a <b>'+nr+' min⁻¹</b> i té unes pèrdues mecàniques de <b>'+Pm+' W</b>.',
   ans:[['Fcem ε\'','V',e],['Pèrdues al coure','W',Pc],['Potència útil','W',Pu],['Rendiment','%',eta*100],['Parell útil','N·m',M]],
   sol:[P('Corrents','En un motor sèrie el mateix corrent passa per l\'induït i per l\'inductor.','I = I<sub>i</sub> = I<sub>s</sub>','',I+' A'),
    P('Fcem','Es resten les caigudes a les dues resistències en sèrie.','ε\' = U − (R<sub>i</sub> + R<sub>s</sub>)·I',Uv+' − ('+n(Ri)+' + '+n(Rs)+') · '+I,'ε\' = '+f4(e)+' V'),
    P('Pèrdues al coure','Efecte Joule als dos debanats.','P<sub>Cu</sub> = (R<sub>i</sub> + R<sub>s</sub>)·I²',f4(R)+' · '+I+'²','P<sub>Cu</sub> = '+f4(Pc)+' W'),
    P('Potència interna i útil','A la potència interna s\'hi resten les pèrdues mecàniques.','P<sub>int</sub> = ε\'·I ; P<sub>u</sub> = P<sub>int</sub> − P<sub>mec</sub>',f4(e)+' · '+I+' = '+f4(Pi)+' W · '+f4(Pi)+' − '+Pm,'P<sub>u</sub> = '+f4(Pu)+' W'),
    P('Rendiment','','η = P<sub>u</sub>/P<sub>abs</sub> ; P<sub>abs</sub> = U·I',f4(Pu)+' / '+f4(Pa),'η = '+f4(eta*100)+' %'),
    P('Parell útil','','M = P<sub>u</sub>/ω ; ω = 2·π·n/60',f4(Pu)+' / '+f4(w(nr)),'M = '+f4(M)+' N·m')]};
 }},
 derivacio:{nom:'Motor derivació',nivell:'p',gen:function(){
  var Uv=rnd([120,180,220,240]),Rx=Uv/rnd([1,1.5,2,2.5]),Ri=rnd([0.25,0.3,0.5,0.6]),I=rnd([16,22,26,34,42]),nr=rnd([1000,1150,1400,1750]),Pm=rnd([90,150,220,260]);
  var Ix=Uv/Rx,Ii=I-Ix,e=Uv-Ri*Ii,Pa=Uv*I,Pci=Ri*Ii*Ii,Px=Uv*Ix,Pi=e*Ii,Pu=Pi-Pm,eta=Pu/Pa,M=Pu/w(nr);
  return {tit:'Motor de c.c. d\'excitació en derivació',enun:'Un motor de c.c. derivació s\'alimenta a <b>'+Uv+' V</b> i consumeix <b>'+I+' A</b>. R<sub>i</sub> = <b>'+n(Ri)+' Ω</b> i R<sub>exc</sub> = <b>'+f4(Rx)+' Ω</b>. Gira a <b>'+nr+' min⁻¹</b> amb unes pèrdues mecàniques de <b>'+Pm+' W</b>.',
   ans:[['Corrent de l\'induït','A',Ii],['Fcem ε\'','V',e],['Potència útil','W',Pu],['Rendiment','%',eta*100],['Parell útil','N·m',M]],
   sol:[P('Corrent d\'excitació','L\'inductor està en paral·lel: té tota la tensió U.','I<sub>exc</sub> = U / R<sub>exc</sub>',Uv+' / '+f4(Rx),'I<sub>exc</sub> = '+f4(Ix)+' A'),
    P('Corrent de l\'induït','El corrent de la línia es reparteix entre inductor i induït.','I<sub>i</sub> = I − I<sub>exc</sub>',I+' − '+f4(Ix),'I<sub>i</sub> = '+f4(Ii)+' A'),
    P('Fcem','Només hi ha caiguda a la resistència de l\'induït.','ε\' = U − R<sub>i</sub>·I<sub>i</sub>',Uv+' − '+n(Ri)+' · '+f4(Ii),'ε\' = '+f4(e)+' V'),
    P('Balanç de potències','P<sub>abs</sub> = U·I = '+f4(Pa)+' W · P<sub>Cu,i</sub> = R<sub>i</sub>·I<sub>i</sub>² = '+f4(Pci)+' W · P<sub>exc</sub> = U·I<sub>exc</sub> = '+f4(Px)+' W.','P<sub>int</sub> = ε\'·I<sub>i</sub> ; P<sub>u</sub> = P<sub>int</sub> − P<sub>mec</sub>',f4(e)+' · '+f4(Ii)+' = '+f4(Pi)+' W · '+f4(Pi)+' − '+Pm,'P<sub>u</sub> = '+f4(Pu)+' W'),
    P('Rendiment','','η = P<sub>u</sub>/P<sub>abs</sub>',f4(Pu)+' / '+f4(Pa),'η = '+f4(eta*100)+' %'),
    P('Parell útil','','M = P<sub>u</sub>/ω','ω = '+f4(w(nr))+' rad/s · M = '+f4(Pu)+' / '+f4(w(nr)),'M = '+f4(M)+' N·m')]};
 }},
 arrencada:{nom:'Arrencada i velocitat',nivell:'p',gen:function(){
  var Uv=rnd([110,150,200,240]),Ri=rnd([0.3,0.4,0.5,0.6]),I1=rnd([20,25,30,40]),k=rnd([1.5,2,2.5]),n1=rnd([1100,1300,1500,1700]),I2=Math.round(I1*rnd([0.4,0.5,0.6]));
  var Iarr=Uv/Ri,Imax=k*I1,Ra=Uv/Imax-Ri,e1=Uv-Ri*I1,e2=Uv-Ri*I2,n2=n1*e2/e1;
  return {tit:'Arrencada i velocitat d\'un motor d\'excitació independent',enun:'Un motor de c.c. d\'excitació independent s\'alimenta a <b>'+Uv+' V</b> i té R<sub>i</sub> = <b>'+n(Ri)+' Ω</b>. A plena càrrega consumeix <b>'+I1+' A</b> i gira a <b>'+n1+' min⁻¹</b>. Es vol limitar el corrent d\'arrencada a <b>'+n(k)+'</b> vegades el nominal. Més tard la càrrega baixa i el corrent passa a <b>'+I2+' A</b> (flux constant).',
   ans:[['Corrent d\'arrencada directa','A',Iarr],['Resistència d\'arrencada','Ω',Ra],['Fcem a plena càrrega','V',e1],['Velocitat amb '+I2+' A','min⁻¹',n2]],
   sol:[P('Arrencada directa','A l\'arrencada el motor està aturat: n = 0 i per tant ε\' = 0. Només limita el corrent R<sub>i</sub>.','I<sub>arr</sub> = U / R<sub>i</sub>',Uv+' / '+n(Ri),'I<sub>arr</sub> = '+f4(Iarr)+' A'),
    P('Resistència d\'arrencada','Es posa R<sub>a</sub> en sèrie amb l\'induït perquè I = '+n(k)+' · '+I1+' = '+f4(Imax)+' A.','I<sub>màx</sub> = U / (R<sub>i</sub> + R<sub>a</sub>) → R<sub>a</sub> = U/I<sub>màx</sub> − R<sub>i</sub>',Uv+' / '+f4(Imax)+' − '+n(Ri),'R<sub>a</sub> = '+f4(Ra)+' Ω'),
    P('Fcem a plena càrrega','','ε\'₁ = U − R<sub>i</sub>·I₁',Uv+' − '+n(Ri)+' · '+I1,'ε\'₁ = '+f4(e1)+' V'),
    P('Nova velocitat','Amb flux constant, la fcem és proporcional a la velocitat. Primer: ε\'₂ = '+Uv+' − '+n(Ri)+' · '+I2+' = '+f4(e2)+' V.','n₂ = n₁ · ε\'₂ / ε\'₁',n1+' · '+f4(e2)+' / '+f4(e1),'n₂ = '+f4(n2)+' min⁻¹')]};
 }},
 asincron:{nom:'Motor asíncron trifàsic',nivell:'p',gen:function(){
  var p=rnd([1,2,3]),f=50,ns=60*f/p,s=rnd([0.02,0.03,0.04,0.05]),nr=Math.round(ns*(1-s)),Pu=rnd([1100,2200,3000,4000,7500]),Uv=400,cs=rnd([0.78,0.8,0.83,0.85,0.87]),eta=rnd([0.8,0.84,0.86,0.89]);
  var Pa=Pu/eta,I=Pa/(Math.sqrt(3)*Uv*cs);I=Math.round(I*10)/10;Pa=Math.sqrt(3)*Uv*I*cs;eta=Pu/Pa;var M=Pu/w(nr);
  return {tit:'Motor asíncron trifàsic',enun:'La placa d\'un motor asíncron trifàsic indica: <b>'+(Pu/1000).toString().replace('.',',')+' kW</b> · <b>400 V</b> · <b>50 Hz</b> · <b>'+n(I)+' A</b> · <b>cos φ = '+n(cs)+'</b> · <b>'+f4(nr)+' min⁻¹</b>.',
   ans:[['Nombre de pols','',2*p],['Lliscament','%',s*100],['Potència absorbida','W',Pa],['Rendiment','%',eta*100],['Parell útil','N·m',M]],
   sol:[P('Velocitat de sincronisme','És la velocitat de sincronisme immediatament superior a la del rotor (3000, 1500, 1000, 750 min⁻¹ a 50 Hz).','n<sub>s</sub> = 60·f/p','60 · 50 / '+p+' = '+f4(ns)+' min⁻¹','p = '+p+' parells → '+(2*p)+' pols'),
    P('Lliscament','','s = (n<sub>s</sub> − n)/n<sub>s</sub>','('+f4(ns)+' − '+f4(nr)+') / '+f4(ns),'s = '+f4(s)+' = '+f4(s*100)+' %'),
    P('Potència absorbida','La placa dóna la potència útil; l\'absorbida es calcula amb la tensió i el corrent de línia.','P<sub>abs</sub> = √3·U·I·cos φ','√3 · 400 · '+n(I)+' · '+n(cs),'P<sub>abs</sub> = '+f4(Pa)+' W'),
    P('Rendiment','','η = P<sub>u</sub>/P<sub>abs</sub>',Pu+' / '+f4(Pa),'η = '+f4(eta*100)+' %'),
    P('Parell útil','','M = P<sub>u</sub>/ω ; ω = 2·π·n/60','ω = '+f4(w(nr))+' rad/s · M = '+Pu+' / '+f4(w(nr)),'M = '+f4(M)+' N·m')]};
 }}
},
test:[
 ['En un motor de c.c., la força contraelectromotriu…',['és proporcional a la velocitat de gir (amb flux constant)','és màxima a l\'arrencada','és igual a la tensió d\'alimentació','no depèn de la velocitat'],0],
 ['Un motor de c.c. de 48 V, R<sub>i</sub> = 0,4 Ω, consumeix 10 A. La fcem és:',['44 V','48 V','52 V','4 V'],0],
 ['Per què el corrent d\'arrencada d\'un motor de c.c. és tan gran?',['Perquè amb el motor aturat la fcem és zero','Perquè la resistència de l\'induït augmenta','Perquè el flux és màxim','Perquè la tensió puja'],0],
 ['Quin motor de c.c. no ha de funcionar mai en buit?',['El motor sèrie','El motor derivació','El motor d\'excitació independent','El motor d\'imants permanents'],0],
 ['En un motor derivació alimentat a 200 V, R<sub>exc</sub> = 100 Ω i I = 22 A. El corrent de l\'induït és:',['20 A','22 A','24 A','2 A'],0],
 ['Un motor dóna 3 kW útils i absorbeix 3,6 kW. El rendiment és:',['83,33 %','120 %','16,67 %','60 %'],0],
 ['Un motor gira a 1000 min⁻¹ i dóna 2094 W. El parell útil és aproximadament:',['20 N·m','2,094 N·m','209,4 N·m','125,7 N·m'],0],
 ['La velocitat de sincronisme d\'un motor de 6 pols connectat a 50 Hz és:',['1000 min⁻¹','3000 min⁻¹','1500 min⁻¹','500 min⁻¹'],0],
 ['Un motor asíncron de 2 pols a 50 Hz gira a 2880 min⁻¹. El lliscament és:',['4 %','2,88 %','96 %','1,2 %'],0],
 ['Què indica la potència que hi ha a la placa de característiques d\'un motor?',['La potència útil a l\'eix','La potència absorbida de la xarxa','Les pèrdues','La potència reactiva'],0],
 ['En un motor asíncron, el rotor gira…',['una mica més lent que el camp giratori','exactament a la velocitat de sincronisme','més ràpid que el camp giratori','a una velocitat que no depèn de la freqüència'],0],
 ['Com s\'inverteix el sentit de gir d\'un motor asíncron trifàsic?',['Permutant dues fases','Canviant el neutre de lloc','Invertint la polaritat de la xarxa','Reduint la tensió'],0],
 ['La potència interna (electromagnètica) d\'un motor de c.c. és:',['ε\'·I<sub>i</sub>','U·I','R<sub>i</sub>·I<sub>i</sub>²','M·n'],0],
 ['En un motor de c.c. d\'excitació independent, si el corrent de l\'induït disminueix (flux constant), la velocitat…',['augmenta una mica','disminueix molt','es fa zero','no canvia gens'],0],
 ['Quina funció tenen el col·lector i les escombretes d\'un motor de c.c.?',['Invertir el sentit del corrent a l\'induït perquè el parell no canviï de sentit','Crear el camp magnètic de l\'estator','Reduir les pèrdues al ferro','Mesurar la velocitat'],0],
 ['Un motor trifàsic de 400 V consumeix 10 A amb cos φ = 0,8. La potència absorbida és:',['5543 W','3200 W','4000 W','9600 W'],0],
 ['En un motor de c.c., la potència perduda per efecte Joule als debanats s\'anomena…',['pèrdues al coure','pèrdues al ferro','pèrdues mecàniques','potència útil'],0],
 ['Un motor sèrie de c.c. té el parell d\'arrencada…',['molt gran','molt petit','nul','igual al nominal'],0],
 ['La velocitat de sincronisme d\'un motor de 2 pols a 50 Hz és:',['3000 min⁻¹','1500 min⁻¹','50 min⁻¹','6000 min⁻¹'],0],
 ['Un motor asíncron de 4 pols a 50 Hz que gira a 1500 min⁻¹ tindria un lliscament de…',['0 %, i no podria fer parell','4 %','100 %','50 %'],0],
 ['Per limitar el corrent d\'arrencada d\'un motor de c.c. es fa servir…',['un reòstat d\'arrencada en sèrie amb l\'induït','un condensador en paral·lel','un transformador','més tensió'],0],
 ['La potència útil d\'un motor que dona 30 N·m a 1000 min⁻¹ és aproximadament:',['3,14 kW','30 kW','1,59 kW','314 W'],0],
 ['L\'inductor d\'un motor de c.c. està a…',['l\'estator','el rotor','el col·lector','les escombretes'],0],
 ['Un motor que absorbeix 5 kW i té η = 0,8 perd:',['1 kW','4 kW','0,8 kW','6,25 kW'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([24,48,110,220]),Ri=p([0.2,0.4,0.5,1]),I=p([5,8,10,20]),e=U-Ri*I;return T.q('Motor de c.c.: U = '+U+' V, Rᵢ = '+n(Ri)+' Ω, I = '+I+' A. La fcem és:',e,[U+Ri*I,U-Ri*I*I,U/Ri],'V')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([48,110,230]),Ri=p([0.3,0.5,0.8]),I=p([6,10,15]),e=U-Ri*I;return T.q('Motor de c.c. sense pèrdues mecàniques: U = '+U+' V, Rᵢ = '+n(Ri)+' Ω, I = '+I+' A. La potència útil és:',e*I,[U*I,Ri*I*I,U*I+Ri*I*I],'W')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Pa=p([1500,2400,3000,5000]),Pu=Pa*p([0.75,0.8,0.85,0.9]);return T.q('Un motor absorbeix '+Pa+' W i en dona '+f(Pu)+' W útils. El rendiment és:',Pu/Pa*100,[Pa/Pu*100,(Pa-Pu)/Pa*100,Pu/Pa],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var P=p([750,1500,2200,4000]),nr=p([960,1440,1450,2880]),w=2*PI*nr/60;return T.q('Un motor de '+P+' W gira a '+nr+' min⁻¹. El parell útil és:',P/w,[P/nr,P*w,P*60/nr],'N·m')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var pol=p([2,4,6,8]),fr=p([50,60]),ns=60*fr/(pol/2);return T.q('Velocitat de sincronisme d\'un motor de '+pol+' pols a '+fr+' Hz:',ns,[60*fr/pol,ns*2,fr*pol],'min⁻¹')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var pol=p([2,4,6]),ns=3000/(pol/2),s=p([0.02,0.03,0.04,0.05]),nr=Math.round(ns*(1-s));return T.q('Un motor asíncron de '+pol+' pols a 50 Hz gira a '+nr+' min⁻¹. El lliscament és:',(ns-nr)/ns*100,[(ns-nr)/nr*100,nr/ns*100,(ns-nr)],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([110,200,230]),Ri=p([0.25,0.4,0.5,1]);return T.q('Motor de c.c. amb U = '+U+' V i Rᵢ = '+n(Ri)+' Ω. El corrent d\'arrencada directa és:',U/Ri,[U*Ri,U/Ri/10,U],'A')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=400,I=p([8,10,12,16]),c=p([0.8,0.82,0.85]),P=Math.sqrt(3)*U*I*c;return T.q('Potència absorbida per un motor trifàsic: 400 V, '+I+' A, cos φ = '+n(c)+':',P,[U*I*c,3*U*I*c,Math.sqrt(3)*U*I],'W')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([110,220,230]),Rx=p([55,110,115,220]),I=p([12,20,25]),Ix=U/Rx;return T.q('Motor derivació: U = '+U+' V, R_exc = '+Rx+' Ω, I línia = '+I+' A. El corrent de l\'induït és:',I-Ix,[I+Ix,Ix,I],'A')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=230,Ri=0.4,I1=p([20,25,30]),I2=p([10,12,15]),n1=p([1400,1450,1500]),e1=U-Ri*I1,e2=U-Ri*I2;return T.q('Motor d\'excitació independent (flux constant) a '+n1+' min⁻¹ amb ε\' = '+f(e1)+' V. Si ε\' passa a '+f(e2)+' V, gira a:',n1*e2/e1,[n1*e1/e2,n1,n1*I2/I1],'min⁻¹')}
]};
})();
