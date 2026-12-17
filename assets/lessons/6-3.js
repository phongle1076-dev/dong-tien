{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const dso=Math.max(0,S.dso+(S.late?60:0))*(S.fact?0.3:1);
  const dpo=S.dpo+(S.nego?30:0);
  const cogs=S.sales*0.8;
  const ccc=dso+S.dio-dpo;                                         // chu kỳ chuyển đổi tiền mặt (ngày)
  const profit=S.sales*0.1-(S.fact?S.sales*S.dso/30*0.02:0)-Math.max(0,-S.cash)*0.012;
  const line=S.cut?0:S.lim;
  return {dso,dpo,cogs,ccc,profit,line};
}
Engine.run({
 id:'6.3',
 title:'Vì sao có lãi mà vẫn phá sản?',
 nodes:{
  co:{x:0,z:0,h:6.2,name:'Công ty đang tăng trưởng',short:'Công ty',kind:'factory',s:[480,300],gauge:[3.2,0],gaugeColor:0x2a8c82},
  cust:{x:12,z:-8,h:5,name:'Khách hàng mua chịu',short:'Khách hàng',kind:'house',s:[820,100]},
  wh:{x:-12,z:-8,h:5,name:'Kho hàng',kind:'port',s:[140,100]},
  supp:{x:-12,z:8,h:5,name:'Nhà cung cấp',kind:'office',s:[140,500]},
  bank:{x:12,z:8,h:5.6,name:'Ngân hàng: hạn mức tín dụng',short:'Ngân hàng',kind:'bank',s:[820,500]},
  acct:{x:0,z:-12,h:5,name:'Sổ sách: lợi nhuận',short:'Lợi nhuận',kind:'stocks',s:[480,70]}
 },
 edges:[
  {id:'cc',a:'cust',b:'co',m2:[660,190],m3:[6,-4],l:'Trả tiền sau N ngày',t:'Khách hàng → Công ty: phải thu',d:'Bán hàng hôm nay, ghi doanh thu và lợi nhuận hôm nay, nhưng tiền về sau 60–90 ngày. Trong lúc chờ, tiền nằm ở túi khách.'},
  {id:'wc',a:'co',b:'wh',m2:[300,190],m3:[-6,-4],l:'Tiền nằm trong kho',t:'Công ty → Kho: tồn kho',d:'Muốn bán nhiều phải nhập hàng trước. Mỗi ngày tồn kho là tiền đã chi mà chưa thu lại.'},
  {id:'sc',a:'supp',b:'co',m2:[300,410],m3:[-6,4],l:'Cho mua chịu',t:'Nhà cung cấp → Công ty: phải trả',d:'Được trả chậm cho nhà cung cấp giống như một khoản vay không lãi.'},
  {id:'bc',a:'bank',b:'co',m2:[660,410],m3:[6,4],l:'Hạn mức vay',t:'Ngân hàng → Công ty',d:'Hạn mức tín dụng lấp khoảng trống tiền mặt. Nếu ngân hàng siết lại đúng lúc công ty cần, công ty có thể sụp dù vẫn đang có lãi.'},
  {id:'ca',a:'co',b:'acct',m2:[480,190],m3:[0,-6],l:'Ghi nhận lợi nhuận',t:'Công ty → Sổ sách',d:'Lợi nhuận kế toán ghi khi bán hàng, không phải khi nhận tiền. Đây là lý do lợi nhuận và tiền mặt có thể đi ngược nhau.'}
 ],
 main:{k:'g',label:'Doanh số tăng mỗi tháng',min:0,max:15,step:0.5,presets:[0,3,6,10],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(S.g,1),set:(S,v)=>{S.g=v},note:S=>S.g>8?'tăng nóng':S.g>3?'nhanh':'ổn định'},
 sliders:[{k:'dso',label:'Khách trả sau bao nhiêu ngày',min:0,max:120,step:5,fmt:v=>v+' ngày'},{k:'dio',label:'Hàng nằm kho bao nhiêu ngày',min:0,max:120,step:5,fmt:v=>v+' ngày'},{k:'dpo',label:'Được trả nhà cung cấp sau bao nhiêu ngày',min:0,max:90,step:5,fmt:v=>v+' ngày'},{k:'lim',label:'Hạn mức vay ngân hàng (tỷ)',min:0,max:100,step:5,fmt:v=>v+' tỷ'}],
 fresh:()=>({g:3,dso:60,dio:45,dpo:30,lim:30,sales:20,cash:10,ar:40,inv:24,ap:16,cumP:0,bk:false,gm:0,late:false,cut:false,fact:false,nego:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {cc:k(0.6-c.dso/250),wc:k(S.dio/120),sc:k(c.dpo/90),bc:k(S.cash<0?-S.cash/50:0.05),ca:k(0.3+c.profit/5)}},
 step(S,c){
  if(S.bk)return;
  S.sales*=1+S.g/100;
  const c2=core(S);
  const ar=S.sales*c2.dso/30,inv=c2.cogs*S.dio/30,ap=c2.cogs*c2.dpo/30;
  const dWC=(ar-S.ar)+(inv-S.inv)-(ap-S.ap);
  S.ar=ar;S.inv=inv;S.ap=ap;
  S.cash+=c2.profit-dWC;S.cumP+=c2.profit;
  if(S.cash<-c2.line)S.bk=true;
  S.gm=(S.g>=8&&!S.bk)?S.gm+1:0;
  if(S.bk&&S.cumP>0)S.t1=true;
  if(c2.ccc<0)S.t2=true;
  if(S.gm>=12)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'late',label:'Khách lớn chậm trả thêm 60 ngày'},{act:'cut',label:'Ngân hàng cắt hạn mức'}],
 fuses:[{act:'fact',label:'Bán khoản phải thu (bao thanh toán)'},{act:'nego',label:'Đàm phán trả nhà cung cấp chậm thêm 30 ngày'}],
 flIntro:'Lợi nhuận là con số trên sổ sách. Tiền mặt là thứ trả được lương. Công ty tăng trưởng nhanh phải nhập hàng trước, bán chịu cho khách, nên tiền mặt bị hút vào vốn lưu động. Tăng càng nhanh, hút càng mạnh. Mỗi bước là một tháng.',
 overview:`<p>Báo cáo lưu chuyển tiền tệ trả lời câu hỏi mà báo cáo lãi lỗ không trả lời: <b>tiền thực sự đi đâu</b>. Lợi nhuận 10 tỷ nhưng khoản phải thu tăng 15 tỷ thì tiền mặt giảm 5 tỷ.</p>
  <p><b>Chu kỳ chuyển đổi tiền mặt</b> = ngày thu tiền khách + ngày tồn kho − ngày trả nhà cung cấp. Chu kỳ càng dài, tăng trưởng càng ngốn tiền. Các nhà bán lẻ lớn có chu kỳ âm: bán hàng thu tiền ngay, trả nhà cung cấp sau, nên tăng trưởng lại sinh ra tiền.</p>`,
 tasks:['Để công ty phá sản vì cạn tiền trong khi lợi nhuận cộng dồn vẫn dương.','Đưa chu kỳ chuyển đổi tiền mặt xuống dưới 0 ngày.','Tăng trưởng từ 8% mỗi tháng trở lên suốt 12 tháng mà không cạn tiền.'],
 story(S,c){
  if(S.bk)return `<b>Phá sản dù có lãi.</b> Lợi nhuận cộng dồn ${nf(S.cumP,1)} tỷ, nhưng ${nf(S.ar+S.inv,0)} tỷ đang nằm ở phải thu và tồn kho. Tiền mặt âm ${nf(-S.cash,0)} tỷ vượt hạn mức ${nf(c.line,0)} tỷ.`;
  if(S.cash<0)return `<b>Đang sống nhờ hạn mức vay.</b> Đã dùng ${nf(-S.cash,0)}/${nf(c.line,0)} tỷ. Chu kỳ tiền mặt ${nf(c.ccc,0)} ngày: mỗi đồng doanh thu tăng thêm cần ${nf(c.ccc/30*0.9,2)} đồng vốn lưu động.`;
  if(c.ccc<0)return `<b>Chu kỳ tiền mặt âm (${nf(c.ccc,0)} ngày).</b> Nhà cung cấp đang tài trợ cho tăng trưởng: bán càng nhiều, tiền càng dồi dào.`;
  return `<b>Lãi ${nf(c.profit,1)} tỷ/tháng</b>, tiền mặt ${nf(S.cash,1)} tỷ. Doanh số ${nf(S.sales,1)} tỷ/tháng, chu kỳ tiền mặt ${nf(c.ccc,0)} ngày.`;
 },
 labels:(S,c)=>({co:'Tiền '+nf(S.cash,1)+' tỷ',cust:'Phải thu '+nf(S.ar,0),wh:'Tồn kho '+nf(S.inv,0),supp:'Phải trả '+nf(S.ap,0),bank:'Hạn mức '+nf(c.line,0),acct:'Lãi cộng dồn '+nf(S.cumP,1)}),
 bad:(S,c)=>({co:S.bk||S.cash<0,bank:S.cut,cust:S.late}),
 vis:(S,c)=>({co:{smoke:S.bk?0.02:clamp(S.sales/100,0.1,1),fill:clamp((S.cash+c.line)/(c.line+40),0.02,1),fillBad:S.cash<0},cust:{piggy:clamp(S.ar/150,0.1,0.9)},wh:{cont:clamp(S.inv/120,0.05,1)},supp:{},bank:{pile:clamp(c.line/100,0.05,1),vault:S.bk},acct:{bars:clamp(S.cumP/60,0.05,1)}}),
 chartRange:[-60,120],
 series:[{lab:'Tiền mặt',col:'#c8371e',fn:S=>S.cash},{lab:'Lợi nhuận cộng dồn',col:'#2a8c82',fn:S=>S.cumP},{lab:'Doanh số tháng',col:'#1e2235',fn:S=>S.sales}],
 tickers:(S,c)=>[['Tiền mặt',S.cash,1],['Lãi cộng dồn',S.cumP,1],['Chu kỳ ngày',c.ccc,0]],
 blocks(S,c){return {
  co:'<p>Lưu chuyển tiền từ kinh doanh = lợi nhuận − tăng phải thu − tăng tồn kho + tăng phải trả.</p>'+brow('Tiền mặt',50+S.cash,nf(S.cash,1),S.cash<0?'r':'t',100),
  cust:brow('Ngày thu tiền',c.dso,nf(c.dso,0)+' ngày','r',150)+brow('Phải thu',S.ar/2,nf(S.ar,0),'g',100),
  wh:brow('Ngày tồn kho',S.dio,S.dio+' ngày','r',150),
  supp:brow('Ngày trả',c.dpo,nf(c.dpo,0)+' ngày','t',150),
  bank:brow('Đã dùng hạn mức',c.line>0?Math.max(0,-S.cash)/c.line*100:0,nf(Math.max(0,-S.cash),0)+'/'+nf(c.line,0),'r',100),
  acct:brow('Lãi mỗi tháng',c.profit*10,nf(c.profit,2)+' tỷ','t',100)}},
 maths(S,c){return `
  <h3>Chu kỳ chuyển đổi tiền mặt</h3><div class="eq">${nf(c.dso,0)} (thu tiền) + ${S.dio} (tồn kho) − ${nf(c.dpo,0)} (trả nhà cung cấp) = ${nf(c.ccc,0)} ngày</div>
  <h3>Tăng trưởng ngốn bao nhiêu tiền</h3><div class="eq">vốn lưu động ≈ doanh số tháng × (thu tiền/30) + giá vốn × (tồn kho − trả)/30</div>
  <div class="eq">lợi nhuận tháng 10% doanh số = ${nf(S.sales*0.1,2)} tỷ; vốn lưu động tăng thêm ≈ ${nf(S.sales*S.g/100*(c.dso/30+0.8*(S.dio-c.dpo)/30),2)} tỷ</div>
  <p>Nếu phần sau lớn hơn phần trước, tăng trưởng đang đốt tiền.</p>`}
});
}
