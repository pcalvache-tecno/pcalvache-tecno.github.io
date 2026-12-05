/* 3r ESO · Mecanismes */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas;
function tipus(i){return i>1?'multiplicador':i<1?'reductor':'ni multiplica ni redueix (i = 1)'}
window.BLOC={titol:'Mecanismes · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 parell:{nom:'Dos engranatges',nivell:'b',gen:function(){
  var zm=rnd([12,15,20,25,30,40,50]),zs=rnd([10,24,35,45,60,75]),nm=rnd([150,240,300,450,600,750]);if(zm===zs)zs+=5;var ns=nm*zm/zs,i=zm/zs;
  return {tit:'Parell d\'engranatges',enun:'Un engranatge motriu de <b>'+zm+' dents</b> gira a <b>'+nm+' rpm</b> i mou un engranatge de sortida de <b>'+zs+' dents</b>.',
   ans:[['Velocitat de sortida','rpm',ns],['Relació de transmissió i','',i]],
   sol:[P('Velocitat de sortida','Les dents que passen per una roda passen també per l\'altra.','Z<sub>m</sub>·N<sub>m</sub> = Z<sub>s</sub>·N<sub>s</sub>',zm+'·'+nm+' = '+zs+'·N<sub>s</sub> → N<sub>s</sub> = '+(zm*nm)+'/'+zs,f4(ns)+' rpm'),
    P('Relació de transmissió','i > 1 multiplicador · i < 1 reductor.','i = Z<sub>m</sub>/Z<sub>s</sub>',zm+'/'+zs,'i = '+f4(i)+' → '+tipus(i))]};
 }},
 dents:{nom:'Calcula les dents',nivell:'p',gen:function(){
  var zm=rnd([12,16,18,24,30]),k=rnd([2,3,4,0.5]),nm=rnd([200,300,480,600,900]),zs=zm*k,ns=nm*zm/zs;
  return {tit:'Quantes dents cal?',enun:'Un motor gira a <b>'+nm+' rpm</b> i té un engranatge de <b>'+zm+' dents</b>. Volem que l\'eix de sortida giri a <b>'+f4(ns)+' rpm</b>.',
   ans:[['Dents de l\'engranatge de sortida','dents',zs],['Relació de transmissió','',zm/zs]],
   sol:[P('Dents de sortida','Aïllem Z<sub>s</sub>.','Z<sub>s</sub> = Z<sub>m</sub>·N<sub>m</sub>/N<sub>s</sub>',zm+'·'+nm+'/'+f4(ns),zs+' dents'),P('Relació','','i = N<sub>s</sub>/N<sub>m</sub>',f4(ns)+'/'+nm,f4(zm/zs)+' → '+tipus(zm/zs))]};
 }},
 tren:{nom:'Tren de tres engranatges',nivell:'p',gen:function(){
  var za=rnd([20,24,30,36]),zb=rnd([12,15,18]),zc=rnd([40,45,48,60]),na=rnd([300,360,400,600]),s=rnd(['horari','antihorari']),inv=s==='horari'?'antihorari':'horari';
  var nb=na*za/zb,nc=nb*zb/zc;
  return {tit:'Tren d\'engranatges simple',enun:'L\'engranatge A (<b>'+za+' dents</b>) és el motriu i gira a <b>'+na+' rpm</b> en sentit '+s+'. Engrana amb B (<b>'+zb+' dents</b>), que engrana amb C (<b>'+zc+' dents</b>).',
   ans:[['Velocitat de B','rpm',nb],['Velocitat de C','rpm',nc],['Relació total i','',nc/na]],
   sol:[P('Roda B','Gira en sentit '+inv+'.','Z<sub>A</sub>·N<sub>A</sub> = Z<sub>B</sub>·N<sub>B</sub>',za+'·'+na+'/'+zb,f4(nb)+' rpm'),P('Roda C','Gira en sentit '+s+', com A.','Z<sub>B</sub>·N<sub>B</sub> = Z<sub>C</sub>·N<sub>C</sub>',zb+'·'+f4(nb)+'/'+zc,f4(nc)+' rpm'),
    P('Relació total','La roda B del mig (roda boja) només canvia el sentit: i = Z<sub>A</sub>/Z<sub>C</sub>.','i = N<sub>C</sub>/N<sub>A</sub>',f4(nc)+'/'+na,f4(nc/na)+' → '+tipus(nc/na))]};
 }},
 compost:{nom:'Tren compost',nivell:'s',gen:function(){
  var za=rnd([10,12,15,20]),zb=rnd([30,40,45,60]),zc=rnd([10,12,15]),zd=rnd([30,36,45,50]),na=rnd([900,1200,1500,1800]),nb=na*za/zb,nd=nb*zc/zd,i=za/zb*zc/zd;
  return {tit:'Tren d\'engranatges compost',enun:'A (<b>'+za+' dents</b>) gira a <b>'+na+' rpm</b> i engrana amb B (<b>'+zb+' dents</b>). C (<b>'+zc+' dents</b>) va muntat al mateix eix que B i engrana amb D (<b>'+zd+' dents</b>).',
   ans:[['Velocitat de B i C','rpm',nb],['Velocitat de D','rpm',nd],['Relació total i','',i]],
   sol:[P('Rodes B i C','Les rodes del mateix eix giren a la mateixa velocitat.','N<sub>B</sub> = N<sub>A</sub>·Z<sub>A</sub>/Z<sub>B</sub>',na+'·'+za+'/'+zb,f4(nb)+' rpm'),P('Roda D','','N<sub>D</sub> = N<sub>C</sub>·Z<sub>C</sub>/Z<sub>D</sub>',f4(nb)+'·'+zc+'/'+zd,f4(nd)+' rpm'),
    P('Relació total','És el producte de les relacions de cada parell.','i = (Z<sub>A</sub>/Z<sub>B</sub>)·(Z<sub>C</sub>/Z<sub>D</sub>)','('+za+'/'+zb+')·('+zc+'/'+zd+')',f4(i)+' → '+tipus(i))]};
 }},
 politges:{nom:'Politges amb corretja',nivell:'b',gen:function(){
  var dm=rnd([4,5,6,8,10]),ds=rnd([12,15,20,25,30]),nm=rnd([900,1200,1400,1500,2000]),ns=nm*dm/ds;
  return {tit:'Politges amb corretja',enun:'Un motor gira a <b>'+nm+' rpm</b> i té una politja de <b>'+dm+' cm</b> de diàmetre, unida amb una corretja a una politja de <b>'+ds+' cm</b>.',
   ans:[['Velocitat de sortida','rpm',ns],['Relació i','',dm/ds]],
   sol:[P('Velocitat','Les dues politges giren en el mateix sentit.','D<sub>m</sub>·N<sub>m</sub> = D<sub>s</sub>·N<sub>s</sub>',dm+'·'+nm+'/'+ds,f4(ns)+' rpm'),P('Relació','','i = D<sub>m</sub>/D<sub>s</sub>',dm+'/'+ds,f4(dm/ds)+' → '+tipus(dm/ds))]};
 }},
 sensefi:{nom:'Cargol sense fi',nivell:'p',gen:function(){
  var nm=rnd([600,900,1200,1500,1800]),z=rnd([20,25,30,40,50,60]),ns=nm/z;
  return {tit:'Cargol sense fi i roda dentada',enun:'Un motor fa girar un cargol sense fi a <b>'+nm+' rpm</b>. El cargol engrana amb una roda dentada de <b>'+z+' dents</b>.',
   ans:[['Velocitat de la roda','rpm',ns],['Relació i','',1/z]],
   sol:[P('Velocitat de la roda','A cada volta del cargol, la roda avança una sola dent: el cargol compta com un engranatge d\'1 dent.','Z<sub>m</sub>·N<sub>m</sub> = Z<sub>s</sub>·N<sub>s</sub> amb Z<sub>m</sub> = 1','1·'+nm+'/'+z,f4(ns)+' rpm'),P('Relació','És un reductor molt gran.','i = 1/Z<sub>s</sub>','1/'+z,f4(1/z))]};
 }},
 bici:{nom:'Velocitat de la bicicleta',nivell:'s',gen:function(){
  var pl=rnd([38,42,46,50,52]),pi=rnd([13,15,17,19,22,26]),np=rnd([50,55,65,75,80]),r=rnd([0.31,0.32,0.33,0.34]),nr=np*pl/pi,Pm=2*3.14*r,v=nr*Pm/60;
  return {tit:'Velocitat d\'una bicicleta',enun:'Una bicicleta té un plat de <b>'+pl+' dents</b> i un pinyó de <b>'+pi+' dents</b>. Pedalem a <b>'+np+' rpm</b> i la roda té <b>'+n(r*100)+' cm</b> de radi (π = 3,14).',
   ans:[['Velocitat de la roda','rpm',nr],['Perímetre de la roda','m',Pm],['Velocitat','m/s',v],['Velocitat','km/h',v*3.6]],
   sol:[P('Roda','La roda gira amb el pinyó (mateix eix).','Z<sub>plat</sub>·N<sub>pedals</sub> = Z<sub>pinyó</sub>·N<sub>roda</sub>',pl+'·'+np+'/'+pi,f4(nr)+' rpm'),P('Perímetre','Passem el radi a metres: r = '+n(r)+' m.','P = 2·π·r','2·3,14·'+n(r),f4(Pm)+' m'),
    P('Velocitat','En una volta la roda avança un perímetre. Dividim entre 60 per passar de minuts a segons.','v = N·P/60',f4(nr)+'·'+f4(Pm)+'/60',f4(v)+' m/s'),P('A km/h','1 m/s = 3,6 km/h.','','',f4(v)+'·3,6 = '+f4(v*3.6)+' km/h')]};
 }}
},
test:[
 ['Dos engranatges en contacte giren…',['en sentit contrari','en el mateix sentit','sempre a la mateixa velocitat','no giren'],0],
 ['Dues politges unides per una corretja giren…',['en el mateix sentit','en sentit contrari','només si són iguals','a la mateixa velocitat sempre'],0],
 ['Si la relació de transmissió és i > 1, el sistema és…',['multiplicador','reductor','de cadena','de cremallera'],0],
 ['Un sistema reductor…',['fa girar la sortida més a poc a poc que l\'entrada','fa girar la sortida més de pressa','canvia només el sentit','transforma el gir en moviment rectilini'],0],
 ['Si l\'engranatge de sortida és més gran que el motriu…',['la sortida gira més lentament','la sortida gira més de pressa','giren igual','el sistema no funciona'],0],
 ['En un tren compost, dues rodes muntades al mateix eix…',['giren a la mateixa velocitat','giren en sentit contrari','tenen sempre les mateixes dents','no giren'],0],
 ['La relació total d\'un tren compost és…',['el producte de les relacions de cada parell','la suma de les relacions','la relació de l\'últim parell','sempre 1'],0],
 ['En un cargol sense fi, el cargol equival a un engranatge de…',['1 dent','2 dents','tantes dents com voltes','10 dents'],0],
 ['El cargol sense fi i roda dentada s\'utilitza per…',['reduir molt la velocitat','multiplicar molt la velocitat','transformar el gir en moviment rectilini','unir eixos alineats'],0],
 ['El mecanisme pinyó-cremallera transforma…',['un moviment circular en rectilini','un moviment rectilini en alternatiu','un gir en un altre gir','res, només transmet força'],0],
 ['El mecanisme biela-manovella s\'utilitza en…',['el motor de combustió','la clau de la guitarra','la direcció d\'una bicicleta','les politges'],0],
 ['La lleva transforma un moviment circular en un moviment…',['alternatiu (puja i baixa)','circular més ràpid','rectilini continu','de rotació inversa'],0],
 ['La junta de Cardan serveix per…',['transmetre el gir entre eixos no alineats','reduir la velocitat','convertir el gir en moviment rectilini','tensar la cadena'],0],
 ['En una bicicleta, per pujar una pendent és millor…',['plat petit i pinyó gran','plat gran i pinyó petit','plat gran i pinyó gran','no importa'],0],
 ['El perímetre d\'una roda de radi r és…',['2·π·r','π·r²','2·r','π/r'],0],
 ['La roda posterior d\'una bicicleta gira a la mateixa velocitat que…',['el pinyó','el plat','els pedals','la cadena'],0],
 ['Els engranatges cònics serveixen per transmetre el gir entre…',['eixos que es tallen (perpendiculars)','eixos paral·lels','una roda i una barra dentada','dos eixos alineats'],0],
 ['Els engranatges de dents helicoïdals, comparats amb els de dents rectes…',['fan menys soroll i van més suaus','fan més soroll','no poden transmetre el gir','només serveixen per a bicicletes'],0],
 ['Quina massa és 750 g?',['0,75 kg','7,5 kg','75 kg','0,075 kg'],0],
 function(){var T=TQ,p=T.pick,zm=p([20,30,40]),zs=p([10,15,60,80]),nm=p([300,600,900]);return T.q('Engranatge motriu de '+zm+' dents a '+nm+' rpm; sortida de '+zs+' dents. N<sub>s</sub> = ?',nm*zm/zs,[nm*zs/zm,nm,nm*zm*zs/100],'rpm')},
 function(){var T=TQ,p=T.pick,zm=p([12,15,18,24]),zs=p([36,45,48,60]);return T.q('Quina és la relació de transmissió d\'un motriu de '+zm+' dents amb una sortida de '+zs+' dents?',zm/zs,[zs/zm,zs-zm,zm*zs/100],'')},
 function(){var T=TQ,p=T.pick,dm=p([5,8,10]),ds=p([20,25,40]),nm=p([1000,1200,1600]);return T.q('Politja motriu de '+dm+' cm a '+nm+' rpm i politja de sortida de '+ds+' cm. N<sub>s</sub> = ?',nm*dm/ds,[nm*ds/dm,nm/dm,nm-ds],'rpm')},
 function(){var T=TQ,p=T.pick,nm=p([800,1000,1200,1600]),z=p([20,40,50]);return T.q('Un cargol sense fi gira a '+nm+' rpm i mou una roda de '+z+' dents. La roda gira a:',nm/z,[nm*z,nm,nm/(2*z)],'rpm')},
 function(){var T=TQ,p=T.pick,r=p([0.3,0.35,0.4]);return T.q('Quin perímetre té una roda de '+T.n(r)+' m de radi (π = 3,14)?',2*3.14*r,[3.14*r,3.14*r*r,2*r],'m')},
 function(){var T=TQ,p=T.pick,pl=p([40,48]),pi=p([12,16]),np=p([60,75]);return T.q('Plat de '+pl+' dents, pinyó de '+pi+' dents, pedalem a '+np+' rpm. La roda gira a:',np*pl/pi,[np*pi/pl,np,np*pl],'rpm')},
 function(){var T=TQ,p=T.pick,v=p([5,6,8,10]);return T.q('Una bici va a '+v+' m/s. Quants km/h són?',v*3.6,[v/3.6,v*60,v*1000],'km/h')}
]};
})();
