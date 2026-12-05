/* Bloc d'estàtica: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,g=9.81,rad=function(a){return a*Math.PI/180};
window.BLOC={titol:'Estàtica',tipus:{
 moment:{nom:'Moment d\'una força',nivell:'b',gen:function(){
  var F=rnd([60,75,120,150,240]),d=rnd([0.2,0.3,0.35,0.45,0.6]),a=rnd([30,45,50,60,70]);
  var M1=F*d,M2=F*Math.sin(rad(a))*d;
  return {tit:'Moment d\'una força',enun:'S\'aplica una força de <b>'+F+' N</b> a l\'extrem d\'una palanca de <b>'+n(d)+' m</b> articulada a l\'altre extrem.',
   ans:[['Moment si la força és perpendicular','N·m',M1],['Moment si la força forma '+a+'° amb la palanca','N·m',M2]],
   sol:[P('Força perpendicular','El braç és tota la longitud de la palanca.','M = F·d',F+' · '+n(d),'M = '+f4(M1)+' N·m'),
    P('Força inclinada','Només fa girar la component perpendicular a la palanca: F·sin α.','M = F·sin α·d',F+' · sin '+a+'° · '+n(d),'M = '+f4(M2)+' N·m')]};
 }},
 palanca:{nom:'Palanca',nivell:'b',gen:function(){
  var m=rnd([40,60,80,120,150]),a=rnd([0.3,0.4,0.5,0.6]),b=rnd([1.2,1.5,1.8,2.2]),R=m*g,F=R*a/b,N=R+F;
  return {tit:'Palanca de primer grau',enun:'Amb una barra rígida de pes negligible, recolzada en un punt de suport O, es vol aixecar una pedra de <b>'+m+' kg</b> situada a <b>'+n(a)+' m</b> d\'O. La força es fa a l\'altre costat, perpendicular a la barra, a <b>'+n(b)+' m</b> d\'O.',
   ans:[['Pes de la pedra','N',R],['Força necessària','N',F],['Reacció al punt de suport','N',N]],
   sol:[P('Pes','','P = m·g',m+' · 9,81','P = '+f4(R)+' N'),
    P('Equilibri de moments respecte d\'O','La reacció del suport no fa moment respecte d\'O.','F·b = P·a',f4(R)+' · '+n(a)+' / '+n(b),'F = '+f4(F)+' N'),
    P('Reacció al suport','Les dues forces són cap avall; el suport empeny cap amunt.','N = P + F',f4(R)+' + '+f4(F),'N = '+f4(N)+' N')]};
 }},
 biga:{nom:'Biga amb càrregues puntuals',nivell:'p',gen:function(){
  var L=rnd([4,5,6,8]),F1=rnd([500,800,1200,1500]),x1=rnd([1,1.5,2]),F2=rnd([300,600,900]),x2=L-rnd([0.5,1,1.5]),W=rnd([0,200,400]);
  var RB=(F1*x1+F2*x2+W*L/2)/L,RA=F1+F2+W-RB;
  return {tit:'Biga recolzada als extrems',enun:'Una biga de <b>'+L+' m</b>'+(W?' i <b>'+W+' N</b> de pes':' de pes negligible')+' està recolzada en els seus extrems A i B. Té una càrrega de <b>'+F1+' N</b> a <b>'+n(x1)+' m</b> d\'A i una altra de <b>'+F2+' N</b> a <b>'+n(x2)+' m</b> d\'A.',
   ans:[['Reacció a B','N',RB],['Reacció a A','N',RA]],
   sol:[P('Diagrama del sòlid lliure','Forces cap avall: '+F1+' N a '+n(x1)+' m, '+F2+' N a '+n(x2)+' m'+(W?' i el pes '+W+' N al centre ('+n(L/2)+' m)':'')+'. Reaccions R<sub>A</sub> i R<sub>B</sub> cap amunt.','','',''),
    P('Moments respecte d\'A','Prenem moments a A perquè R<sub>A</sub> no hi fa moment.','R<sub>B</sub>·L = ΣF·x',F1+'·'+n(x1)+' + '+F2+'·'+n(x2)+(W?' + '+W+'·'+n(L/2):'')+' = R<sub>B</sub>·'+L,'R<sub>B</sub> = '+f4(RB)+' N'),
    P('Equilibri vertical','','R<sub>A</sub> + R<sub>B</sub> = ΣF',F1+' + '+F2+(W?' + '+W:'')+' − '+f4(RB),'R<sub>A</sub> = '+f4(RA)+' N')]};
 }},
 distribuida:{nom:'Biga amb càrrega distribuïda',nivell:'p',gen:function(){
  var L=rnd([5,6,8,10]),q=rnd([200,250,400,500]),Lq=rnd([2,3,4]),F=rnd([600,1000,1400]),xF=L-rnd([1,1.5,2]);if(Lq>=L)Lq=L/2;
  var Q=q*Lq,xQ=Lq/2,RB=(Q*xQ+F*xF)/L,RA=Q+F-RB;
  return {tit:'Biga amb càrrega distribuïda',enun:'Una biga de <b>'+L+' m</b> de pes negligible està recolzada als extrems A i B. Des d\'A fins a <b>'+Lq+' m</b> té una càrrega uniformement distribuïda de <b>'+q+' N/m</b>, i a <b>'+n(xF)+' m</b> d\'A té una càrrega puntual de <b>'+F+' N</b>.',
   ans:[['Resultant de la càrrega distribuïda','N',Q],['Reacció a B','N',RB],['Reacció a A','N',RA]],
   sol:[P('Resultant de la distribuïda','Una càrrega uniforme equival a una força igual a q·L aplicada al centre del tram.','Q = q·L<sub>q</sub>',q+' · '+Lq,'Q = '+f4(Q)+' N a '+n(xQ)+' m d\'A'),
    P('Moments respecte d\'A','','R<sub>B</sub>·L = Q·x<sub>Q</sub> + F·x<sub>F</sub>','R<sub>B</sub>·'+L+' = '+f4(Q)+'·'+n(xQ)+' + '+F+'·'+n(xF),'R<sub>B</sub> = '+f4(RB)+' N'),
    P('Equilibri vertical','','R<sub>A</sub> = Q + F − R<sub>B</sub>',f4(Q)+' + '+F+' − '+f4(RB),'R<sub>A</sub> = '+f4(RA)+' N')]};
 }},
 cables:{nom:'Objecte penjat de cables',nivell:'p',gen:function(){
  var m=rnd([8,15,25,40,60]),a=rnd([25,30,35,45,55]),d=rnd([2,3,4]),Pw=m*g,T=Pw/(2*Math.sin(rad(a))),S=Math.PI*d*d/4,s=T/S;
  return {tit:'Rètol penjat de dos cables',enun:'Un rètol de <b>'+m+' kg</b> penja de dos cables d\'acer simètrics de <b>'+d+' mm</b> de diàmetre que formen <b>'+a+'°</b> amb l\'horitzontal.',
   ans:[['Pes del rètol','N',Pw],['Tensió de cada cable','N',T],['Tensió normal del cable','MPa',s]],
   sol:[P('Pes','','P = m·g',m+' · 9,81','P = '+f4(Pw)+' N'),
    P('Equilibri vertical','Per simetria les dues tensions són iguals; les components horitzontals s\'anul·len.','2·T·sin α = P',f4(Pw)+' / (2 · sin '+a+'°)','T = '+f4(T)+' N'),
    P('Tensió normal','Secció del cable en mm² per obtenir directament N/mm² = MPa.','σ = T/S ; S = π·d²/4','S = '+f4(S)+' mm² · σ = '+f4(T)+' / '+f4(S),'σ = '+f4(s)+' MPa')]};
 }}
},
test:[
 ['El moment d\'una força respecte d\'un punt és màxim quan la força és…',['perpendicular al braç','paral·lela al braç','aplicada al mateix punt','inclinada 45°'],0],
 ['Quantes reaccions té una articulació en el pla?',['2 forces','1 força','2 forces i un moment','cap'],0],
 ['Quantes reaccions té un encastament en el pla?',['2 forces i un moment','1 força','2 forces','1 força i un moment'],0],
 ['Un recolzament mòbil (corró) dóna una reacció…',['perpendicular a la superfície de recolzament','paral·lela a la superfície','en qualsevol direcció','que és un moment'],0],
 ['Una càrrega distribuïda de 250 N/m sobre 4 m equival a…',['1000 N al centre del tram','250 N a l\'extrem','1000 N a l\'extrem','62,5 N al centre'],0],
 ['Una biga de 5 m recolzada als extrems té 1000 N a 1 m d\'A. La reacció a B és:',['200 N','800 N','1000 N','500 N'],0],
 ['Per resoldre una biga, convé prendre moments respecte…',['d\'un suport, per eliminar-ne les reaccions','del centre de la biga sempre','del punt on hi ha la càrrega més gran','de qualsevol punt fora de la biga'],0],
 ['Si en resoldre una reacció surt negativa, vol dir que…',['el seu sentit real és el contrari del suposat','hi ha un error segur','la biga es trenca','la reacció és zero'],0],
 ['Un llum penja de dos cables simètrics. Si els cables són més horitzontals, la tensió…',['augmenta','disminueix','no canvia','es fa zero'],0],
 ['Un cable de 10 mm² suporta 2000 N. La seva tensió normal és:',['200 MPa','20 MPa','2000 MPa','0,2 MPa'],0],
 ['Un cos de 50 kg sobre un terra amb μ = 0,4. La força horitzontal màxima sense que llisqui és:',['196,2 N','20 N','490,5 N','125 N'],0],
 ['Les condicions d\'equilibri d\'un sòlid rígid en el pla són…',['ΣFx = 0, ΣFy = 0 i ΣM = 0','només ΣF = 0','només ΣM = 0','ΣF = m·a'],0],
 ['Una força de 100 N forma 30° amb l\'horitzontal. La component vertical és:',['50 N','86,6 N','100 N','57,7 N'],0],
 ['Un cable o una corda només poden fer forces de…',['tracció','compressió','flexió','torsió'],0],
 ['Un cos està en equilibri estàtic si…',['no es trasllada ni gira','només no es trasllada','té velocitat constant i gira','no té forces aplicades'],0],
 ['El moment d\'una força de 200 N amb un braç perpendicular de 0,5 m és:',['100 N·m','400 N·m','200,5 N·m','0,0025 N·m'],0],
 ['Una biga de 4 m recolzada als extrems té 800 N al centre. Cada reacció val:',['400 N','800 N','200 N','1600 N'],0],
 ['El diagrama del sòlid lliure mostra…',['el cos aïllat amb totes les forces que hi actuen, incloses les reaccions','només les càrregues exteriors','només les reaccions','la deformació del cos'],0],
 ['Una barra articulada als dos extrems i sense càrregues intermèdies només transmet forces…',['en la direcció de la barra','perpendiculars a la barra','en qualsevol direcció','de moment'],0],
 ['El pes d\'una massa de 20 kg (g = 9,81 m/s²) és:',['196,2 N','20 N','2,04 N','981 N'],0],
 ['Una estructura plana isostàtica té…',['tantes reaccions desconegudes com equacions d\'equilibri (3)','més reaccions que equacions','cap reacció','només reaccions verticals'],0],
 ['Una força de 60 N forma 60° amb l\'horitzontal. La component horitzontal és:',['30 N','51,96 N','60 N','34,64 N'],0],
 ['Una palanca de primer grau té el punt de suport…',['entre la força i la resistència','a un extrem, amb la resistència al mig','a un extrem, amb la força al mig','fora de la palanca'],0],
 ['Un tirant de 20 mm² de secció suporta 5 kN. La tensió és:',['250 MPa','100 MPa','4 MPa','2,5 MPa'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F=p([40,80,120,250]),d=p([0.2,0.3,0.5,0.8,1.2]);return T.q('Moment d\'una força de '+F+' N perpendicular a un braç de '+n(d)+' m:',F*d,[F/d,F+d,F*d*2],'N·m')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F=p([50,100,150]),d=p([0.3,0.4,0.6]),a=p([30,45,60]),M=F*Math.sin(a*PI/180)*d;return T.q('Una força de '+F+' N forma '+a+'° amb un braç de '+n(d)+' m. El moment és:',M,[F*d,F*Math.cos(a*PI/180)*d,F*d/Math.sin(a*PI/180)],'N·m')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L=p([4,5,6,8,10]),F=p([600,900,1200,2000]),a=p([1,1.5,2,3]),RB=F*a/L;return T.q('Biga de '+L+' m recolzada als extrems amb '+F+' N a '+n(a)+' m d\'A. La reacció a B és:',RB,[F-RB,F/2,F*L/a],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var q=p([150,200,300,500]),Lq=p([2,3,4,5]);return T.q('Una càrrega distribuïda de '+q+' N/m sobre '+Lq+' m equival a una força de:',q*Lq,[q/Lq,q*Lq/2,q],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([5,10,20,40]),a=p([30,40,45,60]),Tn=m*g/(2*Math.sin(a*PI/180));return T.q('Un objecte de '+m+' kg penja de dos cables simètrics a '+a+'° de l\'horitzontal. La tensió de cada cable és:',Tn,[m*g/2,m*g/(2*Math.cos(a*PI/180)),m*g/Math.sin(a*PI/180)],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F=p([50,80,120,200]),a=p([20,30,37,45,60]),Fx=F*Math.cos(a*PI/180);return T.q('Una força de '+F+' N forma '+a+'° amb l\'horitzontal. La component horitzontal és:',Fx,[F*Math.sin(a*PI/180),F/Math.cos(a*PI/180),F*a/90],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([50,80,100,150]),a=p([0.3,0.4,0.5]),b=p([1.2,1.5,2]),F=m*g*a/b;return T.q('Palanca: una pedra de '+m+' kg a '+n(a)+' m del suport. Força per aixecar-la a '+n(b)+' m de l\'altre costat:',F,[m*g*b/a,m*a/b,m*g],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([20,40,60,80]),mu=p([0.2,0.3,0.4,0.5]);return T.q('Força de fregament màxima d\'un cos de '+m+' kg sobre un terra horitzontal amb μ = '+n(mu)+':',mu*m*g,[mu*m,m*g/mu,m*g],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F=p([5,10,20,30]),d=p([4,6,8,10]),S=PI*d*d/4;return T.q('Un cable de '+d+' mm de diàmetre suporta '+F+' kN. La tensió normal és:',F*1000/S,[F*1000/(PI*d*d),F/S,F*1000/(d*d)],'MPa')}
]};
})();
