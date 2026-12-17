{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const MPC=0.8;
function core(S){
  const stabBoost=S.stab?clamp((100-S.Y)*0.7,0,9):0;
  const Yt=100+0.45*(S.gs-100)-0.55*(S.tax-22)-0.2*(S.corp-21)-(S.rec?10:0)+stabBoost;
  const u=clamp(4+(100-S.Y)*0.32,2.5,15);
  const april=S.m%12===3;
  const revInc=S.tax/100*S.Y*18*(april?1.55:0.95),revCorp=S.corp/100*S.Y*4*(S.m%3===2?1.6:0.7);
  const trans=60+Math.max(0,u-4)*(S.stab?28:8);
  const gov=S.gs*4.2;
  const rev=revInc+revCorp,out=gov+trans,baseRev=S.tax/100*S.Y*18*0.95+S.corp/100*S.Y*4*0.7;
  return {baseRev,Yt,u,april,revInc,revCorp,rev,trans,gov,out,def:out-rev,res:3950-S.tga};
}
Engine.run({
 id:'4.1',
 title:'Thuế tôi nộp đi đâu?',
 nodes:{
  tre:{x:-6,z:-11,h:6.4,name:'Kho bạc',kind:'treasury',s:[300,70]},
  fed:{x:8,z:-11,h:6,name:'Fed (giữ TGA)',short:'Fed · TGA',kind:'fed',gauge:[5,0.8],gaugeColor:0x2a8c82,s:[780,70]},
  bank:{x:0,z:-1,h:5.2,name:'Ngân hàng',kind:'bank',s:[480,270]},
  hh:{x:-13,z:1,h:5,name:'Hộ gia đình',kind:'house',s:[130,270]},
  firm:{x:13,z:1,h:6,name:'Doanh nghiệp',kind:'factory',s:[830,270]},
  pub:{x:0,z:11,h:5,name:'Dịch vụ công',kind:'school',s:[480,500]}
 },
 edges:[
  {id:'hT',a:'hh',b:'tre',m2:[150,120],m3:[-14,-8],l:'Thuế thu nhập',t:'Hộ gia đình → Kho bạc: thuế thu nhập',d:'Trừ thẳng vào lương mỗi tháng, rồi quyết toán vào tháng 4. Thuế suất càng cao, dòng này càng dày.'},
  {id:'fT',a:'firm',b:'tre',m2:[600,140],m3:[8,-5],l:'Thuế doanh nghiệp',t:'Doanh nghiệp → Kho bạc: thuế doanh nghiệp',d:'Đóng theo quý trên lợi nhuận. Kinh tế chậm thì lợi nhuận và thuế cùng giảm.'},
  {id:'bF',a:'bank',b:'fed',m2:[640,200],m3:[5,-4],l:'Dự trữ → TGA',t:'Ngân hàng → Fed: tiền thuế rời hệ thống ngân hàng',d:'Khi bạn nộp thuế, tiền rời tài khoản ngân hàng của bạn và chuyển vào tài khoản của Kho bạc tại Fed (TGA). Dự trữ của ngân hàng giảm đúng bằng chừng đó.'},
  {id:'Ts',a:'tre',b:'pub',m2:[330,330],m3:[-9,3],l:'Chi tiêu công',t:'Kho bạc → Dịch vụ công: chi tiêu công',d:'Trường học, đường sá, bệnh viện, quốc phòng. Đây là phần lớn nhất của chi ngân sách.'},
  {id:'sh',a:'pub',b:'hh',m2:[230,470],m3:[-9,10],l:'Lương công',t:'Dịch vụ công → Hộ gia đình: lương giáo viên, công chức',d:'Tiền thuế quay lại túi người dân qua lương của người làm việc cho nhà nước.'},
  {id:'Th',a:'tre',b:'hh',m2:[230,190],m3:[-6,-4],l:'Trợ cấp',t:'Kho bạc → Hộ gia đình: trợ cấp, lương hưu',d:'Lương hưu, trợ cấp thất nghiệp, y tế. Khi thất nghiệp tăng, dòng này tự to lên nếu bộ ổn định tự động đang bật.'},
  {id:'Tf',a:'tre',b:'firm',m2:[560,40],m3:[2,-6],l:'Hợp đồng công',t:'Kho bạc → Doanh nghiệp: mua sắm công',d:'Nhà nước thuê doanh nghiệp làm đường, mua thiết bị.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,360],m3:[0,9],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Thu nhập sau thuế càng mỏng, người dân càng chi ít.'},
  {id:'fh',a:'firm',b:'hh',m2:[480,300],m3:[0,4.5],l:'Lương',t:'Doanh nghiệp → Hộ gia đình: lương',d:'Doanh nghiệp bán được ít hàng thì tuyển ít người.'},
  {id:'hb',a:'hh',b:'bank',m2:[305,240],m3:[-6.5,-0.5],l:'Tiết kiệm',t:'Hộ gia đình → Ngân hàng: tiền gửi',d:'Phần thu nhập chưa tiêu nằm trong ngân hàng, chờ đến kỳ nộp thuế.'}
 ],
 main:{k:'tax',label:'Thuế thu nhập cá nhân',min:10,max:45,step:1,presets:[15,22,30,40],fmt:v=>v+'%',
  show:S=>S.tax+'%',set:(S,v)=>{S.tax=v},note:S=>S.tax<18?'thuế thấp':S.tax<28?'mức bình thường':S.tax<36?'thuế cao':'thuế rất cao'},
 sliders:[{k:'corp',label:'Thuế doanh nghiệp',min:10,max:35,step:1,fmt:v=>v+'%'},{k:'gs',label:'Chi tiêu công (gốc 100)',min:70,max:140,step:5,fmt:v=>nf(v,0)}],
 monthLabel:S=>(S.m%12)+1,
 fresh:()=>({tax:22,corp:21,gs:100,rec:false,stab:false,Y:100,tga:750,sawApril:false,maxTax:22,recM:0,peakU:4}),
 calc(S){return core(S)},
 flows(S,c){const k=v=>clamp(v,0,1);return {hT:k(c.revInc/600),fT:k(c.revCorp/160),bF:k(Math.max(0,c.rev-c.out)/260+(c.april?0.4:0)),Ts:k(c.gov/560),sh:k(c.gov/700),
  Th:k(c.trans/220),Tf:k(c.gov/900),hf:k(0.85*(S.Y-S.tax*0.6)/90),fh:k(0.85*(S.Y-0.2*(S.corp-21))/104),hb:k(0.25+(c.april?-0.1:0.1))}},
 step(S){
  const c=core(S);
  S.Y+=(c.Yt-S.Y)/6;
  // Kho bạc vay bù thâm hụt để giữ TGA quanh 750, chỉ còn dao động theo mùa thuế
  S.tga=clamp(S.tga+(c.rev-c.baseRev)*1.6-(S.tga-750)*0.3,300,1500);
  if(c.april)S.sawApril=true;
  S.maxTax=Math.max(S.maxTax,S.tax);
  if(S.rec){S.recM++;S.peakU=Math.max(S.peakU,core(S).u)}
 },
 check(S,c){if(S.tax>=35&&S.Y<96)S.tasks[0]=1;if(S.sawApril)S.tasks[1]=1;if(S.rec&&S.stab&&S.recM>=4&&c.u<S.peakU-0.4)S.tasks[2]=1},
 breaks:[{act:'rec',label:'Suy thoái ập đến'},{act:'hike',label:'Tăng thuế lên 40% để bù thâm hụt'}],
 fuses:[{act:'stab',label:'Bộ ổn định tự động (trợ cấp tự tăng)'}],
 actions:{hike:S=>{S.tax=40}},
 flIntro:'Thuế không biến mất: tiền rời tài khoản của bạn, vào tài khoản Kho bạc tại Fed, rồi chảy ra lại qua lương công chức, trợ cấp và hợp đồng công. Đồng xu vàng là tiền đang chạy.',
 overview:`<p>Mỗi tháng thuế thu nhập bị trừ vào lương; tháng 4 là kỳ quyết toán. Tiền thuế không nằm trong két nào: nó chuyển từ ngân hàng của bạn sang <b>tài khoản tổng của Kho bạc tại Fed (TGA)</b>. Vì thế, đúng tháng nộp thuế, dự trữ của các ngân hàng giảm hẳn.</p>
  <p>Từ TGA, tiền chảy ra lại nền kinh tế qua chi tiêu công, lương công chức, lương hưu và trợ cấp. Thuế cao hơn thì người dân còn ít để tiêu; chi tiêu công cao hơn thì doanh nghiệp có thêm đơn hàng.</p>`,
 tasks:['Kéo thuế thu nhập lên từ 35% trở lên. Xem chi tiêu co lại và thất nghiệp nhích lên.','Chạy thời gian đến tháng 4 (kỳ quyết toán thuế). Xem bồn TGA cạnh Fed đầy lên và đống xu dự trữ ở ngân hàng vơi đi.','Bấm "Suy thoái ập đến", rồi bật bộ ổn định tự động. Thất nghiệp phải hạ khỏi đỉnh.'],
 story(S,c){
  if(S.rec&&!S.stab)return `<b>Suy thoái, không có lưới đỡ.</b> GDP còn ${nf(S.Y,0)}, thất nghiệp ${pct(c.u,1)}. Thu thuế tụt theo thu nhập. Thử bật bộ ổn định tự động.`;
  if(S.rec&&S.stab)return `<b>Lưới đỡ đang làm việc.</b> Trợ cấp tự tăng lên ${nf(c.trans,0)} tỷ/tháng, thuế thu về tự giảm. Ngân sách thâm hụt ${nf(Math.max(0,c.def),0)} tỷ/tháng, đổi lại thất nghiệp ${pct(c.u,1)} được giữ không tăng mãi.`;
  if(c.april)return `<b>Tháng 4: kỳ quyết toán thuế.</b> Tiền thuế đổ về TGA, giờ ${nf(S.tga,0)} tỷ. Dự trữ ngân hàng giảm còn ${nf(c.res,0)} tỷ. Vài tuần sau Kho bạc chi ra, tiền lại về ngân hàng.`;
  if(S.tax>=35)return `<b>Thuế rất cao.</b> Thu nhập sau thuế mỏng đi, chi tiêu giảm, GDP còn ${nf(S.Y,0)}. Thu thuế chưa chắc tăng tương xứng vì nền thu nhập co lại.`;
  return `<b>Bình thường.</b> Kho bạc thu ${nf(c.rev,0)} tỷ/tháng, chi ${nf(c.out,0)} tỷ. Tháng tới là tháng ${(S.m+1)%12+1}; kỳ quyết toán thuế rơi vào tháng 4.`;
 },
 labels:(S,c)=>({tre:'Thu '+nf(c.rev,0)+' tỷ/tháng',fed:'TGA '+nf(S.tga,0)+' tỷ',bank:'Dự trữ '+nf(c.res,0)+' tỷ',hh:'Thuế '+S.tax+'%',firm:'Thuế DN '+S.corp+'%',pub:'Chi '+nf(c.gov,0)+' tỷ'}),
 bad:(S,c)=>({hh:c.u>6,firm:S.Y<93}),
 vis:(S,c)=>({fed:{dial:0.35,fill:(S.tga-300)/1200},tre:{chest:c.rev/650},bank:{pile:(c.res-2400)/1400},hh:{piggy:0.6-(S.tax-22)/40},firm:{smoke:(S.Y-85)/18}}),
 chartRange:[0,16],
 series:[{lab:'Thất nghiệp %',col:'#2a8c82',fn:(S,c)=>c.u},{lab:'TGA trăm tỷ',col:'#1e2235',fn:S=>S.tga/100},{lab:'Thuế TN /5',col:'#c8371e',fn:S=>S.tax/5}],
 tickers:(S,c)=>[['GDP',S.Y],['Thu thuế',c.rev],['TGA',S.tga],['Dự trữ NH',c.res]],
 blocks(S,c){return {
  tre:'<div class="sub">Thu mỗi tháng</div>'+brow('Thuế thu nhập',c.revInc,nf(c.revInc,0),'t',700)+brow('Thuế DN',c.revCorp,nf(c.revCorp,0),'t',700)
   +'<div class="sub">Chi mỗi tháng</div>'+brow('Chi tiêu công',c.gov,nf(c.gov,0),'r',700)+brow('Trợ cấp',c.trans,nf(c.trans,0),'r',700)
   +brow(c.def>=0?'Thâm hụt':'Thặng dư',Math.abs(c.def),nf(Math.abs(c.def),0),c.def>=0?'r':'t',700)+'<p class="note">Đơn vị: tỷ USD mỗi tháng, mô hình minh họa.</p>',
  fed:brow('TGA',S.tga,nf(S.tga,0),'k',1500)+brow('Dự trữ NH',c.res,nf(c.res,0),'',4000)+'<p class="note">Fed không đổi bảng cân đối thì TGA + dự trữ ngân hàng gần như cố định: cái này tăng, cái kia giảm.</p>',
  hh:brow('Thu nhập (gốc 100)',S.Y,nf(S.Y,0),'t',110)+brow('Thuế suất',S.tax,S.tax+'%','r',50)+brow('Còn lại để tiêu',S.Y*(1-S.tax/100),nf(S.Y*(1-S.tax/100),0),'g',110)+brow('Thất nghiệp',c.u,pct(c.u,1),'r',12),
  firm:brow('Doanh thu (gốc 100)',S.Y,nf(S.Y,0),'t',110)+brow('Thuế DN',S.corp,S.corp+'%','r',50),
  bank:brow('Dự trữ',c.res,nf(c.res,0)+' tỷ','',4000),
  pub:brow('Chi tiêu công',S.gs,nf(S.gs,0),'t',140)}},
 maths(S,c){const t=S.tax/100,k=1/(1-MPC*(1-t));return `
  <h3>Thuế bạn đóng mỗi tháng</h3><div class="eq">thuế = lương × thuế suất = 2.000 × ${S.tax}% = <b>${nf(2000*t,0)} USD</b></div>
  <h3>Số nhân chi tiêu</h3><p>Mỗi đồng nhà nước chi ra thành thu nhập của ai đó; người đó tiêu tiếp phần còn lại sau thuế. Với xu hướng tiêu dùng MPC = 0,8:</p>
  <div class="eq">k = 1 / (1 − MPC·(1 − t)) = 1 / (1 − 0,8·(1 − ${nf(t,2)})) = <b>${nf(k,2)}</b></div>
  <p>Thuế suất càng cao, mỗi vòng tiêu càng bị cắt bớt, số nhân càng nhỏ. Tăng chi tiêu công 10 tỷ thì GDP tăng khoảng ${nf(10*k,1)} tỷ.</p>
  ${plot(x=>1/(1-MPC*(1-x/100)),10,45,S.tax,x=>x+'%',v=>nf(v,2),'Số nhân theo thuế suất')}
  <h3>Cán cân ngân sách</h3><div class="eq">thâm hụt = chi − thu = ${nf(c.out,0)} − ${nf(c.rev,0)} = <b>${nf(c.def,0)} tỷ</b></div>
  <h3>TGA và dự trữ</h3><div class="eq">dự trữ ngân hàng + TGA ≈ ${nf(c.res+S.tga,0)} tỷ (không đổi)</div>`}
});
}
