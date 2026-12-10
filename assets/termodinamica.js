/* Bloc de termodinàmica i màquines tèrmiques: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,PI=Math.PI,K=273.15,fK=function(x){return x.toFixed(2).replace('.',',')};
window.BLOC={titol:'Termodinàmica i màquines tèrmiques',tipus:{
 motor:{nom:'Motor tèrmic i Carnot',nivell:'b',gen:function(){
  var t1=rnd([350,420,480,550,600]),t2=rnd([20,25,35,40]),Q1=rnd([1500,2400,3200,4500,6000]),eta=rnd([0.18,0.22,0.25,0.28,0.32]);
  var W=eta*Q1,Q2=Q1-W,T1=t1+K,T2=t2+K,ec=1-T2/T1;
  return {tit:'Motor tèrmic',enun:'Un motor tèrmic treballa entre <b>'+t1+' °C</b> i <b>'+t2+' °C</b>. En cada cicle rep <b>'+Q1+' J</b> del focus calent i fa <b>'+f4(W)+' J</b> de treball.',
   ans:[['Rendiment real','%',eta*100],['Calor cedida Q₂','J',Q2],['Rendiment de Carnot','%',ec*100]],
   sol:[P('Rendiment real','El rendiment és la part de la calor rebuda que es converteix en treball.','η = W / Q₁',f4(W)+' / '+Q1,'η = '+f4(eta)+' = '+f4(eta*100)+' %'),
    P('Calor cedida','El que no es converteix en treball va al focus fred.','Q₂ = Q₁ − W',Q1+' − '+f4(W),'Q₂ = '+f4(Q2)+' J'),
    P('Rendiment de Carnot','Temperatures en kelvin: T₁ = '+fK(T1)+' K, T₂ = '+fK(T2)+' K.','η<sub>C</sub> = 1 − T₂/T₁','1 − '+fK(T2)+' / '+fK(T1),'η<sub>C</sub> = '+f4(ec*100)+' % (el real ha de ser més petit ✔)')]};
 }},
 frig:{nom:'Frigorífic i bomba de calor',nivell:'p',gen:function(){
  var bc=Math.random()<0.5,Pw=rnd([0.8,1.2,1.5,2,2.5]),cop=rnd([2.6,3.2,3.5,4.1]),h=rnd([4,6,8,10]),preu=rnd([0.14,0.16,0.19]);
  var ti=bc?rnd([20,21,23]):rnd([-18,-20,4,5]),te=bc?rnd([-2,0,3,6]):rnd([25,28,30]),T1=(bc?ti:te)+K,T2=(bc?te:ti)+K;
  var copC=bc?T1/(T1-T2):T2/(T1-T2),Pu=cop*Pw,Pother=bc?Pu-Pw:Pu+Pw,E=Pw*h,cost=E*preu;
  return {tit:bc?'Bomba de calor':'Màquina frigorífica',enun:(bc?'Una bomba de calor manté un local a <b>'+ti+' °C</b> amb l\'exterior a <b>'+te+' °C</b>':'Una cambra frigorífica es manté a <b>'+ti+' °C</b> amb l\'exterior a <b>'+te+' °C</b>')+'. Consumeix <b>'+n(Pw)+' kW</b> elèctrics, té un COP real de <b>'+n(cop)+'</b> i funciona <b>'+h+' h</b>. Preu: '+n(preu)+' €/kWh.',
   ans:[['COP de Carnot','',copC],[bc?'Potència calorífica aportada al local':'Potència extreta de la cambra','kW',Pu],[bc?'Potència extreta de l\'exterior':'Potència expulsada a l\'exterior','kW',Pother],['Cost','€',cost]],
   sol:[P('Temperatures en kelvin','T₁ és el focus calent i T₂ el fred.','T = °C + 273,15','T₁ = '+fK(T1)+' K · T₂ = '+fK(T2)+' K',''),
    P('COP de Carnot',bc?'A la bomba de calor interessa la calor que es dóna al focus calent.':'Al frigorífic interessa la calor que es treu del focus fred.',bc?'COP = T₁/(T₁ − T₂)':'COP = T₂/(T₁ − T₂)',(bc?fK(T1):fK(T2))+' / '+fK(T1-T2),'COP<sub>C</sub> = '+f4(copC)),
    P(bc?'Potència calorífica útil':'Potència frigorífica','',bc?'P₁ = COP · W':'P₂ = COP · W',n(cop)+' · '+n(Pw),f4(Pu)+' kW'),
    P('Balanç energètic','Energia que entra = energia que surt: Q₁ = Q₂ + W.',bc?'P₂ = P₁ − W':'P₁ = P₂ + W',bc?f4(Pu)+' − '+n(Pw):f4(Pu)+' + '+n(Pw),f4(Pother)+' kW'),
    P('Cost','Es paga només l\'energia elèctrica consumida.','E = W·t ; cost = E·preu',n(Pw)+' · '+h+' = '+f4(E)+' kWh · '+n(preu),f4(cost)+' €')]};
 }},
 vehicle:{nom:'Vehicle i consum de combustible',nivell:'p',gen:function(){
  var m=rnd([900,1100,1350,1600,1900]),kmh=rnd([36,54,63,81,90]),eta=rnd([0.22,0.26,0.3,0.34]),fu=rnd([['gasolina',44,0.74,2.3],['gasoil',43,0.84,2.65]]);
  var v=kmh/3.6,W=0.5*m*v*v,Q=W/eta,mg=Q/(fu[1]*1e6),V=mg/fu[2],co2=V*fu[3];
  return {tit:'Consum d\'un vehicle',enun:'Un vehicle de <b>'+m+' kg</b> arrenca i arriba a <b>'+kmh+' km/h</b> en pla. El motor té un rendiment del <b>'+Math.round(eta*100)+' %</b> i crema '+fu[0]+' (P<sub>c</sub> = '+fu[1]+' MJ/kg, ρ = '+n(fu[2])+' kg/L, '+n(fu[3])+' kg de CO₂ per litre). Negligiu els fregaments.',
   ans:[['Treball del motor','kJ',W/1000],['Energia del combustible','kJ',Q/1000],['Volum de combustible','mL',V*1000],['CO₂ emès','g',co2*1000]],
   sol:[P('Velocitat en m/s','','v = km/h / 3,6',kmh+' / 3,6','v = '+f4(v)+' m/s'),
    P('Treball del motor','Tot el treball es converteix en energia cinètica.','W = ½·m·v²','0,5 · '+m+' · '+f4(v)+'²','W = '+f4(W)+' J = '+f4(W/1000)+' kJ'),
    P('Energia del combustible','El motor només aprofita una part (rendiment).','Q = W / η',f4(W)+' / '+n(eta),'Q = '+f4(Q)+' J = '+f4(Q/1000)+' kJ'),
    P('Massa i volum de combustible','','m = Q / P<sub>c</sub> ; V = m / ρ','m = '+f4(Q)+' / '+fu[1]+'·10⁶ = '+f4(mg*1000)+' g · V = '+f4(mg)+' / '+n(fu[2]),'V = '+f4(V*1000)+' mL'),
    P('CO₂ emès','','m<sub>CO₂</sub> = V · factor',f4(V)+' L · '+n(fu[3]),f4(co2*1000)+' g')]};
 }},
 cilindrada:{nom:'Cilindrada i potència d\'un motor',nivell:'p',gen:function(){
  var z=rnd([2,3,4,6]),D=rnd([68,72,76,84,88]),L=rnd([70,78,86,92]),r=rnd([9,9.5,10,11,16,18]),M=rnd([90,120,180,240]),nr=rnd([2500,3000,3600,4200]);
  var Vu=PI*Math.pow(D/10,2)/4*(L/10),VT=z*Vu,Vc=Vu/(r-1),w=2*PI*nr/60,Pw=M*w;
  return {tit:'Motor de combustió interna',enun:'Un motor de quatre temps té <b>'+z+' cilindres</b> de <b>'+D+' mm</b> de diàmetre i <b>'+L+' mm</b> de cursa, i una relació de compressió de <b>'+n(r)+'</b>. A <b>'+nr+' min⁻¹</b> dóna un parell de <b>'+M+' N·m</b>.',
   ans:[['Cilindrada unitària','cm³',Vu],['Cilindrada total','cm³',VT],['Volum de la cambra de combustió','cm³',Vc],['Potència','kW',Pw/1000]],
   sol:[P('Cilindrada unitària','Treballant en cm surt directament en cm³.','V<sub>u</sub> = π·D²/4·L','π·'+n(D/10)+'²/4 · '+n(L/10),'V<sub>u</sub> = '+f4(Vu)+' cm³'),
    P('Cilindrada total','','V<sub>T</sub> = z · V<sub>u</sub>',z+' · '+f4(Vu),'V<sub>T</sub> = '+f4(VT)+' cm³'),
    P('Cambra de combustió','De r = (V<sub>u</sub> + V<sub>c</sub>)/V<sub>c</sub> aïllem V<sub>c</sub>.','V<sub>c</sub> = V<sub>u</sub> / (r − 1)',f4(Vu)+' / '+n(r-1),'V<sub>c</sub> = '+f4(Vc)+' cm³'),
    P('Potència','Passem n a rad/s.','ω = 2·π·n/60 ; P = M·ω','ω = 2·π·'+nr+'/60 = '+f4(w)+' rad/s · P = '+M+' · '+f4(w),'P = '+f4(Pw/1000)+' kW')]};
 }},
 calor:{nom:'Calor per escalfar aigua',nivell:'b',gen:function(){
  var V=rnd([30,50,80,100,150]),t0=rnd([10,12,15]),tf=rnd([45,50,55,60]),Pw=rnd([1.2,1.5,2,2.5,3]),eta=rnd([0.85,0.9,0.95]);
  var Q=V*4180*(tf-t0),E=Q/eta,t=E/(Pw*1000);
  return {tit:'Escalfador d\'aigua',enun:'Un escalfador elèctric de <b>'+n(Pw)+' kW</b> i rendiment del <b>'+Math.round(eta*100)+' %</b> escalfa <b>'+V+' L</b> d\'aigua de <b>'+t0+' °C</b> a <b>'+tf+' °C</b>. Preneu c = 4180 J/(kg·K) i 1 L d\'aigua = 1 kg.',
   ans:[['Calor que rep l\'aigua','MJ',Q/1e6],['Energia elèctrica consumida','kWh',E/3.6e6],['Temps d\'escalfament','min',t/60]],
   sol:[P('Calor sensible','Un increment de °C és igual que un increment de K.','Q = m·c·ΔT',V+' · 4180 · ('+tf+' − '+t0+')','Q = '+f4(Q)+' J = '+f4(Q/1e6)+' MJ'),
    P('Energia elèctrica','L\'escalfador perd una part de l\'energia.','E = Q / η',f4(Q)+' / '+n(eta)+' = '+f4(E)+' J','E = '+f4(E/3.6e6)+' kWh'),
    P('Temps','','t = E / P',f4(E)+' / '+n(Pw*1000),'t = '+f4(t)+' s = '+f4(t/60)+' min')]};
 }}
},
test:[
 ['A les fórmules de Carnot les temperatures s\'han d\'expressar en:',['Kelvin','Graus Celsius','Graus Fahrenheit','Qualsevol unitat'],0],
 ['Un motor rep Q₁ = 1000 J i en fa W = 250 J. La calor cedida és:',['750 J','1250 J','250 J','1000 J'],0],
 ['El rendiment de Carnot d\'un motor que treballa entre 327 °C i 27 °C és:',['50 %','92 %','8 %','100 %'],0],
 ['El COP d\'una màquina frigorífica és:',['Q₂ / W','W / Q₂','Q₁ / W','Q₂ / Q₁'],0],
 ['Si una bomba de calor té COP = 4 i consumeix 1 kW, dona al local:',['4 kW','3 kW','5 kW','0,25 kW'],0],
 ['Per a la mateixa màquina, COP<sub>bomba de calor</sub> − COP<sub>frigorífic</sub> és:',['1','0','Q₂','Depèn de W'],0],
 ['En una transformació isòcora:',['El gas no fa treball','La temperatura no canvia','No hi ha intercanvi de calor','La pressió no canvia'],0],
 ['En una transformació adiabàtica:',['Q = 0','W = 0','ΔU = 0','p constant'],0],
 ['Un gas s\'expandeix a 3 bar de 2 L a 5 L. El treball que fa és:',['900 J','9 J','1500 J','15 J'],0],
 ['1 kWh equival a:',['3,6 MJ','3600 J','1000 J','36 MJ'],0],
 ['La relació de compressió d\'un motor és:',['(V<sub>u</sub> + V<sub>c</sub>) / V<sub>c</sub>','V<sub>u</sub> / V<sub>c</sub> − 1','V<sub>c</sub> / V<sub>u</sub>','V<sub>u</sub> · V<sub>c</sub>'],0],
 ['Un motor de 4 temps fa una explosió per cilindre cada:',['2 voltes del cigonyal','1 volta','4 voltes','mitja volta'],0],
 ['Un motor dóna 100 N·m a 3000 min⁻¹. La seva potència és:',['31,42 kW','300 kW','5 kW','3 kW'],0],
 ['Per escalfar 2 kg d\'aigua 10 °C (c = 4180 J/(kg·K)) calen:',['83,6 kJ','41,8 kJ','8,36 kJ','836 kJ'],0],
 ['El poder calorífic d\'un combustible s\'expressa en:',['J/kg','J/K','W/kg','kg/J'],0],
 ['Si una màquina tèrmica real té un rendiment més gran que el de Carnot:',['Hi ha un error en les dades o en els càlculs','És un bon motor','Treballa a temperatura baixa','És una bomba de calor'],0],
 ['Durant un canvi d\'estat d\'una substància pura, la temperatura:',['Es manté constant','Augmenta sempre','Disminueix sempre','Depèn de la massa'],0],
 ['El treball d\'un gas en un diagrama p-V és:',['L\'àrea sota la corba','El pendent de la corba','La pressió final','El volum final'],0],
 ['En una transformació isotèrmica d\'un gas ideal…',['ΔU = 0 i Q = W','W = 0','Q = 0','la pressió és constant'],0],
 ['El cicle teòric d\'un motor de gasolina és el…',['cicle Otto','cicle Diesel','cicle de Carnot','cicle frigorífic'],0],
 ['Una bomba de calor amb COP = 4 que consumeix 2 kW aporta:',['8 kW de calor','2 kW de calor','0,5 kW de calor','6 kW de calor'],0],
 ['Un motor de quatre temps fa un cicle cada…',['dues voltes del cigonyal','una volta del cigonyal','quatre voltes del cigonyal','mitja volta'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var t1=p([300,400,450,500,600]),t2=p([20,25,30,40]),e=1-(t2+273.15)/(t1+273.15);return T.q('Rendiment de Carnot entre '+t1+' °C i '+t2+' °C:',e*100,[(1-t2/t1)*100,(t2+273.15)/(t1+273.15)*100,e*50],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var ti=p([-20,-18,-10,2,4]),te=p([25,30,35]),T1=te+273.15,T2=ti+273.15,c=T2/(T1-T2);return T.q('COP de Carnot d\'un frigorífic entre '+ti+' °C (interior) i '+te+' °C (exterior):',c,[T1/(T1-T2),Math.abs(ti/(te-ti)),c/2])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var ti=p([20,21,22]),te=p([-5,0,5,8]),T1=ti+273.15,T2=te+273.15,c=T1/(T1-T2);return T.q('COP de Carnot d\'una bomba de calor entre '+te+' °C (exterior) i '+ti+' °C (interior):',c,[T2/(T1-T2),ti/(ti-te),c/2])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([0.5,1,2,5,10]),dT=p([20,30,45,60,80]),Q=m*4180*dT;return T.q('Calor per escalfar '+n(m)+' kg d\'aigua '+dT+' °C (c = 4180 J/(kg·K)):',Q/1000,[Q,m*4.18*dT/1000,Q/1000*2],'kJ')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Q1=p([1200,2000,2500,4000,5000]),W=Q1*p([0.2,0.25,0.3,0.35]);return T.q('Un motor rep '+Q1+' J i fa '+f(W)+' J de treball. El rendiment és:',W/Q1*100,[Q1/W*100,(Q1-W)/Q1*100,W/(Q1-W)*100],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Q1=p([1500,2400,3600,5000]),e=p([0.22,0.28,0.32,0.4]),W=Q1*e;return T.q('Un motor amb rendiment '+n(e)+' rep '+Q1+' J. Quina calor cedeix al focus fred?',Q1-W,[W,Q1+W,Q1*(1+e)],'J')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var b=p([1,2,3,5]),V1=p([2,3,4]),V2=V1+p([2,3,5,6]),W=b*1e5*(V2-V1)/1000;return T.q('Un gas s\'expandeix a '+b+' bar de '+V1+' L a '+V2+' L. El treball és:',W,[b*(V2-V1),b*1e5*(V2-V1),W*10],'J')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Q=p([800,1200,1500,2000]),W=p([300,400,500,600]);return T.q('Un gas rep '+Q+' J de calor i fa '+W+' J de treball. ΔU val:',Q-W,[Q+W,W-Q,Q],'J')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var z=p([2,3,4,6]),D=p([70,75,80,86]),L=p([70,80,86,90]),V=z*PI*Math.pow(D/10,2)/4*(L/10);return T.q('Cilindrada total d\'un motor de '+z+' cilindres, '+D+' mm de diàmetre i '+L+' mm de cursa:',V,[V/z,z*PI*Math.pow(D/10,2)*(L/10),V*10],'cm³')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Vu=p([300,400,450,500]),Vc=p([40,45,50,55]);return T.q('Un cilindre té una cilindrada unitària de '+Vu+' cm³ i una cambra de combustió de '+Vc+' cm³. La relació de compressió és:',(Vu+Vc)/Vc,[Vu/Vc,(Vu+Vc)/Vu,(Vu-Vc)/Vc])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var M=p([120,150,200,250]),nr=p([2000,2500,3000,4000]),P=M*2*PI*nr/60;return T.q('Un motor dona '+M+' N·m a '+nr+' min⁻¹. La potència és:',P/1000,[M*nr/1000,M*nr/60/1000,P/1000*60],'kW')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([2,5,10,20]),pc=p([42,43,44,46]),Q=m*pc;return T.q('Energia que allibera la combustió de '+m+' kg d\'un combustible de '+pc+' MJ/kg:',Q,[pc/m,Q*1000,m+pc],'MJ')}
]};
})();
