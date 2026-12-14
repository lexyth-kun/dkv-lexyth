import{d as D}from"./chunk-V3PNELZC.js";import"./chunk-JXEE4SRH.js";import{a as w,b as J,c as H,d as G,e as V,f as W,h as x,j as z}from"./chunk-I4NPNIV5.js";import{a as t,b as f,e as p,f as P,g as K,h as j}from"./chunk-E4W4BJUM.js";import{c as v,d as R,i as l}from"./chunk-KQD46E3K.js";var T=`const FOLDER_ID = "1vZ9mjxRs751xzAKSPHpPODeJqKY7tO4D";
const DB_FILE_NAME = "_DATABASE_TUGAS_DKV.json";

function getOrCreateSubfolder(parent, name) {
  const iter = parent.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : parent.createFolder(name);
}

function getOrCreateDbFile(parent) {
  const iter = parent.getFilesByName(DB_FILE_NAME);
  return iter.hasNext() ? iter.next() : parent.createFile(DB_FILE_NAME, "[]", MimeType.PLAIN_TEXT);
}

function readDb(parent) {
  try { return JSON.parse(getOrCreateDbFile(parent).getBlob().getDataAsString("UTF-8") || "[]"); }
  catch (e) { return []; }
}

function doGet() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok", submissions: readDb(folder) }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const mainFolder = DriveApp.getFolderById(FOLDER_ID);
  if (data.action === "delete" && data.submissionId) {
    const list = readDb(mainFolder).filter(r => r.id !== data.submissionId);
    getOrCreateDbFile(mainFolder).setContent(JSON.stringify(list, null, 2));
    return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(ContentService.MimeType.JSON);
  }
  let fileUrl = data.externalUrl || "", previewUrl = data.externalUrl || "", driveFileId = "";
  let savedName = data.fileName || "Tugas.mp4";
  if (data.method === "file" && data.fileBase64) {
    const sub = getOrCreateSubfolder(mainFolder, data.className || "Kelas XI - 1");
    savedName = (data.className || "DKV").replace(/\\\\s+/g, "_") + "_" + (data.groupNum || "Tim").replace(/\\\\s+/g, "_") + "_" + savedName;
    const blob = Utilities.newBlob(Utilities.base64Decode(data.fileBase64), data.mimeType || "video/mp4", savedName);
    const f = sub.createFile(blob);
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {}
    driveFileId = f.getId();
    fileUrl = "https://drive.google.com/file/d/" + driveFileId + "/view?usp=sharing";
    previewUrl = "https://drive.google.com/file/d/" + driveFileId + "/preview";
  }
  const now = new Date();
  const rec = {
    id: "sub_" + now.getTime(),
    createdAt: now.toISOString(),
    createdAtLabel: Utilities.formatDate(now, "Asia/Jakarta", "dd MMM yyyy, HH:mm") + " WIB",
    className: data.className || "Kelas XI - 1",
    taskId: data.taskId || "s2-01",
    taskTitle: data.taskTitle || "Tugas Praktikum",
    groupNum: data.groupNum || "Kelompok",
    repName: data.repName || "Siswa",
    members: data.members || "-",
    method: data.method || "file",
    fileName: savedName,
    fileSizeLabel: data.fileSizeLabel || "",
    mimeType: data.mimeType || "video/mp4",
    driveFileId: driveFileId,
    fileUrl: fileUrl,
    previewUrl: previewUrl
  };
  const list = readDb(mainFolder);
  list.unshift(rec);
  getOrCreateDbFile(mainFolder).setContent(JSON.stringify(list, null, 2));
  return ContentService.createTextOutput(JSON.stringify({ status: "ok", record: rec })).setMimeType(ContentService.MimeType.JSON);
}
`;j();var E="201023",q=t("#fullPagePinLock"),b=t("#results"),_=P(t("#setupModal")),k=t("#filterTaskSelect"),X="DKV_DB_UNLOCKED",Y=t("#searchQueryInput"),O=t("#filterSubjectSelect"),F=t("#syncStatusText"),y="all",L="all",N="gallery",u=1,g=[],h=[],I,A=[],U=!1;function Q(e){return e.subjectKey?e.subjectKey:/^(ae-|t-05)/.test(e.taskId)||/after effect|perangkat lunak|logo|teks animasi|bumper/i.test(e.taskTitle)?"perangkat_lunak":window.BinaBangsaDB?.inferSubmissionSubjectKey(e)||"editing_audio_video"}function re(){try{return x()}catch{return p("Data lokal tidak dapat dibaca."),[]}}function S(){g=z(re(),h);for(let e of f("[data-cls]")){let a=e.dataset.cls,n=a==="all"?g.length:g.filter(r=>v(r.className)===a).length;e.textContent=(a==="all"?"Semua kelas":a)+" ("+n+")"}M()}async function B(){if(!U){U=!0,t("#refresh").disabled=!0,S(),F.textContent="Menyinkronkan Drive\u2026";try{I=await H();let e=await fetch(I+"?t="+Date.now(),{signal:AbortSignal.timeout(2e4)}),a=await e.json();if(!e.ok||!Array.isArray(a.submissions))throw Error();h=a.submissions,F.textContent="Tersinkron dengan Drive",S()}catch{F.textContent="Drive belum tersambung. Menampilkan data yang tersedia."}finally{U=!1,t("#refresh").disabled=!1}}}function Z(e){try{let a=new URL(e);return["https:","http:"].includes(a.protocol)?a.href:""}catch{return""}}function ie(e){let a=Z(e);if(!a)return"";let n=new URL(a),r=n.hostname==="drive.google.com"&&n.pathname.match(/\/file\/d\/([\w-]+)/);if(r)return"https://drive.google.com/file/d/"+r[1]+"/preview";if(/(^|\.)youtube\.com$|^youtu\.be$/.test(n.hostname)){let s=n.searchParams.get("v")||n.pathname.split("/").at(-1);if(/^[\w-]{11}$/.test(s))return"https://www.youtube.com/embed/"+s}return""}async function se(e,a){let n=t(".media",a),r=await W(e.id).catch(()=>null);if(!a.isConnected)return;if(r){let o=URL.createObjectURL(r);A.push(o);let c=document.createElement("a");if(c.download=e.fileName||"Karya",c.href=o,c.textContent="Unduh berkas",t(".quick",a).prepend(c),/^(image|audio|video)\//.test(r.type)){let m=document.createElement(r.type.startsWith("image/")?"img":r.type.split("/")[0]);m.src=o,m.alt="Karya "+e.repName,m.controls=!0,m.playsInline=!0,m.preload="metadata",n.replaceChildren(m);return}}let s=ie(e.previewUrl||e.fileUrl);if(s){let o=document.createElement("button");o.className="button line",o.textContent="Pratinjau karya",o.onclick=()=>{let c=document.createElement("iframe");c.allowFullscreen=!0,c.title="Karya "+e.repName,c.src=s,n.replaceChildren(c)},n.replaceChildren(o)}}function ee(e){let a=Z(e.fileUrl||e.previewUrl);return a?`<a href="${l(a)}" target="_blank" rel="noopener">Buka karya \u2197</a>`:""}var oe={perangkat_lunak:"Perangkat Lunak",editing_audio_video:"Editing Audio & Video"};function le(e){return`<article class="work"><div class="media"><span>${l(e.fileName||e.taskTitle)}<br>${l(e.fileSizeLabel)}</span></div>
 <span class="index">${l(v(e.className))} \u2022 ${l(e.groupNum)}</span>
 <h3>${l(e.taskTitle)}</h3>
 <small>${l(oe[Q(e)])} \u2022 ${l(e.createdAtLabel)}</small>
 <p>Perwakilan <strong>${l(e.repName)}</strong></p>
 <details><summary>Susunan kru</summary><p>${l(e.members)}</p></details>
 <div class="quick">${ee(e)}<button data-delete>Hapus</button></div></article>`}function ce(e){let a=["Waktu","Kelas","Kelompok","Perwakilan","Kru","Tugas","Berkas"];return`<table><thead><tr>${a.map(n=>`<th>${n}</th>`).join("")}</tr></thead>
 <tbody>${e.map(n=>`<tr>${[n.createdAtLabel,n.className,n.groupNum,n.repName,n.members,n.taskTitle].map((r,s)=>`<td data-heading="${a[s]}">${l(r)}</td>`).join("")}<td data-heading="Berkas">${l(n.fileName)} ${ee(n)}</td></tr>`).join("")}</tbody></table>`}async function de(e){let a=prompt("Masukkan PIN pengampu untuk menghapus kiriman ini.");if(a!==E){a!==null&&p("PIN tidak sesuai.");return}let n=e.cloudId||e.id;try{if((await V(I,{action:"delete",submissionId:n})).status!=="ok")throw Error();h=h.filter(s=>s.id!==n)}catch{if(e.cloudId||h.some(r=>r.id===n)){p("Drive belum menghapus kiriman. Coba lagi.");return}}localStorage.setItem(w,JSON.stringify(x().filter(r=>r.id!==e.id&&r.cloudId!==n))),S(),p("Kiriman dihapus.")}function M(){let e=Y.value.trim().toLowerCase(),a=g.filter(i=>{let d=v(i.className);return(y==="all"||R(i.taskId)===y)&&(L==="all"||L===d)&&(O.value==="all"||Q(i)===O.value)&&(k.value==="all"||i.taskId===k.value)&&[d,i.className,i.groupNum,i.repName,i.members,i.taskTitle,i.fileName].join(" ").toLowerCase().includes(e)}),n=N==="table"?10:6,r=Math.max(1,Math.ceil(a.length/n));u=Math.min(u,r);let s=(u-1)*n,o=a.slice(s,s+n);A.forEach(i=>URL.revokeObjectURL(i)),A=[],t("#count").textContent=a.length+" karya",b.className="results-"+N,o.length?N==="table"?b.innerHTML=ce(o):(b.innerHTML=o.map(le).join(""),f(".work",b).forEach((i,d)=>{se(o[d],i),t("[data-delete]",i).onclick=()=>de(o[d])})):b.innerHTML='<p class="empty">Belum ada karya untuk pilihan ini.</p>';let c=t("#pagination");if(c.replaceChildren(),r<=1)return;let m=[...new Set([1,u-1,u,u+1,r])].filter(i=>i>0&&i<=r);for(let i of m){let d=document.createElement("button");d.className="circle",d.textContent=i,u===i&&d.setAttribute("aria-current","page"),d.onclick=()=>{u=i,M(),t(".results-head").scrollIntoView()},c.append(d)}}function C(){u=1,M()}function $(e,a){let n=f(e);n.forEach(r=>r.onclick=()=>{n.forEach(s=>s.setAttribute("aria-pressed",s===r)),a(r.dataset),C()})}$("[data-sem]",e=>{y=Number(e.sem)||"all",D(k,y,null,!0)});$("[data-cls]",e=>L=e.cls);$("[data-view]",e=>N=e.view);D(k,y,null,!0);Y.oninput=C;k.onchange=C;O.onchange=C;t("#refresh").onclick=B;for(let e of["xlsx","csv"])t("#"+e).onclick=async()=>{if(!g.length){p("Belum ada karya untuk diekspor.");return}try{await(await import("./exports-JATPOXAX.js"))[e==="xlsx"?"excel":"csv"](g)}catch{p("Rekap belum dapat diunduh. Coba kembali.")}};function te(e){t("#driveFolderIframe").src=`https://drive.google.com/embeddedfolderview?id=${J}#${e}`}t("#driveFolder").ontoggle=e=>{e.target.open?te("grid"):t("#driveFolderIframe").removeAttribute("src")};f("[data-drive]").forEach(e=>e.onclick=()=>te(e.dataset.drive));f("[data-eye]").forEach(e=>e.onclick=()=>{let a=t("#"+e.dataset.eye);a.type=a.type==="password"?"text":"password",e.textContent=a.type==="password"?"Tampilkan":"Sembunyikan"});t("#setup").onclick=()=>{t("#pinGateBox").hidden=!1,t("#configContentBox").hidden=!0,t("#guruPinInput").value="",t("#setupModal .error").textContent="",_.showModal()};t("#pinGateBox").onsubmit=e=>{if(e.preventDefault(),t("#guruPinInput").value.trim()!==E){t("#setupModal .error").textContent="PIN tidak sesuai.";return}e.target.hidden=!0,t("#configContentBox").hidden=!1,t("#gasUrlInput").value=I||"",t("#appsScriptCodePreview").textContent=T,t("#gasUrlInput").focus()};t("#configContentBox").onsubmit=e=>{e.preventDefault();try{G(t("#gasUrlInput").value.trim()),_.close(),B()}catch{alert("Periksa alamat Google Apps Script.")}};t("#copyCode").onclick=async e=>{e.target.textContent=await K(T,_)?"Kode disalin":"Salin kode secara manual"};async function ae(){q.hidden=!0,t("#protectedDatabaseContent").hidden=!1;try{sessionStorage.setItem(X,"1")}catch{}addEventListener("storage",e=>{e.key===w&&S()});try{await import("/assets/bina-bangsa-db.js")}catch{p("Modul data belum tersedia.")}B()}q.onsubmit=e=>{e.preventDefault(),t("#pagePinField").value.trim()===E?ae():t("#pagePinErr").textContent="PIN tidak sesuai."};try{sessionStorage.getItem(X)==="1"&&ae()}catch{}
