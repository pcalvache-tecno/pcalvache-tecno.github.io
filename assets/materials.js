/* Bloc de materials, metrologia i fabricació: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,g=9.81,PI=Math.PI,rad=function(a){return a*PI/180};
function m3(x){return x.toFixed(3).replace('.',',')}
window.BLOC={titol:'Materials, metrologia i fabricació',tipus:{
 traccio:{nom:'Assaig de tracció',nivell:'p',gen:function(){
  var mat=rnd([['acer',205000,[280,320,360,420],1.55],['alumini',70000,[150,210,260],1.3],['llautó',100000,[180,240],1.6]]),d0=rnd([8,10,12,14]),L0=rnd([40,50,60,80]);
  var S0=PI*d0*d0/4,se=rnd(mat[2]),Fe=Math.round(se*S0/100)/10,Fel=Math.round(Fe*0.55*10)/10,sig=Fel*1000/S0,eps=sig/mat[1],dL=Math.round(eps*L0*10000)/10000,E=sig/(dL/L0),Fm=Math.round(Fe*mat[3]*10)/10,A=rnd([12,18,22,26,30]),Lf=L0*(1+A/100),Rm=Fm*1000/S0,se2=Fe*1000/S0;
  var de=/^[aeiou]/.test(mat[0])?'d\'':'de ';return {tit:'Assaig de tracció d\'una proveta '+de+mat[0],enun:'Una proveta '+de+mat[0]+' de <b>'+d0+' mm</b> de diàmetre i <b>'+L0+' mm</b> de longitud inicial s\'assaja a tracció. Amb <b>'+n(Fel)+' kN</b> s\'allarga <b>'+n(dL)+' mm</b> (zona elàstica). El límit elàstic correspon a <b>'+n(Fe)+' kN</b>, la força màxima és <b>'+n(Fm)+' kN</b> i la longitud final és <b>'+n(+Lf.toFixed(2))+' mm</b>.',
   ans:[['Secció inicial','mm²',S0],['Límit elàstic','MPa',se2],['Mòdul d\'elasticitat','GPa',E/1000],['Resistència a la tracció','MPa',Rm],['Allargament a la ruptura','%',A]],
   sol:[P('Secció inicial','','S₀ = π·d₀²/4','π · '+d0+'² / 4','S₀ = '+f4(S0)+' mm²'),
    P('Límit elàstic','Amb la força en N i la secció en mm² la tensió surt en MPa.','σ<sub>e</sub> = F<sub>e</sub>/S₀',n(Fe*1000)+' / '+f4(S0),'σ<sub>e</sub> = '+f4(se2)+' MPa'),
    P('Mòdul d\'elasticitat','A la zona elàstica es compleix la llei de Hooke. σ = '+n(Fel*1000)+'/'+f4(S0)+' = '+f4(sig)+' MPa · ε = '+n(dL)+'/'+L0+' = '+f4(dL/L0)+'.','E = σ/ε',f4(sig)+' / '+f4(dL/L0),'E = '+f4(E)+' MPa = '+f4(E/1000)+' GPa'),
    P('Resistència a la tracció','','R<sub>m</sub> = F<sub>màx</sub>/S₀',n(Fm*1000)+' / '+f4(S0),'R<sub>m</sub> = '+f4(Rm)+' MPa'),
    P('Allargament a la ruptura','','A = (L<sub>f</sub> − L₀)/L₀·100','('+n(+Lf.toFixed(2))+' − '+L0+') / '+L0+' · 100','A = '+f4(A)+' %')]};
 }},
 seguretat:{nom:'Tensió admissible i dimensionat',nivell:'p',gen:function(){
  var se=rnd([235,275,355,420]),nS=rnd([1.5,2,2.5,3]),F=rnd([12,20,35,50,80]),sa=se/nS,S=F*1000/sa,d=Math.sqrt(4*S/PI);
  return {tit:'Dimensionat d\'un tirant',enun:'Un tirant d\'acer amb un límit elàstic de <b>'+se+' MPa</b> ha de suportar una força de tracció de <b>'+F+' kN</b> amb un coeficient de seguretat de <b>'+n(nS)+'</b>.',
   ans:[['Tensió admissible','MPa',sa],['Secció mínima','mm²',S],['Diàmetre mínim (sense arrodonir)','mm',d]],
   sol:[P('Tensió admissible','El coeficient de seguretat redueix la tensió de treball respecte del límit elàstic.','σ<sub>adm</sub> = σ<sub>e</sub>/n',se+' / '+n(nS),'σ<sub>adm</sub> = '+f4(sa)+' MPa'),
    P('Secció mínima','','S = F/σ<sub>adm</sub>',n(F*1000)+' / '+f4(sa),'S = '+f4(S)+' mm²'),
    P('Diàmetre mínim','A la pràctica s\'agafa el diàmetre comercial immediatament superior.','d = √(4·S/π)','√(4 · '+f4(S)+' / π)','d = '+f4(d)+' mm')]};
 }},
 charpy:{nom:'Assaig Charpy',nivell:'b',gen:function(){
  var m=rnd([15,20,22,25,30]),L=rnd([0.75,0.8,0.85,0.9]),a0=rnd([120,135,140,150,160]),a1=rnd([20,30,40,55,65]),S=80;
  var h0=L*(1-Math.cos(rad(a0))),h1=L*(1-Math.cos(rad(a1))),E=m*g*(h0-h1),rho=E/S;
  return {tit:'Assaig de resiliència Charpy',enun:'Un pèndol de Charpy de <b>'+m+' kg</b> i <b>'+n(L)+' m</b> de braç es deixa anar formant <b>'+a0+'°</b> amb la vertical. Després de trencar una proveta de 80 mm² de secció a l\'entalla, puja fins a <b>'+a1+'°</b>.',
   ans:[['Alçada inicial','m',h0],['Alçada final','m',h1],['Energia absorbida','J',E],['Resiliència','J/mm²',rho]],
   sol:[P('Alçades','Es mesuren des del punt més baix de la trajectòria.','h = L·(1 − cos α)','h₀ = '+n(L)+'·(1 − cos '+a0+'°) · h<sub>f</sub> = '+n(L)+'·(1 − cos '+a1+'°)','h₀ = '+f4(h0)+' m · h<sub>f</sub> = '+f4(h1)+' m'),
    P('Energia absorbida','És la diferència d\'energia potencial del pèndol.','E = m·g·(h₀ − h<sub>f</sub>)',m+' · 9,81 · '+f4(h0-h1),'E = '+f4(E)+' J'),
    P('Resiliència','','ρ = E/S',f4(E)+' / 80','ρ = '+f4(rho)+' J/mm² = '+f4(rho*100)+' J/cm²')]};
 }},
 duresa:{nom:'Duresa Brinell i Vickers',nivell:'b',gen:function(){
  var D=10,F=rnd([1000,1500,3000]),d=rnd([2.8,3.2,3.6,4,4.4,4.8]),HB=2*F/(PI*D*(D-Math.sqrt(D*D-d*d))),Fv=rnd([10,30,50]),dv=rnd([0.25,0.3,0.42,0.5]),HV=1.854*Fv/(dv*dv);
  return {tit:'Assajos de duresa',enun:'a) En un assaig Brinell amb una bola de <b>10 mm</b> i una càrrega de <b>'+F+' kgf</b>, l\'empremta té <b>'+n(d)+' mm</b> de diàmetre. b) En un assaig Vickers amb <b>'+Fv+' kgf</b>, la mitjana de les diagonals de l\'empremta és <b>'+n(dv)+' mm</b>.',
   ans:[['Duresa Brinell','HB',HB],['Duresa Vickers','HV',HV]],
   sol:[P('Brinell','La duresa és la càrrega dividida per la superfície del casquet esfèric de l\'empremta.','HB = 2F/(π·D·(D − √(D² − d²)))','2·'+F+' / (π·10·(10 − √(100 − '+n(d)+'²)))','HB = '+f4(HB)),
    P('Vickers','','HV = 1,854·F/d²','1,854 · '+Fv+' / '+n(dv)+'²','HV = '+f4(HV))]};
 }},
 errors:{nom:'Mesures i errors',nivell:'b',gen:function(){
  var x0=rnd([12,20,25,30,40,60]),ap=0.01,k=rnd([4,5,6]),xs=[];for(var i=0;i<k;i++)xs.push(+(x0+rnd([-3,-2,-1,0,1,2,3,4])*ap).toFixed(2));
  var sum=xs.reduce(function(a,b){return a+b},0),xm=sum/k,Ea=Math.abs(xm-x0),Er=Ea/x0*100;
  return {tit:'Errors d\'una mesura',enun:'Una peça té una cota de plànol de <b>'+n(x0)+',00 mm</b>. Amb un micròmetre s\'han fet '+k+' mesures: <b>'+xs.map(function(x){return x.toFixed(2).replace('.',',')}).join(' · ')+'</b> mm.',
   ans:[['Valor més probable (mitjana)','mm',xm],['Error absolut','mm',Ea],['Error relatiu','%',Er]],
   sol:[P('Mitjana','És el valor més probable de la mesura.','x̄ = Σx<sub>i</sub>/n',m3(sum)+' / '+k,'x̄ = '+m3(xm)+' mm'),
    P('Error absolut','Diferència respecte del valor convencional (el del plànol).','E<sub>a</sub> = |x̄ − x₀|','|'+m3(xm)+' − '+n(x0)+'|','E<sub>a</sub> = '+m3(Ea)+' mm'),
    P('Error relatiu','Permet comparar la qualitat de mesures diferents.','E<sub>r</sub> = E<sub>a</sub>/x₀·100',m3(Ea)+' / '+n(x0)+' · 100','E<sub>r</sub> = '+f4(Er)+' %')]};
 }},
 ajustatge:{nom:'Toleràncies i ajustatges',nivell:'p',gen:function(){
  var N=rnd([20,25,30,40,50,60]),ES=rnd([0.021,0.025,0.03]),joc=Math.random()<0.5,es,ei;
  if(joc){es=-rnd([0.007,0.009,0.02,0.025]);ei=es-rnd([0.013,0.016,0.019])}else{ei=rnd([0.028,0.035,0.043]);es=ei+rnd([0.013,0.016,0.019])}
  var Dm=N+ES,Dn=N,dM=N+es,dn=N+ei,T1=ES,T2=es-ei;
  var sg=function(x){return (x>=0?'+':'−')+m3(Math.abs(x))};
  var ans=[['Cota màxima del forat','mm',Dm],['Cota mínima de l\'eix','mm',dn],['Tolerància de l\'eix','mm',T2]];
  if(joc){ans.push(['Joc màxim','mm',Dm-dn],['Joc mínim','mm',Dn-dM])}else{ans.push(['Serratge màxim','mm',dM-Dn],['Serratge mínim','mm',dn-Dm])}
  return {tit:'Ajustatge entre un forat i un eix',enun:'Un forat té la cota Ø '+N+' <sup>+'+m3(ES)+'</sup><sub>0</sub> mm i l\'eix que hi encaixa Ø '+N+' <sup>'+sg(es)+'</sup><sub>'+sg(ei)+'</sub> mm. Determina el tipus d\'ajustatge.',
   ans:ans,
   sol:[P('Cotes del forat','Cota = nominal + desviació.','D<sub>màx</sub> = N + ES ; D<sub>mín</sub> = N + EI',N+' + '+m3(ES)+' ; '+N+' + 0','D<sub>màx</sub> = '+m3(Dm)+' mm · D<sub>mín</sub> = '+m3(Dn)+' mm'),
    P('Cotes de l\'eix','','d<sub>màx</sub> = N + es ; d<sub>mín</sub> = N + ei',N+' '+sg(es)+' ; '+N+' '+sg(ei),'d<sub>màx</sub> = '+m3(dM)+' mm · d<sub>mín</sub> = '+m3(dn)+' mm · T = '+m3(T2)+' mm'),
    joc?P('Tipus d\'ajustatge','El forat més petit és més gran que l\'eix més gran: sempre hi ha joc.','J<sub>màx</sub> = D<sub>màx</sub> − d<sub>mín</sub> ; J<sub>mín</sub> = D<sub>mín</sub> − d<sub>màx</sub>',m3(Dm)+' − '+m3(dn)+' ; '+m3(Dn)+' − '+m3(dM),'Ajustatge amb joc: J<sub>màx</sub> = '+m3(Dm-dn)+' mm · J<sub>mín</sub> = '+m3(Dn-dM)+' mm')
       :P('Tipus d\'ajustatge','L\'eix més petit és més gran que el forat més gran: sempre hi ha serratge.','S<sub>màx</sub> = d<sub>màx</sub> − D<sub>mín</sub> ; S<sub>mín</sub> = d<sub>mín</sub> − D<sub>màx</sub>',m3(dM)+' − '+m3(Dn)+' ; '+m3(dn)+' − '+m3(Dm),'Ajustatge amb serratge: S<sub>màx</sub> = '+m3(dM-Dn)+' mm · S<sub>mín</sub> = '+m3(dn-Dm)+' mm')]};
 }}
},
test:[
 ['A la zona elàstica d\'un assaig de tracció es compleix…',['la llei de Hooke σ = E·ε','que la deformació és permanent','que la tensió és màxima','l\'estricció'],0],
 ['El mòdul d\'elasticitat d\'un acer és aproximadament:',['210 GPa','210 MPa','21 GPa','2100 GPa'],0],
 ['Una proveta de 50 mm de secció es trenca amb una força màxima de 25 kN. La resistència a la tracció és:',['500 MPa','50 MPa','1250 MPa','0,5 MPa'],0],
 ['L\'allargament a la ruptura és una mesura de…',['la ductilitat','la duresa','la resiliència','la conductivitat'],0],
 ['La tensió admissible amb σe = 300 MPa i un coeficient de seguretat 2 és:',['150 MPa','600 MPa','300 MPa','302 MPa'],0],
 ['L\'assaig Charpy mesura…',['l\'energia que absorbeix un material en trencar-se per impacte','la duresa superficial','el límit elàstic','la resistència a la fatiga'],0],
 ['En un assaig Charpy, si el pèndol puja gairebé fins a l\'alçada inicial, el material és…',['fràgil','molt tenaç','molt dúctil','molt dur'],0],
 ['L\'assaig Brinell utilitza un penetrador…',['esfèric (bola)','piramidal de diamant','cònic de diamant','pla'],0],
 ['L\'exactitud d\'una mesura indica…',['com de propera és al valor real','com de semblants són les mesures repetides','la mínima divisió de l\'instrument','el nombre de mesures fetes'],0],
 ['L\'apreciació d\'un micròmetre habitual és:',['0,01 mm','1 mm','0,1 mm','0,5 mm'],0],
 ['Un eix de 20,00 mm mesura 20,04 mm. L\'error relatiu és:',['0,2 %','0,04 %','2 %','4 %'],0],
 ['La tolerància d\'una cota Ø 30 +0,021 / 0 és:',['0,021 mm','30,021 mm','0 mm','0,042 mm'],0],
 ['En un ajustatge amb serratge…',['l\'eix és més gros que el forat','el forat és més gros que l\'eix','les peces poden lliscar','no hi ha toleràncies'],0],
 ['Quin procés de fabricació és per deformació plàstica?',['La forja','El fresat','La impressió 3D','La soldadura'],0],
 ['Un termoplàstic es caracteritza perquè…',['es pot escalfar, refondre i reciclar','no es pot reciclar mai','és un material ceràmic','és un metall lleuger'],0],
 ['La velocitat de tall en un torn amb una peça de 50 mm que gira a 600 min⁻¹ és aproximadament:',['94,2 m/min','30 m/min','942 m/min','9,4 m/min'],0],
 ['La duresa és la resistència d\'un material a…',['ser ratllat o penetrat','trencar-se per impacte','deformar-se elàsticament','conduir el corrent'],0],
 ['Un material fràgil es caracteritza perquè…',['es trenca gairebé sense deformar-se','s\'estira molt abans de trencar-se','és molt tenaç','té molta resiliència'],0],
 ['La deformació unitària d\'una proveta de 100 mm que s\'allarga 0,1 mm és:',['0,001','0,1','1','0,01'],0],
 ['L\'estricció es produeix…',['després de la resistència màxima, abans del trencament','a la zona elàstica','al límit elàstic exacte','abans de carregar la proveta'],0],
 ['Quin instrument té millor apreciació?',['El micròmetre (0,01 mm)','El peu de rei (0,05 mm)','El regle (1 mm)','La cinta mètrica'],0],
 ['La precisió d\'un aparell de mesura indica…',['que les mesures repetides donen valors molt semblants','que la mesura és igual al valor real','la mida màxima que pot mesurar','el preu de l\'aparell'],0],
 ['Quin procés és de mecanització per arrencament de material?',['El tornejat','L\'extrusió','La forja','La injecció'],0],
 ['Un forat de 30,000 a 30,021 mm i un eix de 29,980 a 29,993 mm formen un ajustatge…',['amb joc','amb serratge','indeterminat','impossible'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F=p([10,15,20,30,40]),d=p([8,10,12,14]),S=PI*d*d/4;return T.q('Una proveta de '+d+' mm de diàmetre rep '+F+' kN. La tensió és:',F*1000/S,[F*1000/(PI*d*d),F/S,F*1000/(d*d)],'MPa')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L0=p([40,50,60,100]),dL=p([0.03,0.05,0.08,0.12]);return T.q('Una proveta de '+L0+' mm s\'allarga '+n(dL)+' mm. La deformació unitària és:',dL/L0,[L0/dL,dL*L0,dL/L0*100])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var s=p([100,150,200,250]),e=p([0.0005,0.001,0.0012,0.0015]);return T.q('A la zona elàstica, σ = '+s+' MPa i ε = '+n(e)+'. El mòdul d\'elasticitat és:',s/e/1000,[s*e,s/e,e/s],'GPa')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L0=p([40,50,60,80]),A=p([15,20,25,30]),Lf=L0*(1+A/100);return T.q('Una proveta de '+L0+' mm mesura '+n(+Lf.toFixed(1))+' mm després de trencar-se. L\'allargament a la ruptura és:',A,[(Lf-L0),Lf/L0*100,A/100],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var se=p([235,275,355,420]),k=p([1.5,2,2.5,3]);return T.q('Tensió admissible d\'un acer de σₑ = '+se+' MPa amb coeficient de seguretat '+n(k)+':',se/k,[se*k,se-k,se/k/2],'MPa')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var m=p([15,20,25,30]),h0=p([1,1.2,1.5]),h1=p([0.3,0.4,0.6]);return T.q('Pèndol de Charpy de '+m+' kg: cau de '+n(h0)+' m i puja fins a '+n(h1)+' m. Energia absorbida:',m*g*(h0-h1),[m*(h0-h1),m*g*h0,m*g*(h0+h1)],'J')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var E=p([80,120,160,240]);return T.q('Una proveta Charpy de 80 mm² absorbeix '+E+' J. La resiliència és:',E/80,[E*80,E/80*100,80/E],'J/mm²')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var x0=p([20,25,40,50]),ea=p([0.02,0.03,0.05]);return T.q('Una peça de '+x0+',00 mm mesura '+n(+(x0+ea).toFixed(2))+' mm. L\'error relatiu és:',ea/x0*100,[ea*100,ea/x0,ea],'%')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var N=p([20,30,40,50]),ds=p([0.021,0.025,0.03,0.039]),di=p([0,-0.009,-0.016]);return T.q('Tolerància de la cota Ø '+N+' '+(ds>0?'+':'')+n(ds)+' / '+n(di)+' mm:',ds-di,[ds+di,N+ds,ds],'mm')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([30,40,50,80]),nr=p([400,600,800,1200]);return T.q('Velocitat de tall en un torn: peça de '+D+' mm a '+nr+' min⁻¹:',PI*D*nr/1000,[D*nr/1000,PI*D*nr,PI*D*nr/60000],'m/min')}
]};
})();
