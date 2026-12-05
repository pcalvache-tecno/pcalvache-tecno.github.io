/* 3r ESO · Màquines tèrmiques */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,PI=Math.PI;
window.BLOC={titol:'Màquines tèrmiques · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 cil:{nom:'Cilindrada',nivell:'b',gen:function(){
  var d=rnd([56,64,72,75,78,82,86,92]),c=rnd([60,68,74,80,86,94]),nc=rnd([1,2,3,4,6]),r=d/20,cc=c/10,Vc=PI*r*r*cc;
  return {tit:'Cilindrada d\'un motor',enun:'Un motor de <b>'+nc+' cilindre'+(nc>1?'s':'')+'</b> té <b>'+d+' mm</b> de diàmetre i <b>'+c+' mm</b> de cursa.',
   ans:[['Cilindrada unitària','cm³',Vc],['Cilindrada total','cm³',Vc*nc]],
   sol:[P('Unitats','El radi és la meitat del diàmetre. Passem de mm a cm (÷ 10).','','r = '+d+'/2 = '+n(d/2)+' mm = '+n(r)+' cm · c = '+n(cc)+' cm',''),
    P('Cilindrada unitària','És el volum del cilindre que recorre el pistó.','V<sub>c</sub> = π·r²·c','π·'+n(r)+'²·'+n(cc),f4(Vc)+' cm³'),
    P('Cilindrada total','','V<sub>t</sub> = V<sub>c</sub>·n',f4(Vc)+'·'+nc,f4(Vc*nc)+' cm³')]};
 }},
 comp:{nom:'Relació de compressió',nivell:'p',gen:function(){
  var Vc=rnd([249,325,374,412,450,498,520]),rr=rnd([8,9,9.5,10,16,18,20]),Vm=+(Vc/(rr-1)).toFixed(1),r=(Vc+Vm)/Vm,t=r<=11?'Otto (gasolina): està entre 7:1 i 10:1':'dièsel: està entre 14:1 i 22:1';
  return {tit:'Relació de compressió',enun:'Un cilindre té una cilindrada unitària de <b>'+Vc+' cm³</b> i una cambra de combustió de <b>'+n(Vm)+' cm³</b>. Calcula la relació de compressió i digues si és un motor Otto o dièsel.',
   ans:[['Relació de compressió r','',r]],
   sol:[P('Relació de compressió','Volum màxim (pistó al PMI) dividit pel volum mínim (cambra de combustió).','r = (V<sub>c</sub> + V<sub>mín</sub>)/V<sub>mín</sub>','('+Vc+' + '+n(Vm)+')/'+n(Vm),f4(r)+' → '+f4(r)+':1'),P('Tipus de motor','','','','Motor '+t)]};
 }},
 pot:{nom:'Potència del motor',nivell:'b',gen:function(){
  var P0=rnd([8000,11000,15000,22000,37000,55000,74000]),t=rnd([10,20,40,60,90]),W=P0*t;
  return {tit:'Potència d\'un motor',enun:'Un motor fa un treball de <b>'+f4(W)+' J</b> en <b>'+t+' s</b>.',ans:[['Potència','W',P0],['Potència','kW',P0/1000],['Potència','CV',P0/736]],
   sol:[P('Potència','','P = W/t',f4(W)+'/'+t,f4(P0)+' W'),P('Canvi d\'unitats','1 kW = 1000 W · 1 CV = 736 W','',f4(P0)+'/1000 · '+f4(P0)+'/736',f4(P0/1000)+' kW · '+f4(P0/736)+' CV')]};
 }},
 cicle:{nom:'Voltes i explosions',nivell:'p',gen:function(){
  var rpm=rnd([1800,2400,3000,3600,4200,5400]),nc=rnd([1,2,4]);
  return {tit:'Explosions d\'un motor de 4 temps',enun:'Un motor de gasolina de 4 temps i <b>'+nc+' cilindre'+(nc>1?'s':'')+'</b> gira a <b>'+rpm+' rpm</b>.',ans:[['Explosions de cada cilindre per minut','',rpm/2],['Explosions totals per minut','',rpm/2*nc]],
   sol:[P('Per cilindre','Un cicle de 4 temps són 2 voltes del cigonyal, i només hi ha una explosió per cicle.','explosions = rpm/2',rpm+'/2',f4(rpm/2)+' per minut'),P('Total','','·n',f4(rpm/2)+'·'+nc,f4(rpm/2*nc)+' per minut')]};
 }}
},
test:[
 ['Una màquina tèrmica transforma…',['energia tèrmica en energia mecànica','energia mecànica en elèctrica','energia elèctrica en tèrmica','llum en calor'],0],
 ['La màquina de vapor és de combustió…',['externa','interna','nuclear','elèctrica'],0],
 ['Qui va millorar la màquina de vapor el 1769?',['James Watt','Nikolaus Otto','Rudolf Diesel','Frank Whittle'],0],
 ['A la màquina de vapor, el moviment de vaivé del pistó es transforma en rotació amb…',['la biela-manovella','el pinyó-cremallera','la junta de Cardan','una politja'],0],
 ['El regulador centrífug de Watt serveix per…',['mantenir constant la velocitat de gir','encendre el combustible','refredar el motor','comprimir el vapor'],0],
 ['En el motor de gasolina, la mescla s\'encén amb…',['la bugia','l\'injector','la compressió','el carburador'],0],
 ['L\'ordre dels 4 temps és…',['admissió, compressió, explosió, escapament','compressió, admissió, escapament, explosió','explosió, admissió, compressió, escapament','admissió, explosió, compressió, escapament'],0],
 ['L\'únic temps que fa treball és…',['l\'explosió','l\'admissió','la compressió','l\'escapament'],0],
 ['Un cicle complet del motor de 4 temps són…',['2 voltes del cigonyal','1 volta','4 voltes','mitja volta'],0],
 ['El volant d\'inèrcia…',['acumula energia a l\'explosió i manté el gir','encén la mescla','obre les vàlvules','filtra l\'aire'],0],
 ['El motor dièsel s\'encén…',['per compressió','per guspira','amb una bugia','amb vapor'],0],
 ['En l\'admissió d\'un motor dièsel entra…',['només aire','aire i gasoil','gasolina i oli','vapor'],0],
 ['Respecte al de gasolina, el motor dièsel…',['té més rendiment i consumeix menys','té menys rendiment','no té pistons','treballa a menys pressió'],0],
 ['La relació de compressió d\'un motor dièsel està entre…',['14:1 i 22:1','7:1 i 10:1','2:1 i 4:1','30:1 i 40:1'],0],
 ['El motor de 2 temps funciona amb…',['gasolina amb un 2-4 % d\'oli','gasoil pur','només aire','vapor d\'aigua'],0],
 ['Un avantatge del motor de 2 temps és que…',['és senzill, lleuger i barat','té molt rendiment','no es desgasta','no fa soroll'],0],
 ['El biodièsel s\'obté de…',['olis vegetals','carbó','petroli','gas natural'],0],
 ['La cilindrada és…',['el volum que recorre el pistó entre el PMS i el PMI','la potència del motor','el nombre de cilindres','la pressió de la cambra'],0],
 ['El motor a reacció funciona gràcies a…',['la 3a llei de Newton (acció i reacció)','la llei de la palanca','l\'electromagnetisme','la força centrífuga'],0],
 ['En un motor a reacció, la turbina…',['gira amb els gasos i mou el compressor','encén el combustible','expulsa els gasos','aspira l\'aire'],0],
 function(){var T=TQ,p=T.pick,r=p([3,3.5,4]),c=p([7,8,9]);return T.q('Cilindrada d\'un cilindre de radi '+T.n(r)+' cm i cursa '+c+' cm (V = π·r²·c):',Math.PI*r*r*c,[Math.PI*r*c,2*Math.PI*r*c,Math.PI*r*r],'cm³')},
 function(){var T=TQ,p=T.pick,v=p([350,400,450]),k=p([2,4,6]);return T.q('Un motor té '+k+' cilindres de '+v+' cm³. La cilindrada total és:',v*k,[v/k,v+k,v*k/2],'cm³')},
 function(){var T=TQ,p=T.pick,vm=p([40,50,60]),r=p([8,9,10]);var vc=vm*(r-1);return T.q('V<sub>c</sub> = '+vc+' cm³ i V<sub>mín</sub> = '+vm+' cm³. La relació de compressió és:',r,[vc/vm,r+1,vm/vc],'')},
 function(){var T=TQ,p=T.pick,W=p([360000,720000,900000]),t=p([20,30,60]);return T.q('Un motor fa '+W+' J en '+t+' s. Quina potència té?',W/t,[W*t,W/t/736,t/W],'W')}
]};
})();
