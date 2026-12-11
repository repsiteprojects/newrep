// ===== НАСТРОЙКИ =====
const CFG={SCRIPT_URL:"https://script.google.com/macros/s/AKfycbxtJm3MZX_Gn0czQS2eS2qxF3GXSXovpNsd_AAqhXrtPXwFtHQu5Gc1VrSyakXHSW3XxA/exec"}; // вставьте URL веб-приложения Apps Script (см. README)
const QUIZ=[
{q:"Какие ионы определяют общую жёсткость воды?",o:["Ca²⁺ и Mg²⁺","Na⁺ и K⁺","Fe²⁺ и Cu²⁺","Cl⁻ и SO₄²⁻"],a:0},
{q:"Для чего нужен аммиачный буферный раствор?",o:["Поддерживает pH 9,5–10","Окрашивает раствор","Осаждает Ca²⁺","Повышает температуру"],a:0},
{q:"Как меняется окраска индикатора в точке эквивалентности?",o:["Из винно-красной в синюю","Из синей в винно-красную","Из бесцветной в розовую","Из жёлтой в зелёную"],a:0},
{q:"Каково молярное соотношение Трилона Б и ионов металла?",o:["1:1","1:2","2:1","1:3"],a:0},
{q:"Жёсткость для 50 мл пробы и 5,0 мл 0,05 М Трилона Б (ммоль-экв/дм³)?",o:["5,0","2,5","0,5","10,0"],a:0}];
const API={
 async send(d){d.ts=Date.now();
  if(!CFG.SCRIPT_URL){const a=JSON.parse(localStorage.r||"[]");a.push(d);localStorage.r=JSON.stringify(a);return}
  await fetch(CFG.SCRIPT_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(d)})},
 async all(){if(!CFG.SCRIPT_URL)return JSON.parse(localStorage.r||"[]");return(await fetch(CFG.SCRIPT_URL)).json()}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
