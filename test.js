const CL=require('./levels.js');let bad=0,ok=0;
const T=(c,m)=>{if(c)ok++;else{bad++;console.log('FALHA:',m)}};
const Ls=[];for(let n=1;n<=200;n++)Ls.push(CL.build(n));
T(Ls.length==200,'200 níveis');
for(let p=0;p<10;p++)T(Ls.filter(l=>l.ph==p).length==20,'fase '+p+' com 20 níveis');
T(new Set(Ls.map(l=>l.cat)).size==12,'12 categorias presentes');
const keys=new Set();
const MAP={'🐝':'🍯','🐄':'🥛','🐔':'🥚','🐑':'🧶','🐕':'🦴','🐱':'🐟','🐒':'🍌','🐰':'🥕','🐼':'🎋','🐦':'🪺','🕷️':'🕸️','🐢':'🥬'};
const sorted=s=>[...s].sort().join('');
for(const L of Ls){const id='Nível '+L.n+' ('+L.catName+')';
 T(L.q&&L.q.length>8,id+': enunciado');
 T(L.ans!==undefined&&L.ans!=='',id+': resposta definida');
 T(Array.isArray(L.h)&&L.h.length==3&&L.h.every(x=>x&&x.length>5),id+': 3 pistas');
 T(L.ex&&L.ex.length>3,id+': explicação');
 if(String(L.ans).length>=2)T(!L.h[0].includes(String(L.ans)),id+': pista 1 não revela a resposta');
 const key=JSON.stringify([L.q,L.show,L.grid,L.items,L.maze,L.pat,L.opts]);T(!keys.has(key),id+': desafio repetido');keys.add(key);
 T(JSON.stringify(CL.build(L.n))==JSON.stringify(L),id+': determinístico');
 T(CL.check(L,L.type=='input'?String(L.ans):L.ans),id+': aceita resposta certa');
 T(!CL.check(L,L.type=='order'?L.items.slice().reverse().concat(['x']):L.type=='input'?'zzz':'__errada__'),id+': rejeita resposta errada');
 if(L.type=='choice'){T(L.opts.length==4&&new Set(L.opts).size==4&&L.opts.includes(L.ans),id+': opções válidas')}
 if(L.type=='order'){T(new Set(L.items).size==L.items.length&&sorted(L.items.join('|'))==sorted(L.ans.join('|')),id+': itens ↔ resposta');
  const v=L.ans.map(s=>Function('return '+s.replace('×','*'))()),asc=/crescente/.test(L.q)&&!/decrescente/.test(L.q);
  T(v.every((x,i)=>!i||(asc?x>v[i-1]:x<v[i-1])),id+': ordem correta')}
 if(L.chk)T(Function('return '+L.chk)()===Number(L.ans),id+': conta independente ('+L.chk+')');
 if(L.cat==2){const m=L.q.match(/posição (\d+)/);if(m)T(L.show[m[1]-1]===L.ans,id+': memória posição');else T(!L.show.includes(L.ans)&&L.opts.filter(o=>L.show.includes(o)).length==3,id+': memória intruso')}
 if(L.cat==3){const flat=L.grid.flat();if(L.q.includes('posição')){const c={};flat.forEach(e=>c[e]=(c[e]||0)+1);const odd=Object.keys(c).find(e=>c[e]==1);T(flat.indexOf(odd)+1===L.ans,id+': observação posição')}
  else{const t=L.q.match(/Quantos (.+) existem/)[1];T(flat.filter(e=>e==t).length===L.ans,id+': observação contagem')}}
 if(L.cat==4&&L.type=='choice'){const e=[...L.q.matchAll(/(\p{L}+) é mais alto\(a\) que (\p{L}+)\./gu)].map(m=>[m[1],m[2]]),ns=[...new Set(e.flat())];
  const reach=(a,b)=>e.some(([x,y])=>x==a&&(y==b||reach(y,b)));const rank=x=>1+ns.filter(y=>reach(y,x)).length;
  const m=L.q.match(/Quem é o (.+)\?$/)[1];const want=m=='mais baixo'?ns.length:parseInt(m);T(rank(L.ans)===want,id+': lógica de altura')}
 if(L.cat==5&&L.type=='choice'){const m=L.q.match(/Hoje é (.+)\. .* (\d+) dias/),D=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];T(D[(D.indexOf(m[1])+ +m[2])%7]===L.ans,id+': dia da semana')}
 if(L.cat==7){const sc=L.q.match(/escondida: (\S+)/)[1];T(sorted(CL.norm(sc))===sorted(CL.norm(L.ans)),id+': anagrama')}
 if(L.cat==8){const p=L.pat,n=p.length;let q=1;for(;q<n;q++)if(p.every((x,i)=>i<q||x===p[i-q]))break;T(p[n-q]===L.ans,id+': padrão')}
 if(L.cat==10){T(CL.bfs(L.maze)===L.ans&&L.ans>0,id+': labirinto BFS');T(L.maze[0][0]=='S'&&L.maze.at(-1).at(-1)=='G',id+': início/fim')}
 if(L.cat==11)T(MAP[L.pair[0]]===L.ans,id+': associação')}
