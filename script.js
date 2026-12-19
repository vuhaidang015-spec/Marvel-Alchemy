const BASE=[
{id:"water",name:"Nước",emoji:"💧",kind:"base",description:"Nguyên tố nước."},
{id:"fire",name:"Lửa",emoji:"🔥",kind:"base",description:"Nguyên tố lửa."},
{id:"air",name:"Không khí",emoji:"💨",kind:"base",description:"Nguyên tố khí."},
{id:"earth",name:"Đất",emoji:"🌍",kind:"base",description:"Nguyên tố đất."},
{id:"human",name:"Con người",emoji:"🧑",kind:"base",description:"Một con người bình thường."},
{id:"technology",name:"Công nghệ",emoji:"⚙️",kind:"base",description:"Khoa học và kỹ thuật."},
{id:"energy",name:"Năng lượng",emoji:"⚡",kind:"base",description:"Nguồn năng lượng."},
{id:"gamma",name:"Bức xạ Gamma",emoji:"☢️",kind:"base",description:"Bức xạ năng lượng cao."},
{id:"spider",name:"Nhện",emoji:"🕷️",kind:"base",description:"Một sinh vật nhỏ bé."},
{id:"magic",name:"Ma thuật",emoji:"✨",kind:"base",description:"Năng lực huyền bí."},
{id:"metal",name:"Kim loại",emoji:"🔩",kind:"base",description:"Vật liệu chế tạo."},
{id:"serum",name:"Huyết thanh",emoji:"🧪",kind:"base",description:"Huyết thanh biến đổi thể chất."}
];
const DEFAULT_ITEMS=[
{id:"ironman",name:"Iron Man",kind:"character",emoji:"",description:"Tony Stark — thiên tài, tỷ phú và người hùng trong bộ giáp công nghệ.",avenger:true,requires:["human","technology"]},
{id:"hulk",name:"Hulk",kind:"character",emoji:"",description:"Bruce Banner — nhà khoa học bị biến đổi bởi bức xạ gamma.",avenger:true,requires:["human","gamma"]},
{id:"spiderman",name:"Spider-Man",kind:"character",emoji:"",description:"Peter Parker — người hùng thân thiện của khu phố.",requires:["human","spider"]},
{id:"captain",name:"Captain America",kind:"character",emoji:"",description:"Steve Rogers — người lính được tăng cường thể chất.",avenger:true,requires:["human","serum"]},
{id:"thor",name:"Thor",kind:"character",emoji:"",description:"Thần Sấm Asgard.",avenger:true,requires:["magic","metal"]},
{id:"blackwidow",name:"Black Widow",kind:"character",emoji:"",description:"Natasha Romanoff — điệp viên và thành viên Avengers.",avenger:true,requires:["assassin","human"]},
{id:"hawkeye",name:"Hawkeye",kind:"character",emoji:"",description:"Clint Barton — xạ thủ và thành viên Avengers.",avenger:true,requires:["human","bow"]},
{id:"avengers",name:"Avengers",kind:"event",emoji:"",description:"Biệt đội siêu anh hùng tập hợp để đối mặt với các mối đe dọa lớn.",requires:["ironman","hulk"]},
{id:"avenger",name:"Avenger",kind:"event",emoji:"🛡️",description:"Danh hiệu / nguyên tố nhóm được trao khi khám phá đủ 6 anh hùng Avengers bất kỳ."},
{id:"ultron",name:"Ultron",kind:"character",emoji:"",description:"Trí tuệ nhân tạo nguy hiểm.",requires:["technology","energy"]},
{id:"vision",name:"Vision",kind:"character",emoji:"",description:"Một sinh thể nhân tạo có ý thức.",avenger:true,requires:["ultron","magic"]},
{id:"tree",name:"Cây",kind:"advanced",emoji:"🌳",description:"Nguyên tố thực vật sinh trưởng từ đất và nước.",requires:["earth","water"]},
{id:"groot",name:"Groot",kind:"character",emoji:"🪵",image:"assets/groot.png",description:"Sinh vật thực vật ngoài hành tinh — I am Groot!",requires:["tree","alien"]}
];
const DEFAULT_RECIPES=[
["earth","air","dust"],
["fire","energy","star"],
["air","energy","space"],
["dust","star","planetary_system"],
["planetary_system","dust","planet"],
["technology","metal","robot"],
["fire","metal","weapon"],
["weapon","human","assassin"],
["assassin","human","blackwidow"],
["human","bow","hawkeye"],
["ironman","hulk","avengers"],
["earth","water","tree"],
["tree","alien","groot"]
];
const STORE="marvelAlchemyV2";
const WORLD_ITEMS=[
  { id: "bow", name: "Cung", emoji: "🏹", kind:"advanced", category: "weapon", description:"Cung tên dùng để bắn xa." },
{id:"dust",name:"Bụi",kind:"advanced",emoji:"🌫️",description:"Những hạt bụi nhỏ trong vũ trụ."},
{id:"star",name:"Ngôi sao",kind:"advanced",emoji:"⭐",description:"Thiên thể phát sáng và tỏa năng lượng."},
{id:"space",name:"Không gian",kind:"advanced",emoji:"🌌",description:"Khoảng không rộng lớn của vũ trụ."},
{id:"planetary_system",name:"Hệ hành tinh",kind:"advanced",emoji:"🪐",description:"Một ngôi sao cùng các thiên thể quay quanh nó."},
{id:"planet",name:"Hành tinh",kind:"advanced",emoji:"🌎",description:"Thiên thể quay quanh một ngôi sao."},
{id:"robot",name:"Robot",kind:"advanced",emoji:"🤖",description:"Máy móc có thể thực hiện nhiệm vụ tự động."},
{id:"weapon",name:"Vũ khí",kind:"advanced",emoji:"⚔️",description:"Vũ khí được chế tạo từ lửa và kim loại."},
{id:"assassin",name:"Sát thủ",kind:"advanced",emoji:"🥷",description:"Một sát thủ được tạo ra từ vũ khí và con người."},
{id:"alien",name:"Alien",kind:"advanced",emoji:"👽",description:"Sinh vật ngoài hành tinh trong đa vũ trụ."}
];
let saved;try{const raw=localStorage.getItem(STORE);if(raw){localStorage.setItem(STORE+"_backup_"+new Date().toISOString().slice(0,10),raw);}saved=JSON.parse(raw||"null")}catch(e){saved=null}
// Seed the game with built-in Marvel/world elements and recipes even when an older save exists.
const seedItems=[...DEFAULT_ITEMS,...WORLD_ITEMS];
// Preserve user-edited character art and custom fields when merging built-in items.
let items=seedItems.map(seed=>{const old=(saved?.items||[]).find(x=>x.id===seed.id);return old?{...seed,...old,image:old.image||seed.image||""}:seed;}).concat((saved?.items||[]).filter(x=>!seedItems.some(seed=>seed.id===x.id)));
items.forEach(item=>{delete item.meta;});
let recipes=[...DEFAULT_RECIPES,...(saved?.recipes||[]).filter(r=>Array.isArray(r)&&r.length===3&&r[2]!=="hawkeye"&&!DEFAULT_RECIPES.some(seed=>[seed[0],seed[1]].sort().join("|")==[r[0],r[1]].sort().join("|")&&seed[2]===r[2]))];
const hawkeyeSeed=items.find(x=>x.id==="hawkeye");if(hawkeyeSeed)hawkeyeSeed.requires=["human","bow"];
let discovered=new Set([...(saved?.discovered||[]),...BASE.map(x=>x.id),"bow","alien"]), customIds=saved?.customIds||[], baseImages=saved?.baseImages||{}, deletedBaseIds=[];
let workspaceItems=[],filter="all",dragId=null,timer,detailZoom=false;
let marvelPoints=Number(saved?.marvelPoints)||0, bannerImages=saved?.bannerImages||{}, activeBanner="normal";
let customTeams=Array.isArray(saved?.customTeams)?saved.customTeams:[];
let avengersMembers=Array.isArray(saved?.avengersMembers)?saved.avengersMembers:["ironman","hulk","captain","blackwidow","hawkeye","thor"];
let gachaPools=saved?.gachaPools||{normal:items.filter(x=>x.kind==="advanced"&&!x.limited).map(x=>x.id),limited:items.filter(x=>x.kind==="advanced"&&x.limited).map(x=>x.id)};
const $=id=>document.getElementById(id), baseElements=()=>BASE.filter(x=>!deletedBaseIds.includes(x.id)).map(x=>({...x,image:baseImages[x.id]||x.image||""})), all=()=>[...baseElements(),...items], get=id=>all().find(x=>x.id===id), key=(a,b)=>[a,b].sort().join("|");
function save(){try{localStorage.setItem(STORE,JSON.stringify({items,recipes,discovered:[...discovered],customIds,baseImages,deletedBaseIds,marvelPoints,bannerImages,gachaPools,customTeams,avengersMembers}));}catch(e){toast("Bộ nhớ trình duyệt đầy. Hãy dùng ảnh nhỏ hơn.");}}
save();
function discoveredAvengerCount(){return all().filter(x=>x.kind==="character"&&(x.avenger===true||avengersMembers.includes(x.id))&&discovered.has(x.id)).length;}
// Tự kiểm tra khi mở game để người chơi đã đủ 6 Avengers từ phiên bản trước vẫn nhận được phần thưởng.
if(discoveredAvengerCount()>=6&&!discovered.has("avenger")){discovered.add("avenger");save();}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");clearTimeout(timer);timer=setTimeout(()=>$("toast").classList.remove("show"),2400)}
function kindLabel(k){return k==="base"?"CƠ BẢN":k==="event"?"SỰ KIỆN":k==="advanced"?"NÂNG CAO":"NHÂN VẬT"}
function media(item,cls=""){return item.image?`<img class="${cls}" src="${item.image}" alt="${esc(item.name)}">`:`<span class="emoji ${cls}">${item.emoji||"✦"}</span>`}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderAvengersDictionary(){
 const allTeams=[{id:'avengers',name:'Avengers',members:avengersMembers,locked:false},...customTeams];
 const list=$("playerTeamsList"); if(!list)return;
 list.innerHTML=allTeams.map(team=>{
  const members=(team.members||[]).map(id=>get(id)).filter(Boolean);
  const found=members.filter(x=>discovered.has(x.id));
  const full=members.length>0&&found.length===members.length;
  return `<section class="player-team-card"><div class="player-team-title"><b>${esc(team.name)}</b><span>${found.length}/${members.length} thành viên</span></div><div class="team-progress"><i style="width:${members.length?found.length/members.length*100:0}%"></i></div><div class="avengers-dictionary-list">${found.map(x=>`<div class="avenger-dict-item">${media(x)}<span>${esc(x.name)}</span></div>`).join('')||'<small class="team-empty">Chưa khám phá thành viên nào.</small>'}</div>${full?'<small class="team-complete">✦ ĐÃ TẬP HỢP ĐỦ ĐỘI</small>':''}</section>`;
 }).join('');
 const status=$("teamAdminStatus");if(status)status.textContent=`Đang quản lý ${customTeams.length} đội tự tạo.`;
 refreshTeamManager();
}
function refreshTeamManager(){
 const chars=all().filter(x=>x.kind==='character');
 const members=$("teamMembers");if(members){const selected=new Set([...members.selectedOptions].map(o=>o.value));members.innerHTML=chars.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');[...members.options].forEach(o=>o.selected=selected.has(o.value));}
 const del=$("deleteTeamTarget");if(del){del.innerHTML=customTeams.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')||'<option value="">Chưa có đội tự tạo</option>';}
 const teamTarget=$("dictionaryTeamTarget");if(teamTarget){const previous=teamTarget.value;teamTarget.innerHTML=[{id:"avengers",name:"Avengers"},...customTeams].map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');if([...teamTarget.options].some(o=>o.value===previous))teamTarget.value=previous;}
 const charTarget=$("dictionaryCharacterTarget");if(charTarget){const previous=charTarget.value;charTarget.innerHTML=chars.map(x=>`<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')||'<option value="">Chưa có nhân vật</option>';if([...charTarget.options].some(o=>o.value===previous))charTarget.value=previous;}
}

function renderInventory(){
 const q=$("searchInput").value.toLocaleLowerCase("vi");
 const list=all().filter(x=>discovered.has(x.id)&&(filter==="all"||(filter==="avengers"?x.avenger===true:x.kind===filter))&&x.name.toLocaleLowerCase("vi").includes(q));
 $("inventory").innerHTML=list.map(x=>`<div class="element" draggable="true" data-id="${x.id}">${media(x)}<span class="name">${esc(x.name)}</span><span class="kind">${kindLabel(x.kind)}</span></div>`).join("")||'<div class="right-empty">Không tìm thấy yếu tố.</div>';
 document.querySelectorAll(".element").forEach(el=>{el.addEventListener("dragstart",e=>{dragId=el.dataset.id;e.dataTransfer.setData("text/plain",dragId)});el.addEventListener("click",()=>addWorkspace(el.dataset.id))});
 $("elementCounter").textContent=discovered.size;$("discoveredCount").textContent=discovered.size;
 $("characterCount").textContent=[...discovered].filter(id=>get(id)?.kind==="character").length;
 renderAvengersDictionary();
 const pct=Math.round(discovered.size/(baseElements().length+items.length)*100);$("progressText").textContent=pct+"%";$("progressBar").style.width=pct+"%";
}
function renderWorkspace(){
 const area=$("workspace");area.querySelectorAll(".workspace-item").forEach(x=>x.remove());$("emptyState").style.display=workspaceItems.length?"none":"block";
 workspaceItems.forEach(entry=>{const item=get(entry.id);if(!item)return;const el=document.createElement("div");el.className="workspace-item";el.dataset.uid=entry.uid;el.style.left=entry.x+"%";el.style.top=entry.y+"%";el.innerHTML=`${media(item)}<div class="name">${esc(item.name)}</div><div class="sub">${kindLabel(item.kind)}</div>`;el.addEventListener("pointerdown",e=>moveItem(e,entry.uid,el));el.addEventListener("click",()=>{if(!el.dataset.moved)details(entry.id)});el.addEventListener("dragover",e=>e.preventDefault());el.addEventListener("drop",e=>{e.preventDefault();tryCombine(e.dataTransfer.getData("text/plain")||dragId,entry.uid)});area.appendChild(el)});
 $("workspaceCount").textContent=workspaceItems.length+" yếu tố trong khu vực";
}
function addWorkspace(id,x,y){if(!discovered.has(id))return;let n=workspaceItems.length;workspaceItems.push({uid:"u"+Date.now()+Math.random(),id,x:x??(15+n%4*20),y:y??(20+Math.floor(n/4)*25)});renderWorkspace()}
function moveItem(e,uid,el){const entry=workspaceItems.find(x=>x.uid===uid),rect=$("workspace").getBoundingClientRect(),sx=e.clientX,sy=e.clientY,ox=entry.x,oy=entry.y;el.setPointerCapture(e.pointerId);const move=ev=>{let dx=(ev.clientX-sx)/rect.width*100,dy=(ev.clientY-sy)/rect.height*100;if(Math.abs(dx)+Math.abs(dy)>1)el.dataset.moved="yes";entry.x=Math.max(1,Math.min(88,ox+dx));entry.y=Math.max(1,Math.min(85,oy+dy));el.style.left=entry.x+"%";el.style.top=entry.y+"%"};const up=ev=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerup",up);if(el.dataset.moved==="yes"){const target=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(".workspace-item");if(target&&target.dataset.uid!==uid)tryCombine(entry.id,target.dataset.uid);setTimeout(()=>el.dataset.moved="",80)}};el.addEventListener("pointermove",move);el.addEventListener("pointerup",up)}
function tryCombine(sourceId,targetUid){const target=workspaceItems.find(x=>x.uid===targetUid);if(!target||target.id===sourceId)return;const recipe=recipes.find(r=>key(r[0],r[1])===key(sourceId,target.id));if(!recipe){toast("Chưa có công thức cho kết hợp này.");return}const result=get(recipe[2]);if(!result){toast("Công thức bị lỗi: không tìm thấy kết quả.");return}if(discovered.has(result.id)){toast(result.name+" đã được khám phá rồi!");return}discovered.add(result.id);marvelPoints+=100;const avengerCount=discoveredAvengerCount();const unlockAvenger=avengerCount>=6&&!discovered.has("avenger");if(unlockAvenger)discovered.add("avenger");const avengersCore=['ironman','hulk','captain','blackwidow','hawkeye','thor'];const wasAvengersFull=avengersCore.every(id=>discovered.has(id));const isAvengersFull=avengersCore.every(id=>discovered.has(id));const source=workspaceItems.find(x=>x.id===sourceId);workspaceItems=workspaceItems.filter(x=>x.uid!==targetUid);if(source)source.id=result.id;else addWorkspace(result.id,48,42);save();renderInventory();renderWorkspace();renderGacha();recent(result);renderAvengersDictionary();toast(unlockAvenger?"🎉 MỞ KHÓA AVENGER! Bạn đã khám phá đủ 6 anh hùng Avengers bất kỳ!":(!wasAvengersFull&&isAvengersFull?"🎉 FULL ĐỘI AVENGERS! Đã tập hợp đủ 6 thành viên!":"✦ Đã mở khóa: "+result.name+" • +100 điểm Marvel"));if(unlockAvenger){renderInventory();recent(get("avenger"));details("avenger")}else if(result.kind==="event")details(result.id)}
function recent(item){const list=$("recentList");list.querySelector(".right-empty")?.remove();const row=document.createElement("div");row.className="recent-item";row.innerHTML=`${item.image?`<img src="${item.image}">`:`<span class="recent-icon">${item.emoji||"✦"}</span>`}<div><b>${esc(item.name)}</b><small>${kindLabel(item.kind)} • VỪA MỞ KHÓA</small></div>`;list.prepend(row)}
function details(id){const x=get(id);detailZoom=false;$("detailArt").classList.remove("zoomed");$("zoomImageBtn").textContent="Phóng to ảnh";$("detailType").textContent=kindLabel(x.kind)+(x.limited?" • LIMITED":"");$("detailName").textContent=x.name;$("detailDescription").textContent=x.description||"Nhân vật Marvel.";$("detailArt").innerHTML=x.image?`<img src="${x.image}" alt="${esc(x.name)}">`:`<span style="font-size:48px">${x.emoji||"✦"}</span>`;$("detailModal").classList.remove("hidden")}
function fillRecipeSelects(){
 const basics=all().filter(x=>x.kind==="base"); const opts=basics.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join(""); ["advancedIngredientA","advancedIngredientB"].forEach(id=>{if($(id))$(id).innerHTML=opts});
 const options=all().map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("");
 ["ingredientA","ingredientB","editIngredientA","editIngredientB"].forEach(id=>$(id).innerHTML=options);
 const results=items.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("");
 ["recipeResult","editRecipeResult"].forEach(id=>$(id).innerHTML=results||'<option value="">Hãy thêm nhân vật trước</option>');
 $("baseImageTarget").innerHTML=baseElements().map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("");
 const deletableBases=[...baseElements(),...items.filter(x=>x.kind==="base")];
 $("deleteBaseElementTarget").innerHTML=deletableBases.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")||'<option value="">Không còn nguyên tố cơ bản</option>';
 const deletableCharacters=items.filter(x=>x.kind==="character"||x.kind==="event");
 $("deleteCharacterTarget").innerHTML=deletableCharacters.map(x=>`<option value="${x.id}">${esc(x.name)} (${kindLabel(x.kind)})</option>`).join("")||'<option value="">Không còn nhân vật / sự kiện</option>';
 const deletableAdvanced=items.filter(x=>x.kind==="advanced");
 $("deleteAdvancedElementTarget").innerHTML=deletableAdvanced.map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join("")||'<option value="">Không còn nguyên tố nâng cao</option>';
 $("editImageTarget").innerHTML=all().map(x=>`<option value="${x.id}">${esc(x.name)} (${kindLabel(x.kind)})</option>`).join("");
 refreshRecipeEditor();
}
function refreshRecipeEditor(){
 const sel=$("editRecipeTarget"); if(!sel)return;
 sel.innerHTML=recipes.map((r,i)=>`<option value="${i}">${esc(get(r[0])?.name||r[0])} + ${esc(get(r[1])?.name||r[1])} → ${esc(get(r[2])?.name||r[2])}</option>`).join("")||'<option value="">Chưa có công thức</option>';
 loadRecipeEditor();
}
function loadRecipeEditor(){
 const i=Number($("editRecipeTarget").value),r=recipes[i]; if(!r)return;
 $("editIngredientA").value=r[0];$("editIngredientB").value=r[1];$("editRecipeResult").value=r[2];
}
function readOptimizedImage(file,done){
 if(!file || !file.type.startsWith("image/")){toast("Hãy chọn một tệp ảnh hợp lệ.");return}
 const reader=new FileReader(); reader.onerror=()=>toast("Không đọc được ảnh. Hãy thử tệp khác.");
 reader.onload=()=>{const img=new Image();img.onerror=()=>toast("Ảnh không hợp lệ hoặc định dạng không được hỗ trợ.");
 img.onload=()=>{const max=640,scale=Math.min(1,max/Math.max(img.width,img.height));const canvas=document.createElement("canvas");
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);const hasAlpha=file.type==="image/png"||file.type==="image/webp";done(hasAlpha?canvas.toDataURL("image/png"):canvas.toDataURL("image/jpeg",0.78));};
 img.src=reader.result;}; reader.readAsDataURL(file);
}
function slug(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
$("characterForm").addEventListener("submit",e=>{e.preventDefault();const name=$("newName").value.trim(),id=slug(name);if(!name)return;if(get(id)){toast("Tên/ID này đã tồn tại. Hãy chọn tên khác.");return}const file=$("newImage").files[0];const add=image=>{const item={id,name,kind:$("newKind").value,description:$("newDescription").value.trim(),image:image||"",emoji:"",limited:$("newLimited").checked,avenger:$("newAvenger").checked};items.push(item);customIds.push(id);gachaPools.limited=[...new Set([...(gachaPools.limited||[]),id])];save();fillRecipeSelects();renderInventory();e.target.reset();toast("Đã thêm "+name+". Giờ hãy tạo công thức để mở khóa.")};if(file){readOptimizedImage(file,add)}else add("")});
$("baseElementForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("baseElementName").value.trim(),id=slug(name),file=$("baseElementImage").files[0];
 if(!name){toast("Nhập tên nguyên tố trước.");return}
 if(get(id)){toast("Nguyên tố này đã tồn tại.");return}
 const add=image=>{
  const item={id,name,kind:"base",description:$("baseElementDescription").value.trim()||"Nguyên tố do bạn tự tạo.",image:image||"",emoji:$("baseElementEmoji").value.trim()||""};
  items.push(item);customIds.push(id);discovered.add(id);save();fillRecipeSelects();renderInventory();renderWorkspace();e.target.reset();
  toast("Đã thêm nguyên tố cơ bản: "+name);
 };
 if(file)readOptimizedImage(file,add);else add("");
});
$("advancedElementForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=$("advancedElementName").value.trim(),id=slug(name),file=$("advancedElementImage").files[0],a=$("advancedIngredientA").value,b=$("advancedIngredientB").value;
 if(!name){toast("Nhập tên nguyên tố trước.");return}
 if(get(id)){toast("Nguyên tố này đã tồn tại. Hãy chọn tên khác.");return}
 const add=image=>{
  const item={id,name,kind:"advanced",description:$("advancedElementDescription").value.trim()||"Nguyên tố nâng cao do bạn tự tạo.",image:image||"",emoji:$("advancedElementEmoji").value.trim()||"✦"};
  items.push(item);customIds.push(id);discovered.add(id);save();fillRecipeSelects();renderInventory();renderWorkspace();e.target.reset();
  toast("Đã thêm nguyên tố nâng cao: "+name);
 };
 if(file)readOptimizedImage(file,add);else add("");
});
$("deleteAdvancedElementForm").addEventListener("submit",e=>{
 e.preventDefault();
 const id=$("deleteAdvancedElementTarget").value,item=items.find(x=>x.id===id&&x.kind==="advanced");
 if(!item){toast("Hãy chọn một nguyên tố nâng cao.");return}
 if(!confirm("Xóa nguyên tố nâng cao "+item.name+"? Các công thức sử dụng nó cũng sẽ bị xóa."))return;
 items=items.filter(x=>x.id!==id);customIds=customIds.filter(x=>x!==id);discovered.delete(id);
 recipes=recipes.filter(r=>!r.includes(id));workspaceItems=workspaceItems.filter(w=>w.id!==id);
 save();fillRecipeSelects();renderInventory();renderWorkspace();toast("Đã xóa nguyên tố nâng cao: "+item.name);
});

$("deleteBaseElementForm").addEventListener("submit",e=>{
 e.preventDefault();
 const id=$("deleteBaseElementTarget").value;
 const base=baseElements().find(x=>x.id===id)||items.find(x=>x.id===id&&x.kind==="base");
 if(!base){toast("Hãy chọn một nguyên tố cơ bản.");return}
 if(!confirm("Xóa nguyên tố "+base.name+"? Các công thức sử dụng nó cũng sẽ bị xóa."))return;
 if(BASE.some(x=>x.id===id)){deletedBaseIds.push(id);delete baseImages[id]}
 else{items=items.filter(x=>x.id!==id);customIds=customIds.filter(x=>x!==id)}
 discovered.delete(id);
 recipes=recipes.filter(r=>!r.includes(id));
 workspaceItems=workspaceItems.filter(w=>w.id!==id);
 save();
fillRecipeSelects();renderInventory();renderWorkspace();
 toast("Đã xóa nguyên tố cơ bản: "+base.name);
});
$("deleteCharacterForm").addEventListener("submit",e=>{e.preventDefault();const id=$("deleteCharacterTarget").value,item=get(id);if(!item||!(item.kind==="character"||item.kind==="event")){toast("Hãy chọn nhân vật hoặc sự kiện hợp lệ.");return}if(!confirm("Xóa "+item.name+" khỏi kho và xóa các công thức liên quan?"))return;items=items.filter(x=>x.id!==id);customIds=customIds.filter(x=>x!==id);discovered.delete(id);recipes=recipes.filter(r=>!r.includes(id));workspaceItems=workspaceItems.filter(w=>w.id!==id);save();fillRecipeSelects();renderInventory();renderWorkspace();toast("Đã xóa "+item.name)});
$("baseImageForm").addEventListener("submit",e=>{e.preventDefault();const id=$("baseImageTarget").value,file=$("baseImageFile").files[0];if(!file){toast("Hãy chọn ảnh trước.");return}readOptimizedImage(file,data=>{baseImages[id]=data;save();renderInventory();renderWorkspace();$("baseImageFile").value="";toast("Đã cập nhật ảnh "+get(id).name)})});
$("editImageForm").addEventListener("submit",e=>{e.preventDefault();const id=$("editImageTarget").value,file=$("editImageFile").files[0];if(!file){toast("Hãy chọn ảnh mới.");return}readOptimizedImage(file,data=>{const base=BASE.find(x=>x.id===id&&!deletedBaseIds.includes(x.id));if(base)baseImages[id]=data;else{const item=items.find(x=>x.id===id);if(item)item.image=data}save();renderInventory();renderWorkspace();$("editImageFile").value="";toast("Đã sửa ảnh: "+get(id).name)})});
$("removeImageBtn").onclick=()=>{const id=$("editImageTarget").value,base=BASE.find(x=>x.id===id&&!deletedBaseIds.includes(x.id));if(base)delete baseImages[id];else{const item=items.find(x=>x.id===id);if(item)item.image=""}save();renderInventory();renderWorkspace();toast("Đã xóa ảnh riêng của "+get(id).name)};
$("recipeForm").addEventListener("submit",e=>{e.preventDefault();const a=$("ingredientA").value,b=$("ingredientB").value,result=$("recipeResult").value;if(!a||!b||!result||a===b||result===a||result===b){toast("Hãy chọn hai nguyên tố khác nhau và một kết quả khác.");return}if(recipes.some(r=>key(r[0],r[1])===key(a,b))){toast("Cặp nguyên tố này đã có công thức.");return}recipes.push([a,b,result]);const item=get(result);item.requires=[a,b];save();toast("Đã lưu công thức: "+get(a).name+" + "+get(b).name+" → "+item.name)});
$("editRecipeTarget").addEventListener("change",loadRecipeEditor);
$("editRecipeForm").addEventListener("submit",e=>{e.preventDefault();const i=Number($("editRecipeTarget").value),a=$("editIngredientA").value,b=$("editIngredientB").value,result=$("editRecipeResult").value;if(!recipes[i]){toast("Chưa chọn công thức.");return}if(!a||!b||!result||a===b||result===a||result===b){toast("Hãy chọn ba yếu tố hợp lệ.");return}if(recipes.some((r,j)=>j!==i&&key(r[0],r[1])===key(a,b))){toast("Cặp nguyên tố này đã có công thức khác.");return}recipes[i]=[a,b,result];const item=get(result);if(item)item.requires=[a,b];save();refreshRecipeEditor();toast("Đã cập nhật công thức.")});
$("deleteRecipeBtn").onclick=()=>{const i=Number($("editRecipeTarget").value);if(!recipes[i]){toast("Chưa chọn công thức.");return}if(!confirm("Xóa công thức này?"))return;recipes.splice(i,1);save();refreshRecipeEditor();toast("Đã xóa công thức.")};

$("teamForm").addEventListener("submit",e=>{e.preventDefault();const name=$("teamName").value.trim(),members=[...$("teamMembers").selectedOptions].map(o=>o.value);if(!name){toast("Hãy nhập tên đội.");return}if(!members.length){toast("Hãy chọn ít nhất một nhân vật cho đội.");return}if(customTeams.some(t=>t.name.toLocaleLowerCase("vi")===name.toLocaleLowerCase("vi"))||name.toLocaleLowerCase("vi")==="avengers"){toast("Tên đội này đã tồn tại.");return}customTeams.push({id:"team_"+slug(name)+"_"+Date.now(),name,members});save();e.target.reset();renderAvengersDictionary();toast("Đã tạo đội "+name+"!")});
$("deleteTeamBtn").onclick=()=>{const id=$("deleteTeamTarget").value;if(!id){toast("Chưa có đội để xóa.");return}const team=customTeams.find(t=>t.id===id);if(!team)return;if(!confirm("Xóa đội "+team.name+"?"))return;customTeams=customTeams.filter(t=>t.id!==id);save();renderAvengersDictionary();toast("Đã xóa đội "+team.name)};
$("dictionaryAddForm").addEventListener("submit",e=>{e.preventDefault();const teamId=$("dictionaryTeamTarget").value,charId=$("dictionaryCharacterTarget").value,char=get(charId);if(!char||char.kind!=="character"){toast("Hãy chọn một nhân vật hợp lệ.");return}const team=teamId==="avengers"?{name:"Avengers",members:avengersMembers}:customTeams.find(t=>t.id===teamId);if(!team){toast("Hãy chọn đội hợp lệ.");return}if(team.members.includes(charId)){toast(char.name+" đã có trong đội "+team.name+".");return}team.members.push(charId);discovered.add(charId);save();renderInventory();renderAvengersDictionary();toast("Đã thêm "+char.name+" vào từ điển "+team.name+"!")});

$("workspace").addEventListener("dragover",e=>e.preventDefault());$("workspace").addEventListener("drop",e=>{e.preventDefault();const id=e.dataTransfer.getData("text/plain")||dragId;if(!id)return;const r=$("workspace").getBoundingClientRect();addWorkspace(id,Math.max(1,Math.min(88,(e.clientX-r.left)/r.width*100)),Math.max(1,Math.min(85,(e.clientY-r.top)/r.height*100)))});
$("searchInput").addEventListener("input",renderInventory);document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");filter=b.dataset.filter;renderInventory()}));
$("clearBtn").onclick=()=>{workspaceItems=[];renderWorkspace()};$("hintBtn").onclick=()=>{const r=recipes.find(x=>discovered.has(x[0])&&discovered.has(x[1])&&!discovered.has(x[2]));toast(r?"Gợi ý: "+get(r[0]).name+" + "+get(r[1]).name:"Chưa có công thức mới để gợi ý.")};
$("resetBtn").onclick=()=>{if(!confirm("Chỉ đặt lại nhân vật đã khám phá? Công thức và nhân vật bạn tự thêm vẫn được giữ."))return;discovered=new Set(baseElements().map(x=>x.id));workspaceItems=[];$("recentList").innerHTML='<div class="right-empty">Những khám phá mới sẽ xuất hiện tại đây.</div>';save();renderInventory();renderWorkspace();toast("Đã đặt lại tiến trình khám phá.")};
$("zoomImageBtn").onclick=()=>{detailZoom=!detailZoom;$("detailArt").classList.toggle("zoomed",detailZoom);$("zoomImageBtn").textContent=detailZoom?"Thu nhỏ ảnh":"Phóng to ảnh"};
$("closeModal").onclick=()=>$("detailModal").classList.add("hidden");$("detailModal").onclick=e=>{if(e.target.dataset.close)$("detailModal").classList.add("hidden")};
$("exportBtn").onclick=()=>{const data={items,recipes,discovered:[...discovered],customIds,baseImages,marvelPoints,bannerImages,gachaPools,customTeams,avengersMembers};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="marvel-alchemy-backup.json";a.click();URL.revokeObjectURL(a.href)};
$("importFile").onchange=e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{try{const d=JSON.parse(reader.result);if(!Array.isArray(d.items)||!Array.isArray(d.recipes))throw Error();const imported=d.items;items=[...DEFAULT_ITEMS,...WORLD_ITEMS].map(seed=>{const old=imported.find(x=>x.id===seed.id);return old?{...seed,...old,image:old.image||seed.image||""}:seed}).concat(imported.filter(x=>![...DEFAULT_ITEMS,...WORLD_ITEMS].some(seed=>seed.id===x.id)));recipes=[...DEFAULT_RECIPES,...d.recipes.filter(r=>Array.isArray(r)&&r.length===3&&r[2]!=="hawkeye"&&!DEFAULT_RECIPES.some(seed=>key(seed[0],seed[1])===key(r[0],r[1])))];discovered=new Set([...(d.discovered||[]),...BASE.map(x=>x.id),"bow","alien"]);customIds=d.customIds||[];baseImages=d.baseImages||{};deletedBaseIds=[];marvelPoints=Number(d.marvelPoints)||0;bannerImages=d.bannerImages||{};gachaPools=d.gachaPools||{normal:items.filter(x=>x.kind==="advanced"&&!x.limited).map(x=>x.id),limited:items.filter(x=>x.kind==="advanced"&&x.limited).map(x=>x.id)};customTeams=Array.isArray(d.customTeams)?d.customTeams:[];avengersMembers=Array.isArray(d.avengersMembers)?d.avengersMembers:["ironman","hulk","captain","blackwidow","hawkeye","thor"];save();fillRecipeSelects();renderInventory();renderWorkspace();renderGacha();toast("Đã nhập dữ liệu sao lưu và khôi phục nguyên tố mặc định.")}catch(err){console.error(err);toast("File sao lưu không hợp lệ.")}};reader.readAsText(f)};
fillRecipeSelects();renderInventory();renderWorkspace();

// Gacha: normal and limited banners
function gachaUnlockStatus(){
 const characterCount=[...discovered].filter(id=>get(id)?.kind==='character').length;
 const coreAvengers=['ironman','hulk','captain','blackwidow','hawkeye','thor'];
 // Đội Avengers được tính khi đã khám phá đủ 6 thành viên cốt lõi.
 // Không bắt buộc phải chế tạo thêm nguyên tố sự kiện "Avengers".
 const avengersDone=coreAvengers.every(id=>discovered.has(id));
 return {unlocked:avengersDone&&characterCount>=15,characterCount,avengersDone};
}
function renderGacha(){
 if(!$('marvelPoints'))return;
 $('marvelPoints').textContent=marvelPoints.toLocaleString('vi-VN');
 const gate=gachaUnlockStatus();
 const lock=$('gachaLock');
 if(lock){
   lock.classList.toggle('unlocked',gate.unlocked);
   lock.innerHTML=gate.unlocked
    ? '<b>✦ ĐÃ MỞ KHÓA GACHA</b><span>Mày đã hoàn thành nhiệm vụ Avengers và sở hữu đủ 15 nhân vật.</span>'
    : `<b>🔒 GACHA ĐANG BỊ KHÓA</b><span>${gate.avengersDone?'✓':'○'} Chế tạo đội Avengers</span><span>${gate.characterCount>=15?'✓':'○'} Sở hữu đủ 15 nhân vật (${Math.min(gate.characterCount,15)}/15)</span><small>Hoàn thành cả hai điều kiện để mở Banner thường và Limited.</small>`;
 }
 document.querySelectorAll('.banner-tab').forEach(btn=>btn.disabled=!gate.unlocked);
 const limited=activeBanner==='limited';
 $('bannerTag').textContent=limited?'LIMITED • TIME-LIMITED SUMMON':'PERMANENT SUMMON';
 $('bannerTitle').textContent=limited?'Limited Elements':'Marvel Collection';
 $('bannerSubtitle').textContent=limited?'Gacha các nguyên tố Limited do bạn tự thêm.':'Gacha các nguyên tố chưa khám phá trong bộ sưu tập thường.';
 $('bannerStage').classList.toggle('is-limited',limited);
 const art=bannerImages[activeBanner];$('bannerArtwork').hidden=!art;$('bannerArtwork').src=art||'';$('bannerPlaceholder').style.display=art?'none':'grid';
 const pool=all().filter(x=>(gachaPools[activeBanner]||[]).includes(x.id));
 renderGachaPoolManager();
 $('gachaHint').textContent=pool.length?`Còn ${pool.length} nguyên tố có thể nhận trong banner này.`:'Banner hiện chưa có nguyên tố mới để nhận.';
 $('pullTenBtn').disabled=!gate.unlocked||marvelPoints<1000||pool.length===0;
 $('pullTenBtn').title=!gate.unlocked?'Cần chế tạo Avengers và có đủ 15 nhân vật':marvelPoints<1000?'Cần 1.000 điểm Marvel':pool.length===0?'Hãy thêm nguyên tố hoặc đổi banner':'';
}
document.querySelectorAll('.banner-tab').forEach(btn=>btn.addEventListener('click',()=>{if(!gachaUnlockStatus().unlocked){toast('Hãy hoàn thành nhiệm vụ Avengers và đủ 15 nhân vật trước.');return}document.querySelectorAll('.banner-tab').forEach(x=>x.classList.remove('active'));btn.classList.add('active');activeBanner=btn.dataset.banner;renderGacha()}));
const gachaPanel=$('gachaPanel'),gachaCollapsed=localStorage.getItem('marvelGachaCollapsed')==='1';
if(gachaCollapsed){gachaPanel.classList.add('collapsed');$('gachaContent').hidden=true;$('toggleGachaPanel').textContent='Hiện khu vực Gacha +';$('toggleGachaPanel').setAttribute('aria-expanded','false')}
$('toggleGachaPanel').addEventListener('click',()=>{const collapsed=gachaPanel.classList.toggle('collapsed');$('gachaContent').hidden=collapsed;$('toggleGachaPanel').textContent=collapsed?'Hiện khu vực Gacha +':'Ẩn khu vực Gacha −';$('toggleGachaPanel').setAttribute('aria-expanded',String(!collapsed));localStorage.setItem('marvelGachaCollapsed',collapsed?'1':'0')});
const dictionaryPanel=$('playerDictionary'),dictionaryContent=$('dictionaryContent'),toggleDictionaryBtn=$('toggleDictionaryPanel');
if(dictionaryPanel&&dictionaryContent&&toggleDictionaryBtn){
 const setDictionaryCollapsed=collapsed=>{
  dictionaryPanel.classList.toggle('collapsed',collapsed);
  dictionaryContent.hidden=collapsed;
  toggleDictionaryBtn.textContent=collapsed?'Hiện từ điển +':'Ẩn từ điển −';
  toggleDictionaryBtn.setAttribute('aria-expanded',String(!collapsed));
 };
 setDictionaryCollapsed(localStorage.getItem('marvelDictionaryCollapsed')==='1');
 toggleDictionaryBtn.addEventListener('click',()=>{
  const collapsed=!dictionaryPanel.classList.contains('collapsed');
  setDictionaryCollapsed(collapsed);
  localStorage.setItem('marvelDictionaryCollapsed',collapsed?'1':'0');
 });
}
$('pullTenBtn').addEventListener('click',()=>{
 if(!gachaUnlockStatus().unlocked){toast('Gacha bị khóa: hãy chế tạo Avengers và khám phá đủ 15 nhân vật.');renderGacha();return}
 const pool=all().filter(x=>(gachaPools[activeBanner]||[]).includes(x.id));
 if(marvelPoints<1000){toast('Bạn cần 1.000 điểm Marvel để gacha 10 lần.');return}
 if(!pool.length){toast('Banner này chưa có nguyên tố mới.');return}
 marvelPoints-=1000;const picks=[];
 for(let i=0;i<10;i++){picks.push(pool[Math.floor(Math.random()*pool.length)]);}
 picks.forEach(item=>{const isNew=!discovered.has(item.id);discovered.add(item.id);if(isNew)recent(item)});save();renderInventory();renderGacha();
 $('gachaResults').innerHTML=picks.map((item,i)=>`<div class="gacha-card reveal" style="--delay:${i*90}ms">${media(item)}<b>${esc(item.name)}</b><small>${activeBanner==='limited'?'LIMITED':'NORMAL'}</small></div>`).join('')+`<div class="gacha-summary">Đã nhận ${picks.length}/10 nguyên tố mới!</div>`;
 $('bannerStage').classList.remove('summoning');void $('bannerStage').offsetWidth;$('bannerStage').classList.add('summoning');toast(`Gacha thành công: nhận ${picks.length} nguyên tố mới!`);
});
function renderGachaPoolManager(){
 const select=$('gachaPoolElements');if(!select)return;
 const chosen=new Set(gachaPools[$('gachaPoolTarget')?.value||'normal']||[]);
 select.innerHTML=all().map(x=>`<option value="${esc(x.id)}">${esc(x.name)}${x.kind==='base'?' • Cơ bản':x.limited?' • Limited':' • '+kindLabel(x.kind)}</option>`).join('');
 [...select.options].forEach(o=>o.selected=chosen.has(o.value));
 const target=$('gachaPoolTarget')?.value||'normal';
 $('gachaPoolCurrent').textContent=`Đang có ${chosen.size} nguyên tố trong banner ${target==='limited'?'Limited':'thường'}.`;
}
$('gachaPoolTarget').addEventListener('change',renderGachaPoolManager);
$('gachaPoolForm').addEventListener('submit',e=>{e.preventDefault();const target=$('gachaPoolTarget').value,selected=[...$('gachaPoolElements').selectedOptions].map(o=>o.value);if(!selected.length){toast('Hãy chọn ít nhất một nguyên tố.');return}gachaPools[target]=[...new Set([...(gachaPools[target]||[]),...selected])];save();renderGacha();toast(`Đã thêm ${selected.length} nguyên tố vào banner ${target==='limited'?'Limited':'thường'}!`)});
renderGachaPoolManager();
$('limitedElementForm').addEventListener('submit',e=>{e.preventDefault();const name=$('limitedElementName').value.trim(),id=slug(name),file=$('limitedElementImage').files[0];if(!name)return;if(get(id)){toast('Nguyên tố này đã tồn tại.');return}const add=image=>{const item={id,name,kind:'advanced',description:$('limitedElementDescription').value.trim()||'Nguyên tố Limited do bạn tự thêm.',image:image||'',emoji:$('limitedElementEmoji').value.trim()||'✦',limited:true};items.push(item);customIds.push(id);gachaPools.limited=[...new Set([...(gachaPools.limited||[]),id])];save();fillRecipeSelects();renderGacha();e.target.reset();toast('Đã thêm '+name+' vào pool Limited!')};if(file)readOptimizedImage(file,add);else add('')});
$('bannerImageForm').addEventListener('submit',e=>{e.preventDefault();const file=$('bannerImageFile').files[0],which=$('bannerImageTarget').value;if(!file){toast('Hãy chọn ảnh banner trước.');return}readOptimizedImage(file,data=>{bannerImages[which]=data;save();renderGacha();$('bannerImageFile').value='';toast('Đã cập nhật ảnh banner.')})});
renderGacha();
