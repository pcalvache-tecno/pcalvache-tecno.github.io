/* 3r ESO · Màquines i treball, màquines simples */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,g=9.8;
var OBJ=[['una caixa de llibres',[18,24,32]],['un sac de ciment',[25,35,40]],['una bicicleta',[12,15,18]],['una rentadora',[60,70,80]],['un piano petit',[150,180]],['una moto',[110,130,160]]];
window.BLOC={titol:'Màquines i treball · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 pes:{nom:'Massa i pes',nivell:'b',gen:function(){
  var o=rnd(OBJ),m=rnd(o[1]),Pw=m*g,Pn=rnd([98,196,343,490,637]),mn=Pn/g;
  return {tit:'Massa i pes',enun:'a) Calcula el pes de '+o[0]+' de <b>'+m+' kg</b>. b) Una càrrega pesa <b>'+Pn+' N</b>: quina massa té?',
   ans:[['a) Pes','N',Pw],['b) Massa','kg',mn]],
   sol:[P('a) Pes','El pes és la força amb què la Terra atrau el cos.','P = m·g',m+' · 9,8',f4(Pw)+' N'),P('b) Massa','Aïllem la massa de la fórmula del pes.','m = P/g',Pn+' / 9,8',f4(mn)+' kg')]};
 }},
 treball:{nom:'Treball i potència',nivell:'b',gen:function(){
  var m=rnd([20,35,50,80,120,250]),h=rnd([3,4,6,10,12,18]),t=rnd([10,15,20,30,45,60]),F=m*g,W=F*h,Pw=W/t;
  return {tit:'Treball i potència d\'una grua',enun:'Una grua puja una càrrega de <b>'+m+' kg</b> fins a <b>'+h+' m</b> d\'alçada en <b>'+t+' s</b>.',
   ans:[['Pes de la càrrega','N',F],['Treball','J',W],['Potència','W',Pw],['Potència','kW',Pw/1000],['Potència','CV',Pw/736]],
   sol:[P('Pes','La força que cal fer per pujar-la és el seu pes.','P = m·g',m+' · 9,8',f4(F)+' N'),P('Treball','','W = F·s',f4(F)+' · '+h,f4(W)+' J'),P('Potència','','P = W/t',f4(W)+' / '+t,f4(Pw)+' W'),
    P('Canvi d\'unitats','Factors de conversió: 1 kW = 1000 W i 1 CV = 736 W.','','('+f4(Pw)+'/1000) kW · ('+f4(Pw)+'/736) CV',f4(Pw/1000)+' kW · '+f4(Pw/736)+' CV')]};
 }},
 rendiment:{nom:'Rendiment',nivell:'p',gen:function(){
  var k=rnd([0,1,2]),E=rnd([20000,32000,48000,60000,75000]),e=rnd([20,30,40,45,65,70,80,90]),Wu=E*e/100;
  if(k===0)return {tit:'Rendiment d\'una màquina',enun:'Una màquina consumeix <b>'+f4(E)+' J</b> i en fa <b>'+f4(Wu)+' J</b> de treball útil.',ans:[['Rendiment','%',e],['Energia perduda','J',E-Wu]],
   sol:[P('Rendiment','','η = W<sub>útil</sub>/W<sub>consumit</sub> · 100',f4(Wu)+' / '+f4(E)+' · 100',e+' %'),P('Energia perduda','La resta es transforma en calor, soroll…','E<sub>perduda</sub> = W<sub>c</sub> − W<sub>u</sub>',f4(E)+' − '+f4(Wu),f4(E-Wu)+' J')]};
  if(k===1)return {tit:'Treball útil',enun:'El motor d\'una cinta transportadora té un rendiment del <b>'+e+' %</b> i consumeix <b>'+f4(E)+' J</b>.',ans:[['Treball útil','J',Wu]],
   sol:[P('Treball útil','Aïllem el treball útil de la fórmula del rendiment.','W<sub>u</sub> = η/100 · W<sub>c</sub>',e+'/100 · '+f4(E),f4(Wu)+' J')]};
  return {tit:'Energia consumida',enun:'Una màquina amb un rendiment del <b>'+e+' %</b> ha de fer un treball útil de <b>'+f4(Wu)+' J</b>. Quanta energia consumeix?',ans:[['Energia consumida','J',E]],
   sol:[P('Energia consumida','Com que no s\'aprofita tota l\'energia, en cal més que el treball útil.','W<sub>c</sub> = W<sub>u</sub> · 100/η',f4(Wu)+' · 100/'+e,f4(E)+' J')]};
 }},
 palanca:{nom:'Palanca',nivell:'p',gen:function(){
  var gr=rnd([1,2,3]),R=rnd([150,240,360,450,600,800]),bR,bF;
  if(gr===1){bR=rnd([0.2,0.3,0.4,0.5]);bF=rnd([0.8,1,1.2,1.5])}else if(gr===2){bR=rnd([0.2,0.3,0.4]);bF=rnd([1,1.2,1.5])}else{bF=rnd([0.1,0.15,0.2]);bR=rnd([0.4,0.5,0.6])}
  var F=R*bR/bF,i=R/F,ex={1:'el fulcre és entre la força i la resistència',2:'la resistència és entre el fulcre i la força',3:'la força és entre el fulcre i la resistència'};
  return {tit:'Palanca de '+gr+(gr===1?'r':gr===2?'n':'r')+' grau',enun:'En una palanca, '+ex[gr]+'. La resistència és de <b>'+R+' N</b> a <b>'+n(bR)+' m</b> del fulcre i la força es fa a <b>'+n(bF)+' m</b> del fulcre.',
   ans:[['Força necessària','N',F],['Avantatge mecànic i','',i]],
   sol:[P('Llei de la palanca','Força per braç de la força = resistència per braç de la resistència.','F·B<sub>F</sub> = R·B<sub>R</sub>','F·'+n(bF)+' = '+R+'·'+n(bR)+' → F = '+f4(R*bR)+'/'+n(bF),f4(F)+' N'),
    P('Avantatge mecànic',i>1?'i > 1: fem menys força que la càrrega (avantatge mecànic).':'i < 1: cal fer més força que la càrrega (desavantatge mecànic), però guanyem precisió i velocitat.','i = R/F',R+' / '+f4(F),'i = '+f4(i))]};
 }},
 politges:{nom:'Politges i polispasts',nivell:'p',gen:function(){
  var m=rnd([40,60,90,120,150,300]),nm=rnd([2,3,4]),R=m*g;
  return {tit:'Politges i polispast',enun:'Volem pujar una càrrega de <b>'+m+' kg</b>. Calcula la força necessària amb una politja fixa, amb una politja mòbil i amb un polispast de <b>'+nm+' politges mòbils</b>.',
   ans:[['Pes de la càrrega','N',R],['Politja fixa','N',R],['Politja mòbil','N',R/2],['Polispast','N',R/(2*nm)]],
   sol:[P('Pes','','P = m·g',m+' · 9,8',f4(R)+' N'),P('Politja fixa','Només canvia la direcció de la força.','F = R','',f4(R)+' N'),P('Politja mòbil','La corda aguanta la càrrega per dos trams.','F = R/2',f4(R)+' / 2',f4(R/2)+' N'),
    P('Polispast','Cada politja mòbil divideix la força per 2.','F = R/(2·n)',f4(R)+' / (2·'+nm+')',f4(R/(2*nm))+' N')]};
 }},
 torn:{nom:'Torn',nivell:'p',gen:function(){
  var R=rnd([600,800,1000,1500,2000]),rc=rnd([0.08,0.1,0.12,0.15]),rm=rnd([0.3,0.4,0.5,0.6]),F=R*rc/rm;
  return {tit:'Torn d\'un pou',enun:'Un torn té un cilindre de <b>'+n(rc*100)+' cm</b> de radi i una maneta de <b>'+n(rm*100)+' cm</b>. Volem pujar una galleda de <b>'+R+' N</b>.',
   ans:[['Força a la maneta','N',F],['Avantatge mecànic','',R/F]],
   sol:[P('Unitats','Passem els radis a metres.','','r<sub>cilindre</sub> = '+n(rc)+' m · r<sub>maneta</sub> = '+n(rm)+' m',''),P('Llei del torn','Funciona com una palanca: el braç de la força és la maneta i el de la resistència, el cilindre.','F·r<sub>m</sub> = R·r<sub>c</sub>','F = '+R+'·'+n(rc)+' / '+n(rm),f4(F)+' N'),P('Avantatge mecànic','','i = R/F',R+' / '+f4(F),f4(R/F))]};
 }},
 pla:{nom:'Pla inclinat',nivell:'p',gen:function(){
  var m=rnd([30,50,75,100,150]),h=rnd([0.8,1,1.2,1.5,2]),L=h*rnd([2,2.5,3,4,5]),R=m*g,F=R*h/L;
  return {tit:'Pla inclinat',enun:'Pugem una càrrega de <b>'+m+' kg</b> a <b>'+n(h)+' m</b> d\'alçada amb una rampa de <b>'+n(+L.toFixed(2))+' m</b> de longitud. Sense fregaments.',
   ans:[['Pes','N',R],['Força necessària','N',F],['Treball (F·L)','J',F*L]],
   sol:[P('Pes','','P = m·g',m+' · 9,8',f4(R)+' N'),P('Força','Com més llarga és la rampa, menys força cal.','F·L = R·h → F = R·h/L',f4(R)+'·'+n(h)+' / '+n(+L.toFixed(2)),f4(F)+' N'),
    P('Treball','És el mateix que pujar-la verticalment: R·h = '+f4(R*h)+' J.','W = F·L',f4(F)+'·'+n(+L.toFixed(2)),f4(F*L)+' J')]};
 }}
},
test:[
 ['Fem treball quan…',['apliquem una força i el cos es desplaça','aguantem una caixa sense moure-la','empenyem una paret que no es mou','estem asseguts'],0],
 ['La unitat del treball en el SI és…',['el joule (J)','el watt (W)','el newton (N)','el quilogram (kg)'],0],
 ['La unitat de la potència és…',['el watt (W)','el joule (J)','el newton (N)','el metre (m)'],0],
 ['1 CV equival a…',['736 W','1000 W','100 W','9,8 W'],0],
 ['El rendiment d\'una màquina real sempre és…',['menor del 100 %','igual al 100 %','més gran del 100 %','zero'],0],
 ['En una palanca, el punt de suport s\'anomena…',['fulcre','braç','resistència','corda'],0],
 ['Unes tisores són una palanca de…',['1r grau','2n grau','3r grau','cap grau'],0],
 ['Un carretó és una palanca de…',['2n grau','1r grau','3r grau','no és una palanca'],0],
 ['Unes pinces de depilar són una palanca de…',['3r grau','1r grau','2n grau','4t grau'],0],
 ['Si l\'avantatge mecànic i és més gran que 1…',['fem menys força que la càrrega','fem més força que la càrrega','la força és igual a la càrrega','la palanca no funciona'],0],
 ['Una politja fixa…',['només canvia la direcció de la força','divideix la força per 2','multiplica la força per 2','no serveix per a res'],0],
 ['Una politja mòbil redueix la força…',['a la meitat','a la quarta part','a zero','no la redueix'],0],
 ['En un pla inclinat, si la rampa és més llarga per pujar a la mateixa alçada…',['cal menys força però més recorregut','cal més força','cal la mateixa força','no es pot pujar'],0],
 ['El tascó és…',['un pla inclinat doble','una palanca','una politja','un engranatge'],0],
 ['El cargol és…',['un pla inclinat enrotllat en un cilindre','una palanca de 2n grau','una politja mòbil','un torn'],0],
 ['El torn funciona com…',['una palanca: F·r maneta = R·r cilindre','un pla inclinat','una politja fixa','un engranatge'],0],
 function(){var T=TQ,p=T.pick,m=p([15,25,40,55,70,85]);return T.q('Quin pes té una massa de '+m+' kg (g = 9,8 m/s²)?',m*9.8,[m,m/9.8,m*10],'N')},
 function(){var T=TQ,p=T.pick,F=p([50,80,120,200,250]),s=p([4,5,8,12,15]);return T.q('Quin treball fa una força de '+F+' N que desplaça un objecte '+s+' m?',F*s,[F/s,F+s,F*s/2],'J')},
 function(){var T=TQ,p=T.pick,W=p([1200,2400,3600,6000,9000]),t=p([10,20,30,60]);return T.q('Una màquina fa '+W+' J de treball en '+t+' s. La potència és:',W/t,[W*t,t/W,W/t/1000],'W')},
 function(){var T=TQ,p=T.pick,P=p([368,736,1472,2208]);return T.q('A quants CV equivalen '+P+' W?',P/736,[P/1000,P*736/1000,P/100],'CV')},
 function(){var T=TQ,p=T.pick,Wc=p([20000,40000,50000,80000]),e=p([25,40,60,75,80]);return T.q('Una màquina consumeix '+Wc+' J i fa '+(Wc*e/100)+' J de treball útil. El rendiment és:',e,[100-e,Wc/(Wc*e/100),e/100],'%')},
 function(){var T=TQ,p=T.pick,R=p([200,300,400,600]),bR=p([0.2,0.25,0.5]),bF=p([1,1.5,2]);return T.q('Palanca: R = '+R+' N a '+T.n(bR)+' m del fulcre, força a '+T.n(bF)+' m. La força necessària és:',R*bR/bF,[R*bF/bR,R*bR*bF,R-bR*bF],'N')},
 function(){var T=TQ,p=T.pick,R=p([400,600,800,1200]),nm=p([2,3]);return T.q('Quina força cal per aixecar '+R+' N amb un polispast de '+nm+' politges mòbils?',R/(2*nm),[R/nm,R/2,R*2*nm],'N')},
 function(){var T=TQ,p=T.pick,R=p([300,500,800]),h=p([1,1.5,2]),L=p([4,5,6]);return T.q('Rampa de '+L+' m per pujar '+R+' N a '+T.n(h)+' m d\'alçada. Força necessària:',R*h/L,[R*L/h,R/L,R*h],'N')}
]};
})();
