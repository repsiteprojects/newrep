let mood=0;document.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{mood=b.dataset.m;document.querySelectorAll("[data-m]").forEach(x=>x.style.outline="");b.style.outline="3px solid #2ec4b6"});
document.getElementById("go").onclick=async()=>{
 const g=id=>document.getElementById(id).value.trim(),conf=document.getElementById("conf").value;
 if(!mood)return alert("Выберите настроение");
 await API.send({type:"reflection",name:g("name"),mood,conf:+conf,learned:g("l"),hard:g("h")});
 document.getElementById("box").innerHTML="<h2>Спасибо за рефлексию! 🙌</h2>"};
