/* 3r ESO · Pneumàtica i hidràulica */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas;
window.BLOC={titol:'Pneumàtica i hidràulica · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 premsa:{nom:'Premsa hidràulica',nivell:'p',gen:function(){
  var S1=rnd([2,4,6,10,12]),k=rnd([15,20,25,40,50]),S2=S1*k,F1=rnd([30,50,60,80,120]);
  return {tit:'Premsa hidràulica',enun:'Una premsa hidràulica té un èmbol petit de <b>'+S1+' cm²</b> i un èmbol gran de <b>'+S2+' cm²</b>. Fem una força de <b>'+F1+' N</b> a l\'èmbol petit.',
   ans:[['Força a l\'èmbol gran','N',F1*k],['Quantes vegades es multiplica la força','',k]],
   sol:[P('Llei de Pascal','La pressió és la mateixa a tot el líquid, per això F/S és igual als dos èmbols.','F₁/S₁ = F₂/S₂ → F₂ = F₁·S₂/S₁',F1+'·'+S2+'/'+S1,f4(F1*k)+' N'),P('Multiplicació','','F₂/F₁ = S₂/S₁',S2+'/'+S1,f4(k)+' vegades')]};
 }},
 elevador:{nom:'Elevador hidràulic',nivell:'s',gen:function(){
  var m=rnd([600,900,1100,1500,2000]),S1=rnd([5,8,10]),S2=S1*rnd([40,60,80,100]),R=m*9.8,F=R*S1/S2;
  return {tit:'Elevador hidràulic',enun:'Un elevador hidràulic ha d\'aixecar <b>'+m+' kg</b>. L\'èmbol petit fa <b>'+S1+' cm²</b> i el gran <b>'+S2+' cm²</b>.',
   ans:[['Pes de la càrrega','N',R],['Força a l\'èmbol petit','N',F]],
   sol:[P('Pes','','P = m·g',m+'·9,8',f4(R)+' N'),P('Llei de Pascal','','F₁ = F₂·S₁/S₂',f4(R)+'·'+S1+'/'+S2,f4(F)+' N')]};
 }}
},
test:[
 ['La pneumàtica utilitza…',['aire comprimit','oli','aigua','electricitat'],0],
 ['La hidràulica utilitza normalment…',['oli','aire','vapor','gas'],0],
 ['Un avantatge de la pneumàtica és que…',['és segura perquè no fa espurnes','no fa soroll','és molt barata','fa més força que la hidràulica'],0],
 ['L\'element que comprimeix l\'aire és…',['el compressor','el dipòsit','el lubricador','el cilindre'],0],
 ['A la unitat de manteniment, el filtre…',['neteja l\'aire','hi posa oli','mesura la pressió','comprimeix l\'aire'],0],
 ['A la unitat de manteniment, el lubricador…',['injecta oli per protegir les peces','neteja l\'aire','guarda l\'aire','fa girar el motor'],0],
 ['La pressió de l\'aire es controla amb…',['el regulador de pressió i el manòmetre','el filtre','el cilindre','la vàlvula selectora'],0],
 ['Un cilindre d\'efecte simple torna a la posició inicial gràcies a…',['una molla','l\'aire','l\'oli','un motor'],0],
 ['Un cilindre de doble efecte…',['es mou amb aire en els dos sentits','només fa força en un sentit','gira contínuament','no necessita vàlvula'],0],
 ['Una vàlvula 3/2 té…',['3 vies i 2 posicions','3 posicions i 2 vies','3 entrades i 2 cilindres','3 bars i 2 litres'],0],
 ['Per moure un cilindre de doble efecte fem servir una vàlvula…',['4/2','2/2','3/2 sola','selectora'],0],
 ['En el símbol d\'una vàlvula, cada quadre és…',['una posició','una via','un cilindre','un bar de pressió'],0],
 ['Una electrovàlvula es mou gràcies a…',['un solenoide (bobina)','una molla','la mà','un pistó'],0],
 ['El regulador de cabal serveix per…',['regular la velocitat del cilindre','augmentar la pressió','filtrar l\'aire','canviar el sentit del cilindre'],0],
 ['Per fer la funció I (AND) col·loquem dues vàlvules 3/2…',['en sèrie','en paral·lel amb selectora','en una sola posició','sense aire'],0],
 ['La funció O (OR) necessita…',['dues vàlvules 3/2 i una vàlvula selectora','dues vàlvules en sèrie','un sol cilindre rotatiu','un regulador de cabal'],0],
 ['Una màquina que només funciona si es premen dos botons alhora fa servir la funció…',['I (AND)','O (OR)','NO (NOT)','selectora'],0],
 ['En un sistema automàtic, qui decideix és…',['el controlador o autòmat (PLC)','el sensor','el cilindre','el compressor'],0],
 ['Un inconvenient de la hidràulica és…',['que hi pot haver fuites d\'oli','que fa poca força','que és poc precisa','que fa espurnes'],0],
 ['La llei de Pascal diu que la pressió en un líquid tancat…',['es transmet igual a tot el líquid','només actua al fons','desapareix','augmenta amb la velocitat'],0],
 function(){var T=TQ,p=T.pick,F=p([20,50,100]),S1=p([2,5]),k=p([10,30,50]);return T.q('Premsa: F₁ = '+F+' N, S₁ = '+S1+' cm², S₂ = '+(S1*k)+' cm². F₂ = ?',F*k,[F/k,F+k,F*S1],'N')}
]};
})();
