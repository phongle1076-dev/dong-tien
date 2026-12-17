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
 ['Cổ phiếu, trái phiếu, vàng, bạc',['Giá cổ phiếu đến từ đâu?','Vì sao lãi suất tăng thì trái phiếu giảm giá?','Vì sao người ta chạy về vàng khi sợ?','Đường cong lợi suất đảo ngược báo hiệu gì?','Vì sao không bỏ hết trứng vào một giỏ?']]
];
const LIVE=['3.2','4.1','4.2','4.3','4.4'];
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
function shell(L){
  document.body.innerHTML=`<div class="app">
<header>
 <svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3 42 13.5v21L24 45 6 34.5v-21z" fill="none" stroke="#1e2235" stroke-width="3.5" stroke-linejoin="round"/><circle cx="24" cy="24" r="9" fill="#e2a72e" stroke="#1e2235" stroke-width="3"/><path d="M24 18v12M21 21h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" fill="none" stroke="#1e2235" stroke-width="2"/></svg>
 <div class="brand"><a href="../"><b>DÒNG TIỀN VẬN HÀNH</b></a><small>Gạt · Làm hỏng · Hiểu</small></div>
 <div class="hright">
  <div class="pcard"><div><b id="pch"></b><div class="pbar"><i id="pbar"></i></div></div><strong id="pnum"></strong></div>
  <div class="clock" id="clock"></div>
 </div>
</header>
<section class="stage" id="stage" aria-label="Sa bàn 3D các dòng tiền. Kéo để xoay, cuộn để phóng to.">
 <canvas id="cv"></canvas>
 <div class="labels" id="labels"></div>
 <div class="nogl" id="nogl">Trình duyệt này không vẽ được cảnh 3D. Sơ đồ dòng tiền ở tab bên phải vẫn hoạt động.</div>
 <div class="huds" id="huds">
 <div class="hud h-rate">
  <div class="row"><h3>${L.main.label}</h3><span class="month">Tháng <b id="mon">0</b></span></div>
  <div class="big"><output id="rOut"></output><small id="rNote"></small></div>
  <input type="range" id="r" min="${L.main.min}" max="${L.main.max}" step="${L.main.step}" aria-label="${L.main.label}">
  <div class="row">${L.main.presets.map(p=>`<button class="chip" data-p="${p}">${L.main.fmt(p)}</button>`).join('')}
   <button class="chip on" id="play" style="margin-left:auto">❚❚</button></div>
 </div>
 <div class="hud h-chart">
  <h3>Diễn biến theo tháng</h3>
  <svg id="chart" role="img" aria-label="Biểu đồ diễn biến theo tháng"></svg>
  <div class="tick" id="tick"></div>
 </div>
 </div>
 <div class="hint" id="hint">Kéo để xoay · Cuộn để phóng to · Bấm vào một khối để xem chi tiết</div>
 <div class="tools" role="toolbar" aria-label="Góc nhìn">
  <button id="vL" aria-label="Xoay trái" title="Xoay trái">↺</button><button id="vR" aria-label="Xoay phải" title="Xoay phải">↻</button>
  <button id="vO" aria-label="Thu nhỏ" title="Thu nhỏ">−</button><button id="vI" aria-label="Phóng to" title="Phóng to">+</button>
  <button id="vH" aria-label="Góc nhìn ban đầu" title="Góc nhìn ban đầu">⌂</button><button id="vT" aria-label="Nhìn từ trên xuống" title="Nhìn từ trên xuống">▣</button>
 </div>
</section>
<aside class="panel">
 <div class="tabs" role="tablist" id="tabs">
  <button role="tab" data-t="ov">Tổng quan</button><button role="tab" data-t="bl">Các khối</button><button role="tab" data-t="fl">Dòng tiền</button><button role="tab" data-t="mt">Toán</button>
 </div>
 <div class="pane" id="pane" role="tabpanel"></div>
</aside>
<nav class="strip" aria-label="Bài học">
 <div class="chsel"><label for="chs">Chương</label><select id="chs"></select></div>
 <div id="cards" style="display:contents"></div>
</nav></div>`;
}

