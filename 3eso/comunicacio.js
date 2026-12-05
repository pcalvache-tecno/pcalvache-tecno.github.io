/* 3r ESO · Tecnologies de la comunicació */
(function(){
var U=window.U,f4=U.f4,n=U.n,rnd=U.rnd,P=U.pas;
window.BLOC={titol:'Tecnologies de la comunicació · 3r ESO',eso:true,capca:'Tecnologia i Digitalització · 3r ESO · INS Montserrat Roig',tipus:{
 freq:{nom:'Freqüència',nivell:'b',gen:function(){
  var f=rnd([20,50,120,250,440,880,1200,3000]),t=rnd([2,4,5,10]);
  return {tit:'Freqüència d\'una ona',enun:'Una ona fa <b>'+f*t+' cicles</b> en <b>'+t+' s</b>.',ans:[['Freqüència','Hz',f],['Freqüència','kHz',f/1000]],
   sol:[P('Freqüència','És el nombre de cicles en un segon.','f = cicles/temps',(f*t)+'/'+t,f+' Hz'),P('En kHz','1 kHz = 1000 Hz','',f+'/1000',f4(f/1000)+' kHz')]};
 }},
 unitats:{nom:'Unitats de freqüència',nivell:'b',gen:function(){
  var k=rnd([0,1]);if(k===0){var m=rnd([88.6,91.2,93.9,97.7,101.4,104.3]);return {tit:'Emissora d\'FM',enun:'Una emissora d\'FM emet a <b>'+n(m)+' MHz</b>.',ans:[['Freqüència','kHz',m*1000],['Freqüència','Hz',m*1e6]],
   sol:[P('Conversions','1 MHz = 1000 kHz = 1 000 000 Hz','',n(m)+'·1000 · '+n(m)+'·1 000 000',f4(m*1000)+' kHz · '+f4(m*1e6)+' Hz')]}}
  var g=rnd([2.4,5,3.5]);return {tit:'WiFi i mòbils',enun:'Un senyal treballa a <b>'+n(g)+' GHz</b>.',ans:[['Freqüència','MHz',g*1000]],
   sol:[P('Conversió','1 GHz = 1000 MHz','',n(g)+'·1000',f4(g*1000)+' MHz')]};
 }}
},
test:[
 ['Una ona transporta…',['energia sense transportar matèria','matèria sense energia','només aigua','només aire'],0],
 ['El punt més alt d\'una ona és…',['la cresta','la vall','el cicle','l\'amplitud'],0],
 ['La longitud d\'ona és la distància entre…',['dues crestes consecutives','una cresta i una vall','la línia central i la cresta','dues ones diferents'],0],
 ['L\'amplitud d\'una ona indica…',['la seva intensitat','la seva velocitat','el nombre de cicles','la seva direcció'],0],
 ['La freqüència es mesura en…',['hertz (Hz)','metres (m)','newtons (N)','watts (W)'],0],
 ['Un so de freqüència alta és…',['agut','greu','silenciós','més lent'],0],
 ['El so és una ona…',['mecànica','electromagnètica','de llum','de ràdio'],0],
 ['Per què no hi ha so al buit?',['perquè no hi ha partícules que vibrin','perquè fa massa fred','perquè la llum el tapa','sí que n\'hi ha'],0],
 ['La velocitat del so a l\'aire és d\'uns…',['340 m/s','300 000 km/s','34 m/s','3400 km/s'],0],
 ['Les ones electromagnètiques viatgen pel buit a uns…',['300 000 km/s','340 m/s','3000 km/h','1224 km/h'],0],
 ['Les telecomunicacions utilitzen sobretot ones…',['electromagnètiques','mecàniques','sonores','marines'],0],
 ['El codi Morse fa servir…',['punts i ratlles','zeros i uns','lletres i números','colors'],0],
 ['El telègraf funciona amb…',['impulsos elèctrics i un electroimant','ones de ràdio','fibra òptica','satèl·lits'],0],
 ['En el telèfon, el micròfon…',['converteix el so en senyal elèctric','converteix el senyal en so','emet ones de ràdio','guarda els missatges'],0],
 ['La xarxa de telefonia mòbil s\'anomena cel·lular perquè…',['el territori es divideix en cel·les amb antenes','els mòbils tenen cèl·lules','funciona amb piles','és molt petita'],0],
 ['La generació de mòbils que va portar els SMS va ser…',['2G','1G','4G','5G'],0],
 ['La modulació és…',['afegir la informació a una ona portadora','amplificar el so','convertir llum en so','tallar el senyal'],0],
 ['Respecte a l\'AM, la ràdio FM…',['té millor qualitat i menys soroll','arriba més lluny','és més antiga','no fa servir antena'],0],
 ['La TDT és la televisió…',['terrestre, amb antena','per satèl·lit','per cable','per internet'],0],
 ['La televisió digital envia la informació…',['en codi binari (0 i 1)','en codi Morse','amb ones mecàniques','en analògic'],0],
 function(){var T=TQ,p=T.pick,f=p([100,200,400,500]),t=p([2,3,5]);return T.q('Una ona fa '+(f*t)+' cicles en '+t+' s. La freqüència és:',f,[f*t*t,t/f,f*t],'Hz')},
 function(){var T=TQ,p=T.pick,m=p([90,95,100,104]);return T.q('Quants kHz són '+m+' MHz?',m*1000,[m/1000,m*1e6,m*100],'kHz')}
]};
/* Traductor Morse */
var M={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','0':'-----','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.'},R={};
Object.keys(M).forEach(function(k){R[M[k]]=k});
function norm(s){return s.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/Ç/g,'C').replace(/·/g,'')}
function toM(s){return norm(s).trim().split(/\s+/).map(function(w){return w.split('').map(function(c){return M[c]||''}).filter(Boolean).join(' ')}).join(' / ')}
function toT(s){return s.replace(/[•·]/g,'.').replace(/[—–_]/g,'-').trim().split(/\s*\/\s*/).map(function(w){return w.trim().split(/\s+/).map(function(c){return R[c]||'?'}).join('')}).join(' ')}
document.addEventListener('DOMContentLoaded',function(){
 var t=document.getElementById('mT'),m=document.getElementById('mM');if(!t)return;
 t.oninput=function(){m.value=toM(t.value)};m.oninput=function(){t.value=toT(m.value)};t.oninput();
 var h='<table class="ftab"><tr>',i=0;Object.keys(M).forEach(function(k){h+='<td><b>'+k+'</b> '+M[k]+'</td>';if(++i%6===0)h+='</tr><tr>'});document.getElementById('mTab').innerHTML=h+'</tr></table>';
 document.getElementById('mPlay').onclick=function(){try{var A=new (window.AudioContext||window.webkitAudioContext)(),u=0.08,tt=A.currentTime+0.05;
  m.value.split('').forEach(function(c){var d=c==='.'?u:c==='-'?3*u:0;if(d){var o=A.createOscillator(),g=A.createGain();o.frequency.value=650;o.connect(g);g.connect(A.destination);o.start(tt);o.stop(tt+d);tt+=d+u}else tt+=c==='/'?4*u:2*u})}catch(e){}};
});
})();
