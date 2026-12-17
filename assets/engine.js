/* Dòng tiền vận hành: khung bài học dùng chung (sa bàn 3D, bảng, biểu đồ) */
window.Engine=(()=>{
const $=id=>document.getElementById(id);
const nf=(x,d=1)=>(+x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=(x,d=2)=>nf(x,d)+'%';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

const CH=[
 ['Tiền là gì và nó chảy qua đâu',['Tờ 100 nghìn trong ví thực ra là gì?','Ai tạo ra tiền?','Lương của tôi đi đâu sau khi tiêu?','Vì sao nợ người này là tài sản người kia?']],
 ['Đo sức khỏe nền kinh tế',['GDP tăng 3% thì túi tiền tôi có dày thêm?','Vì sao bát phở năm nay đắt hơn?','Thất nghiệp và lạm phát có kéo co nhau?','Vì sao cứ vài năm lại suy thoái?','Vì sao USD mạnh thì hàng nhập rẻ đi?']],
 ['Fed và ngân hàng trung ương',['Fed thực sự là ai?','Khi Fed tăng lãi suất, tiền chạy đi đâu?','QE: Fed "in tiền" như thế nào?','QT: khi Fed rút bớt tiền','Khi mọi người đổ xô rút tiền, ai cứu ngân hàng?']],
 ['Chính phủ và Kho bạc',['Thuế tôi nộp đi đâu?','Chi nhiều hơn thu thì lấy tiền ở đâu?','Mỹ có thể vỡ nợ không?','Tấm séc hỗ trợ năm 2020 đã đi đâu?']],
 ['Ngân hàng và hệ thống tài chính',['Ngân hàng làm gì với tiền tiết kiệm của tôi?','Vì sao ngân hàng cần vốn đệm?','Quỹ tiền tệ có an toàn như gửi ngân hàng?','Khủng hoảng 2008 lan ra thế nào?']],
 ['Đọc báo cáo tài chính',['Quán cà phê kiếm lời thế nào?','Công ty sở hữu gì và nợ ai?','Vì sao có lãi mà vẫn phá sản?','Lãi suất tăng thì công ty nào khổ nhất?']],
 ['Cổ phiếu, trái phiếu, vàng, bạc',['Giá cổ phiếu đến từ đâu?','Vì sao lãi suất tăng thì trái phiếu giảm giá?','Vì sao người ta chạy về vàng khi sợ?','Đường cong lợi suất đảo ngược báo hiệu gì?','Vì sao không bỏ hết trứng vào một giỏ?']],
 ['Playbook kinh tế của Trump (2017–2029)',['Thuế quan: ai thực sự trả tiền?','Cắt thuế 2017 và 2025: ai bù phần thiếu?','Tổng thống muốn lãi thấp, Fed nghe ai?','Vì sao Nhà Trắng muốn USD yếu hơn?','Kịch bản đến hết nhiệm kỳ (1/2029)']]
];
const LIVE=['1.1','1.2','1.3','1.4','2.1','2.2','2.3','2.4','2.5','3.1','3.2','3.3','3.4','3.5','4.1','4.2','4.3','4.4','5.1','5.2','5.3','5.4','6.1','6.2','6.3','6.4','7.1','7.2','7.3','7.4','7.5','8.1','8.2','8.3','8.4','8.5'];
const isDone=id=>{try{return localStorage.getItem('fin-'+id)==='1'}catch(e){return false}};

/* ---------- ui helpers for lesson configs ---------- */
const bar1=(v,cl,max=100)=>`<div class="bar"><i class="${cl||''}" style="width:${clamp(v/max*100,0,100)}%"></i></div>`;
const brow=(k,v,txt,cl,max)=>`<div class="br"><span>${k}</span>${bar1(v,cl,max)}<b>${txt}</b></div>`;
function plot(fn,x0,x1,cx,fmtX,fmtY,lab){
  const W=360,H=150,p={l:46,r:12,t:12,b:28};const ys=[];for(let i=0;i<=60;i++){const x=x0+(x1-x0)*i/60;ys.push([x,fn(x)])}
  const y0=Math.min(...ys.map(v=>v[1])),y1=Math.max(...ys.map(v=>v[1]));
  const X=x=>p.l+(x-x0)/(x1-x0)*(W-p.l-p.r),Y=y=>H-p.b-(y-y0)/(y1-y0||1)*(H-p.t-p.b);
  const cxx=clamp(cx,x0,x1),cy=fn(cxx);
  return `<svg class="plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">
  <line x1="${p.l}" y1="${H-p.b}" x2="${W-p.r}" y2="${H-p.b}" stroke="#d9cfba"/><line x1="${p.l}" y1="${p.t}" x2="${p.l}" y2="${H-p.b}" stroke="#d9cfba"/>
  <text x="${p.l}" y="${H-8}" font-size="11" fill="#6b6658">${fmtX(x0)}</text><text x="${W-p.r}" y="${H-8}" font-size="11" fill="#6b6658" text-anchor="end">${fmtX(x1)}</text>
  <text x="${p.l-6}" y="${p.t+8}" font-size="11" fill="#6b6658" text-anchor="end">${fmtY(y1)}</text><text x="${p.l-6}" y="${H-p.b}" font-size="11" fill="#6b6658" text-anchor="end">${fmtY(y0)}</text>
  <polyline fill="none" stroke="#1e2235" stroke-width="2.5" points="${ys.map(([x,y])=>X(x).toFixed(1)+','+Y(y).toFixed(1)).join(' ')}"/>
  <line x1="${X(cxx)}" y1="${p.t}" x2="${X(cxx)}" y2="${H-p.b}" stroke="#2a8c82" stroke-dasharray="4 3"/>
  <circle cx="${X(cxx)}" cy="${Y(cy)}" r="6" fill="#2a8c82" stroke="#fff" stroke-width="2"/>
  <text x="${clamp(X(cxx)+8,p.l+4,W-p.r-70)}" y="${clamp(Y(cy)-10,p.t+10,H-p.b-4)}" font-size="12" font-weight="700" fill="#2a8c82">${fmtY(cy)}</text></svg>`;
}
const ui={nf,pct,clamp,bar1,brow,plot};

/* ---------- shell ---------- */
const ORDER=[];CH.forEach((c,i)=>c[1].forEach((_,j)=>ORDER.push(`${i+1}.${j+1}`)));
const url=id=>'./'+id.replace('.','-')+'.html';
const ICON={book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>'};
const LOGO='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="#fbf7ee" stroke="#1e2235" stroke-width="3.5" stroke-linejoin="round"/><circle cx="24" cy="24" r="9" fill="#e2a72e" stroke="#1e2235" stroke-width="3"/><path d="M24 18v12M21 21h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" fill="none" stroke="#1e2235" stroke-width="2"/></svg>';
function topbar(root,cur){
  const firstLive=ci=>LIVE.find(id=>id.startsWith(ci+'.'));
  return `<header class="top">
 <a class="logo" href="${root}">${LOGO}<b>Dòng Tiền</b></a>
 <div class="dd"><button class="ddb box" aria-expanded="false" aria-haspopup="true"><span class="lg">Khóa học:&nbsp;</span>Dòng tiền ${ICON.down}</button>
  <div class="ddm" role="menu">${CH.map((c,i)=>{const f=firstLive(i+1);return f?`<a role="menuitem" href="${root}bai/${f.replace('.','-')}.html"><span class="n">${i+1}</span>${c[0]}</a>`:`<span class="it" style="color:#9b9584"><span class="n">${i+1}</span>${c[0]}</span>`}).join('')}</div></div>
 <div class="dd"><button class="ddb" aria-expanded="false" aria-haspopup="true">${ICON.book}<span class="lg">Học tập</span> ${ICON.down}</button>
  <div class="ddm" role="menu">
   <a role="menuitem" href="${cur?'#ws':root+'bai/'+LIVE[0].replace('.','-')+'.html'}" ${cur?'aria-current="page"':''}>${ICON.book} Không gian học 3D</a>
   ${cur?`<a role="menuitem" href="#guide">${ICON.book} Phân tích bài này</a>`:''}
   <a role="menuitem" href="${root}huong-dan.html" ${cur===false?'aria-current="page"':''}>${ICON.book} Hướng dẫn khóa học</a>
   <a role="menuitem" href="${root}#lo-trinh">${ICON.book} Lộ trình ${ORDER.length} bài</a>
   <hr><small>Mỗi bài là một sa bàn 3D: gạt công tắc, làm hỏng có chủ đích, rồi đọc phần phân tích bên dưới.</small>
  </div></div>
 <div class="tr"><span class="pchip">Đã xong <b id="pall">0/${ORDER.length}</b><span class="pbar"><i id="pbar"></i></span></span></div>
</header>`;
}
function wireTop(){
  document.querySelectorAll('.dd').forEach(d=>{const b=d.querySelector('.ddb');b.addEventListener('click',e=>{e.stopPropagation();const o=!d.classList.contains('open');document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.querySelector('.ddb').setAttribute('aria-expanded','false')});if(o){d.classList.add('open');b.setAttribute('aria-expanded','true')}})});
  document.addEventListener('click',()=>document.querySelectorAll('.dd.open').forEach(x=>{x.classList.remove('open');x.querySelector('.ddb').setAttribute('aria-expanded','false')}));
  addEventListener('keydown',e=>{if(e.key==='Escape'){document.querySelectorAll('.dd.open').forEach(x=>x.classList.remove('open'));document.body.classList.remove('sopen')}});
  const n=ORDER.filter(isDone).length;const pa=$('pall');if(pa){pa.textContent=`${n}/${ORDER.length}`;$('pbar').style.width=(n/ORDER.length*100)+'%'}
}
function guideHTML(L,G){
  if(!G)return '';
  const ci=+L.id.split('.')[0];
  const secs=(G.sections||[]).map(s=>`<section id="g-${s.id}"><div class="kick">${s.kick||''}</div><h2>${s.h}</h2>${s.html}</section>`).join('');
  const toc=[...(G.sections||[]).map(s=>[s.id,s.h]),['faq','Câu hỏi thường gặp'],['next','Các bài trong chương']];
  return `<section class="guide" id="guide"><div class="gin">
 <div class="ghead"><div class="kick">Phân tích · Bài ${L.id}</div><h1>${L.title}</h1><p class="lead">${G.lead}</p>
  ${G.stats?`<div class="stats">${G.stats.map(([v,t])=>`<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>`:''}</div>
 <div class="gbody"><nav class="toc" aria-label="Mục lục phân tích">${toc.map(([id,h])=>`<a href="#g-${id}">${h}</a>`).join('')}<a href="#ws">↑ Quay lại sa bàn</a></nav>
 <article class="ga">${secs}
  <section id="g-faq"><div class="kick">Hỏi nhanh</div><h2>Câu hỏi thường gặp</h2><div class="faq">${(G.faq||[]).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
  <section id="g-next"><div class="kick">Học tiếp</div><h2>Các bài trong chương ${ci}: ${CH[ci-1][0]}</h2>
   <div class="cards">${CH[ci-1][1].map((t,j)=>{const id=`${ci}.${j+1}`,lv=LIVE.includes(id);return `<a href="${lv?url(id):'#'}" class="${id===L.id?'cur':lv?'':'off'}"><b>BÀI ${id}${lv?'':' · SẮP CÓ'}</b>${t}</a>`}).join('')}</div>
   <p style="margin-top:22px"><a class="back" href="#ws">↑ Quay lại sa bàn 3D</a></p></section>
  <p class="note">Mô hình trong bài là minh họa đã đơn giản hóa để thấy cơ chế, không phải dự báo hay lời khuyên đầu tư.</p>
 </article></div></div></section>`;
}
function shell(L,G){
  const i=ORDER.indexOf(L.id),lv=LIVE.indexOf(L.id),prev=LIVE[lv-1],next=LIVE[lv+1];
  document.body.innerHTML=`${topbar('../',true)}
<main class="ws" id="ws">
 <aside class="side" id="side" aria-label="Danh sách bài học">
  <div class="sh"><div><span>${ORDER.length} bài học 3D</span><span id="pall2"></span></div><small>${ORDER.length-LIVE.length?LIVE.length+' bài đã mở · '+(ORDER.length-LIVE.length)+' bài sắp có':'Đã mở đủ '+ORDER.length+' bài'}</small></div>
  <nav class="slist" id="slist"></nav>
 </aside>
 <section class="view">
  <div class="vbar"><button class="sbtn" id="sbtn" aria-controls="side">☰ Bài ${i+1}/${ORDER.length}</button><b class="vt">${L.id}. ${L.title}</b><div class="chips" id="tick"></div><span class="goal" id="goal"></span></div>
  <div class="stage" id="stage" aria-label="Sa bàn 3D các dòng tiền. Kéo để xoay, cuộn để phóng to.">
   <canvas id="cv"></canvas>
   <div class="labels" id="labels"></div>
   <div class="nogl" id="nogl">Trình duyệt này không vẽ được cảnh 3D. Sơ đồ dòng tiền ở tab bên phải vẫn hoạt động.</div>
   <div class="hint" id="hint">Kéo để xoay · Cuộn để phóng to · Bấm vào một khối để xem chi tiết</div>
   <div class="tools" role="toolbar" aria-label="Góc nhìn">
    <button id="vL" aria-label="Xoay trái" title="Xoay trái (Q)">↺</button><button id="vR" aria-label="Xoay phải" title="Xoay phải (E)">↻</button>
    <button id="vO" aria-label="Thu nhỏ" title="Thu nhỏ">−</button><button id="vI" aria-label="Phóng to" title="Phóng to">+</button>
    <button id="vH" aria-label="Góc nhìn ban đầu" title="Góc nhìn ban đầu">⌂</button><button id="vT" aria-label="Nhìn từ trên xuống" title="Nhìn từ trên xuống">▣</button><i></i>
    <button class="t" id="vLab" aria-pressed="true">🏷<span>Nhãn</span></button><button class="t" id="vRs">⟲<span>Đặt lại</span></button>
   </div>
  </div>
  <div class="ctrl">
   <div class="cl"><small>${L.main.label}</small><output id="rOut"></output></div>
   <div class="rng"><input type="range" id="r" min="${L.main.min}" max="${L.main.max}" step="${L.main.step}" aria-label="${L.main.label}"><small id="rNote"></small></div>
   <div class="row">${L.main.presets.map(p=>`<button class="chip" data-p="${p}">${L.main.fmt(p)}</button>`).join('')}</div>
   <button class="chip on" id="play">❚❚</button>
   <div class="tw"><button class="chip" id="tBtn" aria-expanded="false" aria-controls="tset" title="Cài đặt thời gian">⏱ <span id="tSp">1×</span></button>
    <div class="tset" id="tset" role="dialog" aria-label="Cài đặt thời gian" hidden>
     <h4>Tốc độ</h4><div class="row" id="tSpeed">${[0.25,0.5,1,2,4].map(v=>`<button class="chip" data-sp="${v}">${String(v).replace('.',',')}×</button>`).join('')}</div>
     <h4>Đi từng bước</h4><div class="row"><button class="chip" data-st="1">+1 ${L.unit||'tháng'}</button><button class="chip" data-st="6">+6</button><button class="chip" data-st="12">+12</button></div>
     <h4>Tự dừng sau</h4><div class="row" id="tStop">${[0,6,12,24].map(v=>`<button class="chip" data-so="${v}">${v?v+' '+(L.unit||'tháng'):'Không'}</button>`).join('')}</div>
     <p class="note" id="tNote"></p>
    </div></div>
   <div class="month">${L.monthLabel?'Thời điểm':'Tháng'}<b id="mon">0</b></div>
  </div>
 </section>
 <aside class="panel">
  <div class="tabs" role="tablist" id="tabs"><button role="tab" data-t="ov">Tổng quan</button><button role="tab" data-t="bl">Các khối</button><button role="tab" data-t="fl">Dòng tiền</button><button role="tab" data-t="mt">Toán</button></div>
  <div class="pane" id="pane" role="tabpanel"></div>
  <div class="pfoot"><a href="${prev?url(prev):'#'}" ${prev?'':'aria-disabled="true"'}>‹ Trước</a><span>Bài ${i+1} / ${ORDER.length}</span><a href="${next?url(next):'#'}" ${next?'':'aria-disabled="true"'}>Tiếp ›</a></div>
 </aside>
</main>
${guideHTML(L,G)}
<footer class="foot">Dòng Tiền · Khóa học tài chính tương tác 3D · <a href="../huong-dan.html">Hướng dẫn khóa học</a></footer>`;
}
function sideList(L){
  return CH.map((c,ci)=>`<h4>${ci+1}. ${c[0]}</h4>`+c[1].map((t,j)=>{const id=`${ci+1}.${j+1}`,lv=LIVE.includes(id),d=isDone(id),cur=id===L.id;
    return lv?`<a class="li live${cur?' cur':''}${d?' done':''}" href="${url(id)}" ${cur?'aria-current="page"':''}><span>${ORDER.indexOf(id)+1}.</span>${t}<em>${d?'✓ Xong':'Mở'}</em></a>`
      :`<div class="li off"><span>${ORDER.indexOf(id)+1}.</span>${t}<em title="Sắp có"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-label="Sắp có"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></em></div>`}).join('')).join('');
}

/* ---------- 3D scene ---------- */
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function makeScene(L,api){
  const T=THREE,cv=$('cv');
  const R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  let dpr=Math.min(2,devicePixelRatio);R.setPixelRatio(dpr);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0xefe6d3);
  if('outputEncoding' in R)R.outputEncoding=T.LinearEncoding;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,0.1,400);
  sc.fog=new T.Fog(0xefe6d3,95,170);
  const V=L.view||{},tgt=new T.Vector3(...(V.tgt||[2.5,0,1])),home=new T.Vector3(28,37,44).multiplyScalar(V.zoom||1).add(tgt);
  cam.position.copy(home).sub(tgt).applyAxisAngle(new T.Vector3(0,1,0),0.7).multiplyScalar(1.45).add(tgt);
  const ctl=new T.OrbitControls(cam,cv);ctl.target.copy(tgt);ctl.enableDamping=true;ctl.dampingFactor=0.07;ctl.rotateSpeed=0.7;ctl.zoomSpeed=0.8;ctl.maxPolarAngle=1.35;ctl.minDistance=14;ctl.maxDistance=110;ctl.screenSpacePanning=true;ctl.update();
  sc.add(new T.HemisphereLight(0xfffaf0,0xb9ab8f,0.75));
  const sun=new T.DirectionalLight(0xffffff,0.75);sun.position.set(-18,40,22);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:120});sun.shadow.bias=-0.0005;sc.add(sun);
  const gm=new T.DataTexture(new Uint8Array([90,170,255]),3,1,T.RedFormat);gm.minFilter=gm.magFilter=T.NearestFilter;gm.needsUpdate=true;
  const INK=0x1e2235,ol=new T.MeshBasicMaterial({color:INK,side:T.BackSide});
  const mat=c=>new T.MeshToonMaterial({color:c,gradientMap:gm});
  function add(geo,col,x,y,z,par,o=0.06){const m=new T.Mesh(geo,typeof col==='number'?mat(col):col);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;
    if(o){const e=new T.Mesh(geo,ol);e.scale.setScalar(1+o);m.add(e)}(par||sc).add(m);return m}
  const box=(w,h,d,col,x,y,z,par,o)=>add(new T.BoxGeometry(w,h,d),col,x,y+h/2,z,par,o);
  const cyl=(r1,r2,h,col,x,y,z,par,seg=24,o)=>add(new T.CylinderGeometry(r1,r2,h,seg),col,x,y+h/2,z,par,o);
  const prism=(len,r,col,x,y,z,par,sy=0.6)=>{const g=new T.CylinderGeometry(r,r,len,3);g.rotateZ(Math.PI/2);g.rotateX(-Math.PI/2);g.scale(1,sy,1);return add(g,col,x,y,z,par,0.05)};
  const dome=(r,col,x,y,z,par)=>add(new T.SphereGeometry(r,28,14,0,Math.PI*2,0,Math.PI/2),col,x,y,z,par,0.05);
  // board
  const bg=new T.Mesh(new T.BoxGeometry(46,1,40),mat(0xe9dcc0));bg.position.set(0,-0.5,1.5);bg.receiveShadow=true;sc.add(bg);
  const be=new T.Mesh(new T.BoxGeometry(46,1,40),ol);be.scale.set(1.004,1.04,1.005);bg.add(be);
  const grid=new T.GridHelper(44,22,0xd4c4a3,0xd9caa9);grid.position.set(0,0.01,1.5);sc.add(grid);
  const H={},grp={};
  const K={
   fed(g,h){box(8,0.6,5.6,0xd8ccb2,0,0,0,g);box(7,0.4,4.8,0xe4d9c2,0,0.6,0,g);box(6.2,3,3.6,0xf3ecdd,0,1,-0.3,g);
     for(let i=0;i<6;i++)cyl(0.28,0.28,3,0xfbf7ee,-2.8+i*1.12,1,1.9,g,12,0.08);
     box(7,0.4,4.6,0xe4d9c2,0,4,0,g);prism(7.2,1.6,0xe4d9c2,0,4.95,0,g,0.55);
     const st=new T.Group();st.position.set(-5.6,0,-1.6);g.add(st);box(0.6,3.2,0.6,0x8b8577,0,0,0,st);
     add(new T.CylinderGeometry(1.5,1.5,0.35,40).rotateX(Math.PI/2),0xfbf7ee,0,4.2,0,st);
     const arc=new T.Mesh(new T.TorusGeometry(1.25,0.12,6,40,Math.PI*1.1),new T.MeshBasicMaterial({color:0xc8371e}));arc.rotation.z=-0.05*Math.PI;arc.position.set(0,4.2,0.2);st.add(arc);
     const nd=new T.Group();nd.position.set(0,4.2,0.25);st.add(nd);box(0.16,1.25,0.08,INK,0,0,0,nd,0);h.dial=nd},
   bank(g,h){box(7,0.5,5,0xc9bea8,0,0,0,g);box(6,3.6,4,0xdcd2bf,0,0.5,0,g);box(6.6,0.5,4.6,0x8b8577,0,4.1,0,g);
     for(const x of[-2,2])box(1.1,1.2,0.15,0xa9c6d8,x,2.4,2.02,g,0.08);
     h.vault=add(new T.CylinderGeometry(1.05,1.05,0.3,32).rotateX(Math.PI/2),0x9aa3ad,0,1.9,2.1,g);
     const pile=new T.Group();pile.position.set(4.6,0,1.2);g.add(pile);h.pile=[];for(let i=0;i<10;i++)h.pile.push(cyl(0.8,0.8,0.28,0xe2a72e,0,i*0.3,0,pile,24,0.05))},
   house(g,h){box(4.6,2.8,3.8,0xead6ac,0,0,0,g);prism(4.4,2.9,0xb5543a,0,3.4,0,g,0.55).rotation.y=Math.PI/2;
     box(0.9,1.5,0.12,0x7a4a2c,0.9,0,1.92,g,0.08);box(0.9,0.8,0.12,0xa9c6d8,-1.1,1.2,1.92,g,0.08);cyl(0.35,0.35,1.4,0xb5543a,1.3,3.2,-0.6,g,10);
     h.piggy=add(new T.SphereGeometry(0.9,20,14),0xe9a0a6,-3.2,0.9,1.2,g);h.piggy.scale.set(1.2,0.9,0.9)},
   factory(g,h){box(6.4,3,4.4,0xc9d3d6,0,0,0,g);for(let i=0;i<3;i++)prism(4.4,1.1,0x8fa3ab,-2.1+i*2.1,3.45,0,g,0.9).rotation.y=Math.PI/2;
     box(1.4,0.9,0.12,0xa9c6d8,-1.5,1.2,2.22,g,0.08);box(1.4,0.9,0.12,0xa9c6d8,1.5,1.2,2.22,g,0.08);cyl(0.6,0.75,4,0xb5543a,2.4,3,-1.2,g,16);
     h.smoke=[];for(let i=0;i<8;i++){const m=new T.Mesh(new T.SphereGeometry(0.6,12,10),new T.MeshToonMaterial({color:0xf4f1ea,gradientMap:gm,transparent:true,opacity:0.9}));g.add(m);h.smoke.push(m)}},
   globe(g,h){cyl(1.4,1.6,0.5,0x8b8577,0,0,0,g);cyl(0.15,0.15,1.2,0x8b8577,0,0.5,0,g,8);
     h.globe=add(new T.SphereGeometry(2,28,20),0x5b8fd6,0,3.6,0,g);
     for(const [a,b,c] of [[0.6,0.4,0.3],[-0.5,0.7,-0.2],[0.1,-0.5,0.8],[-0.8,-0.2,-0.4]]){const l=new T.Mesh(new T.SphereGeometry(0.75,10,8),mat(0xe9dcc0));l.position.set(a,b,c).normalize().multiplyScalar(1.72);l.scale.set(1,0.7,0.35);l.lookAt(0,0,0);h.globe.add(l)}
     const ring=new T.Mesh(new T.TorusGeometry(2.35,0.08,6,48),mat(0x8b8577));ring.position.y=3.6;ring.rotation.x=1.3;g.add(ring)},
   bonds(g,h){box(5,0.3,3.6,0xc9bea8,0,0,0,g);const s=new T.Group();s.position.y=0.3;g.add(s);
     for(let i=0;i<9;i++)box(4,0.16,2.8,i%2?0xf6efdd:0xece2c8,(i%3-1)*0.08,i*0.2,0,s,0.04);
     box(0.35,1.9,2.9,0xc8371e,0,0,0,s,0.04).position.y=0.9;h.stack=s},
   stocks(g,h){box(6,0.3,3,0xc9bea8,0,0,0,g);h.bars=[];[1.6,2.4,2,3,3.6].forEach((hh,i)=>{const m=box(0.9,1,0.9,i===4?0x2a8c82:0x5fb0a6,-2.2+i*1.1,0.3,0,g,0.07);m.userData.h=hh;h.bars.push(m)})},
   gold(g,h){box(5,0.3,3.6,0xc9bea8,0,0,0,g);h.gbars=[];
     for(const [x,l,z] of [[-1.3,0,-0.6],[0,0,-0.6],[1.3,0,-0.6],[-1.3,0,0.6],[0,0,0.6],[1.3,0,0.6],[-0.65,1,-0.6],[0.65,1,-0.6],[-0.65,1,0.6],[0.65,1,0.6],[0,2,0]]){
       const geo=new T.CylinderGeometry(0.55,0.78,0.5,4);geo.rotateY(Math.PI/4);geo.scale(1.45,1,0.8);h.gbars.push(add(geo,0xe2a72e,x,0.55+l*0.5,z,g,0.06))}},
   treasury(g,h){box(7.6,0.5,5,0xcfc3a8,0,0,0,g);box(6.6,3.2,3.8,0xe8dcc0,0,0.5,0,g);
     for(let i=0;i<4;i++)cyl(0.3,0.3,3.2,0xfbf7ee,-2.1+i*1.4,0.5,2.05,g,12,0.08);
     box(7,0.4,4.2,0xcfc3a8,0,3.7,0,g);cyl(1.5,1.5,0.9,0xe8dcc0,0,4.1,0,g,24);dome(1.5,0x7fa79b,0,5,0,g);
     h.chest=new T.Group();h.chest.position.set(4.9,0,1.3);g.add(h.chest);box(1.6,1.1,1.2,0x7a4a2c,0,0,0,h.chest,0.06);box(1.7,0.25,1.3,0xe2a72e,0,1.1,0,h.chest,0.06)},
   capitol(g,h){box(9,0.5,4.6,0xd8ccb2,0,0,0,g);box(8,2.4,3.4,0xf3ecdd,0,0.5,0,g);for(let i=0;i<7;i++)cyl(0.22,0.22,2.4,0xfbf7ee,-3+i,0.5,1.85,g,10,0.08);
     box(3.6,1.2,3,0xf3ecdd,0,2.9,0,g);cyl(1.4,1.5,1.4,0xf3ecdd,0,4.1,0,g,24);dome(1.4,0xf8f3e8,0,5.5,0,g);cyl(0.12,0.12,1.2,0xe8dcc0,0,6.8,0,g,8);
     const bar=new T.Group();bar.position.set(-5.8,0,0);g.add(bar);cyl(0.12,0.12,6.6,0x8b8577,-0.6,0,0,bar,8);cyl(0.12,0.12,6.6,0x8b8577,0.6,0,0,bar,8);
     h.ceil=box(1.6,0.22,0.5,0xc8371e,0,6,0,bar,0.08);h.debt=box(0.9,1,0.9,0x5b8fd6,0,0,0,bar,0.06)},
   school(g,h){box(6,0.4,4,0xc9bea8,0,0,0,g);box(5,2.8,3.2,0xe7c79a,0,0.4,0,g);prism(5.4,2.1,0x7a6a5a,0,3.85,0,g,0.5);
     for(const x of[-1.6,0,1.6])box(0.8,0.9,0.12,0xa9c6d8,x,1.5,1.62,g,0.08);cyl(0.06,0.06,4.4,0x8b8577,3.2,0.4,1.6,g,6,0);
     h.flag=box(1.1,0.6,0.05,0xc8371e,3.75,4.1,1.6,g,0.05)},
   office(g,h){box(5.2,0.4,4.2,0xc9bea8,0,0,0,g);h.tower=box(3.6,5.6,3.2,0x9fb4c4,0,0.4,0,g);
     for(let r=0;r<4;r++)for(const x of[-0.9,0.9])box(1,0.7,0.1,0xdfeaf2,x,1.2+r*1.2,1.62,g,0);
     box(3.9,0.35,3.5,0x6f8494,0,6,0,g)},
   port(g,h){box(8,0.4,4.6,0x8b8577,0,0,0,g);const cols=[0xc8371e,0x3d6fb6,0x2a8c82,0xe2a72e,0x8b5e3c];h.cont=[];
     for(let i=0;i<6;i++){const c=box(2.2,1,1.1,cols[i%5],-2.2+(i%3)*2.3,0.4+Math.floor(i/3)*1.02,-0.7,g,0.05);h.cont.push(c)}
     const cr=new T.Group();cr.position.set(2.8,0,1.2);g.add(cr);box(0.3,5,0.3,0xe2a72e,0,0.4,0,cr,0.06);h.arm=box(4.5,0.3,0.3,0xe2a72e,-1.6,5.2,0,cr,0.06)}
  };
  for(const k in L.nodes){const n=L.nodes[k];const g=new T.Group();g.position.set(n.x,0,n.z);g.userData.k=k;sc.add(g);grp[k]=g;H[k]={};K[n.kind](g,H[k]);
    if(n.gauge){const gg=new T.Group();gg.position.set(n.gauge[0],0,n.gauge[1]);g.add(gg);
      add(new T.CylinderGeometry(0.75,0.75,4,20,1,true),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.35,side:T.DoubleSide}),0,2.3,0,gg,0);
      cyl(0.95,0.95,0.3,0x8b8577,0,0,0,gg,20);H[k].fill=cyl(0.68,0.68,4,n.gaugeColor||0x2a8c82,0,0.3,0,gg,20,0.04);H[k].fill.material.transparent=true;H[k].fill.material.opacity=0.95}}
  // node pads: soft ring under each node, lights up on hover/select
  const pads={};for(const k in grp){const p=new T.Mesh(new T.RingGeometry(4.6,5.1,48),new T.MeshBasicMaterial({color:0x2a8c82,transparent:true,opacity:0}));p.rotation.x=-Math.PI/2;p.position.set(L.nodes[k].x,0.03,L.nodes[k].z);sc.add(p);pads[k]=p}
  // pipes: tube + inner glow stripe + coins
  const coinGeo=new T.CylinderGeometry(0.36,0.36,0.15,20),coinMat=mat(0xe2a72e),coinRed=mat(0xc8371e);
  for(const e of L.edges){const A=L.nodes[e.a],B=L.nodes[e.b];
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(A.x,0.45,A.z),new T.Vector3(e.m3[0],0.45,e.m3[1]),new T.Vector3(B.x,0.45,B.z));
    const tube=new T.Mesh(new T.TubeGeometry(curve,80,0.27,12,false),mat(e.red?0xe3a194:0x6a7490));tube.receiveShadow=tube.castShadow=true;
    tube.add(new T.Mesh(new T.TubeGeometry(curve,80,0.34,12,false),ol));sc.add(tube);
    const glow=new T.Mesh(new T.TubeGeometry(curve,80,0.42,12,false),new T.MeshBasicMaterial({color:e.red?0xc8371e:0xe2a72e,transparent:true,opacity:0,depthWrite:false}));sc.add(glow);
    e.curve=curve;e.tube=tube;e.glow=glow;e.ph=Math.random();e.sv=0;e.vis=e.red?0:1;
    e.coins=[];for(let i=0;i<14;i++){const c=new T.Mesh(coinGeo,e.red?coinRed:coinMat);c.castShadow=true;const co=new T.Mesh(coinGeo,ol);co.scale.setScalar(1.22);c.add(co);sc.add(c);e.coins.push(c)}}
  // labels
  const LB={};$('labels').innerHTML=Object.keys(L.nodes).map(k=>`<div class="lab" id="l-${k}" data-k="${k}"><div><b>${L.nodes[k].name}</b><span></span></div></div>`).join('');
  for(const k in L.nodes)LB[k]=$('l-'+k);
  $('labels').addEventListener('click',e=>{const l=e.target.closest('.lab');if(l)api.pick(l.dataset.k)});
  $('labels').addEventListener('pointerover',e=>{const l=e.target.closest('.lab');hov=l?l.dataset.k:null});
  $('labels').addEventListener('pointerout',()=>{hov=null});
  // camera tween
  let tw=null;
  function fly(pos,target,dur=0.9){tw={p0:cam.position.clone(),t0:ctl.target.clone(),p1:pos.clone(),t1:target.clone(),t:0,d:dur}}
  fly(home,tgt,1.8);
  const offs=()=>cam.position.clone().sub(ctl.target);
  const rot=a=>{moved=true;const p=offs().applyAxisAngle(new T.Vector3(0,1,0),a);fly(ctl.target.clone().add(p),ctl.target,0.6)};
  const zoom=f=>{moved=true;const p=offs().multiplyScalar(f);const l=p.length();if(l>14&&l<110)fly(ctl.target.clone().add(p),ctl.target,0.45)};
  const focus=k=>{moved=true;const n=L.nodes[k],t=new T.Vector3(n.x*0.55+tgt.x*0.45,0,n.z*0.55+tgt.z*0.45),p=home.clone().sub(tgt).multiplyScalar(0.78).add(t);fly(p,t,1.0)};
  $('vL').onclick=()=>rot(Math.PI/6);$('vR').onclick=()=>rot(-Math.PI/6);$('vI').onclick=()=>zoom(0.82);$('vO').onclick=()=>zoom(1.2);
  $('vH').onclick=()=>{moved=false;fly(home,tgt,1)};$('vT').onclick=()=>fly(new T.Vector3(tgt.x+0.01,64,tgt.z+8),tgt,1);
  ctl.addEventListener('start',()=>{tw=null;moved=true});
  addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea'))return;if(e.key==='q'||e.key==='Q')rot(Math.PI/12);if(e.key==='e'||e.key==='E')rot(-Math.PI/12)});
  // picking + hover
  const ray=new T.Raycaster(),mv=new T.Vector2();let down=null,hov=null,ptr=null;
  const hit=(x,y)=>{const r=cv.getBoundingClientRect();mv.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(mv,cam);
    const h=ray.intersectObjects(Object.values(grp),true)[0];if(!h)return null;let o=h.object;while(o&&!o.userData.k)o=o.parent;return o?o.userData.k:null};
  cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
  cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')ptr=[e.clientX,e.clientY]});
  cv.addEventListener('pointerleave',()=>{ptr=null;hov=null});
  cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const k=hit(e.clientX,e.clientY);if(k){api.pick(k);focus(k)}});
  let W=1,Hh=1;
  // fit the board to the viewport: binary-search the camera distance so every node fits on screen
  const dir=home.clone().sub(tgt).normalize(),pts=[];
  for(const k in L.nodes){const n=L.nodes[k];for(const [dx,dz] of [[-3.6,-2.6],[3.6,-2.6],[-3.6,2.6],[3.6,2.6]])pts.push(new T.Vector3(n.x+dx,0,n.z+dz));pts.push(new T.Vector3(n.x,n.h+1.6,n.z))}
  const tc=new T.PerspectiveCamera();
  function fit(){tc.copy(cam);let lo=16,hi=140;for(let i=0;i<22;i++){const d=(lo+hi)/2;tc.position.copy(tgt).addScaledVector(dir,d);tc.lookAt(tgt);tc.updateMatrixWorld();tc.updateProjectionMatrix();
      let ok=true;for(const p of pts){const q=p.clone().project(tc);if(Math.abs(q.x)>0.84||q.y>0.8||q.y<-0.86){ok=false;break}}if(ok)hi=d;else lo=d}
    return hi*(V.zoom?Math.min(1,V.zoom):1)}
  let moved=false;
  const ro=new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;W=w;Hh=h;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<0.9?48:w/h<1.2?38:32;cam.updateProjectionMatrix();
    home.copy(tgt).addScaledVector(dir,fit());if(!moved)fly(home,tgt,tw?Math.max(0.6,tw.d*(1-tw.t)):0.5)});ro.observe(cv);
  // only draw when visible
  let onScreen=true;new IntersectionObserver(es=>{onScreen=es[0].isIntersecting},{threshold:0.02}).observe(cv);
  // adaptive resolution
  let fAcc=0,fN=0;
  function perf(dt){fAcc+=dt;fN++;if(fN>=90){const fps=fN/fAcc;fAcc=0;fN=0;if(fps<42&&dpr>1){dpr=Math.max(1,dpr-0.5);R.setPixelRatio(dpr);R.setSize(W,Hh,false)}}}
  function update(dt){
    if(tw){tw.t=Math.min(1,tw.t+dt/tw.d);const k=ease(tw.t);cam.position.lerpVectors(tw.p0,tw.p1,k);ctl.target.lerpVectors(tw.t0,tw.t1,k);if(tw.t>=1)tw=null}
    if(ptr&&!tw){const k=hit(ptr[0],ptr[1]);hov=k;cv.classList.toggle('hov',!!k)}
    ctl.update();
  }
  return {T,R,sc,cam,ctl,LB,grp,H,pads,update,perf,get hov(){return hov},get onScreen(){return onScreen},W:()=>W,Hh:()=>Hh};
}

/* ---------- lesson runtime ---------- */
function run(L){
  const GD=window.GUIDE&&window.GUIDE[L.id];
  shell(L,GD);wireTop();
  let S;
  const fresh=()=>Object.assign({m:0,play:true,tab:'fl',sel:null,tasks:L.tasks.map(()=>0),hist:[]},L.fresh());
  S=fresh();
  let done=isDone(L.id);
  function prog(){$('slist').innerHTML=sideList(L);const n=ORDER.filter(isDone).length;$('pall').textContent=`${n}/${ORDER.length}`;$('pall2').textContent=`${n}/${ORDER.length}`;$('pbar').style.width=(n/ORDER.length*100)+'%'}
  prog();
  $('sbtn').addEventListener('click',e=>{e.stopPropagation();document.body.classList.toggle('sopen')});
  document.addEventListener('click',e=>{if(!e.target.closest('#side'))document.body.classList.remove('sopen')});
  const cur=$('slist').querySelector('.cur');if(cur)$('slist').scrollTop=cur.offsetTop-$('slist').clientHeight/2;

  let C=L.calc(S),F=L.flows(S,C),G=null,schDots=[],schKey='';
  const api={pick(k){S.sel=k;S.tab='bl';setTabs();render(true);const el=$('b-'+k),pn=$('pane');if(el&&pn.scrollHeight>pn.clientHeight+4)pn.scrollTo({top:el.offsetTop-pn.offsetTop-8,behavior:'smooth'})}};

  function drawSch(){
    const s=$('sch');if(!s)return;
    const key=L.edges.map(e=>(F[e.id]||0)>0?1:0).join('')+JSON.stringify(L.bad(S,C));
    const NS='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||s).appendChild(e);return e};
    if(key===schKey&&s.childNodes.length){for(const d of schDots){const v=F[d.id]||0;d.p.setAttribute('stroke-width',3+v*10);d.s=v}return}
    schKey=key;s.innerHTML='';schDots=[];
    for(const e of L.edges){const v=F[e.id]||0;if(!v)continue;const A=L.nodes[e.a].s,B=L.nodes[e.b].s;
      const p=mk('path',{d:`M${A[0]},${A[1]} Q${e.m2[0]},${e.m2[1]} ${B[0]},${B[1]}`,class:'se'+(e.red?' red':''),'stroke-width':3+v*10});
      const Lh=p.getTotalLength(),pt=p.getPointAtLength(Lh/2);mk('text',{x:pt.x,y:pt.y-10,class:'sl'}).textContent=e.l;
      for(let i=0;i<5;i++)schDots.push({id:e.id,p,L:Lh,o:i/5,i,s:v,c:mk('circle',{r:8,class:'sd'+(e.red?' red':'')})})}
    const bad=L.bad(S,C);
    for(const k in L.nodes){const [x,y]=L.nodes[k].s,g=mk('g',{class:'sn'+(bad[k]?' bad':'')});mk('rect',{x:x-85,y:y-30,width:170,height:60,rx:12},g);mk('text',{x,y:y+8},g).textContent=L.nodes[k].short||L.nodes[k].name}
  }
  const flist=()=>L.edges.filter(e=>!e.red||F[e.id]>0).map(e=>`<div class="fl"><span>${e.t}</span><em>${nf((F[e.id]||0)*100,0)}</em>${bar1((F[e.id]||0)*100,e.red?'red':'')}<p>${e.d}</p></div>`).join('');
  function paneFl(){
    const sl=(L.sliders||[]).map(o=>`<div class="sl2"><label for="s-${o.k}">${o.label}</label><output>${o.fmt(S[o.k])}</output><input type="range" id="s-${o.k}" data-k="${o.k}" min="${o.min}" max="${o.max}" step="${o.step}" value="${S[o.k]}"></div>`).join('');
    const btn=(b,cl)=>`<button class="btn${cl}${S[b.act]?' on':''}" data-act="${b.act}" aria-pressed="${!!S[b.act]}">${b.label}</button>`;
    return `<h2>Dòng tiền</h2><p>${L.flIntro}</p>
     <div class="status" data-live="story">${L.story(S,C)}</div>
     <div class="cbox"><div class="chd"><h3>Diễn biến theo ${L.unit||'tháng'}</h3><button class="cbig" type="button" data-big aria-label="Phóng to biểu đồ">⤢ Phóng to</button></div><div id="chart"></div><p class="note">Rê chuột lên biểu đồ để xem số từng ${L.unit||'tháng'}. Bấm vào chú thích để ẩn hoặc hiện một đường.</p></div>
     ${L.cmp?`<div class="cbox"><div class="chd"><h3>${L.cmp.title}</h3><button class="cbig" type="button" data-big aria-label="Phóng to biểu đồ">⤢ Phóng to</button></div><div class="row cmrow">${L.cmp.metrics.map(x=>`<button class="chip" data-cm="${x[0]}">${x[1]}</button>`).join('')}</div><div id="cmpc"></div><p class="note">${L.cmp.note||''}</p></div>`:''}
     ${sl?`<div class="box plain"><h3>Chỉnh giả định</h3>${sl}</div>`:''}
     ${L.scen?`<div class="box plain"><h3>${L.scenTitle||'Chọn kịch bản'}</h3>${L.scen.map(o=>btn(o,' sc')).join('')}${L.scenNote?`<p class="note">${L.scenNote}</p>`:''}</div>`:''}
     <div class="box warn"><h3>Cố tình làm hỏng</h3>${L.breaks.map(b=>btn(b,' x')).join('')}</div>
     <div class="box"><h3>Cầu chì bảo vệ</h3>${L.fuses.map(b=>btn(b,'')).join('')}<button class="btn rs" data-act="reset">Đặt lại</button></div>
     <h3>Sơ đồ</h3><svg id="sch" viewBox="0 0 960 600" role="img" aria-label="Sơ đồ dòng tiền đồng bộ với cảnh 3D"></svg>
     <h3>Cường độ từng dòng</h3><div id="flist">${flist()}</div>`;
  }
  function paneOv(){const T=S.tasks;return `<h2>${L.title}</h2>${L.overview}<div class="status" data-live="story">${L.story(S,C)}</div>
    <h3>Thử thách</h3><ul class="tasks">${L.tasks.map((t,i)=>`<li class="${T[i]?'ok':''}"><i></i><span>${t}</span></li>`).join('')}</ul>
    <p class="note" style="margin-top:10px">Hoàn thành ${T.filter(Boolean).length}/${T.length}${done?'. Bài đã được đánh dấu xong.':'.'} Mô hình minh họa đã đơn giản hóa, không phải dự báo.</p>
    ${GD?`<p style="margin-top:14px"><a class="btn" style="text-decoration:none" href="#guide">Đọc phần phân tích đầy đủ ↓</a></p>`:''}`}
  function paneBl(){const cls=k=>'blk'+(S.sel===k?' sel':'');const b=L.blocks(S,C);
    return `<h2>Các khối</h2><p>Bấm vào một khối trên sa bàn để nhảy tới nó.</p>`+Object.keys(b).map(k=>`<div class="${cls(k)}" id="b-${k}"><h4>${L.nodes[k]?L.nodes[k].name:k}</h4>${b[k]}</div>`).join('')}

  function chart(){
    const el=$('chart');if(!el||!window.DTChart)return;const h=S.hist;if(!h.length)return;
    const lab=d=>L.monthLabel?L.monthLabel(Object.assign({},S,{m:d.m})):`${L.unit||'tháng'} ${d.m}`;
    DTChart.draw(el,{title:'Diễn biến mô phỏng',x:h.map(lab),series:L.series.map((sr,j)=>({name:sr.lab,col:sr.col,data:h.map(d=>d.s[j])})),yMin:L.chartRange[0],yMax:L.chartRange[1],pad:24,h:el.closest('.big')?Math.max(260,innerHeight*0.62):160,dec:1});
    if(L.cmp)cmpChart();
  }
  let cmpKey='',cmpData=null;
  function cmpChart(){const el=$('cmpc');if(!el)return;const key=JSON.stringify((L.sliders||[]).map(o=>S[o.k]))+S.t+S.cmpM;
    if(key!==cmpKey){cmpKey=key;cmpData=L.cmp.run(S)}
    const m=S.cmpM||L.cmp.metrics[0][0],mt=L.cmp.metrics.find(x=>x[0]===m);
    document.querySelectorAll('[data-cm]').forEach(b=>b.classList.toggle('on',b.dataset.cm===m));
    DTChart.draw(el,{title:mt[1],x:cmpData.x,series:cmpData.runs.map(r=>({name:r.name,col:r.col,data:r.rows.map(v=>v[m]),dash:r.dash})),unit:mt[2]||'',h:el.closest('.big')?Math.max(260,innerHeight*0.62):170,dec:mt[3]??1})}
  function ticks(){const t=L.tickers(S,C),h0=S.hist[0];
    $('tick').innerHTML=t.map(([l,v,d],i)=>{const b=h0?h0.t[i]:v,ch=b?(v/b-1)*100:0;return `<div class="${ch>=0?'up':''}">${l} <b>${nf(v,d??0)}</b><em>${ch>=0?'▲':'▼'}${nf(Math.abs(ch),0)}%</em></div>`}).join('');
    const n=S.tasks.filter(Boolean).length;$('goal').textContent=`Thử thách ${n}/${S.tasks.length}`;$('goal').classList.toggle('ok',n===S.tasks.length)}
  function snap(){S.hist.push({m:S.m,s:L.series.map(sr=>sr.fn(S,C)),t:L.tickers(S,C).map(x=>x[1])});if(S.hist.length>36)S.hist.shift()}
  function setTabs(){for(const x of $('tabs').children)x.setAttribute('aria-selected',x.dataset.t===S.tab)}
  let lastTab='';
  function render(full){
    C=L.calc(S);F=L.flows(S,C);
    $('rOut').textContent=L.main.show(S);if(document.activeElement!==$('r'))$('r').value=S[L.main.k];$('rNote').textContent=L.main.note(S,C);
    document.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',+b.dataset.p===S[L.main.k]));
    $('mon').textContent=L.monthLabel?L.monthLabel(S):S.m;$('play').textContent=S.play?'❚❚':'▶';$('play').setAttribute('aria-label',S.play?'Tạm dừng thời gian':'Chạy thời gian');
    const pane=$('pane');
    if(full||S.tab!==lastTab||S.tab!=='fl'){const sc=pane.scrollTop;pane.innerHTML=S.tab==='fl'?paneFl():S.tab==='ov'?paneOv():S.tab==='bl'?paneBl():`<h2>Toán</h2>${L.maths(S,C)}`;if(S.tab===lastTab)pane.scrollTop=sc;schKey=''}
    else{pane.querySelectorAll('[data-live=story]').forEach(e=>e.innerHTML=L.story(S,C));const fl=$('flist');if(fl)fl.innerHTML=flist();
      pane.querySelectorAll('[data-act]').forEach(b=>{if(b.dataset.act!=='reset'){const on=!!S[b.dataset.act];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}
    lastTab=S.tab;
    if(S.tab==='fl')drawSch();
    chart();ticks();
    if(G){const V=L.labels(S,C),bad=L.bad(S,C);for(const k in G.LB){G.LB[k].querySelector('span').textContent=V[k]||'';G.LB[k].classList.toggle('bad',!!bad[k]);G.LB[k].classList.toggle('sel',S.sel===k)}}
  }
  function check(){L.check(S,C);if(!done&&S.tasks.every(Boolean)){done=true;try{localStorage.setItem('fin-'+L.id,'1')}catch(e){}prog()}}
  let SPD=1,STOP=0,stopAt=0;try{SPD=+localStorage.getItem('fin-speed')||1}catch(e){}
  function adv(){S.m++;L.step(S,L.calc(S));C=L.calc(S);snap();check()}
  function tick(){if(!S.play)return;adv();if(STOP&&S.m>=stopAt){S.play=false;STOP=0;tUI()}render()}
  function loop(){tick();setTimeout(loop,900/SPD)}
  function tUI(){$('tSp').textContent=String(SPD).replace('.',',')+'×';
    document.querySelectorAll('[data-sp]').forEach(b=>b.classList.toggle('on',+b.dataset.sp===SPD));
    document.querySelectorAll('[data-so]').forEach(b=>b.classList.toggle('on',+b.dataset.so===STOP));
    $('tNote').textContent=`Mỗi ${L.unit||'tháng'} trong mô hình ứng với ${String(+(0.9/SPD).toFixed(2)).replace('.',',')} giây.`+(STOP?` Sẽ dừng ở ${L.unit||'tháng'} ${stopAt}.`:'')}

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tt=0,last=performance.now();const smooth={};
  let DT=0.016;const sm=(k,v,rate=5)=>smooth[k]=smooth[k]==null?v:smooth[k]+(v-smooth[k])*(1-Math.exp(-DT*rate));
  const vv=()=>new THREE.Vector3();let VP=null;
  function frame(now){
    requestAnimationFrame(frame);
    const dt=Math.min(0.05,(now-last)/1000);last=now;DT=dt;if(S.play&&!still)tt+=dt;
    for(const d of schDots){if(!still)d.ph=((d.ph??d.o)+dt*(0.1+d.s*0.25))%1;const u=still?d.o:d.ph,p=d.p.getPointAtLength(u*d.L);d.c.setAttribute('cx',p.x);d.c.setAttribute('cy',p.y)}
    if(!G||document.hidden||!G.onScreen)return;
    const {T,cam,R,sc,LB,H,pads}=G;G.perf(dt);G.update(dt);
    const run=S.play&&!still;
    for(const e of L.edges){const s=F[e.id]||0;e.sv+=(s-e.sv)*(1-Math.exp(-dt*3));
      const show=!e.red||s>0;e.vis+=((show?1:0)-e.vis)*(1-Math.exp(-dt*5));e.tube.visible=e.vis>0.02;e.tube.scale.setScalar(1);
      e.glow.material.opacity=e.red?0.25*e.vis*(0.6+0.4*Math.sin(tt*6)):Math.min(0.22,e.sv*0.35);e.glow.visible=e.glow.material.opacity>0.01;
      if(run)e.ph=(e.ph+dt*(0.07+e.sv*0.16))%1;
      const n=e.sv*12,cnt=e.coins.length;
      e.coins.forEach((c,i)=>{const sz=clamp(n-i,0,1)*e.vis;if(sz<0.03){c.visible=false;return}c.visible=true;
        const u=(e.ph+i/cnt)%1,p=e.curve.getPointAt(u),edge=Math.min(1,u*8,(1-u)*8);c.position.set(p.x,p.y+0.44+Math.sin((u*cnt+tt*2)*1.3)*0.06,p.z);c.scale.setScalar(sz*edge);c.rotation.y=u*20})}
    const Vs=L.vis(S,C),hv=G.hov;
    for(const k in H){const h=H[k],v=Vs[k]||{},g=G.grp[k];
      const lift=sm(k+'L',(hv===k?0.45:0)+(S.sel===k?0.2:0),10);g.position.y=lift;
      pads[k].material.opacity=sm(k+'P',hv===k?0.55:S.sel===k?0.4:0,8);
      if(LB[k])LB[k].classList.toggle('hov',hv===k);
      if(h.dial)h.dial.rotation.z=(1-sm(k+'d',v.dial??0,3))*Math.PI*1.1-0.05*Math.PI-Math.PI/2;
      if(h.vault){const bad=v.bad||v.dead;h.vault.material.color.set(v.dead?0x5a2b22:bad?0xc8371e:0x9aa3ad);h.vault.scale.setScalar(bad&&!still?1+0.08*Math.sin(tt*10):1);g.rotation.z=sm(k+'z',v.dead?0.06:0,3)}
      if(h.pile){const n=sm(k+'pl',clamp((v.pile??1)*10,0,10),3);h.pile.forEach((c,i)=>{const f=clamp(n-i,0,1);c.visible=f>0.02;c.scale.set(1,Math.max(0.01,f),1)})}
      if(h.piggy){const s=0.8+sm(k+'p',v.piggy??0.4,3)*0.9;h.piggy.scale.set(1.2*s,0.9*s,0.9*s)}
      if(h.smoke){const a=sm(k+'sm',v.smoke??0.8,2);h.smoke.forEach((m,i)=>{const q=((tt*0.35+i/8)%1);m.visible=i<Math.ceil(a*8);m.position.set(2.4+q*1.6,7+q*4,-1.2-q*0.6);m.scale.setScalar(0.6+q*1.4);m.material.opacity=0.9*(1-q)*clamp(a*8-i,0,1)})}
      if(h.globe&&!still)h.globe.rotation.y+=dt*0.25;
      if(h.stack)h.stack.scale.y=Math.max(0.25,sm(k+'s',v.stack??1,3));
      if(h.bars){const st=sm(k+'b',v.bars??1,3);h.bars.forEach(m=>{const hh=m.userData.h*st;m.scale.y=hh;m.position.y=0.3+hh/2})}
      if(h.gbars){const n=sm(k+'g',clamp((v.gold??0.6)*11,1,11),3);h.gbars.forEach((m,i)=>{const f=clamp(n-i,0,1);m.visible=f>0.02;m.scale.setScalar(Math.max(0.01,f))})}
      if(h.fill){const f=clamp(sm(k+'f',v.fill??0.5,3),0.02,1);h.fill.scale.y=f;h.fill.position.y=0.3+2*f;h.fill.material.color.lerp(new T.Color(v.fillBad?0xc8371e:(L.nodes[k].gaugeColor||0x2a8c82)),1-Math.exp(-dt*4))}
      if(h.ceil){h.ceil.position.y=0.11+6*clamp(sm(k+'cl',v.ceil??0.9,3),0.05,1);const d=clamp(sm(k+'c',v.debt??0.5,3),0.03,1);h.debt.scale.y=6*d;h.debt.position.y=3*d;h.debt.material.color.lerp(new T.Color(v.debt>=v.ceil-0.01?0xc8371e:0x5b8fd6),1-Math.exp(-dt*4))}
      if(h.flag)h.flag.scale.x=still?1:1+0.08*Math.sin(tt*6);
      if(h.cont){const n=sm(k+'ct',clamp(v.cont??1,0,1)*6,3);h.cont.forEach((c,i)=>{const f=clamp(n-i,0,1);c.visible=f>0.02;c.scale.set(1,Math.max(0.01,f),1)});h.arm.rotation.y=still?0:Math.sin(tt*0.6)*0.25}
      if(h.chest){const s=0.5+clamp(sm(k+'x',v.chest??0.5,3),0,1.2)*0.9;h.chest.scale.setScalar(s)}
    }
    R.render(sc,cam);
    const w=G.W(),hh=G.Hh();VP=VP||vv();
    for(const k in LB){const n=L.nodes[k];VP.set(n.x,n.h+G.grp[k].position.y,n.z).project(cam);
      const x=(VP.x+1)/2*w,y=(1-VP.y)/2*hh,el=LB[k];
      if(VP.z<1){el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-100%)`;el.style.visibility=''}else el.style.visibility='hidden'}
  }

  // events
  $('r').addEventListener('input',e=>{L.main.set(S,+e.target.value);check();render()});
  document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{L.main.set(S,+b.dataset.p);check();render()}));
  $('play').addEventListener('click',()=>{S.play=!S.play;render()});
  $('tBtn').addEventListener('click',e=>{const o=$('tset').hidden;$('tset').hidden=!o;e.currentTarget.setAttribute('aria-expanded',o);tUI()});
  document.addEventListener('click',e=>{if(!$('tset').hidden&&!e.target.closest('.tw')){$('tset').hidden=true;$('tBtn').setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('tset').hidden){$('tset').hidden=true;$('tBtn').setAttribute('aria-expanded','false');$('tBtn').focus()}});
  $('tset').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.sp){SPD=+b.dataset.sp;try{localStorage.setItem('fin-speed',SPD)}catch(e){}}
    if(b.dataset.st){S.play=false;for(let i=0;i<+b.dataset.st;i++)adv()}
    if(b.dataset.so!=null){STOP=+b.dataset.so;stopAt=S.m+STOP;if(STOP)S.play=true}
    tUI();render()});
  $('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.tab=b.dataset.t;setTabs();render(true)});
  const doAct=a=>{if(a==='reset'){const k=S.tasks,tab=S.tab;S=fresh();S.tasks=k;S.tab=tab;C=L.calc(S);snap()}else if(L.actions&&L.actions[a])L.actions[a](S);else S[a]=!S[a];check();render()};
  $('pane').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)doAct(b.dataset.act);
    const cm=e.target.closest('[data-cm]');if(cm){S.cmpM=cm.dataset.cm;chart()}
    const bg=e.target.closest('[data-big]');if(bg){const c=bg.closest('.cbox'),on=!c.classList.contains('big');c.classList.toggle('big',on);bg.textContent=on?'✕ Thu nhỏ':'⤢ Phóng to';document.body.classList.toggle('chartbig',on);chart()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const c=document.querySelector('.cbox.big');if(c)c.querySelector('[data-big]').click()}});
  $('vRs').addEventListener('click',()=>doAct('reset'));
  $('vLab').addEventListener('click',e=>{const b=e.currentTarget,on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$('labels').classList.toggle('off',!on)});
  $('pane').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;S[k]=+e.target.value;e.target.previousElementSibling.textContent=(L.sliders.find(o=>o.k===k)).fmt(S[k]);check();render()});
  setTimeout(()=>{const h=$('hint');if(h)h.classList.add('gone')},7000);
  // toc highlight
  const tocA=[...document.querySelectorAll('.toc a[href^="#g-"]')];
  if(tocA.length){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){tocA.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}},{rootMargin:'-30% 0px -60% 0px'});
    tocA.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)io.observe(t)})}

  function start(d){
    if(d&&typeof d==='object'&&d.lesson===L.id&&d.S)S=Object.assign(fresh(),d.S);
    try{if(!window.THREE||!THREE.OrbitControls)throw new Error('three.js chưa tải');G=makeScene(L,api);requestAnimationFrame(()=>$('cv').classList.add('ready'))}catch(err){$('nogl').style.display='grid';$('cv').style.display='none';console.warn(err)}
    setTabs();C=L.calc(S);if(!S.hist.length)snap();render(true);
    tUI();setTimeout(loop,900/SPD);requestAnimationFrame(frame);if(window.DTChart)DTChart.mountAll(document);
  }
  window.claude?.hot?.snapshot?.(()=>({lesson:L.id,S}));
  window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
return {run,ui,CH,LIVE,topbar,wireTop,ORDER};
})();
