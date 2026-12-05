/* Bloc de cinemàtica i dinàmica de màquines: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,g=9.81,PI=Math.PI,rad=function(a){return a*PI/180};
function w(nr){return 2*PI*nr/60}
window.BLOC={titol:'Cinemàtica i dinàmica de màquines',tipus:{
 politges:{nom:'Politges i engranatges',nivell:'b',gen:function(){
  var n1=rnd([960,1200,1440,1800,2850]),d1=rnd([60,75,90,100]),d2=rnd([180,225,250,300]),z1=rnd([12,14,16,20]),z2=rnd([36,42,48,60]);
  var n2=n1*d1/d2,n3=n2*z1/z2,i=d1/d2*z1/z2;
  return {tit:'Transmissió de dues etapes',enun:'Un motor gira a <b>'+n1+' min⁻¹</b>. La seva politja de <b>'+d1+' mm</b> mou, amb una corretja, una politja de <b>'+d2+' mm</b>. Al mateix eix d\'aquesta hi ha un pinyó de <b>'+z1+' dents</b> que engrana amb una roda de <b>'+z2+' dents</b>.',
   ans:[['Velocitat de l\'eix intermedi','min⁻¹',n2],['Velocitat de sortida','min⁻¹',n3],['Relació de transmissió total i = n<sub>s</sub>/n<sub>e</sub>','',i]],
   sol:[P('Etapa de politges','La corretja té la mateixa velocitat lineal a les dues politges.','n₁·d₁ = n₂·d₂',n1+' · '+d1+' / '+d2,'n₂ = '+f4(n2)+' min⁻¹'),
    P('Etapa d\'engranatges','Per cada dent que passa en una roda, en passa una a l\'altra.','n₂·z₁ = n₃·z₂',f4(n2)+' · '+z1+' / '+z2,'n₃ = '+f4(n3)+' min⁻¹'),
    P('Relació total','És el producte de les relacions de cada etapa.','i = (d₁/d₂)·(z₁/z₂)','('+d1+'/'+d2+') · ('+z1+'/'+z2+')','i = '+f4(i)+' (comprovació: '+f4(n3)+'/'+n1+' ✔)')]};
 }},
 reductor:{nom:'Motor i reductor',nivell:'p',gen:function(){
  var Pm=rnd([0.75,1.1,1.5,2.2,3,4]),nm=rnd([1400,1430,1450,2880]),k=rnd([10,15,25,30,50]),eta=rnd([0.8,0.85,0.9,0.94]);
  var P1=Pm*1000,P2=P1*eta,n2=nm/k,M1=P1/w(nm),M2=P2/w(n2),Pd=P1-P2;
  return {tit:'Motor amb reductor',enun:'Un motor de <b>'+n(Pm)+' kW</b> gira a <b>'+nm+' min⁻¹</b> i mou un reductor de relació <b>i = 1/'+k+'</b> i rendiment <b>'+n(eta)+'</b>.',
   ans:[['Parell del motor','N·m',M1],['Velocitat de sortida','min⁻¹',n2],['Potència de sortida','W',P2],['Parell de sortida','N·m',M2],['Potència dissipada','W',Pd]],
   sol:[P('Parell del motor','','M₁ = P₁/ω₁ ; ω₁ = 2·π·n₁/60','ω₁ = '+f4(w(nm))+' rad/s · M₁ = '+f4(P1)+' / '+f4(w(nm)),'M₁ = '+f4(M1)+' N·m'),
    P('Velocitat de sortida','','n₂ = i·n₁',nm+' / '+k,'n₂ = '+f4(n2)+' min⁻¹'),
    P('Potència de sortida','El reductor perd una part de la potència.','P₂ = η·P₁',n(eta)+' · '+f4(P1),'P₂ = '+f4(P2)+' W'),
    P('Parell de sortida','També es pot fer M₂ = M₁·η/i.','M₂ = P₂/ω₂','ω₂ = '+f4(w(n2))+' rad/s · M₂ = '+f4(P2)+' / '+f4(w(n2)),'M₂ = '+f4(M2)+' N·m'),
    P('Potència dissipada','','P<sub>d</sub> = P₁ − P₂',f4(P1)+' − '+f4(P2),'P<sub>d</sub> = '+f4(Pd)+' W')]};
 }},
 elevador:{nom:'Tambor que eleva una càrrega',nivell:'p',gen:function(){
  var m=rnd([150,250,320,500,800]),v=rnd([0.3,0.4,0.6,0.8,1]),D=rnd([0.2,0.25,0.32,0.4]),eta=rnd([0.75,0.8,0.85,0.9]),h=rnd([6,8,10,15]);
  var F=m*g,r=D/2,wt=v/r,nt=wt*60/(2*PI),Mt=F*r,Pu=F*v,Pm=Pu/eta,t=h/v,E=Pm*t;
  return {tit:'Grua amb tambor',enun:'Una grua eleva una càrrega de <b>'+m+' kg</b> a <b>'+n(v)+' m/s</b> constants. El cable s\'enrotlla en un tambor de <b>'+(D*1000)+' mm</b> de diàmetre. El rendiment del conjunt motor-reductor és <b>'+n(eta)+'</b>.',
   ans:[['Velocitat de gir del tambor','min⁻¹',nt],['Parell al tambor','N·m',Mt],['Potència útil','W',Pu],['Potència consumida','W',Pm],['Energia consumida per pujar '+h+' m','kJ',E/1000]],
   sol:[P('Velocitat del tambor','El cable surt a la velocitat de la perifèria del tambor.','ω = v/r ; n = ω·60/(2·π)','ω = '+n(v)+' / '+n(r)+' = '+f4(wt)+' rad/s','n = '+f4(nt)+' min⁻¹'),
    P('Força i parell al tambor','A velocitat constant, la força del cable iguala el pes.','F = m·g ; M = F·r','F = '+m+' · 9,81 = '+f4(F)+' N · M = '+f4(F)+' · '+n(r),'M = '+f4(Mt)+' N·m'),
    P('Potència útil','','P<sub>u</sub> = F·v',f4(F)+' · '+n(v),'P<sub>u</sub> = '+f4(Pu)+' W'),
    P('Potència consumida','','P = P<sub>u</sub>/η',f4(Pu)+' / '+n(eta),'P = '+f4(Pm)+' W'),
    P('Energia consumida','Primer el temps de pujada: t = h/v = '+f4(t)+' s.','E = P·t',f4(Pm)+' · '+f4(t),'E = '+f4(E/1000)+' kJ')]};
 }},
 vehicle:{nom:'Vehicle en pendent i bateria',nivell:'p',gen:function(){
  var m=rnd([85,100,120,140]),phi=rnd([3,4,5,7,9]),kmh=rnd([10,12,15,18,20]),Uv=rnd([24,36,48]),C=rnd([8,10,12,15]),eta=rnd([0.72,0.78,0.8,0.85]);
  var v=kmh/3.6,F=m*g*Math.sin(rad(phi)),Pu=F*v,Pb=Pu/eta,E=Uv*C,t=E/Pb,d=kmh*t;
  return {tit:'Vehicle elèctric en una pujada',enun:'Un vehicle elèctric lleuger de <b>'+m+' kg</b> (amb el conductor) puja un pendent de <b>'+phi+'°</b> a <b>'+kmh+' km/h</b> constants. La bateria és de <b>'+Uv+' V</b> i <b>'+C+' A·h</b> i el rendiment de la cadena motor-transmissió és <b>'+n(eta)+'</b>. Negligiu les resistències a l\'avanç.',
   ans:[['Força de tracció','N',F],['Potència a les rodes','W',Pu],['Potència de la bateria','W',Pb],['Energia de la bateria','W·h',E],['Autonomia en pujada','km',d]],
   sol:[P('Força de tracció','A velocitat constant només cal vèncer la component del pes paral·lela a la pendent.','F = m·g·sin φ',m+' · 9,81 · sin '+phi+'°','F = '+f4(F)+' N'),
    P('Potència a les rodes','','P = F·v ; v = '+kmh+'/3,6 = '+f4(v)+' m/s',f4(F)+' · '+f4(v),'P = '+f4(Pu)+' W'),
    P('Potència de la bateria','','P<sub>bat</sub> = P/η',f4(Pu)+' / '+n(eta),'P<sub>bat</sub> = '+f4(Pb)+' W'),
    P('Energia de la bateria','','E = U·C',Uv+' · '+C,'E = '+f4(E)+' W·h'),
    P('Autonomia','Temps: t = E/P<sub>bat</sub> = '+f4(t)+' h.','d = v·t',kmh+' · '+f4(t),'d = '+f4(d)+' km')]};
 }},
 mrua:{nom:'Acceleració (MRUA)',nivell:'b',gen:function(){
  var m=rnd([900,1200,1500,1800]),kmh=rnd([50,72,90,100]),t=rnd([6,8,10,12]);
  var v=kmh/3.6,a=v/t,F=m*a,x=0.5*a*t*t,Pw=F*v,Ec=0.5*m*v*v;
  return {tit:'Arrencada d\'un vehicle',enun:'Un vehicle de <b>'+m+' kg</b> arrenca i arriba a <b>'+kmh+' km/h</b> en <b>'+t+' s</b> amb acceleració constant en pla. Negligiu les resistències.',
   ans:[['Acceleració','m/s²',a],['Distància recorreguda','m',x],['Força de tracció','N',F],['Potència en arribar a '+kmh+' km/h','kW',Pw/1000],['Energia cinètica final','kJ',Ec/1000]],
   sol:[P('Acceleració','','a = (v − v₀)/t','('+f4(v)+' − 0) / '+t,'a = '+f4(a)+' m/s²'),
    P('Distància','','x = ½·a·t²','0,5 · '+f4(a)+' · '+t+'²','x = '+f4(x)+' m'),
    P('Força','Segona llei de Newton.','F = m·a',m+' · '+f4(a),'F = '+f4(F)+' N'),
    P('Potència final','Amb força constant, la potència és màxima al final.','P = F·v',f4(F)+' · '+f4(v),'P = '+f4(Pw/1000)+' kW'),
    P('Energia cinètica','És igual al treball de la força: F·x = '+f4(F*x/1000)+' kJ ✔','E<sub>c</sub> = ½·m·v²','0,5 · '+m+' · '+f4(v)+'²','E<sub>c</sub> = '+f4(Ec/1000)+' kJ')]};
 }}
},
test:[
 ['Un motor gira a 1500 min⁻¹. La seva velocitat angular és:',['157,1 rad/s','25 rad/s','1500 rad/s','9425 rad/s'],0],
 ['Una politja de 100 mm a 1200 min⁻¹ mou una de 300 mm. Aquesta gira a:',['400 min⁻¹','3600 min⁻¹','1200 min⁻¹','300 min⁻¹'],0],
 ['Dos engranatges exteriors engranats giren…',['en sentit contrari','en el mateix sentit','a la mateixa velocitat sempre','sense relació entre ells'],0],
 ['Un reductor amb i = n₂/n₁ = 1/10 i η = 1. El parell de sortida respecte del d\'entrada és…',['10 vegades més gran','10 vegades més petit','igual','100 vegades més gran'],0],
 ['Un motor de 3 kW mou un reductor de rendiment 0,8. La potència de sortida és:',['2,4 kW','3,75 kW','3 kW','0,6 kW'],0],
 ['El rendiment total d\'un motor (η = 0,9) i un reductor (η = 0,8) és:',['0,72','1,7','0,85','0,1'],0],
 ['Una roda de 0,6 m de diàmetre gira a 10 rad/s. La velocitat del vehicle és:',['3 m/s','6 m/s','0,6 m/s','60 m/s'],0],
 ['Per pujar una càrrega de 100 kg a 0,5 m/s cal una potència útil de:',['490,5 W','50 W','981 W','200 W'],0],
 ['Una bateria de 36 V i 10 A·h emmagatzema:',['360 W·h','3,6 W·h','46 W·h','36 kW·h'],0],
 ['En un tren d\'engranatges de dues etapes, la relació total és…',['el producte de les relacions de cada etapa','la suma de les relacions','la mitjana de les relacions','la relació de la primera etapa'],0],
 ['Un vehicle de 1000 kg accelera a 2 m/s². La força neta és:',['2000 N','500 N','9810 N','1000 N'],0],
 ['La força per pujar un vehicle de 100 kg per un pendent de 30° a velocitat constant (sense fregaments) és:',['490,5 N','981 N','849,6 N','100 N'],0],
 ['Un cargol sense fi d\'una entrada que engrana amb una roda de 40 dents té una relació de transmissió de:',['1/40','40','1/20','1'],0],
 ['Un motor dóna 50 N·m a 3000 min⁻¹. La seva potència és aproximadament:',['15,7 kW','150 kW','2,5 kW','157 W'],0],
 ['Una transmissió amb i = n₂/n₁ = 0,25 és…',['un reductor','un multiplicador','una transmissió directa','impossible'],0],
 ['La velocitat lineal d\'una corretja és la mateixa a les dues politges perquè…',['no llisca','les politges són iguals','giren al mateix sentit','té rendiment 1'],0],
 ['Un pinyó de 20 dents a 900 min⁻¹ engrana amb una roda de 60 dents. Aquesta gira a:',['300 min⁻¹','2700 min⁻¹','900 min⁻¹','60 min⁻¹'],0],
 ['La potència d\'una força de 500 N que mou un cos a 2 m/s és:',['1000 W','250 W','500 W','2,5 W'],0],
 ['Un vehicle de 1200 kg a 20 m/s té una energia cinètica de:',['240 kJ','24 kJ','480 kJ','12 kJ'],0],
 ['Si un reductor té pèrdues, el parell de sortida és…',['més petit que M₁/i','exactament M₁/i','més gran que M₁/i','igual a M₁'],0],
 ['Per elevar 50 kg a 3 m d\'alçada cal una energia potencial de:',['1471,5 J','150 J','490,5 J','14,7 J'],0],
 ['Un motor de 1500 W funciona 2 h. Consumeix:',['3 kWh','0,75 kWh','3000 kWh','750 Wh'],0],
 ['36 km/h equivalen a:',['10 m/s','3,6 m/s','129,6 m/s','36 m/s'],0],
 ['La força tractora d\'un vehicle que avança a velocitat constant en pla i sense resistències és:',['zero','igual al pes','igual a m·a','màxima'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var n1=p([960,1200,1440,2800]),d1=p([60,80,100]),d2=p([150,200,240,300]);return T.q('Politja motriu de '+d1+' mm a '+n1+' min⁻¹ i politja conduïda de '+d2+' mm. La conduïda gira a:',n1*d1/d2,[n1*d2/d1,n1*(d2-d1)/d2,n1],'min⁻¹')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var n1=p([600,900,1200,1500]),z1=p([12,15,20]),z2=p([36,45,60,80]);return T.q('Un pinyó de '+z1+' dents a '+n1+' min⁻¹ engrana amb una roda de '+z2+' dents. Aquesta gira a:',n1*z1/z2,[n1*z2/z1,n1-z2+z1,n1],'min⁻¹')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var a=p([12,15,18]),b=p([36,45,54]),c=p([10,14,16]),d=p([40,56,64]);return T.q('Tren de dues etapes: '+a+'/'+b+' i '+c+'/'+d+' dents. La relació total i = n_s/n_e és:',a/b*c/d,[a/b+c/d,b/a*d/c,a*c/(b+d)])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var nr=p([300,600,1000,1440,3000]);return T.q('Velocitat angular d\'un eix que gira a '+nr+' min⁻¹:',2*PI*nr/60,[nr/60,2*PI*nr,nr*60/(2*PI)],'rad/s')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var w=p([5,10,20,40]),D=p([0.3,0.5,0.6,0.8]);return T.q('Una roda de '+n(D)+' m de diàmetre gira a '+w+' rad/s. La velocitat lineal és:',w*D/2,[w*D,w/D,w*D/4],'m/s')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var M=p([20,40,80,150]),nr=p([500,1000,1450,3000]),P=M*2*PI*nr/60;return T.q('Un eix transmet '+M+' N·m a '+nr+' min⁻¹. La potència és:',P,[M*nr,M*nr/60,P/1000],'W')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var M1=p([10,15,20,30]),k=p([5,10,20,30]),e=p([0.8,0.85,0.9]);return T.q('Un reductor 1:'+k+' amb rendiment '+n(e)+' rep '+M1+' N·m. El parell de sortida és:',M1*k*e,[M1*k,M1*k/e,M1/k*e],'N·m')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([800,1000,1200,1500]),v=p([10,15,20,25]),Ec=0.5*m*v*v;return T.q('Energia cinètica d\'un vehicle de '+m+' kg a '+v+' m/s:',Ec/1000,[m*v*v/1000,0.5*m*v/1000,Ec/1000/2],'kJ')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([80,100,120,1000]),a=p([3,5,8,10]),F=m*g*Math.sin(a*PI/180);return T.q('Força per pujar a velocitat constant un vehicle de '+m+' kg per una pendent de '+a+'° (sense fregaments):',F,[m*g*Math.cos(a*PI/180),m*g,m*g*Math.tan(a*PI/180)*2],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var U=p([12,24,36,48]),C=p([7,10,12,20]);return T.q('Energia d\'una bateria de '+U+' V i '+C+' A·h:',U*C,[U/C,U+C,U*C*3.6],'W·h')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var E=p([360,480,720,1000]),P=p([120,180,240,250]);return T.q('Una bateria de '+E+' W·h alimenta un motor que consumeix '+P+' W. Quant dura?',E/P,[P/E,E/P*60,E*P/1000],'h')}
]};
})();
