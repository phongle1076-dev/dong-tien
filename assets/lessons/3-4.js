{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const OTHER=2.6,AMPLE=3.0,IORB=5.4;
const ML=t=>`${(t+5)%12+1}/${2022+Math.floor((t+5)/12)}`;
const spreadOf=(res,srf)=>{const raw=Math.min(5,Math.max(0,AMPLE-res)*6);return srf?Math.min(raw,0.25):raw};
Engine.run({
 id:'3.4',
 title:'QT: khi Fed rút bớt tiền',
 nodes:{
  fed:{x:0,z:-11,h:6,name:'Fed',kind:'fed',gauge:[-5.6,1.2],gaugeColor:0xe2a72e,s:[480,70]},
  tre:{x:-13,z:-10,h:6.4,name:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0x3d6fb6,s:[130,90]},
  mmf:{x:13,z:-9,h:6.4,name:'Quỹ tiền tệ (RRP)',short:'Quỹ tiền tệ',kind:'office',gauge:[3.4,1.6],gaugeColor:0x2a8c82,s:[830,90]},
  bank:{x:0,z:1,h:5.2,name:'Ngân hàng',kind:'bank',s:[480,300]},
  bond:{x:-12,z:9,h:3,name:'Trái phiếu',kind:'bonds',s:[150,500]},
  stk:{x:12,z:9,h:4.6,name:'Cổ phiếu',kind:'stocks',s:[810,500]}
 },
 edges:[
  {id:'roll',a:'tre',b:'fed',m2:[300,40],m3:[-6.5,-15],l:'Trái phiếu đáo hạn không mua lại',t:'Kho bạc → Fed: trả nợ đáo hạn',d:'Trái phiếu Fed giữ đến hạn, Kho bạc trả tiền. Fed không mua cái mới thay thế. Tiền trả nợ "biến mất" khỏi hệ thống: đó là QT.'},
  {id:'tbk',a:'bank',b:'tre',m2:[280,210],m3:[-7,-3],l:'Mua trái phiếu mới',t:'Ngân hàng, nhà đầu tư → Kho bạc',d:'Kho bạc phải bán trái phiếu mới cho tư nhân để có tiền trả Fed. Người mua trả bằng dự trữ hoặc tiền gửi.'},
  {id:'rrp',a:'mmf',b:'fed',m2:[655,40],m3:[6.5,-15],l:'Gửi qua đêm (RRP)',t:'Quỹ tiền tệ → Fed: gửi qua đêm',d:'Quỹ tiền tệ gửi tiền thừa ở Fed qua kênh repo ngược. Khi Kho bạc bán tín phiếu lãi hấp dẫn hơn, quỹ rút khỏi RRP để mua.'},
  {id:'mt',a:'mmf',b:'tre',m2:[480,150],m3:[0,-4.5],l:'Mua tín phiếu',t:'Quỹ tiền tệ → Kho bạc: mua tín phiếu',d:'Đây là "vùng đệm" của QT: tiền chảy từ RRP sang tín phiếu, dự trữ ngân hàng gần như không đổi.'},
  {id:'fb',a:'fed',b:'bank',m2:[480,190],m3:[0,-5],l:'Lãi dự trữ',t:'Fed → Ngân hàng: lãi trên dự trữ',d:'Dự trữ còn dồi dào thì ngân hàng không cần vay nhau, lãi qua đêm nằm yên trong biên Fed đặt.'},
  {id:'by',a:'bank',b:'bond',m2:[300,420],m3:[-6,7],l:'Nhu cầu trái phiếu',t:'Thị trường → Trái phiếu',d:'Thiếu Fed mua, tư nhân phải hấp thụ thêm trái phiếu. Lợi suất dài hạn nhích lên.'},
  {id:'bs',a:'bank',b:'stk',m2:[660,420],m3:[6,7],l:'Tiền vào cổ phiếu',t:'Thị trường → Cổ phiếu',d:'Thanh khoản rút dần làm giá tài sản bớt được nâng đỡ.'},
  {id:'spk',a:'bank',b:'fed',m2:[560,200],m3:[3.5,-4],l:'Vay repo giá cắt cổ',red:1,t:'Ngân hàng → Fed: thiếu tiền qua đêm',d:'Dự trữ xuống dưới mức đủ dùng, ngân hàng giành nhau tiền mặt qua đêm. Lãi repo vọt lên như tháng 9/2019.'}
 ],
 main:{k:'qt',label:'Tốc độ QT (tỷ USD mỗi tháng)',min:0,max:160,step:5,presets:[0,25,60,95,160],fmt:v=>nf(v,0),
  show:S=>nf(S.qt,0)+' tỷ',set:(S,v)=>{S.qt=v},note:S=>S.qt===0?'dừng QT':S.qt<=30?'chậm, như sau 2024':S.qt<=95?'trần năm 2022–2024 là 95 tỷ':'nhanh hơn mọi lần Fed từng làm'},
 monthLabel:S=>ML(S.m),
 fresh:()=>({qt:0,B:8.9,rrp:2.2,tga:0.7,refill:0,srf:false,pi:8.5,rrpSeen:false,spike:false,fixed:false,ampleRun:0}),
 calc(S){const res=S.B-S.rrp-S.tga-OTHER,sp=spreadOf(res,S.srf);
  return {res,sp,repo:IORB+sp,y10:clamp(2.9+0.18*(8.9-S.B)+(S.pi-2)*0.12,1,7),stock:clamp(100-6*(8.9-S.B)-14*sp,50,140)};
 },
 flows(S,c){const k=v=>clamp(v,0,1);return {roll:k(S.qt/120),tbk:k(0.15+S.qt/200+S.refill/0.6),rrp:k(S.rrp/2.4),mt:S.rrp>0.1?k(S.qt/150+0.1):0,
  fb:k(c.res/4),by:k(0.25+S.qt/200),bs:k(0.2+c.stock/250),spk:c.sp>0.3?k(c.sp/4):0}},
 step(S,c){
  const d=S.qt/1000;S.B=Math.max(5,S.B-d);
  const fromRrp=S.rrp>0.2?Math.min(S.rrp-0.1,d*0.8+0.02):0;S.rrp=Math.max(0.05,S.rrp-fromRrp);
  if(S.refill>0){const x=Math.min(S.refill,0.3);S.tga+=x;S.refill-=x;S.rrp=Math.max(0.05,S.rrp-x*Math.min(0.75,S.rrp/2.5))}
  else S.tga+=(0.75-S.tga)*0.1;
  S.pi+=(2.6-S.pi)/9;
  const r=S.B-S.rrp-S.tga-OTHER,sp=spreadOf(r,S.srf);
  if(S.rrp<0.5&&S.qt>0)S.rrpSeen=true;
  if(spreadOf(r,false)>1.5)S.spike=true;
  if(S.spike&&sp<0.3&&r>=AMPLE-0.05)S.ampleRun++;else if(S.spike&&sp<0.3&&S.srf)S.ampleRun++;else S.ampleRun=0;
  if(S.ampleRun>=3)S.fixed=true;
 },
 check(S){if(S.rrpSeen)S.tasks[0]=1;if(S.spike)S.tasks[1]=1;if(S.fixed)S.tasks[2]=1},
 actions:{tga:S=>{S.refill=1.2;S.play=true},slow:S=>{S.qt=Math.min(S.qt,25)}},
 breaks:[{act:'tga',label:'Kho bạc làm đầy TGA sau trần nợ (+1.200 tỷ)'}],
 fuses:[{act:'srf',label:'Fed mở cửa repo thường trực (SRF)'},{act:'slow',label:'Giảm tốc QT còn 25 tỷ/tháng'}],
 flIntro:'QT là QE chạy ngược: Fed để trái phiếu đáo hạn mà không mua lại. Tiền rút ra trước hết từ <b>bồn RRP</b> của quỹ tiền tệ, sau đó mới tới dự trữ ngân hàng. Dự trữ xuống quá thấp thì thị trường qua đêm co giật.',
 overview:`<p>Sau hai năm QE, Fed giữ gần 9.000 tỷ USD tài sản. Từ 6/2022, Fed bắt đầu thu nhỏ bằng QT (thắt chặt định lượng): mỗi tháng để tối đa 60 tỷ trái phiếu chính phủ và 35 tỷ trái phiếu thế chấp đáo hạn mà không tái đầu tư.</p>
  <p>Tiền trả nợ cho Fed biến khỏi hệ thống, nên phải có nơi nào đó giảm theo: tài khoản RRP của quỹ tiền tệ, tài khoản TGA của Kho bạc, hoặc dự trữ của ngân hàng. Câu hỏi của QT là: dừng ở đâu trước khi dự trữ trở nên khan hiếm?</p>`,
 tasks:['Chạy QT 95 tỷ/tháng. Xem bồn RRP cạn dần dưới 500 tỷ trong khi dự trữ ngân hàng gần như đứng yên.','Đẩy dự trữ xuống dưới mức đủ dùng (chạy QT nhanh hoặc làm đầy TGA) cho tới khi lãi repo vọt lên, như tháng 9/2019.','Dập cơn co giật bằng repo thường trực hoặc giảm tốc QT, giữ thị trường êm 3 tháng.'],
 story(S,c){
  if(c.sp>1)return `<b>Thị trường qua đêm co giật.</b> Dự trữ chỉ còn ${nf(c.res*1000,0)} tỷ, dưới mức đủ dùng khoảng ${nf(AMPLE*1000,0)} tỷ. Lãi repo ${pct(c.repo)} trong khi Fed trả ${pct(IORB)} trên dự trữ. Ngân hàng không chịu cho vay dù lãi cao.`;
  if(S.srf&&Math.max(0,AMPLE-c.res)*6>0.3)return `<b>Van an toàn đang mở.</b> Dự trữ ${nf(c.res*1000,0)} tỷ vẫn thấp, nhưng ai cần tiền qua đêm có thể vay Fed với lãi trần. Repo bị chặn ở ${pct(c.repo)}.`;
  if(S.refill>0)return `<b>Kho bạc đang làm đầy TGA.</b> Bán tín phiếu ồ ạt hút tiền từ ngân hàng và quỹ tiền tệ về tài khoản Kho bạc tại Fed. Đây là cú QT "ngoài kế hoạch".`;
  if(S.rrp>0.5)return `<b>Vùng đệm còn dày.</b> QT ${nf(S.qt,0)} tỷ/tháng, nhưng tiền rút chủ yếu từ RRP (còn ${nf(S.rrp*1000,0)} tỷ). Dự trữ ngân hàng ${nf(c.res*1000,0)} tỷ, vẫn dồi dào.`;
  return `<b>Vùng đệm đã mỏng.</b> RRP còn ${nf(S.rrp*1000,0)} tỷ. Từ giờ mỗi đồng QT rút thẳng vào dự trữ ngân hàng (${nf(c.res*1000,0)} tỷ). Fed cần quyết định chậm lại hay dừng.`;
 },
 labels:(S,c)=>({fed:'Tài sản '+nf(S.B,2)+' nghìn tỷ',tre:'TGA '+nf(S.tga*1000,0)+' tỷ',mmf:'RRP '+nf(S.rrp*1000,0)+' tỷ',bank:'Dự trữ '+nf(c.res*1000,0)+' tỷ',bond:'Lợi suất '+pct(c.y10),stk:'Chỉ số '+nf(c.stock,0)}),
 bad:(S,c)=>({bank:c.sp>0.5,fed:c.sp>1.5}),
 vis:(S,c)=>({fed:{dial:S.qt/160,fill:clamp((S.B-4)/5.5,0.05,1)},tre:{fill:clamp(S.tga/1.8,0.03,1)},mmf:{fill:clamp(S.rrp/2.4,0.02,1)},bank:{pile:clamp(c.res/4,0.05,1),bad:c.sp>0.5},bond:{stack:clamp(1.3-c.y10/6,0.3,1.2)},stk:{bars:c.stock/110}}),
 chartRange:[0,10],
 series:[{lab:'Tài sản Fed',col:'#e2a72e',fn:S=>S.B},{lab:'Dự trữ',col:'#2a8c82',fn:S=>S.B-S.rrp-S.tga-OTHER},{lab:'RRP',col:'#3d6fb6',fn:S=>S.rrp},{lab:'Lãi repo',col:'#c8371e',fn:S=>IORB+spreadOf(S.B-S.rrp-S.tga-OTHER,S.srf)}],
 tickers:(S,c)=>[['Dự trữ (tỷ)',c.res*1000,0],['RRP (tỷ)',S.rrp*1000,0],['Repo',c.repo,2],['Lợi suất 10N',c.y10,2]],
 blocks(S,c){return {
  fed:'<div class="sub">Tài sản</div>'+brow('Trái phiếu',S.B*10,nf(S.B,2),'g',100)+'<div class="sub">Nguồn vốn</div>'+brow('Dự trữ',Math.max(0,c.res)*10,nf(c.res,2),'t',100)+brow('RRP',S.rrp*10,nf(S.rrp,2),'',100)+brow('TGA',S.tga*10,nf(S.tga,2),'k',100)+brow('Tiền mặt, khác',OTHER*10,nf(OTHER,2),'',100)+'<p class="note">Nghìn tỷ USD. Tài sản giảm thì một trong các dòng bên nguồn vốn phải giảm theo.</p>',
  mmf:brow('Gửi tại Fed (RRP)',S.rrp,nf(S.rrp*1000,0)+' tỷ','t',2.5)+'<p class="note">Cuối 2022, quỹ tiền tệ gửi tại Fed qua RRP hơn 2.000 tỷ USD mỗi đêm. Đến cuối 2024 con số này chỉ còn vài trăm tỷ.</p>',
  tre:brow('TGA',S.tga,nf(S.tga*1000,0)+' tỷ','k',1.8)+'<p class="note">Kho bạc gom tiền về TGA cũng rút tiền khỏi ngân hàng, giống hệt QT.</p>',
  bank:brow('Dự trữ',Math.max(0,c.res),nf(c.res*1000,0)+' tỷ','t',4.5)+brow('Mức đủ dùng',AMPLE,nf(AMPLE*1000,0)+' tỷ','',4.5)+brow('Lãi repo',c.repo,pct(c.repo),c.sp>0.5?'r':'k',12)+'<p class="note">Mức đủ dùng trong bài là con số minh họa. Ngoài đời không ai biết chính xác, Fed chỉ thấy khi thị trường bắt đầu căng.</p>',
  bond:brow('Lợi suất 10 năm',c.y10,pct(c.y10),'k',7),
  stk:brow('Chỉ số',c.stock,nf(c.stock,0),'t',140)}},
 maths(S,c){return `
  <h3>Dự trữ còn lại</h3><div class="eq">Dự trữ = Tài sản Fed − RRP − TGA − tiền mặt và khác = ${nf(S.B,2)} − ${nf(S.rrp,2)} − ${nf(S.tga,2)} − ${OTHER} = <b>${nf(c.res,2)}</b> nghìn tỷ</div>
  <h3>Đường cầu dự trữ</h3><p>Khi dự trữ dồi dào, lãi qua đêm nằm phẳng quanh lãi Fed trả trên dự trữ. Dưới mức đủ dùng, đường cầu dốc đứng: thiếu một chút là lãi vọt lên.</p>
  ${plot(r=>IORB+spreadOf(r,S.srf),1.5,4.5,c.res,x=>nf(x,1),v=>pct(v,1),'Lãi repo theo dự trữ')}
  <div class="eq">repo ≈ ${pct(IORB)} + max(0, ${AMPLE} − ${nf(c.res,2)})·6${S.srf?' (bị chặn ở +0,25 nhờ SRF)':''} = <b>${pct(c.repo)}</b></div>
  <h3>Bao lâu nữa thì chạm mức đủ dùng?</h3><div class="eq">${S.qt>0?`(${nf(c.res,2)} − ${AMPLE} + RRP còn ${nf(S.rrp,2)}) ÷ ${nf(S.qt/1000,3)} ≈ <b>${nf(Math.max(0,(c.res-AMPLE+S.rrp))/(S.qt/1000),0)} tháng</b>`:'QT đang dừng'}</div>`}
});
}
