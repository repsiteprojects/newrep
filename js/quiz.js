const f=document.getElementById("f");
f.innerHTML=QUIZ.map((x,i)=>{const idx=x.o.map((_,j)=>j).sort(()=>Math.random()-.5);
return `<div class="q"><b>${i+1}. ${x.q}</b>${idx.map(j=>`<label><input type="radio" name="q${i}" value="${j}"> ${x.o[j]}</label>`).join("")}</div>`}).join("");
document.getElementById("go").onclick=async()=>{
 const name=document.getElementById("name").value.trim();if(!name)return alert("Введите имя и группу");
 const ans=QUIZ.map((x,i)=>{const r=f.querySelector(`[name=q${i}]:checked`);return r?+r.value:-1});
 if(ans.includes(-1))return alert("Ответьте на все вопросы");
 const score=ans.filter((v,i)=>v===QUIZ[i].a).length;
 await API.send({type:"quiz",name,score,max:QUIZ.length,ans});
 document.getElementById("box").innerHTML=`<h2>Спасибо, ${esc(name)}!</h2><p class="big">${score} из ${QUIZ.length}</p>${QUIZ.map((x,i)=>`<p>${ans[i]===x.a?"✅":"❌"} ${i+1}. Правильно: <b>${x.o[x.a]}</b></p>`).join("")}`};
