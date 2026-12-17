{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const lsT=S.ls+(S.profit?-6:0)+(S.wage?4:0);
  const gN=(1+S.g/100)*(1+S.pi/100)*100-100;        // GDP danh nghĩa tăng
  const perCap=S.g-S.n;                              // GDP thực mỗi người tăng
  return {lsT,gN,perCap};
}
Engine.run({
 id:'2.1',
 title:'GDP tăng 3% thì túi tiền tôi có dày thêm?',
 nodes:{
  gdp:{x:0,z:-10,h:6.4,name:'GDP: tổng giá trị làm ra',short:'GDP',kind:'treasury',s:[480,70]},
  firm:{x:-12,z:-1,h:6,name:'Doanh nghiệp',kind:'factory',s:[150,300]},
  work:{x:0,z:3,h:5,name:'Người lao động',kind:'school',s:[480,330]},
  own:{x:12,z:-1,h:7,name:'Chủ vốn, cổ đông',short:'Chủ vốn',kind:'office',s:[810,300]},
  you:{x:-6,z:12,h:5,name:'Túi tiền của bạn',short:'Bạn',kind:'house',s:[300,530]},
  shop:{x:6,z:12,h:4.6,name:'Giá cả',kind:'port',s:[660,530]}
 },
 edges:[
  {id:'fg',a:'firm',b:'gdp',m2:[300,150],m3:[-7,-6],l:'Làm ra hàng hóa',t:'Doanh nghiệp → GDP',d:'GDP cộng giá trị mọi hàng hóa, dịch vụ cuối cùng làm ra trong nước trong một năm.'},
  {id:'gw',a:'gdp',b:'work',m2:[480,200],m3:[0,-3],l:'Phần trả lương',t:'GDP → Người lao động: lương',d:'Một phần giá trị làm ra trả cho người làm thuê. Phần này gọi là tỷ trọng lao động.'},
  {id:'go',a:'gdp',b:'own',m2:[660,150],m3:[7,-6],l:'Phần lợi nhuận',t:'GDP → Chủ vốn: lợi nhuận, tiền thuê',d:'Phần còn lại là lợi nhuận, lãi và tiền thuê trả cho người có vốn, đất.'},
  {id:'wy',a:'work',b:'you',m2:[380,440],m3:[-3,8],l:'Lương về túi',t:'Người lao động → Bạn',d:'Lương của bạn tăng nhanh hay chậm tùy GDP thực mỗi người, tỷ trọng lao động và lạm phát.'},
  {id:'ys',a:'you',b:'shop',m2:[480,560],m3:[0,13],l:'Đi chợ',t:'Bạn → Giá cả: sức mua',d:'Lương tăng 10% nhưng giá tăng 8% thì túi tiền thực chỉ dày thêm khoảng 2%.'}
 ],
 main:{k:'g',label:'GDP thực tăng mỗi năm',min:-5,max:12,step:0.5,presets:[0,3,6,9],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(S.g,1),set:(S,v)=>{S.g=v},note:S=>S.g<0?'suy giảm':S.g<3?'chậm':S.g<7?'khá':'rất nhanh'},
 sliders:[{k:'pi',label:'Lạm phát',min:0,max:20,step:0.5,fmt:v=>pct(v,1)},{k:'n',label:'Dân số tăng',min:0,max:3,step:0.1,fmt:v=>pct(v,1)},{k:'ls',label:'Tỷ trọng trả cho lao động',min:30,max:70,step:1,fmt:v=>v+'%'}],
 fresh:()=>({g:6,pi:3.5,n:0.9,ls:50,lsN:50,Yr:100,P:100,pop:100,inc:100,inc12:[],gN12:[],profit:false,wage:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fg:k(0.3+S.g/15),gw:k(S.lsN/80),go:k((100-S.lsN)/80),wy:k(0.3+c.perCap/10),ys:k(0.3+S.pi/20)}},
 step(S,c){
  S.Yr*=1+S.g/1200;S.P*=1+S.pi/1200;S.pop*=1+S.n/1200;
  S.lsN+=(c.lsT-S.lsN)/8;
  S.inc=S.lsN/50*S.Yr/S.pop*100;                    // thu nhập thực mỗi người lao động (chỉ số)
  S.inc12.push(S.inc);if(S.inc12.length>13)S.inc12.shift();
  const nom=S.Yr*S.P/100;S.gN12.push(nom);if(S.gN12.length>13)S.gN12.shift();
  if(S.inc12.length>12){const ri=(S.inc/S.inc12[0]-1)*100,ng=(nom/S.gN12[0]-1)*100;S.ri=ri;S.ng=ng;
   if(S.g>0&&ri<0)S.t1=true;if(ng>10&&S.g<3)S.t2=true;if(ri>5)S.t3=true}
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'profit',label:'Phần lợi nhuận phình, phần lương co'}],
 fuses:[{act:'wage',label:'Năng suất và kỹ năng lao động tăng, lương theo kịp'}],
 flIntro:'GDP là cái bánh cả nước làm ra trong một năm. Túi tiền của bạn phụ thuộc vào ba thứ: bánh to thêm bao nhiêu sau khi trừ lạm phát, chia cho bao nhiêu người, và phần chia cho người làm thuê lớn hay nhỏ. Mỗi bước là một tháng.',
 overview:`<p>Báo đưa tin "GDP tăng 7%". Đó thường là <b>GDP thực</b>, đã trừ lạm phát. Còn <b>GDP danh nghĩa</b> tính theo giá hiện hành, cộng thêm cả phần giá tăng. Năm 2024 GDP Việt Nam tăng khoảng 7,1%.</p>
  <p>GDP tăng không có nghĩa lương mọi người tăng như nhau. Dân số tăng thì bánh chia cho nhiều người hơn. Và phần chia cho lương so với phần cho lợi nhuận có thể đổi theo thời gian.</p>`,
 tasks:['Giữ GDP thực tăng dương nhưng làm thu nhập thực của người lao động giảm trong 12 tháng.','Làm GDP danh nghĩa tăng hơn 10% trong khi GDP thực tăng dưới 3%: phần lớn là giá.','Đưa thu nhập thực của người lao động tăng hơn 5% trong 12 tháng.'],
 story(S,c){
  const ri=S.ri;
  if(ri!=null&&S.g>0&&ri<0)return `<b>GDP tăng mà túi tiền mỏng đi.</b> Bánh to thêm ${pct(S.g,1)} nhưng phần lương đang co còn ${pct(S.lsN,0)}${S.n>S.g?', và dân số tăng nhanh hơn':''}. Thu nhập thực 12 tháng qua ${pct(ri,1)}.`;
  if(S.pi>S.g+3)return `<b>Phần lớn là giá.</b> GDP danh nghĩa tăng ${pct(c.gN,1)} nhưng chỉ ${pct(S.g,1)} là hàng hóa thật làm ra thêm.`;
  return `<b>GDP thực ${pct(S.g,1)}, mỗi người ${pct(c.perCap,1)}.</b> Tỷ trọng lương ${pct(S.lsN,0)}. ${ri!=null?'Thu nhập thực của bạn 12 tháng qua '+pct(ri,1)+'.':'Chờ đủ 12 tháng để so sánh.'}`;
 },
 labels:(S,c)=>({gdp:'Thực '+pct(S.g,1)+' · danh nghĩa '+pct(c.gN,1),firm:'Sản lượng '+nf(S.Yr,1),work:'Phần lương '+pct(S.lsN,0),own:'Phần vốn '+pct(100-S.lsN,0),you:'Thu nhập thực '+nf(S.inc,1),shop:'Giá '+nf(S.P,1)}),
 bad:(S,c)=>({you:S.ri!=null&&S.ri<0,shop:S.pi>10}),
 vis:(S,c)=>({gdp:{chest:clamp(0.4+S.g/12,0.1,1.2)},firm:{smoke:clamp(0.3+S.g/12,0.05,1)},you:{piggy:clamp(S.inc/200,0.15,0.9)},own:{},shop:{cont:clamp(S.pi/15,0.1,1)}}),
 chartRange:[80,140],
 series:[{lab:'GDP thực',col:'#1e2235',fn:S=>S.Yr},{lab:'GDP danh nghĩa',col:'#e2a72e',fn:S=>S.Yr*S.P/100},{lab:'Thu nhập thực của bạn',col:'#2a8c82',fn:S=>S.inc},{lab:'Giá cả',col:'#c8371e',fn:S=>S.P}],
 tickers:(S,c)=>[['GDP thực',S.Yr,1],['Thu nhập thực',S.inc,1],['Giá',S.P,1],['Phần lương',S.lsN,0]],
 blocks(S,c){return {
  gdp:'<p>Ba cách đo GDP cho cùng một con số: cộng giá trị sản xuất, cộng thu nhập (lương + lợi nhuận + thuế), hoặc cộng chi tiêu (tiêu dùng + đầu tư + chính phủ + xuất khẩu − nhập khẩu).</p>'+brow('GDP thực tăng',S.g*8,pct(S.g,1),'t',100)+brow('GDP danh nghĩa tăng',c.gN*4,pct(c.gN,1),'g',100),
  firm:brow('Sản lượng',S.Yr-50,nf(S.Yr,1),'t',100),
  work:brow('Tỷ trọng lương',S.lsN,pct(S.lsN,0),'t',100),
  own:brow('Tỷ trọng vốn',100-S.lsN,pct(100-S.lsN,0),'g',100),
  you:brow('Thu nhập thực',S.inc-50,nf(S.inc,1),'t',100)+brow('Mỗi người tăng',c.perCap*8+40,pct(c.perCap,1),c.perCap<0?'r':'t',100),
  shop:brow('Lạm phát',S.pi*5,pct(S.pi,1),'r',100)}},
 maths(S,c){return `
  <h3>Danh nghĩa và thực</h3><div class="eq">(1 + danh nghĩa) = (1 + thực) × (1 + lạm phát) ⇒ ${pct(c.gN,2)} ≈ ${pct(S.g,1)} + ${pct(S.pi,1)}</div>
  <h3>Thu nhập thực của người lao động</h3><div class="eq">tăng ≈ GDP thực − dân số + thay đổi tỷ trọng lương = ${nf(S.g,1)} − ${nf(S.n,1)} + (thay đổi phần lương)</div>
  ${plot(g=>g-S.n,-5,12,S.g,x=>pct(x,0),v=>pct(v,1),'GDP thực mỗi người theo GDP thực')}`}
});
}
