const S=[...document.querySelectorAll(".s")];let i=0;
const show=n=>{i=Math.max(0,Math.min(S.length-1,n));S.forEach((s,k)=>s.classList.toggle("on",k===i));pg.textContent=`${i+1} / ${S.length}`;location.hash=i+1};
pv.onclick=()=>show(i-1);nx.onclick=()=>show(i+1);
addEventListener("keydown",e=>{if(["ArrowRight","PageDown"," "].includes(e.key))show(i+1);if(["ArrowLeft","PageUp"].includes(e.key))show(i-1)});
show((+location.hash.slice(1)||1)-1);
// карточки «Верю — не верю»
const C=[["🧪","При отборе пробы воды или аммиачного буфера стеклянной пипеткой разрешается засасывать жидкость ртом, если раствор слабоконцентрированный.",0,"Затягивать жидкости ртом строго запрещено: риск отравления и ожога слизистых. Используют грушу или дозатор."],
["🔧","Бюретку закрепляют в лапке штатива через мягкую прокладку и не затягивают винт слишком туго.",1,"Жёсткий зажим без прокладки или чрезмерное усилие могут вызвать трещину бюретки при титровании."],
["🫙","Если на краю конической колбы небольшой скол, её можно использовать, ведь нагрев не применяется.",0,"Посуду со сколами и трещинами использовать запрещено: может лопнуть при перемешивании или мойке и привести к порезам."],
["⚗️","При заполнении бюретки Трилоном Б воронку вынимают перед титрованием, а мениск проверяют строго на уровне глаз.",1,"Оставленная воронка искажает уровень из-за стекающих капель или может опрокинуться; взгляд на уровне глаз исключает наклон головы над посудой."],
["🧹","После анализа посуду можно мыть ёршиком с сильным нажимом, а разбитую колбу быстро собрать руками в резиновых перчатках.",0,"Сильный нажим ломает тонкое стекло; осколки собирают только щёткой и совком (или пинцетом), но не руками."]];
cards.innerHTML=C.map((c,k)=>`<div class="flip" onclick="this.classList.toggle('on')"><div><div class="f"><div class="ico">${c[0]}</div><b>Утверждение ${k+1}</b><p>${c[1]}</p></div>
<div class="b"><div class="v ${c[2]?"y":"n"}">${c[2]?"Верю ✅":"Не верю ❌"}</div><p>${c[3]}</p></div></div></div>`).join("");
// копирование и таймер
document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{await navigator.clipboard.writeText(document.getElementById(b.dataset.copy).innerText);const t=b.textContent;b.textContent="Скопировано ✓";setTimeout(()=>b.textContent=t,1500)});
tm.onclick=()=>{let s=300;const t=setInterval(()=>{tm.textContent=`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(s--<=0)clearInterval(t)},1000)};
// QR-коды (ссылки строятся от адреса этой страницы)
const base=location.href.replace(/[#?].*$/,"").replace(/[^/]*$/,"");
[["qr","ql","quiz.html"],["qr2","rl","reflection.html"]].forEach(([a,l,p])=>{new QRCode(document.getElementById(a),{text:base+p,width:200,height:200});document.getElementById(l).textContent=base+p;document.getElementById(l).href=base+p});
// живые результаты
async function refresh(){try{const d=await API.all(),q=d.filter(x=>x.type==="quiz"),r=d.filter(x=>x.type==="reflection");
 qn.textContent=q.length;qa.textContent=q.length?(q.reduce((s,x)=>s+x.score,0)/q.length).toFixed(1)+"/"+QUIZ.length:"–";
 qt.innerHTML=q.sort((a,b)=>b.score-a.score||a.ts-b.ts).slice(0,10).map(x=>`<tr><td>${esc(x.name)}</td><td>${x.score}/${x.max}</td><td><div class="bar" style="width:${x.score/x.max*100}%"></div></td></tr>`).join("");
 rn.textContent=r.length;ra.textContent=r.length?(r.reduce((s,x)=>s+x.conf,0)/r.length).toFixed(1):"–";
 const m={};r.forEach(x=>m[x.mood]=(m[x.mood]||0)+1);rm.innerHTML=Object.entries(m).map(([k,v])=>`${k} ${v}`).join(" &nbsp; ");
 rc.innerHTML=r.slice(-6).reverse().map(x=>`<p>💬 ${esc(x.learned||"")} ${x.hard?"· ❓ "+esc(x.hard):""}</p>`).join("")}catch(e){console.warn(e)}}
refresh();setInterval(refresh,8000);
