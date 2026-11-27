(function(root){
'use strict';
const R=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ri=(g,a,b)=>{a=Math.floor(a);b=Math.floor(b);return a+Math.floor(g()*(b-a+1))};
const sh=(g,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(g()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const CATS=['Matemática','Sequências','Memória','Observação','Lógica','Enigmas','Geometria','Palavras','Padrões','Organização','Labirintos','Associação'];
const PH=['Iniciante','Descoberta','Raciocínio','Inteligência','Mente Ativa','Mente Avançada','Génio','Mestre da Lógica','Mente Suprema','Cabeça Louca'];
const EM=['🍎','🐶','🚗','⭐','🌙','🎈','🔔','🍕','🐱','🌸','⚽','🎲','🔑','🍋','🐟','🎸'];
const NAMES=['Ana','Bruno','Carla','Diogo','Eva','Filipe','Gil','Inês'];
const DAYS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const WORDS=['sol','mar','lua','gato','bola','mesa','livro','praia','tigre','janela','escola','cidade','cérebro','desafio','problema','pensamento'];
const PAIRS=[['🐝','🍯'],['🐄','🥛'],['🐔','🥚'],['🐑','🧶'],['🐕','🦴'],['🐱','🐟'],['🐒','🍌'],['🐰','🥕'],['🐼','🎋'],['🐦','🪺'],['🕷️','🕸️'],['🐢','🥬']];
const TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]];
const o4=(g,ans,pool)=>sh(g,[ans,...sh(g,pool.filter(x=>x!==ans)).slice(0,3)]);

function bfs(m){const s=m.length;let q=[[0,0,0]],seen=new Set(['0,0']);
 while(q.length){const[r,c,d]=q.shift();if(r==s-1&&c==s-1)return d;
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=r+a,y=c+b,k=x+','+y;
   if(x>=0&&y>=0&&x<s&&y<s&&m[x][y]!='#'&&!seen.has(k)){seen.add(k);q.push([x,y,d+1])}}}
 return null}

const GEN=[
// 0 Matemática
(g,d,k)=>{const v=k%4,m=5+d*4;let a,b,c,e,x,y;
 if(v==0){a=ri(g,2,m);b=ri(g,2,6+d);c=ri(g,2,m);return{type:'input',q:`${a} + ${b} × ${c} = ?`,ans:a+b*c,chk:`${a}+${b}*${c}`,h:['Lembra-te: a multiplicação vem antes da adição.',`Calcula primeiro ${b} × ${c}.`,`${b} × ${c} = ${b*c}. Agora soma ${a}.`],ex:`${b}×${c}=${b*c} e ${b*c}+${a}=${a+b*c}.`}}
 if(v==1){x=ri(g,2,4+d*2);a=ri(g,2,4+d);b=ri(g,1,10+d*4);c=a*x+b;return{type:'input',q:`${a}x + ${b} = ${c}. Quanto vale x?`,ans:x,chk:`(${c}-${b})/${a}`,h:['Isola o termo que tem x.',`Subtrai ${b} aos dois lados da igualdade.`,`${a}x = ${c-b}. Agora divide por ${a}.`],ex:`${a}x=${c}-${b}=${c-b}, logo x=${x}.`}}
 if(v==2){a=ri(g,2,m);b=ri(g,2,m);c=ri(g,2,3+d);e=ri(g,1,m);return{type:'input',q:`(${a} + ${b}) × ${c} − ${e} = ?`,ans:(a+b)*c-e,chk:`(${a}+${b})*${c}-${e}`,h:['Resolve primeiro o que está entre parênteses.',`${a} + ${b} = ${a+b}.`,`${a+b} × ${c} = ${(a+b)*c}. Falta subtrair ${e}.`],ex:`(${a}+${b})×${c}=${(a+b)*c}; menos ${e} dá ${(a+b)*c-e}.`}}
 x=ri(g,6,10+d*3);y=ri(g,2,x-1);return{type:'input',q:`A soma de dois números é ${x+y} e a diferença é ${x-y}. Qual é o produto deles?`,ans:x*y,chk:`((${x+y})**2-(${x-y})**2)/4`,h:['Soma + diferença = 2 × o número maior.',`O maior é (${x+y}+${x-y})/2.`,`Os números são ${x} e ${y}. Multiplica-os.`],ex:`Os números são ${x} e ${y}; ${x}×${y}=${x*y}.`}},
// 1 Sequências
(g,d,k)=>{const v=k%5;let s,ans,chk,rule,a,t;
 if(v==0){a=ri(g,1,10+d*5);t=ri(g,2,4+d);s=[0,1,2,3,4].map(i=>a+t*i);ans=a+5*t;chk=`${a}+5*${t}`;rule=`soma-se ${t} de cada vez`}
 else if(v==1){const r=ri(g,2,2+d/4);a=ri(g,1,3+d/2);s=[0,1,2,3,4].map(i=>a*r**i);ans=a*r**5;chk=`${a}*${r}**5`;rule=`multiplica-se por ${r} de cada vez`}
 else if(v==2){a=ri(g,1,10);t=ri(g,1,3);s=[a];for(let i=0;i<4;i++)s.push(s[i]+t+i);ans=s[4]+t+4;chk=`${a}+5*${t}+10`;rule=`as diferenças aumentam 1 de cada vez (${t}, ${t+1}, ${t+2}...)`}
 else if(v==3){const x=ri(g,1,5),y=ri(g,2,8);s=[x,y];for(let i=2;i<6;i++)s.push(s[i-1]+s[i-2]);ans=s[4]+s[5];chk=`${s[4]}+${s[5]}`;rule='cada número é a soma dos dois anteriores'}
 else{a=ri(g,1,9);const p=ri(g,2,5),b=ri(g,30,60),q=ri(g,1,5);s=[a,b,a+p,b-q,a+2*p,b-2*q];ans=a+3*p;chk=`${a}+3*${p}`;rule=`há duas sequências misturadas (posições ímpares e pares)`}
 const hs=[['Observa como cada número muda para o seguinte.','Compara números vizinhos.',`Regra: ${rule}.`],[ 'Procura uma regra simples.','Tenta diferenças e multiplicações.',`Regra: ${rule}.`]][0];
 return{type:'input',q:`Qual é o próximo número?  ${s.join(', ')}, ?`,ans,chk,h:hs,ex:`Regra: ${rule}. Próximo: ${ans}.`}},
// 2 Memória
(g,d,k)=>{const N=3+Math.floor(d/2)+(d>=8?1:0),it=sh(g,EM).slice(0,N),v=k%2;
 if(v==0){const p=ri(g,1,N);return{type:'choice',show:it,ms:1800+N*600,q:`Memoriza a sequência! Qual era o emoji na posição ${p}?`,opts:o4(g,it[p-1],EM),ans:it[p-1],h:['Cria uma história ligando os emojis.',`Conta ${p} a partir da esquerda.`,`Está ${p>1?'depois de '+it[p-2]:'logo no início'}.`],ex:`A sequência era ${it.join(' ')}; na posição ${p} estava ${it[p-1]}.`}}
 const miss=sh(g,EM.filter(e=>!it.includes(e)))[0];return{type:'choice',show:it,ms:1800+N*600,q:'Memoriza! Qual destes emojis NÃO estava na sequência?',opts:sh(g,[miss,...it.slice(0,3)]),ans:miss,h:['Três deles estavam na sequência.','Tenta lembrar-te do primeiro emoji.','Só um deles é estranho à sequência.'],ex:`A sequência era ${it.join(' ')}; ${miss} não estava lá.`}},
// 3 Observação
(g,d,k)=>{const s=3+Math.floor(d/2),P=[['🙂','🙃'],['🍎','🍅'],['🌕','🌖'],['⚽','🏀'],['🐶','🐺'],['🔵','🟣']],rows=[];
 if(k%2==0){const[a,b]=P[ri(g,0,5)],pos=ri(g,0,s*s-1),c=Array(s*s).fill(a);c[pos]=b;for(let i=0;i<s;i++)rows.push(c.slice(i*s,i*s+s));
  return{type:'input',grid:rows,q:'Qual é a posição do emoji diferente? (conta da esquerda para a direita, linha a linha, a partir de 1)',ans:pos+1,h:['Procura com calma, linha a linha.',`Está na linha ${Math.floor(pos/s)+1}.`,`Está na coluna ${pos%s+1} dessa linha.`],ex:`O diferente está na linha ${Math.floor(pos/s)+1}, coluna ${pos%s+1}: posição ${pos+1}.`}}
 const E=sh(g,EM).slice(0,3),t=E[0];let cnt=0;const cn=[];for(let i=0;i<s;i++){const r=[];let c0=0;for(let j=0;j<s;j++){const e=E[ri(g,0,2)];r.push(e);if(e==t)c0++}rows.push(r);cn.push(c0);cnt+=c0}
 return{type:'input',grid:rows,target:t,q:`Quantos ${t} existem na grelha?`,ans:cnt,h:['Conta uma linha de cada vez.',`Por linha: ${cn.join(', ')}.`,`Soma: ${cn.join(' + ')}.`],ex:`${cn.join(' + ')} = ${cnt}.`}},
// 4 Lógica
(g,d,k)=>{if(k%2==0){const m=Math.min(7,3+Math.floor(d/2)),o=sh(g,NAMES).slice(0,m),st=sh(g,o.slice(1).map((x,i)=>`${o[i]} é mais alto(a) que ${x}.`)).join(' ');let r=m,w='mais baixo';if(d>=3){r=ri(g,2,m);w=`${r}.º mais alto`}
  return{type:'choice',q:`${st} Quem é o ${w}?`,opts:o4(g,o[r-1],NAMES),ans:o[r-1],h:['Põe as pessoas numa fila, da mais alta à mais baixa.','Une as frases em cadeia: cada uma continua a anterior.',`O mais alto é ${o[0]}.`],ex:`Ordem: ${o.join(' > ')}.`}}
 const t=ri(g,1,5+d),f=ri(g,5,15+d),P=2*f+t;return{type:'input',q:`O pai tem ${P} anos e o filho tem ${f}. Daqui a quantos anos o pai terá o dobro da idade do filho?`,ans:t,chk:`${P}-2*${f}`,h:['Daqui a x anos: pai = P+x e filho = f+x.',`Resolve: ${P}+x = 2×(${f}+x).`,`${P}+x = ${2*f}+2x, logo x = ${P}−${2*f}.`],ex:`${P}+${t}=${P+t} e 2×(${f}+${t})=${2*(f+t)}.`}},
// 5 Enigmas
(g,d,k)=>{const v=k%4;
 if(v==0){const N=ri(g,10,30+d*10),M=ri(g,2,9);return{type:'input',q:`Um pastor tem ${N} ovelhas. Todas menos ${M} fogem. Quantas ficam?`,ans:M,chk:`${M}`,h:['Lê com atenção a expressão "todas menos".','Não é preciso fazer nenhuma conta com o total.','Ficam apenas as que não fugiram.'],ex:`"Todas menos ${M}" fogem, logo ficam ${M}.`}}
 if(v==1){const h=ri(g,1,11),a=Math.min(h*30,360-h*30);return{type:'input',q:`Que ângulo (em graus) formam os ponteiros do relógio às ${h}:00?`,ans:a,chk:`Math.min(${h}*30,360-${h}*30)`,h:['Pensa numa volta completa dividida pelas horas do relógio.','Cada hora vale 30°.',`${h} horas = ${h*30}°. Usa o ângulo menor.`],ex:`${h}×30=${h*30}°; o ângulo menor é ${a}°.`}}
 if(v==2){const s=ri(g,0,6),a=ri(g,8,20+d*20),ans=DAYS[(s+a)%7];return{type:'choice',q:`Hoje é ${DAYS[s]}. Que dia da semana será daqui a ${a} dias?`,opts:o4(g,ans,DAYS),ans,h:['Os dias repetem-se de 7 em 7.',`${a} = ${Math.floor(a/7)}×7 + ${a%7}.`,`Avança ${a%7} dia(s) a partir de ${DAYS[s]}.`],ex:`${a}%7=${a%7}; ${DAYS[s]} + ${a%7} dia(s) = ${ans}.`}}
 const p=ri(g,2,9+d);return{type:'input',q:`Numa corrida ultrapassas quem está em ${p}.º lugar. Em que posição ficas?`,ans:p,chk:`${p}`,h:['Imagina a corrida a acontecer.','Ao ultrapassar alguém, ocupas o lugar dessa pessoa.',`Ficas no lugar de quem estava em ${p}.º.`],ex:`Ao ultrapassares o ${p}.º, passas a ocupar o ${p}.º lugar.`}},
// 6 Geometria
(g,d,k)=>{const v=k%4;
 if(v==0){const n=ri(g,5,7+d);return{type:'input',q:`Quantas diagonais tem um polígono de ${n} lados?`,ans:n*(n-3)/2,chk:`${n}*(${n}-3)/2`,h:['Cada vértice liga-se por diagonais aos vértices não vizinhos.',`Cada vértice tem ${n-3} diagonais: ${n}×${n-3}=${n*(n-3)}.`,`Cada diagonal foi contada duas vezes: divide ${n*(n-3)} por 2.`],ex:`${n}×(${n}−3)/2=${n*(n-3)/2}.`}}
 if(v==1){const n=ri(g,3,6+d*2);return{type:'input',q:`Quanto somam, em graus, os ângulos internos de um polígono de ${n} lados?`,ans:(n-2)*180,chk:`(${n}-2)*180`,h:['Divide o polígono em triângulos.',`Dá para formar ${n-2} triângulos.`,`Cada triângulo soma 180°: ${n-2}×180.`],ex:`(${n}−2)×180=${(n-2)*180}°.`}}
 if(v==2){const t=TRI[ri(g,0,Math.min(5,1+d/2))],m=ri(g,1,1+d/3),A=t[0]*m,B=t[1]*m,C=t[2]*m;
  if(d<5)return{type:'input',q:`Um triângulo retângulo tem catetos ${A} e ${B}. Quanto mede a hipotenusa?`,ans:C,chk:`Math.sqrt(${A}**2+${B}**2)`,h:['Usa o teorema de Pitágoras.',`h² = ${A}² + ${B}² = ${A*A+B*B}.`,`h é a raiz quadrada de ${A*A+B*B}.`],ex:`√(${A*A}+${B*B})=${C}.`};
  return{type:'input',q:`Um triângulo retângulo tem hipotenusa ${C} e um cateto ${A}. Quanto mede o outro cateto?`,ans:B,chk:`Math.sqrt(${C}**2-${A}**2)`,h:['Usa o teorema de Pitágoras.',`cateto² = ${C}² − ${A}² = ${C*C-A*A}.`,`O cateto é a raiz quadrada de ${C*C-A*A}.`],ex:`√(${C*C}−${A*A})=${B}.`}}
 const a=ri(g,2,6+d),b=ri(g,2,6+d);return{type:'input',q:`Um retângulo tem área ${a*b} cm² e um lado de ${a} cm. Qual é o perímetro (em cm)?`,ans:2*(a+b),chk:`2*(${a*b}/${a}+${a})`,h:['Área = lado × lado.',`O outro lado é ${a*b} ÷ ${a}.`,`Perímetro = 2 × (${a} + ${b}).`],ex:`Outro lado ${b}; perímetro 2×(${a}+${b})=${2*(a+b)}.`}},
// 7 Palavras
(g,d,k)=>{const w=WORDS[Math.min(k,15)];let sc='';for(let i=0;i<30;i++){sc=sh(g,[...w]).join('');if(sc!==w)break}if(sc===w)sc=[...w].reverse().join('');
 return{type:'input',letters:sc.toUpperCase(),q:`Descobre a palavra escondida: ${sc.toUpperCase()}  (começa por ${w[0].toUpperCase()} e tem ${w.length} letras)`,ans:w,h:['São as mesmas letras, noutra ordem.',`Começa por "${w[0].toUpperCase()}".`,`Termina em "${w.slice(-2).toUpperCase()}".`],ex:`As letras de ${sc.toUpperCase()} formam a palavra ${w.toUpperCase()}.`}},
// 8 Padrões
(g,d,k)=>{const p=2+Math.floor(d/3),cyc=sh(g,EM).slice(0,p);if(d>=5&&p>=3)cyc[p-1]=cyc[0];const len=2*p+(k%p),pat=Array.from({length:len},(_,i)=>cyc[i%p]),ans=cyc[len%p];
 return{type:'choice',pat,q:'Qual é o próximo elemento do padrão?',opts:o4(g,ans,EM),ans,h:['Descobre o grupo de emojis que se repete.',`O grupo repete-se de ${p} em ${p} elementos.`,`O grupo é ${cyc.join(' ')}. Em que ponto dele estás?`],ex:`O grupo ${cyc.join(' ')} repete-se; segue-se ${ans}.`}},
// 9 Organização
(g,d,k)=>{const m=4+Math.min(3,Math.floor(d/2)),it=[],seen=new Set(),asc=k%2==0;while(it.length<m){const a=ri(g,2,6+d),b=ri(g,2,6+d);if(!seen.has(a*b)){seen.add(a*b);it.push({s:`${a}×${b}`,v:a*b})}}
 const so=it.slice().sort((x,y)=>asc?x.v-y.v:y.v-x.v);
 return{type:'order',items:sh(g,it.map(x=>x.s)),q:`Toca nos cálculos pela ordem ${asc?'crescente':'decrescente'} do resultado.`,ans:so.map(x=>x.s),h:['Calcula primeiro cada resultado.',`O ${asc?'menor':'maior'} resultado é ${so[0].v}.`,`Ordem dos resultados: ${so.map(x=>x.v).join(', ')}.`],ex:so.map(x=>`${x.s}=${x.v}`).join(' → ')}},
// 10 Labirintos
(g,d,k)=>{const s=5+Math.floor(d/2);let best=null;
 for(let t=0;t<400;t++){const m=[];for(let i=0;i<s;i++){let r='';for(let j=0;j<s;j++)r+=g()<0.27+d*0.01?'#':'.';m.push(r)}
  m[0]='S'+m[0].slice(1);m[s-1]=m[s-1].slice(0,-1)+'G';const n=bfs(m);if(n!==null){best={m,n};if(n>2*(s-1)+(d>3?2:0))break}}
 if(!best){const m=Array.from({length:s},()=>'.'.repeat(s));m[0]='S'+m[0].slice(1);m[s-1]=m[s-1].slice(0,-1)+'G';best={m,n:bfs(m)}}
 return{type:'input',maze:best.m,q:'Quantos passos tem o caminho mais curto do 🧠 até à 🍎? (só podes andar para cima, baixo, esquerda ou direita)',ans:best.n,h:['Anda só por casas ⬜ livres.','Evita becos sem saída: testa o caminho mais direto primeiro.',`A resposta está entre ${best.n-2} e ${best.n+2}.`],ex:`O caminho mais curto tem ${best.n} passos.`}},
// 11 Associação
(g,d,k)=>{const a=k%12,b=(a+1+Math.floor(k/12))%12,A=PAIRS[a],B=PAIRS[b];
 return{type:'choice',q:`${A[0]} → ${A[1]}      ${B[0]} → ?`,opts:o4(g,B[1],PAIRS.map(p=>p[1])),ans:B[1],pair:[B[0],B[1]],h:['Descobre a relação entre o primeiro par.',`${A[0]} relaciona-se com ${A[1]}. O que é que ${B[0]} dá, come ou faz?`,`O que combina com ${B[0]} é um dos emojis de comida ou objeto.`],ex:`${A[0]} está para ${A[1]} como ${B[0]} está para ${B[1]}.`}}
];

function raw(n,salt){const g=R(n*7919+(salt||0)),d=(n-1)/20,c=(n-1)%12,k=Math.floor((n-1)/12);
 return Object.assign({n,ph:Math.floor((n-1)/20),cat:c,catName:CATS[c],base:100+Math.floor((n-1)/20)*20},GEN[c](g,d,k))}
const memo=[],keys=new Set();
const key=L=>JSON.stringify([L.q,L.show,L.grid,L.items,L.maze,L.pat,L.opts]);
function build(n,salt){if(salt)return raw(n,salt);
 while(memo.length<n){const m=memo.length+1;let L,a=0;do{L=raw(m,a*100003)}while(keys.has(key(L))&&++a<50);keys.add(key(L));memo.push(L)}
 return JSON.parse(JSON.stringify(memo[n-1]))}
function check(L,v){if(L.type=='order')return Array.isArray(v)&&v.length==L.ans.length&&v.every((x,i)=>x===L.ans[i]);
 if(L.type=='input')return v!==''&&v!=null&&norm(v)===norm(L.ans);return v===L.ans}

const nd=s=>Object.keys(s.done).length;
const ACH=[['pp','Primeiro Passo','Completa o primeiro nível',s=>nd(s)>=1],['pen','Pensador','Completa 20 níveis',s=>nd(s)>=20],['ia','Inteligência Ativa','Completa 50 níveis',s=>nd(s)>=50],['cg','Cérebro de Ouro','Completa 100 níveis',s=>nd(s)>=100],['ml','Mestre da Lógica','Completa 150 níveis',s=>nd(s)>=150],['cl','Cabeça Louca','Completa os 200 níveis',s=>nd(s)>=200],['sa','Sem Ajuda','Completa 10 níveis sem pistas',s=>s.nh>=10],['pf','Perfeccionista','Consegue 3 estrelas em 20 níveis',s=>Object.values(s.done).filter(o=>o.stars==3).length>=20]];
const defState=()=>({done:{},cur:1,coins:50,earned:50,stars:0,score:0,ach:{},daily:{},hints:0,streak:0,best:0,time:0,nh:0,set:{music:1,sfx:1,vib:1,dark:0}});
const unlocked=(s,n)=>n==1||!!s.done[n-1];
const hintCost=i=>10*(i+1);
const dayNum=(t)=>Math.floor(((t==null?Date.now():t)-new Date().getTimezoneOffset()*6e4)/864e5);
const dailyLevel=day=>((day*37)%200+200)%200+1;

function applyWin(s,L,hints,secs,daily,day){
 let pts=Math.max(20,L.base+(hints?0:50)+(secs<=20?30:0)-hints*15);const stars=hints==0&&secs<=60?3:hints<=1?2:1;let coins=0;
 s.streak++;s.best=Math.max(s.best,s.streak);
 if(daily){pts*=2;if(!s.daily[day]){s.daily[day]={n:L.n,pts,stars};coins=20+(stars==3?10:0);s.score+=pts}else pts=0}
 else{const o=s.done[L.n];if(!o){coins=10+L.ph+(stars==3?10:0);s.done[L.n]={stars,pts};s.score+=pts;if(!hints)s.nh++}
  else{if(stars>o.stars)o.stars=stars;if(pts>o.pts){s.score+=pts-o.pts;o.pts=pts}pts=0}
  s.cur=Math.max(s.cur,Math.min(200,L.n+1))}
 s.coins+=coins;s.earned+=coins;s.stars=Object.values(s.done).reduce((a,o)=>a+o.stars,0);
 const newAch=[];for(const[id,name,,f]of ACH)if(!s.ach[id]&&f(s)){s.ach[id]=1;s.coins+=25;s.earned+=25;coins+=25;newAch.push(name)}
 return{pts,stars,coins,newAch}}

const mode=L=>L.maze?'maze':L.show?'memory':L.grid?(L.target?'count':'spot'):L.letters?'word':L.type=='order'?'order':'bubbles';
const bubbles=L=>{const g=R(L.n*53+3);if(L.type=='choice')return sh(g,L.opts);const x=Number(L.ans),c=[...new Set([1,-1,2,-2,10,-10,3,5,-3].map(d=>x+d).filter(v=>v>=0&&v!==x))];return sh(g,[String(L.ans),...sh(g,c).slice(0,3).map(String)])};
const deck=L=>sh(R(L.n*31+7),[...L.show,...L.show]);
function memFlip(st,d,i){if(st.m[i]||st.o.includes(i)||st.o.length>=2)return'ignore';st.o.push(i);if(st.o.length<2)return'open';st.moves++;
 if(d[st.o[0]]===d[st.o[1]]){st.m[st.o[0]]=st.m[st.o[1]]=1;st.o=[];return'match'}return'miss'}
function mazeStep(m,r,c,k){const[a,b]={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]}[k],x=r+a,y=c+b;return x>=0&&y>=0&&x<m.length&&y<m.length&&m[x][y]!='#'?[x,y]:[r,c]}
const CL={mode,bubbles,deck,memFlip,mazeStep,build,check,applyWin,defState,unlocked,hintCost,dayNum,dailyLevel,bfs,CATS,PH,ACH,norm,nd};
if(typeof module!=='undefined'&&module.exports)module.exports=CL;else root.CL=CL;
})(typeof self!=='undefined'?self:this);
