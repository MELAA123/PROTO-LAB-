let order=[...cards.keys()],i=-1,wrong=[];shuffle(order);
function shuffle(a){for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}}
function load(){if(i>=order.length){if(wrong.length){if(confirm('Terminaste. ¿Repetir solo las falladas?')){order=[...wrong];wrong=[];i=-1;shuffle(order);return load();}}
document.body.innerHTML='<h1>¡Terminaste!</h1>';return;}
let c=cards[order[i]];img.src=c.file;ans.textContent=c.answer;ans.classList.add('hidden');count.textContent=(i+1)+' / '+order.length;}
function nextCard(){i++;load();}
function showAns(){ans.classList.remove('hidden')}
function mark(ok){if(!ok)wrong.push(order[i]);nextCard();}
document.addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();showAns();}
if(e.key==='ArrowRight')nextCard();if(e.key==='a'||e.key==='A')mark(true);if(e.key==='f'||e.key==='F')mark(false);});
nextCard();
