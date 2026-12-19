"use strict";
const seedText = `Carnes, peixes e ovos
Ovos
Sardinha
Atum|2
Alheira|| |x
Peito de frango|||x
Carne picada|||x
Salmão ou outro peixe|||x
Peixe congelado||Mercadona|x
Frutas e legumes
Frutas variadas
Courgette
Banana
Batata
Batata-doce||||Opcional
Laranja
Espinafre baby
Abóbora|500 g
Cenoura|2
Alho
Tomate|||x
Pimentos|||x
Cebola|2||x
Couve-flor / couve-lombarda|||x
Cebola picada|||x
Brócolos|||x
Alface|||x
Cogumelos|||x
Limão|||x
Morango|||x
Maçã|||x
Pães e massas
Pão|||x
Pão de hambúrguer|||x
Pão da Moh|||x|Preferência da Moh
Massa quebrada|||x
Pão integral|||x
Massa fusilli|||x
Wrap|||x
Laticínios e bebidas vegetais
Leite de avelã||Lidl|x
Leite de amêndoa
Leite|||x
Natas light|2||x
Iogurte natural|||x
Iogurtes variados|||x
Queijo fatiado|||x
Queijo A Vaca que Ri||Lidl / Mercadona|x
Queijo ralado|||x
Manteiga|||x
Mozzarella|||x
Mercearia
Pasta de amendoim
Vinagre alimentar
Café|||x
Geleia de morango|||x
Chocolate|||x
Chocolate 80%||Mercadona|x
Molho de soja|||x
Leite condensado magro|||x
Milho|2||x
Molho de tomate|||x
Arroz|||x
Aveia em flocos|||x
Feijão|||x
Farinha de aveia|||x
Leite de coco|||x
Coco ralado|||x
Matcha|||x
Mel|||x
Açúcar mascavado|||x
Amido de milho (Maizena)|||x
Gelatina incolor|||x
Azeitonas temperadas||Mercadona
Temperos
Páprica
Alho em pó
Cebola em pó|||x
Cominhos|||x
Caril|||x
Orégãos|||x
Pimenta|||x
Sal|||x
Congelados
Legumes congelados
Frutos vermelhos|||x
Pão de queijo|||x
Ervilhas|||x
Snacks e sobremesas
Biscoitos||Lidl|x
Biscoitos da Moh||Mercadona|x|Preferência da Moh
Biscoitos Camponesa
Pudim
Bolo
Bebidas
Refrigerante|2
Ice Tea
Higiene e limpeza
Esponjas||Mercadona
Detergente da loiça||Mercadona
Detergente da roupa
Amaciador da roupa
Lixívia
Multiusos
Papel higiénico
Rolos de cozinha
Sacos do lixo
Pasta de dentes
Champô
Gel de banho
Desodorizante
Elixir bucal
Vinagre de limpeza
Desinfetante da roupa|||x
Casa e utilidades
Película aderente||Mercadona|x
Carvão|||x
Repelente para mosquitos|||x`;
const cats=["Carnes, peixes e ovos","Frutas e legumes","Pães e massas","Laticínios e bebidas vegetais","Mercearia","Temperos","Congelados","Snacks e sobremesas","Bebidas","Higiene e limpeza","Casa e utilidades"];
let category="";const seed=[];for(const line of seedText.split("\n")){if(cats.includes(line)){category=line;continue}const [name,qty="",store="",done="",notes=""]=line.split("|");seed.push({id:"p"+(seed.length+1),name,qty,store:store.trim()||"Sem preferência",done:done==="x",notes,category});}
const $=id=>document.getElementById(id), KEY="roziel-compras-v1", norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g," "), collator=new Intl.Collator("pt",{sensitivity:"base"}), sorted=list=>[...new Set(list)].sort(collator.compare), newId=()=>globalThis.crypto?.randomUUID?.()||"p"+Date.now()+Math.random().toString(36).slice(2);
const occasions=["Habitual","Natal","Ano Novo"];
const christmas=["Alheira","Batata","Maçã","Cebola","Milho","Queijo fatiado","Queijo ralado","Natas light","Frutos vermelhos","Limão","Tomate","Alho","Mel","Manteiga","Leite","Ovos","Azeitonas temperadas","Pimenta","Sal","Orégãos"];
// Ano Novo ainda não tem menu confirmado: apenas sugestões provisórias.
const newYear=["Refrigerante","Ice Tea","Azeitonas temperadas","Queijo fatiado","Biscoitos","Chocolate","Frutas variadas"];
const festiveNew=[
["Bacalhau","Carnes, peixes e ovos","","",true,"Já tens","Natal",false],
["Broa de milho","Pães e massas","","",false,"Para o bacalhau","Natal",false],
["Couve","Frutas e legumes","","",false,"Acompanhamento do bacalhau","Natal",false],
["Feijão-frade","Mercearia","","",false,"Para a farofa","Natal",false],
["Farinha de mandioca","Mercearia","","",false,"Para a farofa","Natal",false],
["Massa folhada","Pães e massas","","",false,"Para os folhados de alheira","Natal",false],
["Queijo Brie","Laticínios e bebidas vegetais","","",false,"Entrada","Natal",false],
["Queijo-creme","Laticínios e bebidas vegetais","2","",false,"","Natal",false],
["Leite condensado","Mercearia","3","",false,"Sobremesas; confirmar se preferes magro","Natal",false],
["Açúcar branco","Mercearia","","",false,"","Natal / Habitual",false],
["Bolacha Maria","Snacks e sobremesas","","",false,"","Natal",false],
["Azeitonas (para temperar)","Mercearia","","",false,"Alternativa às azeitonas já temperadas","Natal",false],
["Pão para rabanadas","Pães e massas","","",false,"","Natal",false],
["Torradinhas","Pães e massas","","",false,"","Natal / Ano Novo",false],
["Azeite","Mercearia","","",true,"Caseiro — já tens","Habitual / Natal / Ano Novo",false],
["Canela","Temperos","","",false,"Confirmar para as rabanadas","Habitual / Natal",true],
["Salsa","Temperos","","",false,"Sugestão para a broa","Habitual / Natal",true],
["Nozes / frutos secos","Mercearia","","",false,"Sugestão para as entradas","Habitual / Natal / Ano Novo",true],
["Vinagre balsâmico","Mercearia","","",false,"Sugestão para cebola caramelizada","Habitual / Natal",true],
["Óleo","Mercearia","","",false,"Verificar em casa","Habitual",true],
["Farinha de trigo","Mercearia","","",false,"Verificar em casa","Habitual",true],
["Fermento","Mercearia","","",false,"Verificar em casa","Habitual",true],
["Papel de alumínio","Casa e utilidades","","",false,"Verificar em casa","Habitual / Natal / Ano Novo",true],
["Papel vegetal","Casa e utilidades","","",false,"Verificar em casa","Habitual / Natal / Ano Novo",true],
["Guardanapos","Casa e utilidades","","",false,"Verificar em casa","Habitual / Natal / Ano Novo",true],
["Sacos de congelação","Casa e utilidades","","",false,"Verificar em casa","Habitual",true],
["Panetone","Snacks e sobremesas","","",false,"","Natal / Ano Novo",false],
["Nhoque","Pães e massas","","",false,"","Habitual",false],
["Bacon","Carnes, peixes e ovos","","",false,"","Habitual / Natal",false],
["Anti-bolor","Higiene e limpeza","","",false,"","Habitual",false],
["Cerveja","Bebidas","","",false,"","Habitual / Natal / Ano Novo",false],
["Destilados","Bebidas","","",false,"","Habitual / Natal / Ano Novo",false]
];
function defaultUnits(qty){return /^\d+(?:[.,]\d+)?$/.test(qty.trim())&&Number(qty.replace(",","."))>0?Number(qty.replace(",",".")):1}
function isPending(p){return !p.done&&!p.optional}
const euro=new Intl.NumberFormat("pt-PT",{style:"currency",currency:"EUR"});
for(const p of seed){p.tags=["Habitual",...(christmas.includes(p.name)?["Natal"]:[]),...(newYear.includes(p.name)?["Ano Novo"]:[])];p.optional=p.notes==="Opcional"&&!p.done;p.price=null;p.units=defaultUnits(p.qty);if(p.name==="Natas light")p.notes="Confirmar se as natas de Natal são light ou normais";}
for(const [name,category,qty,store,done,notes,tag,optional] of festiveNew){seed.push({id:"p"+(seed.length+1),name,category,qty,store:store||"Sem preferência",done,notes,tags:tag.split(" / "),optional,price:null,units:defaultUnits(qty)})}
let items=structuredClone(seed), status="pending", selectedStore="", selectedOccasion="", editing=null, tripTotal="", receiptId="", storeSettings=[];let hasStorage=true;
const baseStores=["Lidl","Mercadona","Pingo Doce","Continente","Sem preferência"];
const brandColors={"lidl":"#1755a4","mercadona":"#b9ebd2","pingo doce":"#205b36","continente":"#c42232"};
const goodColor=color=>typeof color==="string"&&/^#[0-9a-f]{6}$/i.test(color);
function sanitizeStores(data){const result=[],seen=new Set();for(const x of (Array.isArray(data)?data:[])){if(!x||typeof x.name!=="string"||!goodColor(x.color))continue;const name=x.name.trim(),key=norm(name);if(!name||name.includes("/")||key===norm("Sem preferência")||seen.has(key))continue;seen.add(key);result.push({name:name.slice(0,80),color:x.color.toLowerCase()})}return result}
function getMarkets(){const unique=new Map();for(const name of [...baseStores,...storeSettings.map(x=>x.name),...sorted(items.flatMap(p=>storeParts(p.store)))]){if(name&&!unique.has(norm(name)))unique.set(norm(name),name)}return [...unique.values()]}
function getMarketColor(name){return storeSettings.find(x=>norm(x.name)===norm(name))?.color||brandColors[norm(name)]||"#e5e7eb"}
function contrastColor(hex){const rgb=hex.slice(1).match(/.{2}/g).map(x=>{const c=parseInt(x,16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4});return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722>.179?"#17221c":"#ffffff"}
function colorShop(el,name,color=getMarketColor(name)){if(!goodColor(color))return;el.style.backgroundColor=color;el.style.color=contrastColor(color);return el}

function valid(data){if(!Array.isArray(data))throw Error("Lista inválida.");let ids=new Set(),names=new Set();return data.map(p=>{if(!p||typeof p.name!=="string"||!p.name.trim()||typeof p.category!=="string"||!p.category.trim()||typeof p.done!=="boolean")throw Error("Produto inválido.");let name=p.name.trim();if(names.has(norm(name)))throw Error("Produto duplicado: "+name);names.add(norm(name));let id=typeof p.id==="string"&&p.id&&!ids.has(p.id)?p.id:newId();ids.add(id);return{id,name,category:p.category.trim(),store:typeof p.store==="string"&&p.store.trim()?p.store.trim():"Sem preferência",qty:typeof p.qty==="string"?p.qty:"",notes:typeof p.notes==="string"?p.notes:"",done:p.done,optional:!p.done&&Boolean(p.optional||p.notes==="Opcional"),tags:Array.isArray(p.tags)?[...new Set(p.tags.filter(t=>occasions.includes(t)))]:["Habitual"],price:typeof p.price==="number"&&Number.isFinite(p.price)&&p.price>=0?p.price:null,units:typeof p.units==="number"&&Number.isFinite(p.units)&&p.units>0?p.units:defaultUnits(typeof p.qty==="string"?p.qty:"")};});}
function migrate(data){
 let version=Array.isArray(data)?0:Number(data.version)||0, list=valid(Array.isArray(data)?data:data.items);
 if(version>=5)return list;
 if(version<3){
 for(const p of list){const original=seed.find(x=>x.id===p.id);if(original&&!list.some(x=>x.id!==p.id&&norm(x.name)===norm(original.name))&&((p.name==="Pão de milho"&&original.name==="Pão da Moh")||(p.name==="Biscoitos de milho"&&original.name==="Biscoitos da Moh"))){p.name=original.name;if(!p.notes)p.notes=original.notes}const template=seed.find(x=>norm(x.name)===norm(p.name));if(template){p.tags=[...new Set([...p.tags,...template.tags])];if(!p.notes&&template.notes)p.notes=template.notes}}
 }
 for(const fresh of seed.filter(p=>(version<3?festiveNew:version<4?festiveNew.slice(-6):festiveNew.slice(-2)).some(row=>row[0]===p.name))){if(!list.some(p=>norm(p.name)===norm(fresh.name)))list.push({...structuredClone(fresh),id:list.some(p=>p.id===fresh.id)?newId():fresh.id});}
 return list;
}
try{const saved=localStorage.getItem(KEY);if(saved){const data=JSON.parse(saved);items=migrate(data);tripTotal=typeof data.tripTotal==="string"?data.tripTotal:"";receiptId=typeof data.receiptId==="string"?data.receiptId:"";storeSettings=sanitizeStores(data.storeSettings);if(Array.isArray(data)||!(data.version>=5))localStorage.setItem(KEY,JSON.stringify({version:5,items,tripTotal,storeSettings,receiptId}));}}catch(e){hasStorage=false;$("storageWarning").classList.remove("hidden")}
function save(){try{localStorage.setItem(KEY,JSON.stringify({version:5,items,tripTotal,storeSettings,receiptId}));hasStorage=true;$("storageWarning").classList.add("hidden")}catch(e){hasStorage=false;$("storageWarning").classList.remove("hidden")}render()}
function make(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function setOptions(el,values,first){let old=el.value;el.replaceChildren();let initial=make("option","",first);initial.value="";el.append(initial);for(let value of values){let option=make("option","",value);option.value=value;el.append(option)}if(values.includes(old))el.value=old}
function setDataList(el,values){el.replaceChildren(...values.map(v=>{let o=make("option");o.value=v;return o}))}
function storeParts(value){return value.split("/").map(s=>s.trim()).filter(Boolean)}
function storeMatches(p,value){return !value||norm(p.store)===norm(value)||storeParts(p.store).some(s=>norm(s)===norm(value))}
function tone(s){return ({lidl:"lidl",mercadona:"mercadona",continente:"continente","pingo doce":"pingo"})[norm(s)]||""}
function renderMarkets(stores){let container=$("marketFilters");container.replaceChildren();let options=[["","Todos"],...stores.map(s=>[s,s==="Sem preferência"?"Qualquer":s])];for(let [value,label] of options){let button=make("button","market-btn "+(value?tone(value):"all")+(value===selectedStore?" active":""),label);if(value&&norm(value)!==norm("Sem preferência"))colorShop(button,value);button.type="button";button.setAttribute("aria-pressed",String(value===selectedStore));let count=items.filter(p=>isPending(p)&&(!selectedOccasion||p.tags.includes(selectedOccasion))&&storeMatches(p,value)).length;button.append(make("span","market-count",String(count)));button.title=count+" produtos por comprar";button.onclick=()=>{selectedStore=value;render()};container.append(button)}let manage=make("button","market-btn manage-stores","＋ Loja / cor");manage.type="button";manage.onclick=()=>openMarketEditor();container.append(manage)}
let latestPurchase=null,feedbackTimer=null;
function setStatus(value){status=value;document.querySelectorAll("[data-status]").forEach(b=>{b.classList.toggle("active",b.dataset.status===status);b.setAttribute("aria-pressed",String(b.dataset.status===status))})}
function hidePurchaseFeedback(){clearTimeout(feedbackTimer);latestPurchase=null;$("purchaseFeedback").classList.add("hidden")}
function showPurchaseFeedback(p,before){clearTimeout(feedbackTimer);latestPurchase={id:p.id,...before};$("purchaseMessage").textContent=(p.done?"✓ Comprado: ":"↩ Por comprar: ")+p.name;$("purchaseFeedback").classList.remove("hidden");feedbackTimer=setTimeout(hidePurchaseFeedback,10000)}
function jumpToResults(){const r=$("result").parentElement;if(r&&typeof r.scrollIntoView==="function")r.scrollIntoView({block:"start",behavior:"auto"})}
function matchesSearch(p,q){return !q||norm([p.name,p.notes,p.category,p.store,...p.tags].join(" ")).includes(q)}
function render(){
 const stores=getMarkets(),categories=sorted([...cats,...items.map(p=>p.category)]);
 if(selectedStore&&!stores.includes(selectedStore))selectedStore="";renderMarkets(stores);setOptions($("catFilter"),categories,"Todas as categorias");setDataList($("storeOptions"),stores);setDataList($("categoryOptions"),categories);
 let scope=items.filter(p=>!selectedOccasion||p.tags.includes(selectedOccasion)),done=scope.filter(p=>p.done).length,pending=scope.filter(isPending).length,optional=scope.filter(p=>p.optional&&!p.done).length;$("total").textContent=scope.length;$("done").textContent=done;$("pending").textContent=pending;$("optionalCount").textContent=optional;let percent=done+pending?Math.round(done/(done+pending)*100):0;$("bar").style.width=percent+"%";$("bar").parentElement.setAttribute("aria-valuenow",percent);
 let q=norm($("search").value),store=selectedStore,cat=$("catFilter").value,group=$("groupBy").value;
 let matching=items.filter(p=>matchesSearch(p,q)&&storeMatches(p,store)&&(!cat||p.category===cat)&&(!selectedOccasion||p.tags.includes(selectedOccasion)));let filtered=matching.filter(p=>status==="all"||(status==="done"&&p.done)||(status==="pending"&&isPending(p))||(status==="optional"&&p.optional&&!p.done));$("clearSearch").disabled=!$("search").value;
 $("result").textContent=filtered.length+" de "+scope.length+" produtos";const list=$("list");list.replaceChildren();
 if(!filtered.length){let empty=make("div","empty",status==="pending"&&!q?"Não há produtos por comprar nestes filtros.":"Nenhum produto encontrado neste estado.");if(status==="pending"&&matching.some(p=>p.done)){let b=make("button","show-other","Ver produtos em casa / comprados");b.type="button";b.onclick=()=>{setStatus("done");render();jumpToResults()};empty.append(b)}if(status==="pending"&&matching.some(p=>p.optional&&!p.done)){let b=make("button","show-other","Ver opcionais");b.type="button";b.onclick=()=>{setStatus("optional");render();jumpToResults()};empty.append(b)}list.append(empty);return}
 const sections=status==="all"?[{label:"Por comprar",cls:"pending",products:filtered.filter(isPending)},{label:"Opcionais",cls:"optional",products:filtered.filter(p=>p.optional&&!p.done)},{label:"Em casa / comprado",cls:"completed",products:filtered.filter(p=>p.done)}]:[{label:"",cls:status,products:filtered}];for(const block of sections){if(!block.products.length)continue;const blockEl=make("section","status-section "+block.cls);if(block.label)blockEl.append(make("h2","status-heading",block.label+" · "+block.products.length));let groupOf=p=>group==="flat"?"Todos os produtos":p[group];let groups=[...new Set(block.products.map(groupOf))];groups.sort((a,b)=>group==="category"?(cats.indexOf(a)===-1?999:cats.indexOf(a))-(cats.indexOf(b)===-1?999:cats.indexOf(b))||collator.compare(a,b):collator.compare(a,b));
 for(let g of groups){let subset=block.products.filter(p=>groupOf(p)===g).sort((a,b)=>group==="flat"?collator.compare(a.name,b.name):(a.done?2:a.optional?1:0)-(b.done?2:b.optional?1:0)||collator.compare(a.name,b.name));let section=make("section","group"),title=make("h2","",g);title.append(make("span","",subset.length+(subset.length===1?" produto":" produtos")));section.append(title);let cards=make("div","items");for(let p of subset){let row=make("div","item"+(p.done?" done":""));let check=make("input","check");check.type="checkbox";check.checked=p.done;check.setAttribute("aria-label","Marcar "+p.name+" como "+(p.done?"por comprar":"comprado"));check.addEventListener("change",()=>{const before={done:p.done,optional:p.optional};p.done=check.checked;if(p.done)p.optional=false;const resetSearch=p.done&&!!q&&status!=="done"&&!filtered.some(x=>x.id!==p.id&&!x.done);if(resetSearch)$("search").value="";save();showPurchaseFeedback(p,before);if(resetSearch)jumpToResults()});let desc=make("div");desc.append(make("div","name",p.name));let detail=[p.qty,p.notes==="Preferência da Moh"?"":p.notes,group!=="category"?p.category:""].filter(Boolean).join(" · ");if(detail)desc.append(make("div","meta",detail));if(norm(p.notes).includes("preferencia da moh")||norm(p.name).includes("da moh"))desc.append(make("span","personal","♥ Moh"));for(const tag of p.tags){if(tag==="Natal")desc.append(make("span","tag natal","🎄 Natal"));else if(tag==="Ano Novo")desc.append(make("span","tag ano","🎆 Ano Novo"))}if(p.optional&&!p.done)desc.append(make("span","tag opt","Opcional"));let chip=make("div","chip-stack");for(let shop of storeParts(p.store)){let label=make("span","chip "+tone(shop),shop==="Sem preferência"?"Qualquer":shop);label.title=shop;if(norm(shop)!==norm("Sem preferência"))colorShop(label,shop);chip.append(label)}let edit=make("button","edit","✎");edit.type="button";edit.setAttribute("aria-label","Editar "+p.name);edit.addEventListener("click",()=>openEditor(p));row.append(check,desc,chip,edit);cards.append(row)}section.append(cards);blockEl.append(section)}list.append(blockEl)}
}
function marketPreview(){const name=$("marketChoice").value||$("marketName").value.trim()||"Novo local",color=$("marketColor").value;$("marketPreview").textContent=name;colorShop($("marketPreview"),name,color)}
function chooseMarket(){const choice=$("marketChoice").value;$("marketName").value=choice||"";$("marketName").disabled=!!choice;$("marketColor").value=choice?getMarketColor(choice):"#4f6f88";$("marketError").textContent="";marketPreview()}
function openMarketEditor(){const choices=getMarkets().filter(x=>norm(x)!==norm("Sem preferência"));setOptions($("marketChoice"),choices,"Adicionar novo local");$("marketChoice").value="";chooseMarket();$("marketEditor").showModal();$("marketName").focus()}
$("marketChoice").onchange=chooseMarket;$("marketName").oninput=marketPreview;$("marketColor").oninput=marketPreview;$("marketCancel").onclick=()=>$("marketEditor").close();
$("marketForm").onsubmit=e=>{e.preventDefault();const choice=$("marketChoice").value,name=(choice||$("marketName").value).trim(),key=norm(name),color=$("marketColor").value;if(!name||name.includes("/")||key===norm("Sem preferência")){$("marketError").textContent="Indica um nome de local válido, sem /.";return}if(!choice&&getMarkets().some(x=>norm(x)===key)){$("marketError").textContent="Este local já existe. Seleciona-o acima para alterar a cor.";return}if(!goodColor(color)){$("marketError").textContent="Escolhe uma cor válida.";return}storeSettings=storeSettings.filter(x=>norm(x.name)!==key);storeSettings.push({name,color});$("marketEditor").close();save()};
function openEditor(p){editing=p?.id||null;$("editorTitle").textContent=p?"Editar produto":"Novo produto";$("name").value=p?.name||"";$("qty").value=p?.qty||"";$("category").value=p?.category||$("catFilter").value||"";$("store").value=p?.store||selectedStore||"";$("notes").value=p?.notes||"";$("itemStatus").value=p?.done?"done":p?.optional?"optional":"pending";const tags=p?.tags||(selectedOccasion?[selectedOccasion]:["Habitual"]);$("tagHabitual").checked=tags.includes("Habitual");$("tagNatal").checked=tags.includes("Natal");$("tagAnoNovo").checked=tags.includes("Ano Novo");$("formError").textContent="";$("delete").classList.toggle("hidden",!p);$("editor").showModal();$("name").focus()}
$("add").onclick=()=>openEditor();$("cancel").onclick=()=>$("editor").close();$("delete").onclick=()=>{let p=items.find(p=>p.id===editing);if(p&&confirm("Eliminar "+p.name+" da lista?")){items=items.filter(p=>p.id!==editing);$("editor").close();save()}};
$("form").onsubmit=e=>{e.preventDefault();let name=$("name").value.trim(),cat=$("category").value.trim();if(!name||!cat){$("formError").textContent="Preenche o produto e a categoria.";return}if(items.some(p=>p.id!==editing&&norm(p.name)===norm(name))){$("formError").textContent="Já existe um produto com este nome. Edita o original.";return}let p={id:editing||newId(),name,category:cat,qty:$("qty").value.trim(),store:$("store").value.trim()||"Sem preferência",notes:$("notes").value.trim(),done:$("itemStatus").value==="done",optional:$("itemStatus").value==="optional",tags:[...($("tagHabitual").checked?["Habitual"]:[]),...($("tagNatal").checked?["Natal"]:[]),...($("tagAnoNovo").checked?["Ano Novo"]:[])],price:items.find(x=>x.id===editing)?.price??null,units:defaultUnits($("qty").value)};if(editing)items=items.map(x=>x.id===editing?p:x);else items.push(p);$("editor").close();save()};
$("occasionFilter").addEventListener("change",()=>{selectedOccasion=$("occasionFilter").value;render()});
for(let id of ["catFilter","groupBy"])$(id).addEventListener("change",render);$("search").addEventListener("input",()=>{render();jumpToResults()});$("clearSearch").onclick=()=>{$("search").value="";render();$("search").focus({preventScroll:true});jumpToResults()};$("search").addEventListener("keydown",e=>{if(e.key==="Enter"){$("search").blur();jumpToResults()}});$("undoPurchase").onclick=()=>{if(!latestPurchase)return;const p=items.find(x=>x.id===latestPurchase.id);if(p){p.done=latestPurchase.done;p.optional=latestPurchase.optional;save()}hidePurchaseFeedback()};$("closePurchaseFeedback").onclick=hidePurchaseFeedback;
document.querySelectorAll("[data-status]").forEach(b=>b.onclick=()=>{setStatus(b.dataset.status);render();jumpToResults()});
$("clearFilters").onclick=()=>{$("search").value="";$("catFilter").value="";selectedStore="";selectedOccasion="";$("occasionFilter").value="";setStatus("pending");$("groupBy").value="category";render();jumpToResults()};
$("newCycle").onclick=()=>{if(confirm("Desmarcar os produtos da ocasião selecionada (ou todos, se não houver filtro de ocasião)?")){items.forEach(p=>{if(!selectedOccasion||p.tags.includes(selectedOccasion))p.done=false});save();$("toast").textContent="Nova ronda de compras iniciada."}};
$("export").onclick=()=>{let blob=new Blob([JSON.stringify({version:5,items,tripTotal,storeSettings,receiptId},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=make("a");a.href=url;a.download="lista-compras-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$("toast").textContent="Cópia de segurança preparada."};
$("import").onclick=()=>$("importFile").click();$("importFile").onchange=async e=>{try{let file=e.target.files[0];if(!file)return;let data=JSON.parse(await file.text()),parsed=migrate(data);if(confirm("Substituir a lista atual pelos "+parsed.length+" produtos importados?")){items=parsed;storeSettings=sanitizeStores(data.storeSettings);tripTotal=typeof data.tripTotal==="string"?data.tripTotal:"";receiptId=typeof data.receiptId==="string"?data.receiptId:"";$("tripTotal").value=tripTotal;save();$("toast").textContent="Lista importada."}}catch(err){$("toast").textContent="Não foi possível importar: "+err.message}finally{e.target.value=""}};
$("copy").onclick=async()=>{let pend=items.filter(p=>isPending(p)&&(!selectedOccasion||p.tags.includes(selectedOccasion))&&storeMatches(p,selectedStore)&&(!$("catFilter").value||p.category===$("catFilter").value)&&(!norm($("search").value)||norm([p.name,p.notes,p.category,p.store,...p.tags].join(" ")).includes(norm($("search").value)))).sort((a,b)=>collator.compare(a.store,b.store)||collator.compare(a.name,b.name));let text="Lista de compras\n"+[...new Set(pend.map(p=>p.store))].map(s=>s+"\n"+pend.filter(p=>p.store===s).map(p=>"- "+p.name+(p.qty?" ("+p.qty+")":"")).join("\n")).join("\n\n");try{await navigator.clipboard.writeText(text);$("toast").textContent="Lista de pendentes copiada."}catch(e){const input=make("textarea");input.value=text;document.body.append(input);input.select();let ok=document.execCommand("copy");input.remove();$("toast").textContent=ok?"Lista de pendentes copiada.":"A cópia não foi permitida neste navegador."}};
$("tripTotal").value=tripTotal;$("tripTotal").addEventListener("change",()=>{const v=$("tripTotal").value;if(v===""||(Number.isFinite(Number(v))&&Number(v)>=0)){if(Number(v)!==Number(tripTotal)||v==="")receiptId="";tripTotal=v;save()}});
render();


$("newReceipt").onclick=()=>{if(tripTotal&&!confirm("Limpar o total para iniciar um novo talão? As despesas já registadas ficam guardadas."))return;tripTotal="";receiptId="";$("tripTotal").value="";save();$("tripTotal").focus()};
$("sendReceipt").onclick=()=>{
 const v=$("tripTotal").value;
 if(!v||!Number.isFinite(Number(v))||Number(v)<=0||!$("tripTotal").checkValidity()){$("toast").textContent="Introduz um total de compra válido."; $("tripTotal").focus();return}
 if(Number(v)!==Number(tripTotal))receiptId="";
 tripTotal=v;if(!receiptId)receiptId=newId();save();
 try{sessionStorage.setItem("gestao-talao",JSON.stringify({id:receiptId,amount:Number(v),store:selectedStore==="Sem preferência"?"":selectedStore}));location.href="despesas.html#talao"}catch(e){$("toast").textContent="Não foi possível transferir o talão. Regista-o manualmente nas despesas."}
};
