/* 3r ESO · Estructures i esforços */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas;
window.BLOC={titol:'Estructures i esforços · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 penjat:{nom:'Objecte penjat (tracció)',nivell:'b',gen:function(){
  var o=rnd([['un llum',[4,5,7,9]],['un test',[8,12,16]],['un rètol',[20,25,35]],['un sac de boxa',[30,40,45]]]),m=rnd(o[1]),c=rnd([1,2,3]),Pw=m*9.8;
  return {tit:'Objecte penjat',enun:'Pengem '+o[0]+' de <b>'+m+' kg</b> amb <b>'+c+'</b> cable'+(c>1?'s verticals iguals':' vertical')+'.',
   ans:[['Pes de l\'objecte','N',Pw],['Força que aguanta cada cable','N',Pw/c]],
   sol:[P('Pes','','P = m·g',m+'·9,8',f4(Pw)+' N'),P('Força per cable','El pes es reparteix igual entre els cables, que treballen a tracció.','F = P/'+c,f4(Pw)+'/'+c,f4(Pw/c)+' N')]};
 }},
 resultant:{nom:'Força resultant',nivell:'b',gen:function(){
  var a=rnd([40,60,75,90,120]),b=rnd([25,35,50,80]),c=rnd([30,70,100,150,200]),R=a+b-c,dir=R>=0?'cap a la dreta':'cap a l\'esquerra';
  return {tit:'Força resultant',enun:'Sobre una caixa actuen, en la mateixa direcció, dues forces cap a la dreta de <b>'+a+' N</b> i <b>'+b+' N</b>, i una força cap a l\'esquerra de <b>'+c+' N</b>.',
   ans:[['Valor de la resultant (sense signe)','N',Math.abs(R)]],
   sol:[P('Resultant','Les forces del mateix sentit se sumen i les de sentit contrari es resten. Prenem positiu cap a la dreta.','R = F₁ + F₂ − F₃',a+' + '+b+' − '+c,f4(Math.abs(R))+' N '+(R===0?'(equilibri)':dir))]};
 }},
 pilars:{nom:'Pilars (compressió)',nivell:'p',gen:function(){
  var m=rnd([300,450,600,800,1200]),np=rnd([4,6,8]),Pw=m*9.8;
  return {tit:'Repartiment del pes en pilars',enun:'Una plataforma i la seva càrrega tenen una massa total de <b>'+m+' kg</b> i es recolzen en <b>'+np+' pilars</b> iguals.',
   ans:[['Pes total','N',Pw],['Força sobre cada pilar','N',Pw/np]],
   sol:[P('Pes total','','P = m·g',m+'·9,8',f4(Pw)+' N'),P('Cada pilar','Els pilars treballen a compressió. Si són llargs i prims, poden patir vinclament.','F = P/n',f4(Pw)+'/'+np,f4(Pw/np)+' N')]};
 }}
},
test:[
 ['La unitat de força en el SI és…',['el newton (N)','el quilogram (kg)','el joule (J)','el watt (W)'],0],
 ['Per mesurar forces fem servir…',['el dinamòmetre','el termòmetre','el cronòmetre','la cinta mètrica'],0],
 ['El pes és una força que actua…',['a distància','per contacte','només a l\'aigua','només en els metalls'],0],
 ['La capacitat d\'un material de suportar cops sense trencar-se és la…',['tenacitat','fragilitat','duresa','plasticitat'],0],
 ['El vidre és un material…',['dur però fràgil','tou i tenaç','elàstic','mal·leable'],0],
 ['La capacitat de recuperar la forma després de deformar-se és…',['l\'elasticitat','la plasticitat','la duresa','la ductilitat'],0],
 ['La capacitat de deformar-se en fils és la…',['ductilitat','mal·leabilitat','tenacitat','elasticitat'],0],
 ['La capacitat de deformar-se en làmines és la…',['mal·leabilitat','ductilitat','duresa','fragilitat'],0],
 ['La duresa indica…',['l\'oposició a ser ratllat','la capacitat d\'estirar-se','la resistència als cops','la capacitat de tornar a la forma'],0],
 ['Un cable que aguanta un llum treballa a…',['tracció','compressió','torsió','flexió'],0],
 ['Un pilar d\'un edifici treballa a…',['compressió','tracció','torsió','cisallament'],0],
 ['Una biga horitzontal amb càrrega treballa a…',['flexió','tracció','torsió','cisallament'],0],
 ['Una clau quan obre un pany treballa a…',['torsió','compressió','flexió','tracció'],0],
 ['Quan tallem paper amb tisores, el paper pateix un esforç de…',['cisallament','torsió','compressió','tracció'],0],
 ['El vinclament es produeix en peces llargues i primes sotmeses a…',['compressió','tracció','torsió','cisallament'],0],
 ['La figura geomètrica que fa rígida una estructura de barres és…',['el triangle','el quadrat','el cercle','el pentàgon'],0],
 ['La carrosseria d\'un cotxe és una estructura…',['laminar','massiva','penjant','voltada'],0],
 ['Una torre d\'alta tensió és una estructura…',['triangulada','massiva','pneumàtica','laminar'],0],
 ['Una presa és una estructura…',['massiva','laminar','pneumàtica','geodèsica'],0],
 ['Els arcs, les voltes i les cúpules són típics de les estructures…',['voltades','penjants','triangulades','neumàtiques'],0],
 ['Els tirants i tensors treballen a…',['tracció','compressió','flexió','torsió'],0],
 ['Dos inconvenients de les estructures d\'acer són…',['que es rovellen i es deformen amb el foc','que pesen molt i són cares','que són fràgils i dures','que no es poden soldar'],0],
 ['Una estructura metàl·lica desmuntable s\'uneix amb…',['cargols i femelles','soldadura','cola','formigó'],0],
 ['Per fer més estable una estructura cal…',['eixamplar la base i abaixar el centre de gravetat','pujar el centre de gravetat','fer la base més petita','treure els tirants'],0],
 ['El punt on s\'uneixen les barres d\'una estructura s\'anomena…',['nus','perfil','biga','fonament'],0],
 ['Un perfil IPN té la secció en forma de…',['doble T (I)','L','U','cercle'],0],
 function(){var T=TQ,p=T.pick,m=p([3,6,12,20,35]);return T.q('Quina força aguanta el cable d\'un objecte de '+m+' kg penjat (g = 9,8 m/s²)?',m*9.8,[m,m/9.8,m*9.8/2],'N')},
 function(){var T=TQ,p=T.pick,a=p([50,80,120]),b=p([20,30,45]);return T.q('Dues forces de '+a+' N i '+b+' N actuen en la mateixa direcció i sentits contraris. La resultant val:',a-b,[a+b,a*b/10,(a+b)/2],'N')},
 function(){var T=TQ,p=T.pick,a=p([30,60,90]),b=p([15,25,40]);return T.q('Dues forces de '+a+' N i '+b+' N actuen en la mateixa direcció i sentit. La resultant val:',a+b,[a-b,a*b/10,(a+b)/2],'N')}
]};
})();
