{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const A=S.cash+S.inv+S.rec+S.ppe;
  const L=S.debt+S.pay;
  const E=A-L;
  const de=E>0?S.debt/E:99;
  const curA=S.cash+S.inv+S.rec,curL=S.pay+S.debt*S.st/100;
  const cr=curL>0?curA/curL:9;
  const prof=(0.14*S.ppe-S.r/100*S.debt)/12-0.4;                 // lợi nhuận tháng, tỷ đồng
  return {A,L,E,de,curA,curL,cr,prof};
}
Engine.run({
 id:'6.2',
 title:'Công ty sở hữu gì và nợ ai?',
 nodes:{
  co:{x:0,z:0,h:6.4,name:'Công ty',kind:'factory',s:[480,300],gauge:[3.2,0],gaugeColor:0x2a8c82},
  plant:{x:-12,z:-9,h:6,name:'Nhà xưởng, máy móc',short:'Tài sản cố định',kind:'office',s:[150,90]},
  stock:{x:-13,z:6,h:5,name:'Hàng tồn kho, phải thu',short:'Tài sản ngắn hạn',kind:'port',s:[140,480]},
  bank:{x:12,z:-9,h:5.6,name:'Ngân hàng cho vay',short:'Ngân hàng',kind:'bank',s:[820,90]},
  supp:{x:13,z:6,h:5,name:'Nhà cung cấp chưa trả',short:'Phải trả',kind:'house',s:[820,480]},
  own:{x:0,z:13,h:5.4,name:'Cổ đông',kind:'stocks',s:[480,560]}
 },
 edges:[
  {id:'bc',a:'bank',b:'co',m2:[660,180],m3:[6,-5],l:'Tiền vay',t:'Ngân hàng → Công ty: nợ vay',d:'Nợ vay là bên "nguồn vốn". Công ty phải trả lãi đều đặn và trả gốc khi đến hạn, bất kể làm ăn tốt hay xấu.'},
  {id:'oc',a:'own',b:'co',m2:[480,440],m3:[0,7],l:'Vốn chủ',t:'Cổ đông → Công ty: vốn chủ sở hữu',d:'Vốn chủ = tổng tài sản − tổng nợ. Cổ đông nhận phần còn lại sau khi trả hết nợ, nên chịu lỗ trước tiên.'},
  {id:'sc',a:'supp',b:'co',m2:[660,400],m3:[6,4],l:'Mua chịu',t:'Nhà cung cấp → Công ty: phải trả',d:'Mua hàng trả sau 30–60 ngày cũng là một khoản nợ, nhưng không tốn lãi.'},
  {id:'cp',a:'co',b:'plant',m2:[300,180],m3:[-6,-5],l:'Đầu tư nhà xưởng',t:'Công ty → Tài sản cố định',d:'Tiền vay và vốn góp được dùng mua tài sản. Tài sản dài hạn tạo ra doanh thu nhiều năm nhưng khó bán nhanh.'},
  {id:'cs',a:'co',b:'stock',m2:[300,400],m3:[-6,4],l:'Hàng hóa, phải thu',t:'Công ty → Tài sản ngắn hạn',d:'Tiền mặt, hàng tồn kho và khoản khách còn nợ: những thứ có thể thành tiền trong vòng một năm.'}
 ],
 main:{k:'D',label:'Nợ vay ngân hàng (tỷ đồng)',min:0,max:400,step:10,presets:[30,100,200,300],fmt:v=>v+' tỷ',
  show:S=>nf(S.debt,0)+' tỷ',set:(S,v)=>{S.D=v},note:S=>{const c=core(S);return 'nợ/vốn '+nf(c.de,2)}},
 sliders:[{k:'r',label:'Lãi suất vay',min:4,max:18,step:0.5,fmt:v=>pct(v,1)},{k:'st',label:'Phần nợ vay ngắn hạn (đến hạn trong 1 năm)',min:0,max:100,step:5,fmt:v=>v+'%'}],
 fresh:()=>({D:30,debt:30,r:9,st:50,cash:30,inv:40,rec:30,ppe:60,pay:30,dfl:false,wd:false,due:false,eq:false,sell:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {bc:k(S.debt/300),oc:k(clamp(c.E,0,300)/200),sc:k(S.pay/80),cp:k(S.ppe/300),cs:k(c.curA/200)}},
 step(S,c){
  const dd=clamp(S.D-S.debt,-15,15);S.debt+=dd;
  if(dd>0){S.ppe+=dd*0.8;S.cash+=dd*0.2}else{S.cash+=dd}         // vay thêm để đầu tư; trả bớt bằng tiền mặt
  const c2=core(S);S.cash+=c2.prof;S.ppe-=S.ppe*0.08/12;S.cash+=S.ppe*0.08/12*0.9;   // khấu hao: tài sản giảm, tiền giữ lại
  if(S.cash<0&&!S.dfl){S.inv+=S.cash*0.5;S.cash=0}
  const c3=core(S);
  if(c3.de>2)S.t1=true;
  if(c3.E<0)S.t2=true;
  if(c3.cr>1.5&&c3.de>1)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{
  wd:S=>{S.inv*=0.7;S.ppe*=0.7;S.wd=true;S.play=true},
  due:S=>{const x=S.debt*S.st/100;S.cash-=x;S.debt-=x;S.D=S.debt;if(S.cash<0){S.dfl=true}S.play=true},
  eq:S=>{S.cash+=50;S.eq=true;S.play=true},
  sell:S=>{const x=S.ppe*0.3;S.ppe-=x;S.cash+=x*0.8;S.sell=true;S.play=true}
 },
 breaks:[{act:'wd',label:'Tài sản mất giá 30% (ghi giảm)'},{act:'due',label:'Nợ ngắn hạn đến hạn, phải trả ngay'}],
 fuses:[{act:'eq',label:'Phát hành thêm cổ phiếu (+50 tỷ)'},{act:'sell',label:'Bán bớt nhà xưởng lấy tiền'}],
 flIntro:'Bảng cân đối kế toán chụp lại một thời điểm: bên trái là những gì công ty sở hữu, bên phải là tiền đó từ đâu ra, của chủ nợ hay của cổ đông. Hai bên luôn bằng nhau. Mỗi bước là một tháng.',
 overview:`<p><b>Tài sản = Nợ phải trả + Vốn chủ sở hữu.</b> Công ty vay 100 tỷ để xây nhà máy: tài sản tăng 100, nợ tăng 100, vốn chủ không đổi.</p>
  <p>Hai câu hỏi quan trọng khi đọc bảng cân đối: <b>nợ nhiều cỡ nào so với vốn chủ</b> (tỷ lệ nợ/vốn), và <b>có đủ tài sản ngắn hạn để trả nợ ngắn hạn không</b> (hệ số thanh toán hiện hành). Nhiều doanh nghiệp bất động sản Việt Nam năm 2022–2023 gặp khó vì cả hai.</p>`,
 tasks:['Vay đến khi tỷ lệ nợ trên vốn chủ vượt 2 lần.','Làm vốn chủ sở hữu âm: nợ lớn hơn tài sản.','Giữ tỷ lệ nợ/vốn trên 1 mà hệ số thanh toán hiện hành vẫn trên 1,5.'],
 story(S,c){
  if(c.E<0)return `<b>Vốn chủ âm.</b> Tài sản ${nf(c.A,0)} tỷ, nợ ${nf(c.L,0)} tỷ. Nếu bán hết tài sản cũng không đủ trả nợ: cổ đông mất trắng, chủ nợ chịu lỗ phần còn lại.`;
  if(S.dfl&&S.cash<0)return `<b>Không đủ tiền trả nợ đến hạn.</b> Thiếu ${nf(-S.cash,0)} tỷ. Công ty có thể có lãi trên giấy nhưng phải đàm phán gia hạn hoặc bán tài sản gấp.`;
  if(c.de>2)return `<b>Đòn bẩy cao.</b> Nợ gấp ${nf(c.de,2)} lần vốn chủ. Lãi vay ${nf(S.r/100*S.debt,1)} tỷ mỗi năm.`;
  return `<b>Tài sản ${nf(c.A,0)} = nợ ${nf(c.L,0)} + vốn chủ ${nf(c.E,0)}.</b> Nợ/vốn ${nf(c.de,2)}, thanh toán hiện hành ${nf(c.cr,2)}.`;
 },
 labels:(S,c)=>({co:'Vốn chủ '+nf(c.E,0)+' tỷ',plant:nf(S.ppe,0)+' tỷ',stock:nf(c.curA,0)+' tỷ',bank:'Nợ vay '+nf(S.debt,0),supp:'Phải trả '+nf(S.pay,0),own:'Nợ/vốn '+nf(c.de,2)}),
 bad:(S,c)=>({co:c.E<0,bank:c.de>2,stock:c.cr<1}),
 vis:(S,c)=>({co:{smoke:clamp(S.ppe/300,0.05,1),fill:clamp(c.E/200,0.02,1),fillBad:c.E<20},plant:{},stock:{cont:clamp(c.curA/200,0.05,1)},bank:{pile:clamp(S.debt/300,0.05,1)},supp:{piggy:0.4},own:{bars:clamp(c.E/200,0.02,1)}}),
 chartRange:[-50,500],
 series:[{lab:'Tổng tài sản',col:'#1e2235',fn:S=>core(S).A},{lab:'Nợ phải trả',col:'#c8371e',fn:S=>core(S).L},{lab:'Vốn chủ',col:'#2a8c82',fn:S=>core(S).E}],
 tickers:(S,c)=>[['Tài sản',c.A,0],['Nợ',c.L,0],['Vốn chủ',c.E,0]],
 blocks(S,c){return {
  co:`<p>Bảng cân đối rút gọn (tỷ đồng):</p><div class="eq">TÀI SẢN: tiền ${nf(S.cash,0)} + tồn kho ${nf(S.inv,0)} + phải thu ${nf(S.rec,0)} + nhà xưởng ${nf(S.ppe,0)} = ${nf(c.A,0)}<br>NGUỒN VỐN: vay ${nf(S.debt,0)} + phải trả ${nf(S.pay,0)} + vốn chủ ${nf(c.E,0)} = ${nf(c.A,0)}</div>`,
  plant:brow('Tài sản cố định',S.ppe/3,nf(S.ppe,0),'t',100),
  stock:brow('Tài sản ngắn hạn',c.curA/2,nf(c.curA,0),'t',100)+brow('Thanh toán hiện hành',c.cr*30,nf(c.cr,2),c.cr<1?'r':'t',100),
  bank:brow('Nợ vay',S.debt/4,nf(S.debt,0),'r',100)+brow('Đến hạn trong năm',S.debt*S.st/400,nf(S.debt*S.st/100,0),'r',100),
  supp:brow('Phải trả',S.pay*1.5,nf(S.pay,0),'g',100),
  own:brow('Vốn chủ',clamp(c.E/2,0,100),nf(c.E,0),c.E<0?'r':'t',100)+brow('Lợi nhuận tháng',50+c.prof*10,nf(c.prof,2)+' tỷ',c.prof<0?'r':'t',100)}},
 maths(S,c){return `
  <h3>Phương trình kế toán</h3><div class="eq">Tài sản ${nf(c.A,0)} = Nợ ${nf(c.L,0)} + Vốn chủ ${nf(c.E,0)}</div>
  <h3>Tỷ lệ nợ trên vốn chủ</h3><div class="eq">${nf(S.debt,0)} / ${nf(c.E,0)} = ${nf(c.de,2)}</div>
  <h3>Hệ số thanh toán hiện hành</h3><div class="eq">tài sản ngắn hạn / nợ ngắn hạn = ${nf(c.curA,0)} / ${nf(c.curL,0)} = ${nf(c.cr,2)}</div>
  <h3>Lợi nhuận tháng</h3><div class="eq">(14% × nhà xưởng − ${pct(S.r,1)} × nợ vay) / 12 − chi phí chung = ${nf(c.prof,2)} tỷ</div>`}
});
}
