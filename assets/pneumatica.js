/* Bloc de pneumàtica i oleohidràulica: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,PI=Math.PI;
window.BLOC={titol:'Pneumàtica i oleohidràulica',tipus:{
 doble:{nom:'Forces d\'un cilindre de doble efecte',nivell:'p',gen:function(){
  var D=rnd([32,40,50,63,80,100]),d=rnd([12,16,20,25]),p=rnd([5,5.5,6,7,8]),eta=rnd([0.85,0.9,0.95]);if(d>=D/2)d=Math.round(D/3);
  var S=PI*Math.pow(D/1000,2)/4,s=PI*Math.pow(d/1000,2)/4,Fa=eta*p*1e5*S,Fr=eta*p*1e5*(S-s);
  return {tit:'Cilindre de doble efecte',enun:'Un cilindre de doble efecte té un èmbol de <b>'+D+' mm</b> i una tija de <b>'+d+' mm</b>. Treballa a <b>'+n(p)+' bar</b> amb un rendiment del <b>'+Math.round(eta*100)+' %</b>.',
   ans:[['S de l\'èmbol','cm²',S*1e4],['S − s (retrocés)','cm²',(S-s)*1e4],['F real d\'avanç','N',Fa],['F real de retrocés','N',Fr]],
   sol:[P('Unitats','Passem a m i a Pa abans de calcular.','','D = '+D+' mm = '+n(D/1000)+' m · d = '+d+' mm = '+n(d/1000)+' m · p = '+n(p)+' bar = '+n(p)+'·10⁵ Pa',''),
    P('Superfícies','A l\'avanç l\'aire empeny tota la cara de l\'èmbol; al retrocés, la tija li treu superfície.','S = π·D²/4 ; s = π·d²/4','S = π·'+n(D/1000)+'²/4 · s = π·'+n(d/1000)+'²/4','S = '+f4(S*1e4)+' cm² · S − s = '+f4((S-s)*1e4)+' cm²'),
    P('Forces reals','Multipliquem per η per tenir en compte els fregaments.','F<sub>a</sub> = η·p·S ; F<sub>r</sub> = η·p·(S − s)','F<sub>a</sub> = '+n(eta)+'·'+n(p)+'·10⁵·'+f4(S)+' · F<sub>r</sub> = '+n(eta)+'·'+n(p)+'·10⁵·'+f4(S-s),'F<sub>a</sub> = '+f4(Fa)+' N · F<sub>r</sub> = '+f4(Fr)+' N')]};
 }},
 aire:{nom:'Consum d\'aire',nivell:'p',gen:function(){
  var D=rnd([25,32,40,50,63]),d=rnd([10,12,16,20]),c=rnd([100,150,200,320,400]),p=rnd([5,6,7]),nc=rnd([8,10,15,20,25]);if(d>=D/2)d=Math.round(D/3);
  var S=PI*Math.pow(D/1000,2)/4,s=PI*Math.pow(d/1000,2)/4,V=(S+(S-s))*c/1000,ncy=rnd([50,100,200,500]),Vn=V*ncy,Q=V*nc;
  return {tit:'Consum d\'aire d\'un cilindre',enun:'Un cilindre de doble efecte (èmbol <b>'+D+' mm</b>, tija <b>'+d+' mm</b>, cursa <b>'+c+' mm</b>) treballa a <b>'+p+' bar</b> i fa <b>'+nc+' cicles/min</b>.',
   ans:[['Volum d\'aire per cicle','L',V*1000],['Consum en '+ncy+' cicles','L',Vn*1000],['Consum per minut','L/min',Q*1000]],
   sol:[P('Superfícies','','S = π·D²/4 ; S − s','S = π·'+n(D/1000)+'²/4 · s = π·'+n(d/1000)+'²/4','S = '+f4(S)+' m² · S − s = '+f4(S-s)+' m²'),
    P('Volum per cicle','Un cicle és un avanç (S·c) i un retrocés ((S − s)·c). Cursa en m: '+n(c/1000)+' m.','V = S·c + (S − s)·c','V = '+f4(S)+'·'+n(c/1000)+' + '+f4(S-s)+'·'+n(c/1000),'V = '+f4(V)+' m³ = '+f4(V*1000)+' L'),
    P('Consum en '+ncy+' cicles','','V<sub>n</sub> = V·n',f4(V*1000)+' · '+ncy,f4(Vn*1000)+' L'),
    P('Consum per minut','Es multiplica el volum d\'un cicle pels cicles que fa en un minut.','Consum = V · cicles/min',f4(V*1000)+' · '+nc,f4(Q*1000)+' L/min')]};
 }},
 pascal:{nom:'Premsa hidràulica (Pascal)',nivell:'b',gen:function(){
  var D1=rnd([20,25,30,40]),D2=rnd([120,160,200,250]),F1=rnd([150,200,300,400]),x1=rnd([100,150,200]);
  var S1=PI*Math.pow(D1/1000,2)/4,S2=PI*Math.pow(D2/1000,2)/4,p=F1/S1,F2=p*S2,x2=x1*S1/S2;
  return {tit:'Premsa hidràulica',enun:'Una premsa hidràulica té un èmbol petit de <b>'+D1+' mm</b> i un de gran de <b>'+D2+' mm</b>. A l\'èmbol petit s\'hi fan <b>'+F1+' N</b> i baixa <b>'+x1+' mm</b>.',
   ans:[['Pressió de l\'oli','bar',p/1e5],['Força a l\'èmbol gran','N',F2],['Recorregut de l\'èmbol gran','mm',x2]],
   sol:[P('Superfícies','','S = π·D²/4','S₁ = π·'+n(D1/1000)+'²/4 · S₂ = π·'+n(D2/1000)+'²/4','S₁ = '+f4(S1)+' m² · S₂ = '+f4(S2)+' m²'),
    P('Pressió','La pressió és la mateixa a tot l\'oli (Pascal).','p = F₁/S₁',F1+' / '+f4(S1),f4(p)+' Pa = '+f4(p/1e5)+' bar'),
    P('Força de sortida','','F₂ = p·S₂ (= F₁·S₂/S₁)',f4(p)+' · '+f4(S2),'F₂ = '+f4(F2)+' N'),
    P('Recorregut','El volum d\'oli que surt del cilindre petit entra al gran.','S₁·x₁ = S₂·x₂ → x₂ = x₁·S₁/S₂',x1+' · '+f4(S1)+' / '+f4(S2),'x₂ = '+f4(x2)+' mm')]};
 }},
 bomba:{nom:'Bomba i cilindre oleohidràulic',nivell:'p',gen:function(){
  var D=rnd([50,63,80,100,125]),F=rnd([20,30,45,60,80])*1000,v=rnd([0.02,0.04,0.05,0.08,0.1]),eta=rnd([0.8,0.85,0.9]);
  var S=PI*Math.pow(D/1000,2)/4,p=F/S,Q=v*S,Ph=p*Q,Pm=Ph/eta;
  return {tit:'Cilindre oleohidràulic i bomba',enun:'Un cilindre oleohidràulic de <b>'+D+' mm</b> ha de fer <b>'+(F/1000)+' kN</b> a <b>'+n(v)+' m/s</b>. La bomba té un rendiment del <b>'+Math.round(eta*100)+' %</b>.',
   ans:[['Pressió de l\'oli','bar',p/1e5],['Cabal','L/min',Q*60000],['Potència hidràulica','W',Ph],['Potència del motor','W',Pm]],
   sol:[P('Superfície','','S = π·D²/4','π·'+n(D/1000)+'²/4','S = '+f4(S)+' m²'),
    P('Pressió','Força en N: F = '+(F/1000)+' kN = '+F+' N.','p = F / S',F+' / '+f4(S),f4(p)+' Pa = '+f4(p/1e5)+' bar'),
    P('Cabal','El cabal és el volum que entra al cilindre cada segon.','Q = v · S ; 1 m³/s = 60 000 L/min',n(v)+' · '+f4(S)+' = '+f4(Q)+' m³/s','Q = '+f4(Q*60000)+' L/min'),
    P('Potències','Comprova-ho amb P = F·v.','P = p·Q ; P<sub>motor</sub> = P/η',f4(p)+' · '+f4(Q)+' · P<sub>motor</sub> = '+f4(Ph)+' / '+n(eta),'P = '+f4(Ph)+' W · P<sub>motor</sub> = '+f4(Pm)+' W')]};
 }}
},
test:[
 ['1 bar equival a:',['10⁵ Pa','10³ Pa','10⁶ Pa','1 Pa'],0],
 ['Un manòmetre marca 6 bar i p<sub>atm</sub> = 1 bar. La pressió absoluta és:',['7 bar','6 bar','5 bar','1 bar'],0],
 ['En un cilindre de doble efecte, la força de retrocés és menor que la d\'avanç perquè:',['La tija redueix la superfície útil','L\'aire surt més ràpid','La pressió és menor','Hi ha una molla'],0],
 ['Si es duplica el diàmetre de l\'èmbol, a la mateixa pressió la força:',['Es multiplica per 4','Es duplica','No canvia','Es redueix a la meitat'],0],
 ['Per governar un cilindre de doble efecte es fa servir normalment una vàlvula:',['5/2','3/2','2/2','Antiretorn'],0],
 ['Una vàlvula 3/2 té:',['3 vies i 2 posicions','3 posicions i 2 vies','3 entrades i 2 sortides de pilotatge','3 polsadors i 2 molles'],0],
 ['La vàlvula de simultaneïtat realitza la funció lògica:',['I (AND)','O (OR)','NO (NOT)','Memòria'],0],
 ['Per poder accionar un cilindre des de dos llocs diferents es fa servir una vàlvula:',['Selectora (O)','De simultaneïtat (I)','Reguladora de cabal','Limitadora de pressió'],0],
 ['La velocitat d\'un cilindre es regula amb:',['Una vàlvula reguladora de cabal','Una vàlvula selectora','Un manòmetre','Un final de cursa'],0],
 ['En una premsa hidràulica, l\'èmbol gran té 25 vegades més superfície que el petit. La força:',['Es multiplica per 25','Es multiplica per 5','Es divideix per 25','No canvia'],0],
 ['En la mateixa premsa (superfícies 1:25), si l\'èmbol petit baixa 100 mm, el gran puja:',['4 mm','25 mm','100 mm','2500 mm'],0],
 ['La potència hidràulica d\'una bomba és:',['P = p · Q','P = p / Q','P = F / S','P = Q / S'],0],
 ['1 L/min equival a:',['1,667·10⁻⁵ m³/s','10⁻³ m³/s','60 m³/s','1/60 m³/s'],0],
 ['Per calcular la força d\'un cilindre es fa servir la pressió:',['Relativa (la del manòmetre)','Absoluta més 1 bar','Atmosfèrica sola','De la tija'],0],
 ['Respecte de la pneumàtica, l\'oleohidràulica:',['Fa forces més grans a menys velocitat','És més ràpida i fa menys força','Treballa a pressions més baixes','Retorna el fluid a l\'atmosfera'],0],
 ['Un cilindre de simple efecte torna a la posició inicial gràcies a:',['Una molla','L\'aire de la cambra anterior','La tija','Una vàlvula selectora'],0],
 ['Amb el mateix cabal, el retrocés d\'un cilindre de doble efecte és:',['Més ràpid que l\'avanç','Més lent que l\'avanç','Igual de ràpid','Impossible de calcular'],0],
 ['Un electroimant que commuta una vàlvula és propi de:',['L\'electropneumàtica','La premsa de Pascal','Els cilindres de simple efecte manuals','La compressió isotèrmica'],0],
 ['En un cilindre de doble efecte, la força de retrocés és més petita que la d\'avanç perquè…',['la tija redueix la superfície útil','la pressió és més baixa','l\'aire surt més ràpid','la molla resta força'],0],
 ['La vàlvula de simultaneïtat realitza la funció…',['I (AND)','O (OR)','NO (NOT)','de memòria'],0],
 ['1 bar equival a:',['10⁵ Pa','10³ Pa','1 Pa','10⁶ Pa'],0],
 ['Amb el mateix cabal, el cilindre de doble efecte retrocedeix…',['més ràpid que avança','més lent que avança','a la mateixa velocitat','no retrocedeix'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([32,40,50,63,80]),b=p([5,6,7,8]),S=PI*Math.pow(D/1000,2)/4,F=b*1e5*S;return T.q('Un cilindre de '+D+' mm de diàmetre treballa a '+b+' bar. La força teòrica d\'avanç és:',F,[b*S,b*1e5*PI*Math.pow(D/1000,2),b*1e5*S*4],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([40,50,63,80,100]),d=p([12,16,20,25]),b=p([5,6,7]),F=b*1e5*PI*(Math.pow(D/1000,2)-Math.pow(d/1000,2))/4;return T.q('Cilindre de doble efecte: D = '+D+' mm, tija d = '+d+' mm, '+b+' bar. Força teòrica de retrocés:',F,[b*1e5*PI*Math.pow((D-d)/1000,2)/4,b*1e5*PI*Math.pow(D/1000,2)/4,b*1e5*PI*Math.pow(d/1000,2)/4],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([32,40,50,63,80]),S=PI*Math.pow(D/1000,2)/4,F=Math.round(p([4,5,5.5,6,7,8])*1e5*S/10)*10,pr=F/S/1e5;return T.q('Quina pressió cal perquè un cilindre de '+D+' mm faci '+F+' N (sense pèrdues)?',pr,[F/S,F/(PI*Math.pow(D/1000,2))/1e5,pr*4],'bar')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var F1=p([100,150,200,250]),D1=p([10,15,20,25]),k=p([4,5,6,8,10]),D2=D1*k,F2=F1*k*k;return T.q('En una premsa hidràulica, l\'èmbol petit (Ø '+D1+' mm) rep '+F1+' N. Quina força fa l\'èmbol gran (Ø '+D2+' mm)?',F2,[F1*k,F1*k*k*k,F1*k*2],'N')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var Q=p([6,8,10,12,15,20]),D=p([40,50,63,80]),S=PI*Math.pow(D/1000,2)/4,v=Q/60000/S;return T.q('Un cilindre de '+D+' mm rep un cabal de '+Q+' L/min. La velocitat d\'avanç és:',v,[Q/S,Q/1000/S,v*4],'m/s')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var b=p([50,80,100,120,150]),Q=p([10,12,18,24,30]),P=b*1e5*Q/60000;return T.q('Una bomba dona '+Q+' L/min a '+b+' bar. La potència hidràulica és:',P,[b*Q,b*1e5*Q/1000,P*60],'W')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([32,40,50,63]),d=p([12,16,20]),c=p([100,150,200,250,300]),V=(2*PI*Math.pow(D/1000,2)/4-PI*Math.pow(d/1000,2)/4)*c/1000*1000;return T.q('Volum d\'aire per cicle (avanç + retrocés) d\'un cilindre D = '+D+' mm, d = '+d+' mm, cursa '+c+' mm:',V,[PI*Math.pow(D/1000,2)/4*c,2*PI*Math.pow(D/1000,2)/4*c,V*1000],'L')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var x1=p([60,80,100,150,200]),k=p([3,4,5,6]),x2=x1/(k*k);return T.q('En una premsa, el diàmetre de l\'èmbol gran és '+k+' vegades el del petit. Si el petit baixa '+x1+' mm, el gran puja:',x2,[x1/k,x1*k*k,x1*k],'mm')},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var D=p([40,50,63,80]),b=p([6,7,8]),e=p([0.8,0.85,0.9]),F=e*b*1e5*PI*Math.pow(D/1000,2)/4;return T.q('Cilindre de '+D+' mm, '+b+' bar i rendiment '+n(e)+'. Força real d\'avanç:',F,[F/e,F/e/e,b*e*PI*Math.pow(D,2)/4],'N')}
]};
})();