/* ---------- 3D builders ---------- */
function makeScene(L,api){
  const T=THREE,cv=$('cv');
  const R=new T.WebGLRenderer({canvas:cv,antialias:true});
  R.setPixelRatio(Math.min(2,devicePixelRatio));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0xefe6d3);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,0.1,400);
  const V=L.view||{},tgt=new T.Vector3(...(V.tgt||[2.5,0,1])),home=new T.Vector3(28,37,44).multiplyScalar(V.zoom||1).add(tgt);cam.position.copy(home);
  const ctl=new T.OrbitControls(cam,cv);ctl.target.copy(tgt);ctl.enableDamping=true;ctl.maxPolarAngle=1.35;ctl.minDistance=18;ctl.maxDistance=110;ctl.screenSpacePanning=true;ctl.update();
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
  // pipes and coins
  const coinGeo=new T.CylinderGeometry(0.34,0.34,0.14,18),coinMat=mat(0xe2a72e),coinRed=mat(0xc8371e);
  for(const e of L.edges){const A=L.nodes[e.a],B=L.nodes[e.b];
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(A.x,0.45,A.z),new T.Vector3(e.m3[0],0.45,e.m3[1]),new T.Vector3(B.x,0.45,B.z));
    const tube=new T.Mesh(new T.TubeGeometry(curve,64,0.26,10,false),mat(e.red?0xe3a194:0x6a7490));tube.receiveShadow=tube.castShadow=true;
    tube.add(new T.Mesh(new T.TubeGeometry(curve,64,0.33,10,false),ol));sc.add(tube);e.curve=curve;e.tube=tube;
    e.coins=[];for(let i=0;i<12;i++){const c=new T.Mesh(coinGeo,e.red?coinRed:coinMat);c.castShadow=true;const co=new T.Mesh(coinGeo,ol);co.scale.setScalar(1.25);c.add(co);sc.add(c);e.coins.push(c)}}
  // labels
  const LB={};$('labels').innerHTML=Object.keys(L.nodes).map(k=>`<div class="lab" id="l-${k}" data-k="${k}"><div><b>${L.nodes[k].name}</b><span></span></div></div>`).join('');
  for(const k in L.nodes)LB[k]=$('l-'+k);
  $('labels').addEventListener('click',e=>{const l=e.target.closest('.lab');if(l)api.pick(l.dataset.k)});
  const ray=new T.Raycaster(),mv=new T.Vector2();let down=null;
  cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
  cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;const r=cv.getBoundingClientRect();mv.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mv,cam);
    const hit=ray.intersectObjects(Object.values(grp),true)[0];if(!hit)return;let o=hit.object;while(o&&!o.userData.k)o=o.parent;if(o)api.pick(o.userData.k)});
  const rot=a=>{const p=cam.position.clone().sub(ctl.target);p.applyAxisAngle(new T.Vector3(0,1,0),a);cam.position.copy(ctl.target).add(p)};
  const zoom=f=>{const p=cam.position.clone().sub(ctl.target).multiplyScalar(f);if(p.length()>18&&p.length()<110)cam.position.copy(ctl.target).add(p)};
  $('vL').onclick=()=>rot(Math.PI/6);$('vR').onclick=()=>rot(-Math.PI/6);$('vI').onclick=()=>zoom(0.85);$('vO').onclick=()=>zoom(1.18);
  $('vH').onclick=()=>{ctl.target.copy(tgt);cam.position.copy(home)};$('vT').onclick=()=>{ctl.target.copy(tgt);cam.position.set(tgt.x+0.01,62,8)};
  addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea'))return;if(e.key==='q'||e.key==='Q')rot(Math.PI/12);if(e.key==='e'||e.key==='E')rot(-Math.PI/12)});
  const ro=new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;
    const off=w>700&&innerWidth>900?Math.min(130,w*0.12):0;cam.fov=w/h<1.1?54:32;
    if(off)cam.setViewOffset(w,h,-off,0,w,h);else cam.clearViewOffset();cam.updateProjectionMatrix()});ro.observe(cv);
  return {T,R,sc,cam,ctl,LB,grp,H};
}

