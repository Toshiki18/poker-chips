const h=require('fs').readFileSync(__dirname+'/../index.html','utf8');const Eng=eval(h.match(/<script id="engine">([\s\S]*?)<\/script>/)[1]+';Eng');
const A=require('assert'),R=n=>Math.floor(Math.random()*n);let shows=0,side=0,hands=0;
for(let g=0;g<4000;g++){const S=Eng.fresh(2+R(9));S.cfg.ante=R(3)*10;for(const p of S.pl)p.stack=p.buy=1+R(3000);const T=S.pl.reduce((a,p)=>a+p.stack,0);
 for(let k=0;k<30&&Eng.start(S);k++){hands++;let n=0;while(S.phase!=='idle'){A(++n<500);
  if(S.phase==='show'){shows++;const P=Eng.pots(S);A.equal(P.reduce((a,p)=>a+p.amt,0),Eng.pot(S));if(P.filter(p=>p.ids.length>1).length>1)side++;
   Eng.finish(S,P.map(p=>p.ids.filter((x,i)=>!i||R(4)==0)))}
  else{const o=Eng.opts(S);A(o.p.stack>0&&!o.p.fold&&o.call>=0);const r=R(10);
   if(r<2)Eng.act(S,'fold');else if(r<7||!o.can)Eng.act(S,'call');else A(Eng.act(S,'raise',R(3)?o.min:o.min+R(o.max-o.min+1)))}
  A.equal(S.pl.reduce((a,p)=>a+p.stack+p.total,0),T);A(S.pl.every(p=>p.stack>=0))}}}
console.log({hands,shows,side});
// side pots 100/300/1000/1000
let S=Eng.fresh(4);[100,300,1000,1000].forEach((v,i)=>S.pl[i].stack=v);Eng.start(S);while(S.phase==='bet'){const o=Eng.opts(S);Eng.act(S,o.can?'raise':'call',o.max)}console.log(JSON.stringify(Eng.pots(S)));
// everyone limps: BB gets option
S=Eng.fresh(3);Eng.start(S);Eng.act(S,'call');Eng.act(S,'call');console.log('BB option',S.turn===S.bbId&&S.street===0);Eng.act(S,'call');console.log('flop first=SB',S.turn===S.sbId,S.street);
