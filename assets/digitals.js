/* Bloc de sistemes digitals i de control: tipus d'exercici i test */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas,L=window.LG,NS='http://www.w3.org/2000/svg';
function svgOf(fn,a,b,c){var s=document.createElementNS(NS,'svg');s.setAttribute('class','fig lgfig');fn(s,a,b,c);return s.outerHTML}
function bin(x){return x.toString(2)}
/* històries de 3 variables: [títol, enunciat, variables [nom, significat 1, significat 0], sortida, expressió] */
var ST=[
 ['Porta de garatge','La porta d\'un garatge s\'obre (motor M) quan es prem el comandament a distància o el polsador interior, però mai si la fotocèl·lula detecta un obstacle.',[['c','comandament premut','no premut'],['p','polsador premut','no premut'],['o','obstacle detectat','no detectat']],'M',"(c+p)o'"],
 ['Bomba de rec','La bomba de rec d\'un hivernacle (B) funciona quan la terra és seca, excepte si és de dia i alhora plou.',[['h','terra seca','terra humida'],['l','és de dia','és de nit'],['p','plou','no plou']],'B',"h(lp)'"],
 ['Barrera d\'un pàrquing','La barrera d\'un pàrquing (B) s\'aixeca si l\'usuari passa una targeta vàlida i el pàrquing no és ple, o bé si el vigilant prem el polsador d\'obertura.',[['t','targeta vàlida','no vàlida'],['p','pàrquing ple','no ple'],['v','polsador premut','no premut']],'B',"tp'+v"],
 ['Ventilació d\'un túnel','Els ventiladors d\'un túnel (V) s\'engeguen si el nivell de CO és alt o si hi ha fum, sempre que l\'operari no hagi activat el mode manteniment.',[['c','CO alt','CO normal'],['f','fum detectat','sense fum'],['m','manteniment activat','desactivat']],'V',"(c+f)m'"],
 ['Llum d\'una escala','El llum d\'una escala (L) es controla amb tres interruptors commutats, un a cada pis. El llum canvia d\'estat cada vegada que s\'acciona qualsevol dels tres interruptors (comença apagat amb tots a 0).',[['a','interruptor a 1','a 0'],['b','interruptor a 1','a 0'],['c','interruptor a 1','a 0']],'L',"a'b'c+a'bc'+ab'c'+abc"],
 ['Assecadora','Una assecadora (motor M) funciona mentre la porta està tancada i la roba encara és humida. Si s\'ha seleccionat el programa d\'airejat, funciona amb la porta tancada encara que la roba ja sigui seca.',[['p','porta tancada','oberta'],['s','roba seca','humida'],['r','programa d\'airejat','normal']],'M',"p(s'+r)"],
 ['Cinta transportadora','Una cinta transportadora (M) es posa en marxa si hi ha una caixa a l\'entrada i la sortida està lliure, o bé si l\'operari la fa avançar amb el polsador manual mentre la sortida està lliure.',[['e','caixa a l\'entrada','no n\'hi ha'],['s','sortida ocupada','lliure'],['m','polsador premut','no premut']],'M',"es'+ms'"]
];
function story(){return rnd(ST)}
function tableHTML(vars,t,out){return L.ttHTML(t,vars,out)}
window.BLOC={titol:'Sistemes digitals i de control',tipus:{
 conv:{nom:'Conversions binari ↔ decimal',nivell:'b',gen:function(){
  var d1=rnd([23,37,45,58,77,92,105,118,139,163,201,226]),b2=rnd([22,29,41,53,86,99,114,150,181,233]),bs=bin(b2);
  var st=[],q=d1,rows=[];while(q>0){rows.push(q+' : 2 = '+Math.floor(q/2)+' residu '+(q%2));q=Math.floor(q/2)}
  var pos=bs.split('').reverse().map(function(c,i){return c==='1'?'2<sup>'+i+'</sup>':null}).filter(Boolean).reverse();
  return {tit:'Conversions entre sistemes de numeració',enun:'a) Passa el nombre decimal <b>'+d1+'</b> a binari. b) Passa el nombre binari <b>'+bs+'<sub>(2</sub></b> a decimal.',
   ans:[['a) '+d1+' en binari','',bin(d1),'txt'],['b) '+bs+'<sub>(2</sub> en decimal','',String(b2),'txt']],
   sol:[P('a) Divisions successives per 2','Es divideix per 2 fins que el quocient és 0. El nombre binari són els residus llegits de baix a dalt.','',rows.join('<br>'),d1+'<sub>(10</sub> = '+bin(d1)+'<sub>(2</sub>'),
    P('b) Suma de potències de 2','Cada 1 val la potència de 2 de la seva posició (començant per 2<sup>0</sup> a la dreta).','',pos.join(' + ')+' = '+bs.split('').reverse().map(function(c,i){return c==='1'?Math.pow(2,i):null}).filter(function(x){return x!==null}).reverse().join(' + '),b2+'<sub>(10</sub>')]};
 }},
 suma:{nom:'Suma i resta binàries',nivell:'b',gen:function(){
  var A=rnd([45,58,77,90,103,118]),B=rnd([19,27,38,51,66]);if(B>A){var t=A;A=B;B=t}
  return {tit:'Operacions en binari',enun:'Donats els nombres binaris <b>A = '+bin(A)+'</b> i <b>B = '+bin(B)+'</b>, calcula en binari A + B i A − B.',
   ans:[['A + B','',bin(A+B),'txt'],['A − B','',bin(A-B),'txt']],
   sol:[P('Valors decimals (per comprovar)','','',bin(A)+'<sub>(2</sub> = '+A+' · '+bin(B)+'<sub>(2</sub> = '+B,''),
    P('Suma','Regles: 0+0 = 0 · 0+1 = 1 · 1+1 = 10 (escrivim 0 i en portem 1) · 1+1+1 = 11.','',bin(A)+' + '+bin(B),'A + B = '+bin(A+B)+'<sub>(2</sub> = '+(A+B)),
    P('Resta','Regles: 0−0 = 0 · 1−0 = 1 · 1−1 = 0 · 0−1 = 1 i en devem 1 a la columna següent.','',bin(A)+' − '+bin(B),'A − B = '+bin(A-B)+'<sub>(2</sub> = '+(A-B))]};
 }},
 funcio:{nom:'Funció lògica d\'un sistema',nivell:'p',gen:function(){
  var s=story(),vars=s[2].map(function(v){return v[0]}),t=L.tt(L.parse(s[4],vars),3),m=L.minimize(t,3),ones=t.filter(function(x){return x}).length;
  var leg=s[2].map(function(v){return '<b>'+v[0]+'</b>: 1 = '+v[1]+', 0 = '+v[2]}).join(' · ');
  return {tit:s[0],enun:s[1]+'<br><small>Variables: '+leg+' · <b>'+s[3]+'</b>: 1 = activat, 0 = aturat.</small><br>Escriu la funció simplificada fent servir les lletres de les variables (negació amb apòstrof: a\').',
   ans:[['Nombre de combinacions amb '+s[3]+' = 1','',String(ones),'txt'],['Funció simplificada '+s[3]+' =','',L.sop(m,vars),{bool:vars,tt:t}]],
   sol:[P('Taula de veritat','Escrivim les 2³ = 8 combinacions i, per a cadascuna, mirem què diu l\'enunciat.','',tableHTML(vars,t,s[3]),''),
    P('Funció canònica (suma de productes)','Un terme per cada fila amb sortida 1: variable sense negar si val 1, negada si val 0.','',s[3]+' = '+L.canon(t,vars,true),''),
    P('Mapa de Karnaugh','Agrupem els 1 en grups de 1, 2, 4 o 8 caselles adjacents, tan grans com sigui possible. A cada grup només queden les variables que no canvien.','',svgOf(L.kmap,t,vars,m),''),
    P('Funció simplificada','','','',s[3]+' = '+L.sop(m,vars,true)),
    P('Esquema de portes lògiques','','',svgOf(L.gates,m,vars),''),
    P('Esquema de contactes','AND → contactes en sèrie · OR → branques en paral·lel · variable negada → contacte normalment tancat.','',svgOf(L.contacts,m,vars),'')]};
 }},
 karnaugh:{nom:'Simplificació per Karnaugh',nivell:'p',gen:function(){
  var nv=Math.random()<0.6?3:4,vars=['a','b','c','d'].slice(0,nv),t,m;
  do{t=[];for(var i=0;i<(1<<nv);i++)t.push(Math.random()<(nv===3?0.45:0.4)?1:0);m=L.minimize(t,nv)}while(m.length<2||m.length>(nv===3?3:4));
  return {tit:'Simplificació d\'una funció lògica',enun:'Simplifica per Karnaugh la funció:<br><b>S = '+L.canon(t,vars,true)+'</b><br>Escriu-la amb les lletres '+vars.join(', ')+' (negació amb apòstrof: a\').',
   ans:[['S simplificada =','',L.sop(m,vars),{bool:vars,tt:t}]],
   sol:[P('Taula de veritat','Cada terme de la funció canònica és una fila amb S = 1.','',tableHTML(vars,t,'S'),''),
    P('Mapa de Karnaugh','Les files i columnes segueixen el codi de Gray (00, 01, 11, 10): entre caselles veïnes només canvia una variable. Les vores oposades també són veïnes.','',svgOf(L.kmap,t,vars,m),''),
    P('Resultat','Cada color és un grup i dóna un terme.','','','S = '+L.sop(m,vars,true)),
    P('Esquema de portes','','',svgOf(L.gates,m,vars),'')]};
 }},
 control:{nom:'Diagrama de blocs (llaç tancat)',nivell:'p',gen:function(){
  var G1=rnd([2,4,5,8,10]),G2=rnd([3,5,6,12.5,15]),H=rnd([0.02,0.05,0.1,0.2]),x=rnd([5,8,10,12,20]);
  var G=G1*G2,T=G/(1+G*H),y=T*x,e=x-H*y;
  return {tit:'Sistema de control en llaç tancat',enun:'Un sistema de control en llaç tancat té un controlador de guany <b>G₁ = '+n(G1)+'</b>, un actuador i procés de guany <b>G₂ = '+n(G2)+'</b> en sèrie, i un sensor a la realimentació (negativa) de guany <b>H = '+n(H)+'</b>. El senyal d\'entrada (consigna) és <b>x = '+x+'</b>.',
   ans:[['Guany de la cadena directa G','',G],['Funció de transferència T = y/x','',T],['Sortida y','',y],['Senyal d\'error e','',e]],
   sol:[P('Blocs en sèrie','Dos blocs en sèrie es poden substituir per un de sol amb el producte dels guanys.','G = G₁·G₂',n(G1)+' · '+n(G2),'G = '+f4(G)),
    P('Llaç tancat amb realimentació negativa','','T = G / (1 + G·H)',f4(G)+' / (1 + '+f4(G)+' · '+n(H)+')','T = '+f4(T)),
    P('Sortida','','y = T·x',f4(T)+' · '+x,'y = '+f4(y)),
    P('Senyal d\'error','El comparador resta a la consigna el senyal que torna pel sensor.','e = x − H·y',x+' − '+n(H)+' · '+f4(y),'e = '+f4(e)+' (comprovació: G·e = '+f4(G*e)+' = y ✔)')]};
 }}
},
test:[
 ['El nombre decimal 45 en binari és:',['101101','110101','101011','100101'],0],
 ['El nombre binari 110010 en decimal és:',['50','52','38','25'],0],
 ['Quina porta lògica té la sortida a 1 només quan totes les entrades valen 1?',['AND','OR','NOR','XOR'],0],
 ['La sortida d\'una porta NOR és 1 quan…',['totes les entrades valen 0','totes les entrades valen 1','una sola entrada val 1','les entrades són diferents'],0],
 ['Segons De Morgan, el complementari de (a·b) és:',['a\' + b\'','a\'·b\'','a + b','a·b\''],0],
 ['La funció a·b + a·b\' es simplifica a:',['a','b','a·b','1'],0],
 ['Quantes files té la taula de veritat d\'una funció de 4 variables?',['16','8','4','32'],0],
 ['En un mapa de Karnaugh, els grups han de tenir…',['1, 2, 4, 8… caselles (potències de 2)','qualsevol nombre de caselles','sempre 2 caselles','3 caselles com a mínim'],0],
 ['Per què les files i columnes d\'un mapa de Karnaugh segueixen el codi de Gray?',['Perquè entre caselles veïnes només canviï una variable','Perquè és l\'ordre del sistema binari','Per ocupar menys espai','Perquè és obligatori a la PAU'],0],
 ['En un esquema de contactes, una funció AND es representa amb…',['contactes en sèrie','contactes en paral·lel','un contacte normalment tancat','una bobina'],0],
 ['La variable negada a\' en un esquema de contactes es representa amb…',['un contacte normalment tancat','un contacte normalment obert','dos contactes en sèrie','una làmpada'],0],
 ['La funció a + a·b es simplifica a:',['a','a·b','b','a + b'],0],
 ['La suma binària 1011 + 0110 és:',['10001','1101','10101','11001'],0],
 ['Què caracteritza un sistema de control en llaç tancat?',['La sortida es mesura i es compara amb la consigna','No té sensors','La sortida no influeix en l\'acció de control','Sempre és més barat'],0],
 ['Una rentadora que fa un programa de temps fix sense mesurar el resultat és un sistema…',['de llaç obert','de llaç tancat','amb realimentació','proporcional'],0],
 ['Un sistema té G = 20 i una realimentació negativa H = 0,05. La funció de transferència és:',['10','20','1','400'],0],
 ['Quin element d\'un sistema de control mesura la variable de sortida?',['El sensor o transductor','L\'actuador','El comparador','El controlador'],0],
 ['La funció XOR de dues variables val 1 quan…',['les dues entrades són diferents','les dues entrades valen 1','les dues entrades valen 0','almenys una entrada val 1'],0],
 ['La funció NAND de dues variables val 0 només quan…',['les dues entrades valen 1','les dues entrades valen 0','les entrades són diferents','una entrada val 1'],0],
 ['En un mapa de Karnaugh de 4 variables, les quatre cantonades…',['són adjacents i poden formar un grup','no es poden agrupar mai','només s\'agrupen de dues en dues','formen sempre un 0'],0],
 ['Amb 5 bits es poden representar…',['32 combinacions','10 combinacions','25 combinacions','16 combinacions'],0],
 ['A la PAU, les portes lògiques s\'han de dibuixar…',['amb els símbols normalitzats rectangulars (&, ≥1, 1)','amb els símbols arrodonits americans','amb qualsevol símbol','només amb text'],0],
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var x=p([19,27,38,45,57,66,77,91,108,121,150,199]),b=x.toString(2),w=[(x+1).toString(2),(x-1).toString(2),b.split('').reverse().join(''),(x*2).toString(2)];return T.qs('El nombre decimal '+x+' en binari és:',b,w.filter(function(v){return v!==b}))},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var x=p([21,29,37,44,53,70,86,99,113,140]),b=x.toString(2);return T.qs('El nombre binari '+b+' en decimal és:',String(x),[String(x+1),String(x-2),String(parseInt(b.split('').reverse().join(''),2)),String(x*2)])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var a=p([13,21,27,35,44]),c=p([6,9,11,14,19]),r=(a+c).toString(2);return T.qs('La suma binària '+a.toString(2)+' + '+c.toString(2)+' és:',r,[(a+c+1).toString(2),(a+c-1).toString(2),(a|c).toString(2),(a+c+2).toString(2)])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var k=p([2,3,4,5,6]),N=Math.pow(2,k);return T.qs('Quantes files té la taula de veritat d\'una funció de '+k+' variables?',String(N),[String(k*2),String(k*k),String(N*2),String(N-1)])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var G1=p([2,4,5,10]),G2=p([3,5,8]),G=G1*G2;return T.q('Dos blocs de guany '+G1+' i '+G2+' en sèrie equivalen a un bloc de guany:',G,[G1+G2,G1/G2,G1+G2+1])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var G=p([10,20,40,50,100]),H=p([0.05,0.1,0.2]),Tt=G/(1+G*H);return T.q('Llaç tancat amb realimentació negativa: G = '+G+', H = '+n(H)+'. La funció de transferència és:',Tt,[G/(1-G*H),G*H/(1+G*H),G/(1+H)])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var G=p([10,20,40]),H=p([0.1,0.2]),x=p([2,5,10]),y=G/(1+G*H)*x;return T.q('Llaç tancat: G = '+G+', H = '+n(H)+', entrada x = '+x+'. El senyal d\'error e = x − H·y val:',x-H*y,[x-y,H*y,x+H*y])},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L=window.LG;if(!L)return ['La funció a·b + a·b\' es simplifica a:',['a','b','a·b','1'],0];var v=['a','b','c'],t,m;do{t=[];for(var i=0;i<8;i++)t.push(Math.random()<.45?1:0);m=L.minimize(t,3)}while(m.length<1||m.length>2||(m.length===1&&m[0].mask===0));var c=L.sop(m,v),w=[];for(var k=0;k<20&&w.length<3;k++){var t2=t.slice();var j=Math.floor(Math.random()*8);t2[j]=1-t2[j];var s2=L.sop(L.minimize(t2,3),v);if(s2!==c&&w.indexOf(s2)<0&&s2!=='0'&&s2!=='1')w.push(s2)}return T.qs('La funció S = '+L.canon(t,v)+' simplificada és:',c,w)},
 function(){var T=TQ,p=T.pick,f=T.f4,n=T.n,PI=Math.PI,g=9.81;var L=window.LG,v=['a','b','c'];var e=p(["ab+c'","a'b+bc","(a+b)c'","a'c+b","ab'+a'b"]);if(!L)return ['Quina porta dona 1 només si totes les entrades són 1?',['AND','OR','NOR','XOR'],0];var t=L.tt(L.parse(e,v),3),ones=t.filter(function(x){return x}).length;return T.qs('Quantes combinacions de la taula de veritat de S = '+e.replace(/'/g,'\'')+' donen S = 1?',String(ones),[String(ones+1),String(ones-1),String(8-ones),String(ones+2)].filter(function(x){return +x>=0}))}
]};
})();