/* ---------- lesson runtime ---------- */
function run(L){
  shell(L);
  const [ci,li]=L.id.split('.').map(Number);
  let S;
  const fresh=()=>Object.assign({m:0,play:true,tab:'fl',sel:null,tasks:L.tasks.map(()=>0),hist:[]},L.fresh());
  S=fresh();
  let done=isDone(L.id);
  // header + strip
  $('chs').innerHTML=CH.map((c,i)=>`<option value="${i}"${i===ci-1?' selected':''}>${i+1}. ${c[0]}</option>`).join('');
  function prog(){const ls=CH[ci-1][1],n=ls.filter((_,i)=>isDone(`${ci}.${i+1}`)).length;$('pch').textContent=`Chương ${ci}`;$('pnum').textContent=`${n}/${ls.length}`;$('pbar').style.width=(n/ls.length*100)+'%'}
  function cards(){const c=+$('chs').value;$('cards').innerHTML=CH[c][1].map((l,i)=>{const id=`${c+1}.${i+1}`,live=LIVE.includes(id),cur=id===L.id;
    return `<a class="lc${cur?' on':''}${isDone(id)?' done':''}" href="${live?'./'+id.replace('.','-')+'.html':'#'}" ${cur?'aria-current="page"':''} ${live?'':'aria-disabled="true"'}><span>${id}</span><div>${l}${live?'':'<em>Sắp có</em>'}</div></a>`}).join('')}
  $('chs').addEventListener('change',cards);
  $('cards').addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.getAttribute('aria-disabled'))e.preventDefault()});
  const clock=()=>{const d=new Date();$('clock').innerHTML=d.toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'})+'<br>'+d.toLocaleTimeString('vi-VN')};
  prog();cards();clock();setInterval(clock,1000);

  let C=L.calc(S),F=L.flows(S,C),G=null,schDots=[];
  const api={pick(k){S.sel=k;S.tab='bl';setTabs();render();const el=$('b-'+k);if(el)el.scrollIntoView({block:'nearest',behavior:'smooth'})}};

  function drawSch(){
    const s=$('sch');if(!s)return;schDots=[];
    const NS='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||s).appendChild(e);return e};
    for(const e of L.edges){const v=F[e.id]||0;if(!v)continue;const A=L.nodes[e.a].s,B=L.nodes[e.b].s;
      const p=mk('path',{d:`M${A[0]},${A[1]} Q${e.m2[0]},${e.m2[1]} ${B[0]},${B[1]}`,class:'se'+(e.red?' red':''),'stroke-width':3+v*10});
      const Lh=p.getTotalLength(),pt=p.getPointAtLength(Lh/2);mk('text',{x:pt.x,y:pt.y-10,class:'sl'}).textContent=e.l;
      const n=Math.max(1,Math.round(v*5));for(let i=0;i<n;i++)schDots.push({p,L:Lh,o:i/n,s:v,c:mk('circle',{r:8,class:'sd'+(e.red?' red':'')})})}
    const bad=L.bad(S,C);
    for(const k in L.nodes){const [x,y]=L.nodes[k].s,g=mk('g',{class:'sn'+(bad[k]?' bad':'')});mk('rect',{x:x-85,y:y-30,width:170,height:60,rx:12},g);mk('text',{x,y:y+8},g).textContent=L.nodes[k].short||L.nodes[k].name}
  }
  function paneFl(){
    const sl=(L.sliders||[]).map(o=>`<div class="sl2"><label for="s-${o.k}">${o.label}</label><output>${o.fmt(S[o.k])}</output><input type="range" id="s-${o.k}" data-k="${o.k}" min="${o.min}" max="${o.max}" step="${o.step}" value="${S[o.k]}"></div>`).join('');
    const btn=(b,cl)=>`<button class="btn${cl}${S[b.act]?' on':''}" data-act="${b.act}">${b.label}</button>`;
    return `<h2>Dòng tiền</h2><p>${L.flIntro}</p>
     <div class="status">${L.story(S,C)}</div>
     ${sl?`<div class="box" style="background:#fff;border-color:var(--line)"><h3 style="margin-top:0">Công tắc khác</h3>${sl}</div>`:''}
     <div class="box warn"><h3 style="margin-top:0">Cố tình làm hỏng</h3>${L.breaks.map(b=>btn(b,' x')).join('')}</div>
     <div class="box"><h3 style="margin-top:0">Cầu chì bảo vệ</h3>${L.fuses.map(b=>btn(b,'')).join('')}<button class="btn" data-act="reset" style="border-color:var(--line);color:var(--ink)">Đặt lại</button></div>
     <h3>Sơ đồ</h3><svg id="sch" viewBox="0 0 960 600" role="img" aria-label="Sơ đồ dòng tiền đồng bộ với cảnh 3D"></svg>
     <h3>Cường độ từng dòng</h3>
     ${L.edges.filter(e=>!e.red||F[e.id]>0).map(e=>`<div class="fl"><span>${e.t}</span><em>${nf((F[e.id]||0)*100,0)}</em>${bar1((F[e.id]||0)*100,e.red?'red':'')}<p>${e.d}</p></div>`).join('')}`;
  }
  function paneOv(){const T=S.tasks;return `<h2>${L.title}</h2>${L.overview}<div class="status">${L.story(S,C)}</div>
    <h3>Thử thách</h3><ul class="tasks">${L.tasks.map((t,i)=>`<li class="${T[i]?'ok':''}"><i></i><span>${t}</span></li>`).join('')}</ul>
    <p class="note" style="margin-top:10px">Hoàn thành ${T.filter(Boolean).length}/${T.length}${done?'. Bài đã được đánh dấu xong.':'.'} Mô hình minh họa đã đơn giản hóa, không phải dự báo.</p>`}
  function paneBl(){const cls=k=>'blk'+(S.sel===k?' sel':'');const b=L.blocks(S,C);
    return `<h2>Các khối</h2><p>Bấm vào một khối trên sa bàn để nhảy tới nó.</p>`+Object.keys(b).map(k=>`<div class="${cls(k)}" id="b-${k}"><h4>${L.nodes[k]?L.nodes[k].name:k}</h4>${b[k]}</div>`).join('')}

  function chart(){
    const s=$('chart'),W=s.clientWidth||300,Hh=s.clientHeight||130,h=S.hist,p={l:22,r:100,t:8,b:16};if(!h.length){s.innerHTML='';return}
    const [y0,y1]=L.chartRange,n=Math.max(24,h.length),X=i=>p.l+i/(n-1)*(W-p.l-p.r),Y=v=>Hh-p.b-(clamp(v,y0,y1)-y0)/(y1-y0)*(Hh-p.t-p.b);
    let o='';const st=(y1-y0)/4;for(let i=0;i<=4;i++){const g=y0+st*i;o+=`<line x1="${p.l}" x2="${W-p.r}" y1="${Y(g)}" y2="${Y(g)}" stroke="#e6ddca"/><text x="${p.l-4}" y="${Y(g)+4}" font-size="10" fill="#6b6658" text-anchor="end">${nf(g,0)}</text>`}
    const ends=[];
    L.series.forEach((sr,j)=>{o+=`<polyline fill="none" stroke="${sr.col}" stroke-width="2.5" stroke-linejoin="round" points="${h.map((d,i)=>X(i).toFixed(1)+','+Y(d.s[j]).toFixed(1)).join(' ')}"/>`;
      const v=h[h.length-1].s[j];ends.push({y:Y(v),t:`${sr.lab} ${nf(v,1)}`,col:sr.col,x:X(h.length-1)})});
    ends.sort((a,b)=>a.y-b.y);for(let i=1;i<ends.length;i++)if(ends[i].y-ends[i-1].y<12)ends[i].y=ends[i-1].y+12;
    for(const e of ends)o+=`<circle cx="${e.x}" cy="${e.y}" r="3" fill="${e.col}"/><text x="${W-p.r+4}" y="${e.y+4}" font-size="10.5" font-weight="700" fill="${e.col}">${e.t}</text>`;
    o+=`<text x="${p.l}" y="${Hh-2}" font-size="10" fill="#6b6658">tháng ${h[0].m}</text><text x="${W-p.r}" y="${Hh-2}" font-size="10" fill="#6b6658" text-anchor="end">${n-1+h[0].m}</text>`;
    s.innerHTML=o;
  }
  function ticks(){const t=L.tickers(S,C),h0=S.hist[0];
    $('tick').innerHTML=t.map(([l,v,d],i)=>{const b=h0?h0.t[i]:v,ch=b?(v/b-1)*100:0;return `<div>${l}<b>${nf(v,d??0)}</b><em class="${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'} ${nf(Math.abs(ch),0)}%</em></div>`}).join('')}
  function snap(){S.hist.push({m:S.m,s:L.series.map(sr=>sr.fn(S,C)),t:L.tickers(S,C).map(x=>x[1])});if(S.hist.length>36)S.hist.shift()}
  function setTabs(){for(const x of $('tabs').children)x.setAttribute('aria-selected',x.dataset.t===S.tab)}
  function render(){
    C=L.calc(S);F=L.flows(S,C);
    $('rOut').textContent=L.main.show(S);$('r').value=S[L.main.k];$('rNote').textContent=L.main.note(S,C);
    $('mon').textContent=L.monthLabel?L.monthLabel(S):S.m;$('play').textContent=S.play?'❚❚':'▶';$('play').setAttribute('aria-label',S.play?'Tạm dừng thời gian':'Chạy thời gian');
    $('pane').innerHTML=S.tab==='fl'?paneFl():S.tab==='ov'?paneOv():S.tab==='bl'?paneBl():`<h2>Toán</h2>${L.maths(S,C)}`;
    if(S.tab==='fl')drawSch();
    chart();ticks();
    if(G){const V=L.labels(S,C),bad=L.bad(S,C);for(const k in G.LB){G.LB[k].querySelector('span').textContent=V[k]||'';G.LB[k].classList.toggle('bad',!!bad[k]);G.LB[k].classList.toggle('sel',S.sel===k)}}
  }
  function check(){L.check(S,C);if(!done&&S.tasks.every(Boolean)){done=true;try{localStorage.setItem('fin-'+L.id,'1')}catch(e){}prog();cards()}}
  function tick(){if(!S.play)return;S.m++;L.step(S,L.calc(S));C=L.calc(S);snap();check();render()}

  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tt=0,last=performance.now();const smooth={};const sm=(k,v,a=0.08)=>smooth[k]=smooth[k]==null?v:smooth[k]+(v-smooth[k])*a;
  function frame(now){
    const dt=Math.min(0.05,(now-last)/1000);last=now;if(S.play&&!still)tt+=dt;
    for(const d of schDots){const u=still?d.o:(tt*(0.12+d.s*0.2)+d.o)%1,p=d.p.getPointAtLength(u*d.L);d.c.setAttribute('cx',p.x);d.c.setAttribute('cy',p.y)}
    if(G){const {T,cam,R,sc,LB,H}=G;
      for(const e of L.edges){const s=F[e.id]||0,n=Math.round(s*10);e.tube.visible=!e.red||s>0;
        e.coins.forEach((c,i)=>{if(i>=n||!e.tube.visible){c.visible=false;return}c.visible=true;const u=still?(i+0.5)/n:(tt*(0.09+s*0.12)+i/n)%1;const p=e.curve.getPointAt(u);c.position.set(p.x,p.y+0.42,p.z)})}
      const V=L.vis(S,C);
      for(const k in H){const h=H[k],v=V[k]||{};
        if(h.dial)h.dial.rotation.z=(1-sm(k+'d',v.dial??0))*Math.PI*1.1-0.05*Math.PI-Math.PI/2;
        if(h.vault){const bad=v.bad||v.dead;h.vault.material.color.set(v.dead?0x5a2b22:bad?0xc8371e:0x9aa3ad);h.vault.scale.setScalar(bad&&!still?1+0.08*Math.sin(tt*10):1);G.grp[k].rotation.z=v.dead?0.06:0}
        if(h.pile){const n=Math.round(clamp((v.pile??1)*10,0,10));h.pile.forEach((c,i)=>c.visible=i<n)}
        if(h.piggy){const s=0.8+sm(k+'p',v.piggy??0.4)*0.9;h.piggy.scale.set(1.2*s,0.9*s,0.9*s)}
        if(h.smoke){const a=v.smoke??0.8;h.smoke.forEach((m,i)=>{const q=((tt*0.35+i/8)%1);m.visible=i<Math.round(a*8);m.position.set(2.4+q*1.6,7+q*4,-1.2-q*0.6);m.scale.setScalar(0.6+q*1.4);m.material.opacity=0.9*(1-q)})}
        if(h.globe&&!still)h.globe.rotation.y+=dt*0.25;
        if(h.stack)h.stack.scale.y=Math.max(0.25,sm(k+'s',v.stack??1));
        if(h.bars){const st=sm(k+'b',v.bars??1);h.bars.forEach(m=>{const hh=m.userData.h*st;m.scale.y=hh;m.position.y=0.3+hh/2})}
        if(h.gbars){const n=clamp(Math.round((v.gold??0.6)*11),1,11);h.gbars.forEach((m,i)=>m.visible=i<n)}
        if(h.fill){const f=clamp(sm(k+'f',v.fill??0.5),0.02,1);h.fill.scale.y=f;h.fill.position.y=0.3+2*f;h.fill.material.color.set(v.fillBad?0xc8371e:(L.nodes[k].gaugeColor||0x2a8c82))}
        if(h.ceil){h.ceil.position.y=0.11+6*clamp(v.ceil??0.9,0.05,1);const d=clamp(sm(k+'c',v.debt??0.5),0.03,1);h.debt.scale.y=6*d;h.debt.position.y=3*d;h.debt.material.color.set(v.debt>=v.ceil-0.01?0xc8371e:0x5b8fd6)}
        if(h.flag)h.flag.scale.x=still?1:1+0.08*Math.sin(tt*6);
        if(h.cont){const n=Math.round(clamp(v.cont??1,0,1)*6);h.cont.forEach((c,i)=>c.visible=i<n);h.arm.rotation.y=still?0:Math.sin(tt*0.6)*0.25}
        if(h.chest){const s=0.5+clamp(sm(k+'x',v.chest??0.5),0,1.2)*0.9;h.chest.scale.setScalar(s)}
      }
      G.ctl.update();R.render(sc,cam);
      const w=R.domElement.clientWidth,hh=R.domElement.clientHeight,vv=new T.Vector3();
      for(const k in LB){const n=L.nodes[k];vv.set(n.x,n.h,n.z).project(cam);LB[k].style.left=((vv.x+1)/2*w)+'px';LB[k].style.top=((1-vv.y)/2*hh)+'px';LB[k].style.display=vv.z<1?'':'none'}
    }
    requestAnimationFrame(frame);
  }

  // events
  $('r').addEventListener('input',e=>{L.main.set(S,+e.target.value);check();render()});
  document.querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',()=>{L.main.set(S,+b.dataset.p);check();render()}));
  $('play').addEventListener('click',()=>{S.play=!S.play;render()});
  $('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S.tab=b.dataset.t;setTabs();render()});
  $('pane').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
    if(a==='reset'){const k=S.tasks,tab=S.tab;S=fresh();S.tasks=k;S.tab=tab;C=L.calc(S);snap()}else if(L.actions&&L.actions[a])L.actions[a](S);else S[a]=!S[a];
    check();render()});
  $('pane').addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;S[k]=+e.target.value;e.target.previousElementSibling.textContent=(L.sliders.find(o=>o.k===k)).fmt(S[k]);check();C=L.calc(S);F=L.flows(S,C)});
  $('pane').addEventListener('change',e=>{if(e.target.dataset.k)render()});
  setTimeout(()=>{const h=$('hint');if(h)h.style.display='none'},9000);

  function start(d){
    if(d&&typeof d==='object'&&d.lesson===L.id&&d.S)S=Object.assign(fresh(),d.S);
    const mq=matchMedia('(max-width:900px)'),hd=$('huds'),stg=$('stage');const place=()=>{if(mq.matches)stg.after(hd);else stg.appendChild(hd)};place();mq.addEventListener('change',place);
    try{if(!window.THREE||!THREE.OrbitControls)throw new Error('three.js chưa tải');G=makeScene(L,api)}catch(err){$('nogl').style.display='grid';$('cv').style.display='none';console.warn(err)}
    setTabs();C=L.calc(S);if(!S.hist.length)snap();render();
    setInterval(tick,900);requestAnimationFrame(frame);
  }
  window.claude?.hot?.snapshot?.(()=>({lesson:L.id,S}));
  window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
return {run,ui,CH,LIVE};
})();
