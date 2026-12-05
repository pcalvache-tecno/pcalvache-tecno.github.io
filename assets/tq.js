/* Preguntes de test amb valors aleatoris. Cada pregunta és una funció que retorna [enunciat,[opcions],índexCorrecte].
   TQ.q(text, valorCorrecte, [valorsErronis típics], unitat) crea les opcions amb errors típics de l'alumnat. */
(function(){
'use strict';
function f4(x){if(!isFinite(x))return '—';if(Math.abs(x)<1e-12)return '0';var d=Math.max(0,3-Math.floor(Math.log10(Math.abs(x))));d=Math.min(d,7);var s=x.toFixed(d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',').replace('-','−')}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function q(text,c,wr,u){u=u?' '+u:'';var C=f4(c)+u,seen={},out=[];seen[C]=1;
 (wr||[]).concat([c*2,c/2,c*1.5,c*0.8,c*10,c/10,c*1.25,c*0.6]).forEach(function(w){if(out.length>=3||!isFinite(w))return;var s=f4(w)+u;if(seen[s]||Math.abs(w-c)<=Math.abs(c)*0.02)return;seen[s]=1;out.push(s)});
 return [text,[C].concat(out),0]}
function qs(text,c,wr){var seen={},out=[];seen[c]=1;wr.forEach(function(w){if(out.length<3&&!seen[w]){seen[w]=1;out.push(w)}});return [text,[c].concat(out),0]}
window.TQ={f4:f4,pick:pick,q:q,qs:qs,n:function(x){return String(x).replace('.',',')}};
})();
