/* Llibreria lògica comuna: expressions, simplificació (Karnaugh / Quine-McCluskey), dibuix de portes i de contactes.
   window.LG = {parse, tt, minimize, sop, sopHTML, lit, kmap, gates, contacts, canon} */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var COL=['#c0392b','#215f89','#1e7a46','#b9770e','#6a3d9a','#0e7c86','#a33b6b','#5d6d1e'];
function ov(v){return '<span class="ov">'+v+'</span>'}
/* ---- parser: + OR, · * & o juxtaposició AND, ' ! ¬ ~ o ā NOT, parèntesis, 0 1 ---- */
function parse(src,vars){
 var s=String(src).replace(/\s+/g,'').replace(/[·*&∧⋅]/g,'.').replace(/[∨|]/g,'+').replace(/[¬~]/g,'!').replace(/’/g,"'");
 // lletres amb barra combinada (a̅) o lletres especials
 s=s.replace(/([a-z])̅/gi,"$1'");
 var i=0;
 function peek(){return s[i]}
 function expr(){var t=[term()];while(peek()==='+'){i++;t.push(term())}return t.length===1?t[0]:function(e){for(var k=0;k<t.length;k++)if(t[k](e))return 1;return 0}}
 function term(){var f=[fact()];for(;;){if(peek()==='.'){i++;f.push(fact());continue}var c=peek();if(c&&(/[a-z01(!]/i.test(c))){f.push(fact());continue}break}
  return f.length===1?f[0]:function(e){for(var k=0;k<f.length;k++)if(!f[k](e))return 0;return 1}}
 function fact(){var c=peek(),g;if(c==='!'){i++;g=fact();return post(function(e){return g(e)?0:1})}
  if(c==='('){i++;var x=expr();if(peek()!==')')throw new Error('Falta un parèntesi');i++;return post(x)}
  if(c==='0'||c==='1'){i++;var k=+c;return post(function(){return k})}
  if(c&&/[a-z]/i.test(c)){i++;var idx=vars.indexOf(c.toLowerCase());if(idx<0)throw new Error('Variable desconeguda: '+c);return post(function(e){return e[idx]})}
  throw new Error(c?'Símbol inesperat: '+c:'Expressió incompleta')}
 function post(g){while(peek()==="'"){i++;g=(function(h){return function(e){return h(e)?0:1}})(g)}return g}
 if(!s)throw new Error('Expressió buida');
 var f=expr();if(i<s.length)throw new Error('Símbol inesperat: '+s[i]);return f}
function bits(m,n){var e=[];for(var k=n-1;k>=0;k--)e.push((m>>k)&1);return e}
function tt(f,n){var r=[];for(var m=0;m<(1<<n);m++)r.push(f(bits(m,n))?1:0);return r}
/* ---- minimització: cubs {v,mask} (mask: bits que importen) ---- */
function covers(c,m){return (m&c.mask)===c.v}
function minimize(t,n,dc){dc=dc||[];var N=1<<n,on=[],ok=function(m){return t[m]===1||dc.indexOf(m)>=0};for(var m=0;m<N;m++)if(t[m]===1)on.push(m);
 if(!on.length)return [];var cubes=[];
 for(var mask=0;mask<N;mask++){for(var v=0;v<N;v++){if((v&~mask)!==0)continue;var good=true,any=false;for(var q=0;q<N;q++)if(covers({v:v,mask:mask},q)){if(!ok(q)){good=false;break}if(t[q]===1)any=true}if(good&&any)cubes.push({v:v,mask:mask})}}
 var primes=cubes.filter(function(c){return !cubes.some(function(d){return d!==c&&(d.mask&c.mask)===d.mask&&d.mask!==c.mask&&(c.v&d.mask)===d.v})});
 // essencials primer
 var chosen=[],left=on.slice();
 on.forEach(function(m){var cs=primes.filter(function(p){return covers(p,m)});if(cs.length===1&&chosen.indexOf(cs[0])<0)chosen.push(cs[0])});
 left=on.filter(function(m){return !chosen.some(function(p){return covers(p,m)})});
 var rest=primes.filter(function(p){return chosen.indexOf(p)<0}),best=null,lits=function(c){var k=0;for(var b=0;b<n;b++)if(c.mask>>b&1)k++;return k};
 if(left.length&&rest.length>16){var lf=left.slice();while(lf.length){var bp=null,bn=-1;rest.forEach(function(p){var k=lf.filter(function(m){return covers(p,m)}).length;if(k>bn){bn=k;bp=p}});chosen.push(bp);lf=lf.filter(function(m){return !covers(bp,m)})}left=[]}
 if(left.length){var R=rest.length;for(var s=1;s<(1<<R);s++){var sel=[];for(var j=0;j<R;j++)if(s>>j&1)sel.push(rest[j]);
   if(!left.every(function(m){return sel.some(function(p){return covers(p,m)})}))continue;var cost=sel.length*100+sel.reduce(function(a,c){return a+lits(c)},0);if(!best||cost<best.cost)best={sel:sel,cost:cost}}
  chosen=chosen.concat(best.sel)}
 if(chosen.length===1&&chosen[0].mask===0)return [{v:0,mask:0}];
 return chosen.sort(function(a,b){return lits(a)-lits(b)||b.mask-a.mask})}
function termLits(c,n){var l=[];for(var k=0;k<n;k++){var b=n-1-k;if(c.mask>>b&1)l.push([k,(c.v>>b)&1])}return l}
function sop(terms,vars,html){var n=vars.length;if(!terms.length)return '0';if(terms.length===1&&terms[0].mask===0)return '1';
 return terms.map(function(c){return termLits(c,n).map(function(l){return l[1]?vars[l[0]]:(html?ov(vars[l[0]]):vars[l[0]]+"'")}).join(html?'·':'·')}).join(' + ')}
function canon(t,vars,html){var n=vars.length,r=[];t.forEach(function(x,m){if(x===1)r.push(bits(m,n).map(function(b,k){return b?vars[k]:(html?ov(vars[k]):vars[k]+"'")}).join('·'))});return r.length?r.join(' + '):'0'}
/* ---- taula de veritat HTML ---- */
function ttHTML(t,vars,out){var n=vars.length,h='<table class="ftab tt"><tr>'+vars.map(function(v){return '<th>'+v+'</th>'}).join('')+'<th>'+(out||'S')+'</th></tr>';
 t.forEach(function(x,m){h+='<tr>'+bits(m,n).map(function(b){return '<td>'+b+'</td>'}).join('')+'<td><b>'+x+'</b></td></tr>'});return h+'</table>'}
/* ---- Karnaugh ---- */
var GRAY=[[0],[0,1],[0,1,3,2]];
function kmapLayout(n){var rb=n===2?1:n===3?1:2,cb=n-rb;return {rb:rb,cb:cb,rows:rb===1?[0,1]:GRAY[2],cols:cb===1?[0,1]:GRAY[2]}}
function kmap(svg,t,vars,terms){svg.innerHTML='';var n=vars.length,L=kmapLayout(n),cs=54,x0=90,y0=60,R=L.rows.length,C=L.cols.length;
 svg.setAttribute('viewBox','0 0 '+(x0+C*cs+30)+' '+(y0+R*cs+20));
 function el(nm,a,t2){var e=document.createElementNS(NS,nm);for(var k in a)e.setAttribute(k,a[k]);if(t2!=null)e.textContent=t2;svg.appendChild(e);return e}
 var rv=vars.slice(0,L.rb).join(''),cv=vars.slice(L.rb).join('');
 el('line',{x1:x0-40,y1:y0-40,x2:x0,y2:y0,stroke:'currentColor','stroke-width':1.5});
 el('text',{x:x0-44,y:y0-8,'text-anchor':'end',fill:'currentColor','font-size':15,'font-weight':700},rv);el('text',{x:x0-10,y:y0-34,fill:'currentColor','font-size':15,'font-weight':700},cv);
 function code(v,b){var s='';for(var k=b-1;k>=0;k--)s+=(v>>k)&1;return s}
 L.cols.forEach(function(c,j){el('text',{x:x0+j*cs+cs/2,y:y0-10,'text-anchor':'middle',fill:'currentColor','font-size':14},code(c,L.cb))});
 L.rows.forEach(function(r,i){el('text',{x:x0-10,y:y0+i*cs+cs/2+5,'text-anchor':'end',fill:'currentColor','font-size':14},code(r,L.rb))});
 var cells={};L.rows.forEach(function(r,i){L.cols.forEach(function(c,j){var m=(r<<L.cb)|c;cells[m]={i:i,j:j};el('rect',{x:x0+j*cs,y:y0+i*cs,width:cs,height:cs,fill:'var(--card)',stroke:'currentColor','stroke-width':1.2})})});
 (terms||[]).forEach(function(c,g){if(c.mask===0&&terms.length===1){}var col=COL[g%COL.length],ins=4+g*4;Object.keys(cells).forEach(function(m){m=+m;if(!covers(c,m))return;var p=cells[m];
  el('rect',{x:x0+p.j*cs+ins,y:y0+p.i*cs+ins,width:cs-2*ins,height:cs-2*ins,rx:9,fill:col,'fill-opacity':.14,stroke:col,'stroke-width':2.4})})});
 Object.keys(cells).forEach(function(m){var p=cells[m];el('text',{x:x0+p.j*cs+cs/2,y:y0+p.i*cs+cs/2+7,'text-anchor':'middle',fill:'currentColor','font-size':20,'font-weight':t[+m]?700:400,opacity:t[+m]?1:.45},t[+m])})}
/* ---- portes lògiques (símbols normalitzats IEC: &, ≥1, 1) ---- */
function gates(svg,terms,vars,vals){svg.innerHTML='';var n=vars.length;
 function el(nm,a,t2,p){var e=document.createElementNS(NS,nm);for(var k in a)e.setAttribute(k,a[k]);if(t2!=null)e.textContent=t2;(p||svg).appendChild(e);return e}
 var on=function(b){return vals?(b?'#c0392b':'#9a9a9a'):'currentColor'};
 if(!terms.length||(terms.length===1&&terms[0].mask===0)){svg.setAttribute('viewBox','0 0 300 80');el('text',{x:20,y:45,fill:'currentColor','font-size':16},'S = '+(terms.length?'1':'0')+' (no cal cap porta)');return}
 var needN=vars.map(function(_,k){return terms.some(function(c){return termLits(c,n).some(function(l){return l[0]===k&&!l[1]})})});
 var rails=[],x=40;vars.forEach(function(v,k){rails.push({k:k,neg:0,x:x});x+=34;if(needN[k]){rails.push({k:k,neg:1,x:x});x+=34}x+=10});
 var gx=x+40,tH=[],y=90;terms.forEach(function(c){var L=termLits(c,n);var h=Math.max(36,L.length*16+8);tH.push({c:c,L:L,y:y+h/2,h:h});y+=h+22});
 var H=y+10,W=gx+300;svg.setAttribute('viewBox','0 0 '+W+' '+H);
 var val=function(k,neg){return vals?(neg?1-vals[k]:vals[k]):1};
 rails.forEach(function(r){var top=r.neg?62:24;el('line',{x1:r.x,y1:top,x2:r.x,y2:H-14,stroke:on(val(r.k,r.neg)),'stroke-width':2});
  if(!r.neg)el('text',{x:r.x,y:16,'text-anchor':'middle',fill:'currentColor','font-size':16,'font-weight':700},vars[r.k]);
  else{var px=rails.filter(function(q){return q.k===r.k&&!q.neg})[0].x;el('line',{x1:px,y1:38,x2:px+4,y2:38,stroke:on(val(r.k,0)),'stroke-width':2});el('circle',{cx:px,cy:38,r:3,fill:'currentColor'});
   el('rect',{x:px+4,y:28,width:16,height:20,fill:'var(--card)',stroke:'currentColor','stroke-width':1.6});el('text',{x:px+12,y:42,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'currentColor'},'1');el('circle',{cx:px+23,cy:38,r:3,fill:'var(--card)',stroke:'currentColor','stroke-width':1.6});
   el('path',{d:'M'+(px+26)+',38 H'+r.x+' V62',fill:'none',stroke:on(val(r.k,1)),'stroke-width':2})}});
 var ox=gx+170,outs=[];
 tH.forEach(function(g){var tv=g.L.every(function(l){return val(l[0],!l[1])});
  if(g.L.length===1){var r=rails.filter(function(q){return q.k===g.L[0][0]&&q.neg===(g.L[0][1]?0:1)})[0];el('line',{x1:r.x,y1:g.y,x2:gx+70,y2:g.y,stroke:on(tv),'stroke-width':2});el('circle',{cx:r.x,cy:g.y,r:3.5,fill:'currentColor'});outs.push({y:g.y,x:gx+70,v:tv});return}
  var top=g.y-g.h/2;g.L.forEach(function(l,q){var r=rails.filter(function(z){return z.k===l[0]&&z.neg===(l[1]?0:1)})[0],yy=top+12+q*16;el('line',{x1:r.x,y1:yy,x2:gx,y2:yy,stroke:on(val(l[0],!l[1])),'stroke-width':2});el('circle',{cx:r.x,cy:yy,r:3.5,fill:'currentColor'})});
  el('rect',{x:gx,y:top,width:40,height:g.h,fill:vals&&tv?'#fde2dc':'var(--card)',stroke:'currentColor','stroke-width':2});el('text',{x:gx+20,y:top+17,'text-anchor':'middle','font-size':15,'font-weight':700,fill:'currentColor'},'&');
  el('line',{x1:gx+40,y1:g.y,x2:gx+70,y2:g.y,stroke:on(tv),'stroke-width':2});outs.push({y:g.y,x:gx+70,v:tv})});
 var any=outs.some(function(o){return o.v});
 if(outs.length===1){el('line',{x1:outs[0].x,y1:outs[0].y,x2:ox+90,y2:outs[0].y,stroke:on(any),'stroke-width':2});el('text',{x:ox+96,y:outs[0].y+6,fill:'currentColor','font-size':17,'font-weight':700},'S');return}
 var y1=outs[0].y,y2=outs[outs.length-1].y,cy=(y1+y2)/2,hh=Math.max(40,(y2-y1)*0.45),top2=cy-hh/2;
 outs.forEach(function(o,q){var yy=top2+8+q*(hh-16)/Math.max(1,outs.length-1);el('path',{d:'M'+o.x+','+o.y+' H'+(ox-20)+' V'+yy+' H'+(ox+6),fill:'none',stroke:on(o.v),'stroke-width':2})});
 el('rect',{x:ox+6,y:top2,width:44,height:hh,fill:vals&&any?'#fde2dc':'var(--card)',stroke:'currentColor','stroke-width':2});el('text',{x:ox+28,y:top2+18,'text-anchor':'middle','font-size':14,'font-weight':700,fill:'currentColor'},'≥1');
 el('line',{x1:ox+50,y1:cy,x2:ox+100,y2:cy,stroke:on(any),'stroke-width':2});el('text',{x:ox+106,y:cy+6,fill:'currentColor','font-size':17,'font-weight':700},'S')}
/* ---- esquema de contactes ---- */
function contacts(svg,terms,vars,vals){svg.innerHTML='';var n=vars.length;
 function el(nm,a,t2){var e=document.createElementNS(NS,nm);for(var k in a)e.setAttribute(k,a[k]);if(t2!=null)e.textContent=t2;svg.appendChild(e);return e}
 if(!terms.length||(terms.length===1&&terms[0].mask===0)){svg.setAttribute('viewBox','0 0 300 80');el('text',{x:20,y:45,fill:'currentColor','font-size':16},terms.length?'Làmpada sempre encesa (S = 1)':'Làmpada sempre apagada (S = 0)');return}
 var maxL=Math.max.apply(null,terms.map(function(c){return termLits(c,n).length})),X0=40,X1=X0+40+maxL*90,H=terms.length*70+50;svg.setAttribute('viewBox','0 0 '+(X1+190)+' '+H);
 var y0=40,yL=y0+(terms.length-1)*35;var any=false;
 terms.forEach(function(c,t){var L=termLits(c,n),y=y0+t*70,x=X0+30,path=true;el('line',{x1:X0,y1:y,x2:x,y2:y,stroke:'currentColor','stroke-width':2});
  L.forEach(function(l){var closed=vals?(l[1]?vals[l[0]]===1:vals[l[0]]===0):false;var col=vals?(closed?'#1e7a46':'#c0392b'):'currentColor';
   el('line',{x1:x,y1:y,x2:x+25,y2:y,stroke:'currentColor','stroke-width':2});
   el('line',{x1:x+25,y1:y-12,x2:x+25,y2:y+12,stroke:col,'stroke-width':2.6});el('line',{x1:x+45,y1:y-12,x2:x+45,y2:y+12,stroke:col,'stroke-width':2.6});
   if(!l[1])el('line',{x1:x+20,y1:y+12,x2:x+50,y2:y-12,stroke:col,'stroke-width':2.2});
   el('text',{x:x+35,y:y-18,'text-anchor':'middle',fill:'currentColor','font-size':15,'font-weight':700},vars[l[0]]+(l[1]?'':"'"));
   el('line',{x1:x+45,y1:y,x2:x+90,y2:y,stroke:'currentColor','stroke-width':2});x+=90;if(!closed)path=false});
  if(vals&&path)any=true;el('line',{x1:x,y1:y,x2:X1,y2:y,stroke:'currentColor','stroke-width':2})});
 if(terms.length>1){el('line',{x1:X0,y1:y0,x2:X0,y2:y0+(terms.length-1)*70,stroke:'currentColor','stroke-width':2});el('line',{x1:X1,y1:y0,x2:X1,y2:y0+(terms.length-1)*70,stroke:'currentColor','stroke-width':2})}
 el('line',{x1:X0-25,y1:yL,x2:X0,y2:yL,stroke:'currentColor','stroke-width':2});el('text',{x:X0-30,y:yL+5,'text-anchor':'end',fill:'currentColor','font-size':14},'+');
 el('line',{x1:X1,y1:yL,x2:X1+60,y2:yL,stroke:'currentColor','stroke-width':2});
 el('circle',{cx:X1+80,cy:yL,r:20,fill:vals&&any?'#ffd84d':'var(--card)',stroke:'currentColor','stroke-width':2});el('path',{d:'M'+(X1+66)+','+(yL-14)+' L'+(X1+94)+','+(yL+14)+' M'+(X1+94)+','+(yL-14)+' L'+(X1+66)+','+(yL+14),stroke:'currentColor','stroke-width':1.8});
 el('line',{x1:X1+100,y1:yL,x2:X1+140,y2:yL,stroke:'currentColor','stroke-width':2});el('text',{x:X1+146,y:yL+5,fill:'currentColor','font-size':14},'−');el('text',{x:X1+80,y:yL+40,'text-anchor':'middle',fill:'currentColor','font-size':14,'font-weight':700},'S')}
window.LG={parse:parse,tt:tt,bits:bits,minimize:minimize,sop:sop,canon:canon,ttHTML:ttHTML,kmap:kmap,gates:gates,contacts:contacts,termLits:termLits,ov:ov,COL:COL};
})();
