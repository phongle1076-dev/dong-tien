{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const cap0=100/S.lev;                                          // vốn ban đầu, % tài sản
  const loss=S.hd*S.sub/100;                        // lỗ chứng khoán nhà đất, % tài sản
  const cap=cap0-loss-S.fs+S.inj;
  const health=clamp(cap/cap0,0,1);
  const spT=(0.1+3.8*(1-health)+(S.lehman?1.2:0))*(S.fed?0.35:1);
  const cr=clamp(100-14*S.sp,30,100);                             // tín dụng cho nền kinh tế
  const uT=4.6+0.1*(100-cr)+0.04*S.hd;
  return {cap0,loss,cap,health,spT,cr,uT};
}
Engine.run({
 id:'5.4',
 title:'Khủng hoảng 2008 lan ra thế nào?',
 nodes:{
  house:{x:-13,z:-9,h:5,name:'Giá nhà Mỹ',short:'Nhà',kind:'house',s:[140,80]},
  mbs:{x:0,z:-11,h:5,name:'Chứng khoán nhà đất (MBS)',short:'MBS',kind:'bonds',s:[480,70]},
  ib:{x:12,z:-9,h:6.4,name:'Ngân hàng đầu tư (Lehman, Bear Stearns)',short:'Ngân hàng đầu tư',kind:'bank',s:[820,80],gauge:[3.2,0],gaugeColor:0x2a8c82},
  money:{x:12,z:3,h:5.4,name:'Thị trường liên ngân hàng',short:'Liên ngân hàng',kind:'globe',s:[820,320]},
  firm:{x:0,z:5,h:6,name:'Doanh nghiệp',kind:'factory',s:[480,340]},
  work:{x:-12,z:11,h:5,name:'Việc làm',kind:'school',s:[150,520]},
  gov:{x:6,z:14,h:5.4,name:'Fed và Bộ Tài chính Mỹ',short:'Fed, Bộ Tài chính',kind:'fed',s:[700,550]}
 },
 edges:[
  {id:'hm',a:'house',b:'mbs',m2:[310,60],m3:[-7,-11],l:'Khoản vay gói lại',t:'Nhà → MBS',d:'Hàng triệu khoản vay mua nhà, nhiều khoản cho người thu nhập không chắc chắn (dưới chuẩn), được gói thành chứng khoán và bán khắp thế giới.'},
  {id:'mi',a:'mbs',b:'ib',m2:[650,60],m3:[6,-11],l:'Ngân hàng nắm giữ',t:'MBS → Ngân hàng đầu tư',d:'Ngân hàng đầu tư nắm nhiều MBS, vay ngắn hạn để mua. Lehman Brothers có đòn bẩy khoảng 30 lần: lỗ hơn 3% tài sản là hết vốn.'},
  {id:'im',a:'ib',b:'money',m2:[820,200],m3:[12,-3],l:'Không ai dám cho vay',t:'Ngân hàng → Liên ngân hàng',d:'Khi không biết ai đang giữ bao nhiêu tài sản xấu, các ngân hàng ngừng cho nhau vay. Lãi suất liên ngân hàng vọt lên.'},
  {id:'mf',a:'money',b:'firm',m2:[650,340],m3:[6,4],l:'Tín dụng đóng băng',t:'Liên ngân hàng → Doanh nghiệp',d:'Doanh nghiệp không vay được để trả lương, nhập hàng. Kể cả doanh nghiệp khỏe cũng phải cắt giảm.'},
  {id:'fw',a:'firm',b:'work',m2:[300,440],m3:[-6,8],l:'Sa thải',t:'Doanh nghiệp → Việc làm',d:'Thất nghiệp ở Mỹ lên 10% vào tháng 10/2009.'},
  {id:'gm',a:'gov',b:'money',m2:[780,450],m3:[10,9],l:'Bơm thanh khoản, bơm vốn',t:'Fed, Bộ Tài chính → hệ thống',d:'Fed cho vay khẩn cấp và hạ lãi suất về gần 0. Quốc hội thông qua chương trình TARP 700 tỷ USD để bơm vốn vào ngân hàng.'}
 ],
 main:{k:'H',label:'Giá nhà giảm từ đỉnh',min:0,max:40,step:1,presets:[0,10,20,30],fmt:v=>v?'−'+v+'%':'0%',
  show:S=>'−'+nf(S.hd,0)+'%',set:(S,v)=>{S.H=v},note:S=>S.hd<10?'điều chỉnh':S.hd<25?'giảm mạnh':'sụp đổ'},
 sliders:[{k:'lev',label:'Đòn bẩy của ngân hàng đầu tư (lần)',min:8,max:40,step:1,fmt:v=>v+'×'},{k:'sub',label:'Tỷ trọng khoản vay dưới chuẩn (%)',min:3,max:30,step:1,fmt:v=>v+'%'}],
 fresh:()=>({H:0,hd:0,lev:30,sub:15,fs:0,inj:0,sp:0.1,u:4.6,okm:0,lehman:false,fire:false,tarp:false,fed:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {hm:k(0.3+S.hd/40),mi:k(0.3+c.loss/4),im:k(S.sp/4),mf:k(c.cr/100),fw:k((S.u-4)/7),gm:k(S.tarp||S.fed?0.9:0.03)}},
 step(S,c){
  S.hd+=(S.H-S.hd)*0.08;
  if(S.fire&&c.health<0.8)S.fs+=0.06*(1-c.health);                  // bán tháo làm giá tài sản rơi thêm
  if(S.tarp&&c.cap<c.cap0*0.9)S.inj+=0.35;
  const c2=core(S);S.sp+=(c2.spT-S.sp)*0.3;
  const c3=core(S);S.u+=(c3.uT-S.u)*0.08;
  if(S.sp>3)S.t1=true;
  if(S.u>9)S.t2=true;
  S.okm=(S.hd>=28&&S.u<7&&(S.tarp||S.fed))?S.okm+1:0;if(S.okm>=12)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'lehman',label:'Để Lehman phá sản (15/9/2008)'},{act:'fire',label:'Bán tháo tài sản để trả nợ'}],
 fuses:[{act:'tarp',label:'TARP: bơm vốn vào ngân hàng'},{act:'fed',label:'Fed cho vay khẩn cấp, hoán đổi USD'}],
 flIntro:'Khủng hoảng 2008 bắt đầu từ giá nhà Mỹ, nhưng lan ra cả thế giới qua những sợi dây vô hình: chứng khoán nhà đất, đòn bẩy, và nỗi sợ không biết ai đang giữ tài sản xấu. Mỗi bước là một tháng.',
 overview:`<p>Từ đỉnh năm 2006 đến đáy năm 2012, giá nhà Mỹ giảm khoảng 27% (chỉ số Case-Shiller toàn quốc). Khoản lỗ trực tiếp từ nợ dưới chuẩn không quá lớn so với cả nền kinh tế, nhưng nó nằm trong các ngân hàng có đòn bẩy rất cao.</p>
  <p>Ngày 15/9/2008 Lehman Brothers phá sản. Chênh lệch giữa lãi suất liên ngân hàng LIBOR và lãi suất qua đêm kỳ vọng vọt lên khoảng 3,6 điểm % vào tháng 10, cho thấy các ngân hàng gần như ngừng cho nhau vay. Thất nghiệp Mỹ lên 10% vào tháng 10/2009.</p>
  <p>Việt Nam bị ảnh hưởng qua xuất khẩu giảm, vốn nước ngoài rút ra và thị trường chứng khoán: VN-Index giảm khoảng 66% trong năm 2008.</p>`,
 tasks:['Đẩy chênh lệch lãi suất liên ngân hàng lên trên 3 điểm %.','Để thất nghiệp vượt 9%.','Cho giá nhà giảm từ 28% trở lên mà vẫn giữ thất nghiệp dưới 7% suốt 12 tháng nhờ cầu chì.'],
 story(S,c){
  if(c.cap<0)return `<b>Ngân hàng đầu tư mất hết vốn.</b> Lỗ ${pct(c.loss,1)} tài sản vượt vốn ${pct(c.cap0,1)}. Với đòn bẩy ${S.lev} lần, giá nhà chỉ cần giảm ${nf(c.cap0*100/S.sub,0)}% là đủ.`;
  if(S.sp>2)return `<b>Thị trường liên ngân hàng đóng băng.</b> Chênh lệch ${nf(S.sp,2)} điểm %. Tín dụng cho doanh nghiệp còn ${nf(c.cr,0)}%, thất nghiệp ${pct(S.u,1)}.`;
  if(S.tarp||S.fed)return `<b>Nhà nước can thiệp.</b> Vốn ngân hàng ${pct(c.cap,1)} tài sản, chênh lệch ${nf(S.sp,2)} điểm %. Thất nghiệp ${pct(S.u,1)}.`;
  return `<b>Giá nhà −${nf(S.hd,0)}%.</b> Ngân hàng lỗ ${pct(c.loss,2)} tài sản, còn vốn ${pct(c.cap,1)}. Thất nghiệp ${pct(S.u,1)}.`;
 },
 labels:(S,c)=>({house:'Giá −'+nf(S.hd,0)+'%',mbs:'Lỗ '+pct(c.loss,1),ib:'Vốn '+pct(c.cap,1),money:'Chênh lệch '+nf(S.sp,2),firm:'Tín dụng '+nf(c.cr,0)+'%',work:'Thất nghiệp '+pct(S.u,1),gov:S.tarp||S.fed?'Đang can thiệp':'Quan sát'}),
 bad:(S,c)=>({ib:c.cap<1,money:S.sp>2,work:S.u>8,mbs:c.loss>2,house:S.hd>20}),
 vis:(S,c)=>({house:{piggy:clamp(0.8-S.hd/50,0.1,0.9)},mbs:{stack:clamp(1-S.hd/50,0.1,1)},ib:{fill:clamp(c.health,0.02,1),fillBad:c.health<0.3,pile:clamp(c.health,0.05,1),vault:c.cap<0},money:{},firm:{smoke:clamp(c.cr/100,0.05,1)},work:{},gov:{dial:S.fed?0.1:0.5}}),
 chartRange:[0,12],
 series:[{lab:'Thất nghiệp %',col:'#2a8c82',fn:S=>S.u},{lab:'Chênh lệch liên ngân hàng',col:'#c8371e',fn:S=>S.sp},{lab:'Giá nhà giảm (÷4)',col:'#1e2235',fn:S=>S.hd/4}],
 tickers:(S,c)=>[['Giá nhà giảm %',S.hd,0],['Chênh lệch',S.sp,2],['Thất nghiệp %',S.u,1]],
 blocks(S,c){return {
  house:brow('Giá nhà giảm',S.hd*2.5,nf(S.hd,0)+'%','r',100),
  mbs:'<p>Mỗi gói MBS chia thành nhiều tầng. Tầng trên được xếp hạng AAA vì nghĩ rằng giá nhà toàn nước Mỹ không thể cùng giảm. Giả định đó sai.</p>'+brow('Lỗ',c.loss*15,pct(c.loss,2),'r',100),
  ib:brow('Vốn còn lại',c.health*100,pct(c.cap,1),c.health<0.3?'r':'t',100)+brow('Đòn bẩy',S.lev*2.5,S.lev+'×','g',100),
  money:brow('Chênh lệch',S.sp*25,nf(S.sp,2)+' điểm %',S.sp>2?'r':'t',100),
  firm:brow('Tín dụng',c.cr,nf(c.cr,0)+'%','t',100),
  work:brow('Thất nghiệp',S.u*8,pct(S.u,1),S.u>8?'r':'t',100),
  gov:brow('Bơm vốn',S.inj*20,'+'+nf(S.inj,1)+'%','t',100)}},
 maths(S,c){return `
  <h3>Đòn bẩy</h3><div class="eq">vốn = 1 / đòn bẩy = 1 / ${S.lev} = ${pct(c.cap0,2)} tài sản</div>
  <h3>Lỗ từ nhà đất</h3><div class="eq">lỗ = 15% tài sản là MBS × giá giảm ${nf(S.hd,0)}% × (${S.sub}% dưới chuẩn / 15%) = ${pct(c.loss,2)}</div>
  <h3>Lây sang nền kinh tế</h3><div class="eq">chênh lệch liên ngân hàng ≈ 0,1 + 3,8 × (1 − sức khỏe ngân hàng)${S.lehman?' + 1,2':''}${S.fed?' , × 0,35 nhờ Fed':''}</div>
  <div class="eq">tín dụng = 100 − 14 × chênh lệch; thất nghiệp → 4,6 + 0,1 × (100 − tín dụng) + 0,04 × giá nhà giảm</div>
  ${plot(h=>100/S.lev-h*S.sub/100,0,40,S.hd,x=>'−'+x+'%',v=>pct(v,1),'Vốn ngân hàng theo mức giảm giá nhà')}`}
});
}