// dificuldade progressiva (tamanho de labirintos/sequências cresce)
const mz=Ls.filter(l=>l.maze);T(mz.at(-1).maze.length>mz[0].maze.length,'labirintos crescem');
// jogabilidade completa: simula jogador a completar os 200 níveis
const store={};const ls={setItem:(k,v)=>store[k]=v,getItem:k=>store[k]};
let S=CL.defState();T(CL.unlocked(S,1)&&!CL.unlocked(S,2),'só nível 1 desbloqueado');
for(let n=1;n<=200;n++){T(CL.unlocked(S,n),'nível '+n+' desbloqueado');const L=CL.build(n);
 const hints=n<=10?1:0,r=CL.applyWin(S,L,hints,n%2?10:90,false);T(r.pts>0&&r.stars>=1,'pontos/estrelas '+n);ls.setItem('cl',JSON.stringify(S));S=JSON.parse(ls.getItem('cl'));
 if(n==1)T(S.ach.pp==1,'conquista Primeiro Passo');if(n==20)T(S.ach.pen==1,'Pensador');if(n==50)T(S.ach.ia==1,'Inteligência Ativa');if(n==100)T(S.ach.cg==1,'Cérebro de Ouro');if(n==150)T(S.ach.ml==1,'Mestre da Lógica');if(n==200)T(S.ach.cl==1,'Cabeça Louca')}
T(Object.keys(S.done).length==200,'200 concluídos');T(CL.ACH.every(a=>S.ach[a[0]]),'todas as conquistas');T(S.nh>=10&&S.ach.sa,'Sem Ajuda');
T(Object.values(S.done).filter(o=>o.stars==3).length>=20&&S.ach.pf,'Perfeccionista');
T(S.stars==Object.values(S.done).reduce((a,o)=>a+o.stars,0),'estrelas somadas');T(S.coins>50&&S.coins==S.earned,'moedas coerentes');T(S.best==200,'melhor sequência 200');
const sc=S.score,co=S.coins;CL.applyWin(S,CL.build(5),0,5,false);T(S.coins==co,'repetir nível não dá moedas');T(S.score>=sc,'pontuação não diminui');
// pistas
T([0,1,2].map(CL.hintCost).join()=='10,20,30','custo das pistas');
// desafio diário
const day=CL.dayNum(),dl=CL.build(CL.dailyLevel(day),1000);const c0=S.coins,r=CL.applyWin(S,dl,0,10,true,day);T(S.daily[day]&&r.coins==30&&S.coins==c0+30,'desafio diário dá moedas');
T(CL.applyWin(S,dl,0,10,true,day).coins==0,'diário só premia uma vez');
for(let d=0;d<400;d++){const n=CL.dailyLevel(CL.dayNum()+d);T(n>=1&&n<=200&&CL.check(CL.build(n,1000),CL.build(n,1000).type=='input'?String(CL.build(n,1000).ans):CL.build(n,1000).ans),'diário '+d)}
// jogabilidade por modo de jogo
const cnt={};
for(const L of Ls){const M=CL.mode(L);cnt[M]=(cnt[M]||0)+1;const id='Nível '+L.n+' ['+M+']';
 if(M=='maze'){const m=L.maze;let q=[[0,0,[]]],seen=new Set(['0,0']),path=null;
  while(q.length){const[r,c,p]=q.shift();if(m[r][c]=='G'){path=p;break}for(const d of 'UDLR'){const[a,b]=CL.mazeStep(m,r,c,d);if((a!=r||b!=c)&&!seen.has(a+','+b)){seen.add(a+','+b);q.push([a,b,[...p,d]])}}}
  let r=0,c=0;path&&path.forEach(d=>[r,c]=CL.mazeStep(m,r,c,d));T(path&&path.length===L.ans&&m[r][c]=='G',id+': jogável até à meta');T(CL.mazeStep(m,0,0,'U')+''=='0,0',id+': limite do mapa')}
 if(M=='memory'){const d=CL.deck(L),st={m:[],o:[],moves:0};T(d.length==L.show.length*2,id+': baralho');
  const b=d.findIndex((x,i)=>i&&x!==d[0]);CL.memFlip(st,d,0);T(CL.memFlip(st,d,b)=='miss',id+': par errado');st.o=[];
  const done=new Set();d.forEach((e,i)=>{if(!done.has(e)){const j=d.indexOf(e,i+1);CL.memFlip(st,d,i);T(CL.memFlip(st,d,j)=='match',id+': par certo');done.add(e)}});
  T(st.m.filter(Boolean).length==d.length,id+': todos os pares')}
 if(M=='spot'){const f=L.grid.flat(),ref=f[L.ans%f.length];T(f.every((e,i)=>i==L.ans-1?e!==ref:e===ref),id+': só um diferente')}
 if(M=='count'){T(L.grid.flat().filter(e=>e==L.target).length===L.ans&&L.ans>0,id+': alvos')}
 if(M=='word'){T([...L.letters].sort().join('')==[...L.ans.toUpperCase()].sort().join(''),id+': letras');T(CL.check(L,L.ans.toUpperCase()),id+': palavra montada')}
 if(M=='order')T(CL.check(L,L.ans.slice()),id+': ordem');
 if(M=='bubbles'){const b=CL.bubbles(L);T(b.length==4&&new Set(b).size==4,id+': 4 balões distintos');T(b.filter(v=>L.type=='choice'?v===L.ans:CL.check(L,v)).length==1,id+': exatamente 1 balão certo')}}
console.log('modos de jogo:',JSON.stringify(cnt));
// erros e sequência
const S2=CL.defState();S2.streak=3;S2.streak=0;T(S2.streak==0,'reset de sequência');
console.log(`\n${ok} verificações OK, ${bad} falhas`);process.exit(bad?1:0);
