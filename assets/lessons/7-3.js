{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const fear=clamp(S.fear+(S.crisis?35:0),5,90);
  const rr=S.rr-(S.infl?3:0)+(S.hike?3:0);                       // lãi suất thực
  const goldT=1000*(1+0.012*(fear-20)-0.09*rr-0.004*(S.usd-100))*(S.cbb?1.25:1);
  const stockT=100*(1-0.009*(fear-20)-0.04*Math.max(0,rr-1));
  const silverT=goldT/80*(1-0.004*(fear-20));                     // bạc vừa là kim loại quý vừa là kim loại công nghiệp
  return {fear,rr,goldT,stockT,silverT};
}
Engine.run({
 id:'7.3',
 title:'Vì sao người ta chạy về vàng khi sợ?',
 nodes:{
  fear:{x:0,z:-12,h:5.4,name:'Nỗi sợ trên thị trường',short:'Nỗi sợ',kind:'globe',s:[480,60]},
  stock:{x:-12,z:-3,h:6,name:'Cổ phiếu',kind:'stocks',s:[150,250]},
  gold:{x:0,z:1,h:5.6,name:'Vàng',kind:'gold',s:[480,320]},
  silver:{x:12,z:-3,h:5,name:'Bạc',kind:'gold',s:[810,250]},
  fed:{x:-8,z:12,h:5.4,name:'Lãi suất thực (lãi trừ lạm phát)',short:'Lãi suất thực',kind:'fed',s:[260,540]},
  cbank:{x:8,z:12,h:5.4,name:'Các ngân hàng trung ương mua vàng',short:'NHTW mua vàng',kind:'treasury',s:[700,540]}
 },
 edges:[
  {id:'fs',a:'fear',b:'stock',m2:[300,140],m3:[-7,-8],l:'Bán tháo',t:'Nỗi sợ → Cổ phiếu',d:'Khi sợ suy thoái, chiến tranh, khủng hoảng, nhà đầu tư bán cổ phiếu vì lợi nhuận công ty có thể giảm.'},
  {id:'sg',a:'stock',b:'gold',m2:[310,300],m3:[-6,-1],l:'Tiền chạy sang',t:'Cổ phiếu → Vàng',d:'Vàng không phụ thuộc lợi nhuận của ai, không thể vỡ nợ, không in thêm được. Đó là lý do nó được coi là nơi trú ẩn.'},
  {id:'fg',a:'fear',b:'gold',m2:[480,190],m3:[0,-6],l:'Trú ẩn',t:'Nỗi sợ → Vàng',d:'Nhưng vàng không trả lãi. Giữ vàng nghĩa là bỏ qua tiền lãi có thể kiếm được ở trái phiếu, tiền gửi.'},
  {id:'rg',a:'fed',b:'gold',m2:[380,440],m3:[-4,7],l:'Chi phí cơ hội',t:'Lãi suất thực → Vàng',d:'Lãi suất thực cao thì giữ vàng thiệt nhiều, giá vàng thường giảm. Lãi suất thực âm thì vàng hấp dẫn.'},
  {id:'cg',a:'cbank',b:'gold',m2:[590,440],m3:[4,7],l:'Mua dự trữ',t:'NHTW → Vàng',d:'Từ 2022, các NHTW mua hơn 1.000 tấn vàng mỗi năm, một phần để giảm phụ thuộc vào USD.'},
  {id:'gs',a:'gold',b:'silver',m2:[650,300],m3:[6,-1],l:'Đi theo, nhưng không hẳn',t:'Vàng → Bạc',d:'Bạc thường đi cùng vàng, nhưng hơn một nửa nhu cầu bạc là công nghiệp (điện tử, pin mặt trời), nên khi kinh tế sợ suy thoái, bạc yếu hơn vàng.'}
 ],
 main:{k:'fear',label:'Mức sợ hãi (giống chỉ số VIX)',min:10,max:60,step:1,presets:[12,20,35,50],fmt:v=>nf(v,0),
  show:S=>nf(core(S).fear,0),set:(S,v)=>{S.fear=v},note:S=>{const f=core(S).fear;return f<15?'bình yên':f<25?'bình thường':f<40?'lo lắng':'hoảng loạn'}},
 sliders:[{k:'rr',label:'Lãi suất thực',min:-3,max:5,step:0.25,fmt:v=>pct(v,2)},{k:'usd',label:'Sức mạnh USD (DXY)',min:80,max:120,step:1,fmt:v=>nf(v,0)}],
 fresh:()=>({fear:18,rr:1,usd:100,gold:1000,stk:100,silv:12.5,g0:1000,s0:100,maxS:100,crisis:false,infl:false,hike:false,cbb:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fs:k(c.fear/60),sg:k(c.fear/60),fg:k(c.fear/70),rg:k(0.5+c.rr/8),cg:k(S.cbb?0.9:0.15),gs:k(0.4)}},
 step(S,c){
  S.gold+=(c.goldT-S.gold)*0.15;S.stk+=(c.stockT-S.stk)*0.2;S.silv+=(c.silverT-S.silv)*0.15;
  S.maxS=Math.max(S.maxS,S.stk);
  const gch=(S.gold/S.g0-1)*100,sdd=(1-S.stk/S.maxS)*100;
  if(gch>30)S.t1=true;
  if(gch>0&&sdd>20)S.t2=true;
  if(c.fear>=40&&gch<0)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'crisis',label:'Khủng hoảng, chiến tranh bất ngờ'},{act:'infl',label:'Lạm phát cao, lãi suất thực âm'}],
 fuses:[{act:'hike',label:'Fed nâng mạnh lãi suất thực'},{act:'cbb',label:'Các NHTW gom vàng dự trữ'}],
 flIntro:'Vàng không trả lãi, không có lợi nhuận, nhưng cũng không thể vỡ nợ hay bị in thêm. Khi sợ hãi, tiền chạy về vàng. Khi lãi suất thực cao, giữ vàng thành ra thiệt. Kéo nỗi sợ và lãi suất thực để thấy hai lực này giằng co. Mỗi bước là một tháng.',
 overview:`<p>Giá vàng chịu ba lực chính: <b>nỗi sợ</b> (khủng hoảng, chiến tranh), <b>lãi suất thực</b> (chi phí cơ hội của việc giữ vàng) và <b>sức mua của các NHTW</b>.</p>
  <p>Năm 2008, khi cổ phiếu Mỹ giảm khoảng 37%, vàng vẫn tăng nhẹ. Năm 2022, dù có chiến tranh, vàng gần như đi ngang vì Fed nâng lãi suất rất mạnh. Từ 2023, vàng tăng mạnh, vượt 2.000 USD/ounce rồi lên trên 4.000 USD/ounce vào tháng 10/2025, nhờ NHTW mua nhiều và lo ngại địa chính trị.</p>
  <p>Ở Việt Nam, giá vàng miếng SJC có lúc cao hơn giá thế giới quy đổi trên 10 triệu đồng/lượng vì nguồn cung bị giới hạn.</p>`,
 tasks:['Đẩy giá vàng tăng hơn 30% so với lúc đầu.','Làm cổ phiếu giảm hơn 20% từ đỉnh trong khi vàng vẫn tăng.','Để nỗi sợ từ 40 trở lên mà vàng vẫn thấp hơn lúc đầu.'],
 story(S,c){
  const gch=(S.gold/S.g0-1)*100,sdd=(1-S.stk/S.maxS)*100;
  if(c.fear>=40&&gch<0)return `<b>Sợ mà vàng vẫn giảm.</b> Lãi suất thực ${pct(c.rr,2)} quá cao: giữ vàng bỏ lỡ tiền lãi lớn, nên nhiều người chọn trái phiếu, tiền gửi thay vì vàng. Giống năm 2022.`;
  if(gch>0&&sdd>20)return `<b>Chạy về vàng.</b> Cổ phiếu giảm ${pct(sdd,0)} từ đỉnh, vàng ${pct(gch,1)}. Bạc chỉ ${pct((S.silv/12.5-1)*100,1)} vì nhu cầu công nghiệp lo suy giảm.`;
  return `<b>Vàng ${nf(S.gold*2,0)} USD/ounce</b> (${pct(gch,1)}), cổ phiếu ${nf(S.stk,0)}. Nỗi sợ ${nf(c.fear,0)}, lãi suất thực ${pct(c.rr,2)}.`;
 },
 labels:(S,c)=>({fear:'Mức sợ '+nf(c.fear,0),stock:'Chỉ số '+nf(S.stk,0),gold:nf(S.gold*2,0)+' USD/oz',silver:nf(S.silv*2,1)+' USD/oz',fed:'Lãi thực '+pct(c.rr,2),cbank:S.cbb?'Đang mua mạnh':'Mua đều'}),
 bad:(S,c)=>({stock:S.stk<S.maxS*0.8,fear:c.fear>40}),
 vis:(S,c)=>({fear:{},stock:{bars:clamp(S.stk/150,0.05,1)},gold:{gold:clamp(S.gold/2000,0.1,1)},silver:{gold:clamp(S.silv/25,0.1,1)},fed:{dial:clamp((c.rr+3)/8,0,1)},cbank:{chest:S.cbb?0.95:0.5}}),
 chartRange:[0,200],
 series:[{lab:'Vàng (lúc đầu = 100)',col:'#e2a72e',fn:S=>S.gold/S.g0*100},{lab:'Cổ phiếu',col:'#1e2235',fn:S=>S.stk},{lab:'Bạc (lúc đầu = 100)',col:'#8b8577',fn:S=>S.silv/12.5*100}],
 tickers:(S,c)=>[['Vàng',S.gold*2,0],['Cổ phiếu',S.stk,0],['Bạc',S.silv*2,1]],
 blocks(S,c){return {
  gold:'<p>Giá trong mô hình bắt đầu ở 2.000 USD/ounce (1 ounce ≈ 31,1 gam; 1 lượng = 37,5 gam).</p>'+brow('Vàng so lúc đầu',S.gold/S.g0*50,pct((S.gold/S.g0-1)*100,1),'g',100),
  silver:brow('Tỷ lệ vàng/bạc',S.gold/S.silv,nf(S.gold/S.silv,0),'g',120),
  stock:brow('Từ đỉnh',100-(1-S.stk/S.maxS)*200,pct(-(1-S.stk/S.maxS)*100,0),S.stk<S.maxS*0.8?'r':'t',100),
  fear:brow('Nỗi sợ',c.fear*1.1,nf(c.fear,0),c.fear>40?'r':'t',100),
  fed:brow('Lãi suất thực',(c.rr+3)*12,pct(c.rr,2),'t',100),
  cbank:brow('Nhu cầu NHTW',S.cbb?90:40,S.cbb?'rất cao':'bình thường','g',100)}},
 maths(S,c){return `
  <h3>Giá vàng mục tiêu trong mô hình</h3><div class="eq">vàng = 2.000 × (1 + 0,012 × (sợ − 20) − 0,09 × lãi thực − 0,004 × (DXY − 100))${S.cbb?' × 1,25':''} = ${nf(c.goldT*2,0)} USD/oz</div>
  <h3>Cổ phiếu</h3><div class="eq">cổ phiếu = 100 × (1 − 0,009 × (sợ − 20) − 0,04 × max(0, lãi thực − 1)) = ${nf(c.stockT,0)}</div>
  ${plot(r=>{const T={...S,rr:r,infl:false,hike:false};return core(T).goldT*2},-3,5,S.rr,x=>pct(x,0),v=>nf(v,0),'Giá vàng theo lãi suất thực')}`}
});
}
