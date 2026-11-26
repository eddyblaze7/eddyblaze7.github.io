/* Renders the page from SITE_DATA and wires up the schematic, register, dialog and contact form. */
{
const {P,R,S,TOOLS}=window.SITE_DATA;
const CFG=window.SITE_CONFIG||{};
const CONTACT_EMAIL=(CFG.email||"").trim();
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId=id=>P.find(p=>p.id===id);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),2200)};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* project dialog */
const dlg=$("#dlg");
function openP(id){
  const p=byId(id);if(!p)return;
  $("#dbody").innerHTML=`<button class="btn x" type="button" id="dclose" aria-label="Close">Close</button>
  <h3 id="d-title">${esc(p.name)}</h3><p class="meta">${esc(p.sub)}, ${esc(p.field)}</p>
  <p>${esc(p.does)}</p><h4>Built so far</h4><ul>${p.built.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>
  <h4>Status</h4><p><span class="dot ${p.lv}"></span>${esc(p.st)}</p><h4>Next</h4><p>${esc(p.next)}</p>
  <h4>Stack</h4><ul class="stackl">${p.stack.map(s=>`<li>${esc(s)}</li>`).join("")}</ul>
  <div class="acts"><a class="btn pri" href="#contact" id="dask">Ask about something like this</a></div>`;
  $("#dclose").onclick=()=>dlg.close();
  $("#dask").onclick=()=>{dlg.close();const k=S.find(s=>s.p===id);if(k)$("#c-kind").value=k.t};
  if(dlg.showModal)dlg.showModal();else dlg.setAttribute("open","");
}
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

/* register */
const fields=["All",...new Set(P.map(p=>p.field))];
let flt=store.get("ea-filter");if(!fields.includes(flt))flt="All";
function renderRows(){
  $("#filters").innerHTML=fields.map(f=>`<button class="chip" type="button" data-f="${esc(f)}" aria-pressed="${f===flt}">${esc(f)}<small>${f==="All"?P.length:P.filter(p=>p.field===f).length}</small></button>`).join("");
  const list=P.filter(p=>flt==="All"||p.field===flt);
  $("#rows").innerHTML=list.map(p=>`<tr data-id="${p.id}" tabindex="0"><td class="p"><b>${esc(p.name)}</b><span>${esc(p.sub)}</span></td><td class="f" data-l="Field">${esc(p.field)}</td><td>${esc(p.does)}</td><td class="st" data-l="Status"><span class="dot ${p.lv}"></span>${esc(p.st)}</td></tr>`).join("");
  $("#empty").hidden=list.length>0;
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;flt=b.dataset.f;store.set("ea-filter",flt);renderRows()});
$("#rows").addEventListener("click",e=>{const r=e.target.closest("tr[data-id]");if(r)openP(r.dataset.id)});
$("#rows").addEventListener("keydown",e=>{const r=e.target.closest("tr[data-id]");if(r&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openP(r.dataset.id)}});
renderRows();

/* services, tools, form options */
$("#svc").innerHTML=S.map(s=>`<article><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><ul>${s.l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><span class="proof">Running example: <button type="button" data-open="${s.p}">${esc(byId(s.p).name)}</button></span></article>`).join("");
$("#svc").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openP(b.dataset.open)});
$("#tools").innerHTML=TOOLS.map(t=>`<li>${esc(t)}</li>`).join("");
$("#c-kind").innerHTML=[...S.map(s=>s.t),"Training or curriculum","Something else"].map(t=>`<option>${esc(t)}</option>`).join("");

