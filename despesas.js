"use strict";
(() => {
const $=id=>document.getElementById(id), KEY="roziel-financas-v1";
const defaults=[
["housing","Habitação","🏠","#37775d"],["electric","Eletricidade","⚡","#bc891e"],["water","Água","💧","#3685bb"],["internet","Internet / telemóvel","📶","#7764b3"],["car","Automóvel","🚗","#596b82"],["fuel","Combustível","⛽","#a35a38"],["market","Supermercado","🛒","#359664"],["food","Restaurantes","🍽️","#bb7151"],["health","Saúde","💊","#b65e80"],["insurance","Seguros","🛡️","#557795"],["education","Educação","🎓","#7b6ba3"],["leisure","Lazer","🎉","#aa7930"],["salary","Rendimentos","💼","#37775d"],["other","Outros","📦","#718096"]
].map(([id,name,icon,color])=>({id,name,icon,color}));
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const dateStr=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const today=()=>dateStr(new Date()), currentMonth=()=>today().slice(0,7);
const validMonth=s=>typeof s==="string"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(s)&&Number(s.slice(0,4))>=1900&&Number(s.slice(0,4))<=9999;
const validDate=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&validMonth(s.slice(0,7))&&dateStr(new Date(s+"T12:00:00"))===s;
const shift=(m,n)=>{let [y,mo]=m.split("-").map(Number);return dateStr(new Date(y,mo-1+n,1)).slice(0,7)};
const euro=c=>new Intl.NumberFormat("pt-PT",{style:"currency",currency:"EUR"}).format(c/100);
const money=n=>Number.isSafeInteger(n)&&n>=0&&n<=999999900;
const clean=(s,max)=>typeof s==="string"?s.trim().slice(0,max):"";
const owners=["Partilhado","Roziel","Moh"];
const create=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
const blank=()=>({version:1,entries:[],categories:structuredClone(defaults),budgets:{}});
function validate(raw){
 if(!raw||raw.version!==1||!Array.isArray(raw.entries)||!Array.isArray(raw.categories)||!raw.budgets||typeof raw.budgets!=="object")throw Error("Ficheiro de despesas inválido.");
 let categories=[],ids=new Set(),names=new Set();
 for(const c of raw.categories){let name=clean(c?.name,50),cid=clean(c?.id,120);if(!name||!cid||ids.has(cid)||names.has(name.toLocaleLowerCase())||!/^#[0-9a-f]{6}$/i.test(c.color||""))throw Error("Categoria inválida ou duplicada.");ids.add(cid);names.add(name.toLocaleLowerCase());categories.push({id:cid,name,icon:clean(c.icon,12)||"📦",color:c.color});}
 for(const c of defaults)if(!ids.has(c.id)){if(names.has(c.name.toLocaleLowerCase()))throw Error("Nome de categoria reservado.");categories.push({...c});ids.add(c.id)}
 let entryIds=new Set(),receipts=new Set(),entries=[];
 for(const e of raw.entries){if(!e||!clean(e.id,120)||entryIds.has(e.id)||!clean(e.name,100)||!["expense","income"].includes(e.kind)||!validMonth(e.month)||!money(e.amount)||e.amount===0||!ids.has(e.category)||!owners.includes(e.owner)||typeof e.paid!=="boolean"||typeof e.recurring!=="boolean"||(e.due&&!validDate(e.due)))throw Error("Registo inválido ou duplicado.");
 const receipt=clean(e.receipt,120);if(receipt&&receipts.has(receipt))throw Error("Talão duplicado.");if(receipt)receipts.add(receipt);entryIds.add(e.id);
 entries.push({id:e.id,name:clean(e.name,100),kind:e.kind,category:e.category,amount:e.amount,month:e.month,owner:e.owner,paid:e.paid,recurring:e.recurring,due:e.due||"",notes:clean(e.notes,200),receipt,series:clean(e.series,120)||e.id});
 }
 let budgets={};for(const [m,v] of Object.entries(raw.budgets)){if(!validMonth(m)||!money(v))throw Error("Orçamento inválido.");budgets[m]=v}
 return {version:1,categories,entries,budgets};
}
let data=blank(),month=currentMonth(),editing="",receiptDraft=null,storageBlocked=false;
function warning(t){$("financeWarning").textContent=t;$("financeWarning").classList.toggle("hidden",!t)}
try{const raw=localStorage.getItem(KEY);if(raw)data=validate(JSON.parse(raw))}catch(e){storageBlocked=true;warning("Não foi possível ler os dados guardados. O armazenamento não será substituído automaticamente. Exporta os novos dados ou importa um backup válido.")}
function save(){try{if(storageBlocked)throw Error();localStorage.setItem(KEY,JSON.stringify(data));warning("");return true}catch(e){warning("Não foi possível guardar neste navegador. Exporta uma cópia antes de sair.");return false}}
function notify(s){$("financeToast").textContent=s}
const category=x=>data.categories.find(c=>c.id===x)||defaults[defaults.length-1];
const sum=arr=>arr.reduce((s,e)=>s+e.amount,0);
function totals(m){const es=data.entries.filter(e=>e.month===m), out=es.filter(e=>e.kind==="expense"),inc=es.filter(e=>e.kind==="income");return {all:sum(out),paid:sum(out.filter(e=>e.paid)),income:sum(inc.filter(e=>e.paid))}}
function render(){
 $("month").value=month;let t=totals(month);
 $("expenseTotal").textContent=euro(t.all);$("paidTotal").textContent=euro(t.paid);$("pendingTotal").textContent=euro(t.all-t.paid);$("incomeTotal").textContent=euro(t.income);$("balanceTotal").textContent=euro(t.income-t.paid);
 $("monthBudget").value=data.budgets[month]===undefined?"":(data.budgets[month]/100).toFixed(2);
 const b=data.budgets[month];$("budgetInfo").textContent=b===undefined?"Define um limite opcional.":t.all>b?"Acima do limite em "+euro(t.all-b):"Restam "+euro(b-t.all)+" do orçamento (despesas registadas)";
 $("budgetBar").style.width=b?Math.min(100,t.all/b*100)+"%":b===0&&t.all?"100%":"0%";$("budgetBar").classList.toggle("over",b!==undefined&&t.all>b);
 renderEntries();renderCharts();
}
function renderEntries(){
 const rows=data.entries.filter(e=>e.month===month&&(!$("entryKind").value||e.kind===$("entryKind").value)&&(!$("entryOwner").value||e.owner===$("entryOwner").value)&&(!$("entryStatus").value||e.paid===($("entryStatus").value==="settled"))).sort((a,b)=>Number(a.paid)-Number(b.paid)||(a.due||"9999").localeCompare(b.due||"9999")||a.name.localeCompare(b.name,"pt"));
 const root=$("entries");root.replaceChildren();
 if(!rows.length){root.append(create("div","empty","Sem registos para estes filtros. Adiciona uma despesa ou receita."));return}
 const items=create("div","items");for(const e of rows){let c=category(e.category), row=create("article","finance-row"),icon=create("div","finance-icon",c.icon);icon.style.setProperty("--icon-bg",c.color+"22");icon.style.border="1px solid "+c.color+"55";
 let desc=create("div");desc.append(create("div","finance-name",e.name),create("div","meta",[c.name,e.owner,e.recurring?"↻ Mensal":"",e.due?"Data: "+e.due.split("-").reverse().join("/"):"",e.notes].filter(Boolean).join(" · ")));
 let val=create("div","finance-value"+(e.kind==="income"?" income":""),(e.kind==="income"?"+ ":"")+euro(e.amount));
 let late=!e.paid&&!!e.due&&e.due<today(),status=create("button","status-btn"+(e.paid?" paid":late?" late":""),e.paid?(e.kind==="income"?"✓ Recebido":"✓ Pago"):late?"! Atrasado":"○ Pendente");status.type="button";status.setAttribute("aria-label",(e.paid?"Marcar como pendente: ":"Marcar como pago ou recebido: ")+e.name);status.setAttribute("aria-pressed",String(e.paid));status.onclick=()=>{e.paid=!e.paid;save();render()};
 let edit=create("button","finance-edit","✎ Editar");edit.onclick=()=>openEntry(e);row.append(icon,desc,val,status,edit);items.append(row)}root.append(items);
}
function chartRow(label,amount,max,color,cls=""){const row=create("div","chart-row "+cls),track=create("div","chart-track"),fill=create("div","chart-fill");fill.style.width=(max?amount/max*100:0)+"%";fill.style.backgroundColor=color;track.append(fill);row.append(create("span","chart-label",label),track,create("span","chart-value",euro(amount)));return row}
function renderCharts(){
 const paid=$("chartMode").value==="paid",months=Array.from({length:12},(_,i)=>shift(month,i-11)), values=months.map(m=>{let t=totals(m);return paid?t.paid:t.all}),max=Math.max(...values,1),total=values.reduce((a,b)=>a+b,0);
 const mc=$("monthChart");mc.replaceChildren();months.forEach((m,i)=>{const label=new Date(m+"-01T12:00:00").toLocaleDateString("pt-PT",{month:"short",year:"2-digit"}).replace(".","");mc.append(chartRow(label,values[i],max,m===month?"#22664b":"#83b79d"))});$("chartTotal").textContent=euro(total);$("chartAverage").textContent=euro(Math.round(total/12));
 const cats=new Map();data.entries.filter(e=>e.month===month&&e.kind==="expense"&&(!paid||e.paid)).forEach(e=>cats.set(e.category,(cats.get(e.category)||0)+e.amount));const sorted=[...cats].sort((a,b)=>b[1]-a[1]);const cc=$("categoryChart");cc.replaceChildren();if(!sorted.length){cc.append(create("div","empty","Ainda não há despesas neste filtro."));return}const catTotal=sorted.reduce((s,x)=>s+x[1],0);for(const [cid,a] of sorted){const c=category(cid);cc.append(chartRow(c.icon+" "+c.name,a,catTotal,c.color,"category"))}
}
function selectCategories(selected){$("recordCategory").replaceChildren(...data.categories.map(c=>{let o=create("option","",c.icon+" "+c.name);o.value=c.id;return o}));$("recordCategory").value=selected||"other"}
function openEntry(e=null,draft=null){
 editing=e?.id||"";receiptDraft=draft;$("entryTitle").textContent=e?"Editar registo":draft?"Registar talão":"Novo registo";$("recordKind").value=e?.kind||"expense";$("recordName").value=e?.name||(draft?(draft.store||"Supermercado"):"");selectCategories(e?.category||(draft?"market":"other"));$("recordAmount").value=e?(e.amount/100).toFixed(2):draft?draft.amount.toFixed(2):"";$("recordMonth").value=e?.month||(draft?currentMonth():month);$("recordDue").value=e?.due||(draft?today():"");$("recordOwner").value=e?.owner||"Partilhado";$("recordNotes").value=e?.notes||"";$("recordPaid").checked=e?.paid||!!draft;$("recordRecurring").checked=e?.recurring||false;$("entryError").textContent="";$("deleteEntry").hidden=!e;$("entryDialog").showModal();
}
$("recordKind").onchange=()=>{if($("recordKind").value==="income"&&$("recordCategory").value==="other")$("recordCategory").value="salary"};
$("entryForm").onsubmit=ev=>{
 ev.preventDefault();const old=data.entries.find(e=>e.id===editing),name=$("recordName").value.trim(),amount=Math.round(Number($("recordAmount").value)*100),m=$("recordMonth").value,due=$("recordDue").value;
 if(!name||!money(amount)||amount===0||!validMonth(m)||(due&&!validDate(due))){$("entryError").textContent="Confirma o nome, valor, mês e data.";return}
 const receipt=old?.receipt||receiptDraft?.id||"";if(receipt&&data.entries.some(e=>e.receipt===receipt&&e.id!==editing)){$("entryError").textContent="Este talão já foi registado.";return}
 const eid=editing||id(), e={id:eid,name,kind:$("recordKind").value,category:$("recordCategory").value,amount,month:m,due,owner:$("recordOwner").value,notes:$("recordNotes").value.trim(),paid:$("recordPaid").checked,recurring:$("recordRecurring").checked,receipt,series:old?.series||eid};
 if(editing)data.entries=data.entries.map(x=>x.id===editing?e:x);else data.entries.push(e);month=m;const ok=save();$("entryDialog").close();receiptDraft=null;render();notify(ok?"Registo guardado.":"Registo mantido nesta sessão. Exporta um backup.");
};
$("deleteEntry").onclick=()=>{if(confirm("Eliminar este registo?")){data.entries=data.entries.filter(e=>e.id!==editing);save();$("entryDialog").close();render();notify("Registo eliminado.")}};
$("cancelEntry").onclick=()=>$("entryDialog").close();$("addEntry").onclick=()=>openEntry();
$("month").onchange=()=>{if(validMonth($("month").value)){month=$("month").value;render()}else $("month").value=month};
$("prevMonth").onclick=()=>{const m=shift(month,-1);if(validMonth(m)){month=m;render()}};$("nextMonth").onclick=()=>{const m=shift(month,1);if(validMonth(m)){month=m;render()}};$("todayMonth").onclick=()=>{month=currentMonth();render()};
$("monthBudget").onchange=()=>{const val=$("monthBudget").value;if(val==="")delete data.budgets[month];else{let c=Math.round(Number(val)*100);if(!money(c)||!$("monthBudget").checkValidity()){notify("Orçamento inválido.");render();return}data.budgets[month]=c}save();render()};
for(const f of ["entryKind","entryOwner","entryStatus"])$(f).onchange=renderEntries;$("chartMode").onchange=renderCharts;
$("copyRecurring").onclick=()=>{const previous=shift(month,-1), pool=data.entries.filter(e=>e.month===previous&&e.recurring&&!data.entries.some(x=>x.month===month&&x.series===e.series));if(!pool.length){notify("Não há novos recorrentes no mês anterior.");return}if(!confirm("Copiar "+pool.length+" registos recorrentes do mês anterior? Ficarão pendentes."))return;
 for(const e of pool){let due="";if(e.due){const [y,m]=month.split("-").map(Number);due=month+"-"+String(Math.min(Number(e.due.slice(-2)),new Date(y,m,0).getDate())).padStart(2,"0")}data.entries.push({...e,id:id(),month,due,paid:false,receipt:""})}save();render();notify(pool.length+" recorrentes copiados.")};
$("manageCategories").onclick=()=>{$("categoryChoice").replaceChildren(create("option","","Nova categoria"),...data.categories.map(c=>{let o=create("option","",c.name);o.value=c.id;return o}));$("categoryChoice").value="";chooseCategory();$("categoryDialog").showModal()};
function chooseCategory(){const c=data.categories.find(c=>c.id===$("categoryChoice").value);$("categoryName").value=c?.name||"";$("categoryIcon").value=c?.icon||"📦";$("categoryColor").value=c?.color||"#64748b";$("categoryError").textContent=""}
$("categoryChoice").onchange=chooseCategory;$("cancelCategory").onclick=()=>$("categoryDialog").close();
$("categoryForm").onsubmit=ev=>{ev.preventDefault();const cid=$("categoryChoice").value,name=$("categoryName").value.trim();if(!name||data.categories.some(c=>c.id!==cid&&c.name.toLocaleLowerCase()===name.toLocaleLowerCase())){$("categoryError").textContent="Indica um nome único.";return}const c={id:cid||id(),name,icon:$("categoryIcon").value,color:$("categoryColor").value};if(cid)data.categories=data.categories.map(x=>x.id===cid?c:x);else data.categories.push(c);save();$("categoryDialog").close();render();notify("Categoria guardada.")};
$("exportFinance").onclick=()=>{const a=create("a"),url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));a.href=url;a.download="despesas-"+today()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);notify("Backup preparado.")};
$("importFinance").onclick=()=>$("financeFile").click();$("financeFile").onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const parsed=validate(JSON.parse(await file.text()));if(confirm("Substituir as despesas, receitas, categorias e orçamentos atuais pelo backup?")){data=parsed;storageBlocked=false;save();render();notify("Backup importado.")}}catch(err){notify("Não foi possível importar: "+err.message)}finally{e.target.value=""}};
function route(){
 const summary=location.hash==="#resumo";$("expensesView").hidden=summary;$("summaryView").hidden=!summary;$("pageTitle").textContent=summary?"Resumo financeiro":"Despesas mensais";$("navExpenses").toggleAttribute("aria-current",!summary);$("navSummary").toggleAttribute("aria-current",summary);(summary?$("navSummary"):$("navExpenses")).setAttribute("aria-current","page");
 if(location.hash==="#talao"){history.replaceState(null,"","#despesas");try{const raw=sessionStorage.getItem("gestao-talao");sessionStorage.removeItem("gestao-talao");if(!raw)return;const draft=JSON.parse(raw);if(!clean(draft.id,120)||!Number.isFinite(draft.amount)||draft.amount<=0||!money(Math.round(draft.amount*100)))throw Error();if(data.entries.some(e=>e.receipt===draft.id)){notify("Este talão já foi registado. Na lista de compras, usa Novo talão para outra compra.");return}openEntry(null,draft)}catch(e){notify("Não foi possível ler o talão. Adiciona um registo manualmente.")}}
}
window.addEventListener("hashchange",route);render();route();
})();
