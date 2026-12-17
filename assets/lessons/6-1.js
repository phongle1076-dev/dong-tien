{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const qT=150*Math.exp(-(S.p-35)/25)*(S.comp?0.7:1)*(S.up?1.05:1);
  const tick=S.up?1.25:1;                                         // giá trị mỗi đơn (bánh, đồ ăn kèm)
  const rev=S.q*30*S.p*tick/1000;                                 // triệu đồng mỗi tháng
  const cogs=S.q*30*(S.b+4)/1000+(S.up?S.q*30*S.p*0.25*0.4/1000:0);
  const staffN=Math.max(1,Math.ceil(S.q/(S.auto?80:50)));
  const staff=staffN*S.w;
  const rent=S.rent*(S.hike?1.5:1);
  const util=rev*0.08,dep=5+(S.auto?4:0);
  const ebit=rev-cogs-staff-rent-util-dep;
  const tax=ebit>0?ebit*0.2:0,net=ebit-tax;
  const margin=rev>0?net/rev*100:0;
  const be=(staff+rent+dep)/(S.p*tick/1000*(1-0.08)-(S.b+4)/1000-(S.up?S.p*0.25*0.4/1000:0))/30;   // ly/ngày hòa vốn
  return {qT,tick,rev,cogs,staffN,staff,rent,util,dep,ebit,tax,net,margin,be};
}
Engine.run({
 id:'6.1',
 title:'Quán cà phê kiếm lời thế nào?',
 nodes:{
  cust:{x:-13,z:0,h:5,name:'Khách hàng',kind:'house',s:[140,300]},
  shop:{x:0,z:0,h:6,name:'Quán cà phê',short:'Quán',kind:'bank',s:[480,300],gauge:[3,0],gaugeColor:0x2a8c82},
  bean:{x:-5,z:-12,h:5,name:'Nhà cung cấp cà phê, sữa',short:'Nguyên liệu',kind:'port',s:[320,70]},
  land:{x:6,z:-12,h:6.5,name:'Chủ mặt bằng',short:'Mặt bằng',kind:'office',s:[640,70]},
  staff:{x:12,z:5,h:5,name:'Nhân viên pha chế',short:'Nhân viên',kind:'school',s:[820,420]},
  tax:{x:2,z:13,h:5,name:'Cơ quan thuế',short:'Thuế',kind:'capitol',s:[520,560]}
 },
 edges:[
  {id:'cs',a:'cust',b:'shop',m2:[310,300],m3:[-6,0],l:'Doanh thu',t:'Khách → Quán: doanh thu',d:'Doanh thu = số ly mỗi ngày × giá mỗi ly × 30 ngày. Đây là dòng đầu tiên của báo cáo kết quả kinh doanh.'},
  {id:'sb',a:'shop',b:'bean',m2:[400,180],m3:[-3,-6],l:'Giá vốn',t:'Quán → Nguyên liệu: giá vốn hàng bán',d:'Mỗi ly tốn tiền cà phê, sữa, đá, ly nhựa. Bán càng nhiều, giá vốn càng lớn: đây là chi phí biến đổi.'},
  {id:'sl',a:'shop',b:'land',m2:[560,180],m3:[3,-6],l:'Tiền thuê',t:'Quán → Mặt bằng: chi phí cố định',d:'Tiền thuê trả đủ dù bán được 10 ly hay 500 ly. Chi phí cố định cao thì cần bán nhiều mới hòa vốn.'},
  {id:'ss',a:'shop',b:'staff',m2:[660,370],m3:[6,3],l:'Lương',t:'Quán → Nhân viên',d:'Lương tăng theo bậc: đông khách thì phải thêm người.'},
  {id:'st',a:'shop',b:'tax',m2:[500,440],m3:[1,7],l:'Thuế 20% lợi nhuận',t:'Quán → Thuế',d:'Thuế thu nhập doanh nghiệp ở Việt Nam là 20% lợi nhuận chịu thuế. Hộ kinh doanh nhỏ thường nộp thuế khoán theo doanh thu, mô hình này dùng thuế doanh nghiệp cho đơn giản.'}
 ],
 main:{k:'p',label:'Giá một ly (nghìn đồng)',min:15,max:90,step:1,presets:[25,35,50,70],fmt:v=>v+'k',
  show:S=>S.p+'k',set:(S,v)=>{S.p=v},note:S=>'khách '+nf(S.q,0)+' ly/ngày'},
 sliders:[{k:'b',label:'Nguyên liệu mỗi ly (nghìn đồng)',min:4,max:20,step:1,fmt:v=>v+'k'},{k:'rent',label:'Tiền thuê mặt bằng (triệu/tháng)',min:10,max:120,step:5,fmt:v=>v+' tr'},{k:'w',label:'Lương mỗi nhân viên (triệu/tháng)',min:5,max:15,step:0.5,fmt:v=>nf(v,1)+' tr'}],
 fresh:()=>({p:35,b:8,rent:40,w:8,q:120,cum:0,comp:false,hike:false,up:false,auto:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {cs:k(c.rev/400),sb:k(c.cogs/150),sl:k(c.rent/120),ss:k(c.staff/80),st:k(c.tax/20)}},
 step(S,c){
  S.q+=(c.qT-S.q)*0.25;
  const c2=core(S);S.cum+=c2.net;
  if(c2.net>40)S.t1=true;
  if(c2.rev>150&&c2.net<0)S.t2=true;
  if(c2.margin>20)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'comp',label:'Chuỗi lớn mở quán ngay bên cạnh'},{act:'hike',label:'Chủ nhà tăng tiền thuê 50%'}],
 fuses:[{act:'up',label:'Bán thêm bánh, đồ ăn kèm'},{act:'auto',label:'Đầu tư máy pha tự động, bớt người'}],
 flIntro:'Báo cáo kết quả kinh doanh đọc từ trên xuống: doanh thu, trừ giá vốn, trừ chi phí vận hành, trừ thuế, còn lại lợi nhuận. Kéo giá ly cà phê để thấy: giá cao thì mỗi ly lãi nhiều nhưng ít khách. Mỗi bước là một tháng.',
 overview:`<p>Mọi doanh nghiệp, từ quán cà phê đến tập đoàn niêm yết, đều có cùng một cấu trúc lãi lỗ. Khác biệt nằm ở tỷ lệ giữa <b>chi phí biến đổi</b> (tăng theo số ly bán) và <b>chi phí cố định</b> (mặt bằng, khấu hao máy móc).</p>
  <p>Chi phí cố định cao tạo ra <b>đòn bẩy hoạt động</b>: qua điểm hòa vốn rồi, mỗi ly bán thêm gần như là lãi. Nhưng dưới điểm hòa vốn, quán lỗ rất nhanh.</p>`,
 tasks:['Đưa lợi nhuận sau thuế lên trên 40 triệu đồng một tháng.','Làm quán có doanh thu trên 150 triệu mà vẫn lỗ.','Đạt biên lợi nhuận ròng trên 20%.'],
 story(S,c){
  if(c.net<0&&c.rev>150)return `<b>Đông khách mà vẫn lỗ.</b> Doanh thu ${nf(c.rev,0)} triệu nhưng giá vốn ${nf(c.cogs,0)}, lương ${nf(c.staff,0)}, mặt bằng ${nf(c.rent,0)}. Giá bán quá thấp so với chi phí mỗi ly.`;
  if(c.net<0)return `<b>Lỗ ${nf(-c.net,1)} triệu/tháng.</b> Cần khoảng ${nf(c.be,0)} ly/ngày để hòa vốn, đang bán ${nf(S.q,0)}.`;
  return `<b>Lãi ${nf(c.net,1)} triệu/tháng</b>, biên ròng ${pct(c.margin,1)}. Bán ${nf(S.q,0)} ly/ngày, điểm hòa vốn khoảng ${nf(c.be,0)} ly/ngày.`;
 },
 labels:(S,c)=>({cust:nf(S.q,0)+' ly/ngày',shop:'Lãi '+nf(c.net,1)+' tr',bean:'Giá vốn '+nf(c.cogs,0)+' tr',land:'Thuê '+nf(c.rent,0)+' tr',staff:c.staffN+' người · '+nf(c.staff,0)+' tr',tax:'Thuế '+nf(c.tax,1)+' tr'}),
 bad:(S,c)=>({shop:c.net<0,land:S.hike,cust:S.comp}),
 vis:(S,c)=>({cust:{piggy:clamp(S.q/250,0.1,0.9)},shop:{fill:clamp(0.5+c.net/100,0.02,1),fillBad:c.net<0,pile:clamp(0.3+c.net/100,0.05,1)},bean:{cont:clamp(c.cogs/150,0.05,1)},land:{},staff:{},tax:{ceil:0.5}}),
 chartRange:[-60,320],
 series:[{lab:'Doanh thu',col:'#1e2235',fn:S=>core(S).rev},{lab:'Tổng chi phí',col:'#c8371e',fn:S=>{const c=core(S);return c.rev-c.ebit}},{lab:'Lợi nhuận sau thuế',col:'#2a8c82',fn:S=>core(S).net}],
 tickers:(S,c)=>[['Doanh thu tr',c.rev,0],['Lợi nhuận tr',c.net,1],['Biên ròng %',c.margin,1]],
 blocks(S,c){return {
  shop:`<p>Báo cáo kết quả kinh doanh tháng này (triệu đồng):</p><div class="eq">Doanh thu ${nf(c.rev,1)}<br>− Giá vốn ${nf(c.cogs,1)} = Lợi nhuận gộp ${nf(c.rev-c.cogs,1)}<br>− Lương ${nf(c.staff,1)} − Mặt bằng ${nf(c.rent,1)} − Điện nước ${nf(c.util,1)} − Khấu hao ${nf(c.dep,1)}<br>= Lợi nhuận trước thuế ${nf(c.ebit,1)}<br>− Thuế ${nf(c.tax,1)} = <b>Lợi nhuận ròng ${nf(c.net,1)}</b></div>`,
  cust:brow('Số ly mỗi ngày',S.q/2.5,nf(S.q,0),'t',100)+brow('Giá trị mỗi đơn',S.p*c.tick,nf(S.p*c.tick,0)+'k','g',120),
  bean:brow('Biên lợi nhuận gộp',c.rev>0?(c.rev-c.cogs)/c.rev*100:0,pct(c.rev>0?(c.rev-c.cogs)/c.rev*100:0,0),'t',100),
  land:brow('Mặt bằng / doanh thu',c.rev>0?c.rent/c.rev*100:0,pct(c.rev>0?c.rent/c.rev*100:0,0),c.rent/c.rev>0.25?'r':'t',100),
  staff:brow('Lương / doanh thu',c.rev>0?c.staff/c.rev*100:0,pct(c.rev>0?c.staff/c.rev*100:0,0),'t',100),
  tax:brow('Thuế',c.tax*5,nf(c.tax,1)+' tr','g',100)}},
 maths(S,c){return `
  <h3>Điểm hòa vốn</h3><div class="eq">số ly/ngày = chi phí cố định / (lãi gộp mỗi ly × 30) = (${nf(c.staff,0)} + ${nf(c.rent,0)} + ${nf(c.dep,0)}) / … ≈ ${nf(c.be,0)} ly</div>
  <h3>Khách nhạy với giá</h3><div class="eq">số ly ≈ 150 × e<sup>−(giá − 35)/25</sup>${S.comp?' × 0,7':''}</div>
  ${plot(p=>{const q=150*Math.exp(-(p-35)/25)*(S.comp?0.7:1)*(S.up?1.05:1);const T={...S,p,q};return core(T).net},15,90,S.p,x=>x+'k',v=>nf(v,0)+' tr','Lợi nhuận tháng theo giá một ly')}`}
});
}