/* schematic */
const svg=$("#sch"),fig=$("#fig");
let act=0,pinned=false;
function drawSch(){
  const W=fig.clientWidth,H=fig.clientHeight;if(!W||!H)return;
  const nar=W<620,bw=nar?30:Math.min(230,W*.24),bx=(W-bw)/2,top=34,rh=(H-top-22)/R.length,side=bx-16;
  const short=side<190;
  let h=`<rect x="${bx+8}" y="${top-14}" width="${bw}" height="${H-top}" fill="var(--rule)" opacity=".5"/>`;
  h+=`<rect x="${bx}" y="${top-22}" width="${bw}" height="${H-top}" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`;
  h+=`<rect x="${bx}" y="${top-22}" width="${bw}" height="10" fill="var(--ink)"/>`;
  for(let k=0;k<6&&!nar;k++)h+=`<line x1="${bx+bw-14-k*7}" y1="${H-26}" x2="${bx+bw-14-k*7}" y2="${H-40}" stroke="var(--soft)" stroke-width="2"/>`;
  if(nar)h+=`<text x="${bx+bw/2}" y="${H/2}" transform="rotate(-90 ${bx+bw/2} ${H/2})" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" stroke="var(--bg)">Your machine</text>`;
  else h+=`<text x="${bx+12}" y="${top+6}" font-size="13" font-weight="700" fill="var(--ink)" stroke="var(--bg)">Runs on your machine</text>`;
  R.forEach((r,i)=>{
    const y=top+rh*(i+.6),on=i===act,c=on?"var(--brick)":"var(--ink)",op=on?1:.38,sw=on?3:1.5;
    h+=`<g class="rt" data-i="${i}" style="cursor:pointer"><rect x="0" y="${y-rh/2}" width="${W}" height="${rh}" fill="transparent"/>`;
    h+=`<line x1="6" y1="${y}" x2="${bx}" y2="${y}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/><circle cx="6" cy="${y}" r="5" fill="${c}" opacity="${op}"/>`;
    h+=`<line x1="${bx+bw}" y1="${y}" x2="${W-12}" y2="${y}" stroke="${c}" stroke-width="${sw}" opacity="${op}"/><path d="M${W-14},${y-6} L${W-4},${y} L${W-14},${y+6}Z" fill="${c}" opacity="${op}"/>`;
    h+=`<text x="2" y="${y-10}" font-size="14" font-weight="${on?700:500}" fill="var(--ink)">${esc(short?r.si:r.i)}</text>`;
    h+=`<text x="${W-4}" y="${y-10}" text-anchor="end" font-size="14" font-weight="${on?700:500}" fill="var(--ink)">${esc(short?r.so:r.o)}</text>`;
    if(!nar)h+=`<text x="${bx+bw/2}" y="${y+5}" text-anchor="middle" font-size="13" fill="${on?"var(--brick)":"var(--soft)"}" font-weight="${on?700:400}" stroke="var(--bg)">${esc(r.e.length*7>bw-16?r.e.split(",")[0]:r.e)}</text>`;
    h+=`</g>`;
    if(on&&!reduce)h+=`<circle r="7" fill="var(--brick)" stroke="var(--panel)" stroke-width="3"><animateMotion dur="2.8s" repeatCount="indefinite" path="M6,${y} H${W-12}"/></circle>`;
  });
  svg.innerHTML=h;
}
function setAct(i,pin){
  act=i;if(pin)pinned=true;drawSch();
  const r=R[i],p=byId(r.p);
  $("#routes").innerHTML=R.map((x,k)=>`<button class="chip" type="button" data-r="${k}" aria-pressed="${k===act}">${esc(x.si)}</button>`).join("");
  $("#cap").innerHTML=`${esc(r.i)} become ${esc(r.o.toLowerCase())}, using ${esc(r.e)}. Built in <button type="button" data-open="${p.id}">${esc(p.name)}</button>.`;
}
svg.addEventListener("click",e=>{const g=e.target.closest(".rt");if(g)setAct(+g.dataset.i,true)});
$("#routes").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b)setAct(+b.dataset.r,true)});
$("#cap").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openP(b.dataset.open)});
const schRO=new ResizeObserver(drawSch);schRO.observe(fig);
setAct(0);
if(!reduce)setInterval(()=>{if(!pinned&&!document.hidden)setAct((act+1)%R.length)},5600);

/* nav highlight */
const links=[...document.querySelectorAll("nav a")];
const navIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
["work","services","approach","about","contact"].forEach(id=>navIO.observe(document.getElementById(id)));

/* contact form */
const f=$("#f"),ids=["c-name","c-org","c-kind","c-when","c-msg"];
const draft=store.get("ea-draft");
if(draft)ids.forEach(id=>{if(draft[id]!=null)$("#"+id).value=draft[id]});
f.addEventListener("input",()=>store.set("ea-draft",Object.fromEntries(ids.map(id=>[id,$("#"+id).value]))));
if(CONTACT_EMAIL)$("#reach").innerHTML=`Email: <a href="mailto:${esc(CONTACT_EMAIL)}">${esc(CONTACT_EMAIL)}</a>`;
f.addEventListener("submit",e=>{
  e.preventDefault();
  const v=Object.fromEntries(ids.map(id=>[id,$("#"+id).value.trim()]));
  if(!v["c-name"]){$("#err").textContent="Please add your name.";$("#c-name").focus();return}
  if(v["c-msg"].length<20){$("#err").textContent="Please describe the problem in a sentence or two.";$("#c-msg").focus();return}
  $("#err").textContent="";
  const b=`Project brief for Edmund Amarh, Edd Innovation Solutions\n\nFrom: ${v["c-name"]}${v["c-org"]?", "+v["c-org"]:""}\nType of work: ${v["c-kind"]}\nTimeline: ${v["c-when"]}\n\nThe problem:\n${v["c-msg"]}`;
  $("#brief").textContent=b;
  const oa=$("#outacts");oa.querySelector("a")?.remove();
  if(CONTACT_EMAIL){const a=document.createElement("a");a.className="btn";a.textContent="Open in email";a.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Project enquiry: "+v["c-kind"])}&body=${encodeURIComponent(b)}`;oa.appendChild(a)}
  $("#out").classList.add("show");
});
$("#copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#brief").textContent);toast("Brief copied")}catch(e){const r=document.createRange();r.selectNodeContents($("#brief"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast("Selected. Press Ctrl+C to copy")}});
$("#clear").addEventListener("click",()=>{f.reset();$("#out").classList.remove("show");$("#err").textContent="";store.set("ea-draft",null)});
/* footer links */
const fl=document.getElementById("flinks");
const L=CFG.links||{};
fl.innerHTML=[["GitHub",L.github],["LinkedIn",L.linkedin]].filter(x=>x[1]).map(([n,u])=>`<a href="${esc(u)}" rel="noopener">${n}</a>`).join("");
document.getElementById("yr").textContent=new Date().getFullYear();

}
