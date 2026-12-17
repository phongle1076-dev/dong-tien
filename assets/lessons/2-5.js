{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const dT=S.D+(S.fed?12:0);
  const beta=S.sbv?0.3:0.7;
  const fxT=25000*(1+beta*(S.Dx-100)/100)*(S.specul?1.05:1)*(S.rate?0.985:1);
  const wp=100-0.3*(S.Dx-100);                       // giá hàng thế giới tính bằng USD
  const pus=100-0.4*(S.Dx-100);                      // giá hàng nhập vào Mỹ
  const pvn=S.fx/25000*wp;                           // giá hàng nhập vào VN, tính bằng đồng
  const exr=100*S.fx/25000*(1-0.2*(S.Dx-100)/100);   // doanh thu xuất khẩu quy ra đồng
  const cpi=S.imp/100*(pvn-100);
  const burden=S.ud*S.fx/25000;
  const drain=S.sbv?Math.max(0,(S.Dx-100)*0.15+(S.specul?0.8:0))*(S.rate?0.5:1):0;
  return {dT,beta,fxT,wp,pus,pvn,exr,cpi,burden,drain};
}
Engine.run({
 id:'2.5',
 title:'Vì sao USD mạnh thì hàng nhập rẻ đi?',
 nodes:{
  fed:{x:-12,z:-10,h:5.6,name:'Fed (Mỹ)',short:'Fed',kind:'fed',s:[150,80]},
  usd:{x:0,z:-11,h:6,name:'Đồng USD trên thế giới',short:'USD',kind:'globe',s:[480,70]},
  us:{x:12,z:-10,h:5,name:'Cảng Mỹ: hàng nhập',short:'Mỹ nhập',kind:'port',s:[810,80]},
  sbv:{x:0,z:1,h:6,name:'Ngân hàng Nhà nước Việt Nam',short:'NHNN',kind:'treasury',s:[480,300],gauge:[3,0],gaugeColor:0x2a8c82},
  exp:{x:-12,z:11,h:6,name:'Doanh nghiệp xuất khẩu Việt Nam',short:'Xuất khẩu',kind:'factory',s:[150,520]},
  home:{x:12,z:11,h:5,name:'Người Việt mua hàng nhập',short:'Người mua',kind:'house',s:[810,520]}
 },
 edges:[
  {id:'fu',a:'fed',b:'usd',m2:[300,60],m3:[-6,-12],l:'Lãi suất USD',t:'Fed → USD',d:'Fed nâng lãi suất thì gửi tiền bằng USD lời hơn, dòng vốn đổ về Mỹ, USD mạnh lên.'},
  {id:'uu',a:'usd',b:'us',m2:[660,60],m3:[6,-12],l:'1 USD mua được nhiều hơn',t:'USD mạnh → hàng nhập vào Mỹ rẻ',d:'Một USD đổi được nhiều euro, yên, nhân dân tệ hơn, nên hàng nước ngoài rẻ đi với người Mỹ.'},
  {id:'us',a:'usd',b:'sbv',m2:[480,190],m3:[0,-5],l:'Áp lực tỷ giá',t:'USD → Tỷ giá USD/VND',d:'USD mạnh lên thì đồng Việt Nam chịu áp lực mất giá. NHNN có thể bán USD dự trữ để giữ tỷ giá.'},
  {id:'se',a:'sbv',b:'exp',m2:[300,420],m3:[-6,6],l:'Mỗi USD đổi nhiều đồng hơn',t:'Tỷ giá → Xuất khẩu',d:'Bán hàng thu USD, đổi ra được nhiều đồng hơn: doanh nghiệp xuất khẩu có lợi.'},
  {id:'sh',a:'sbv',b:'home',m2:[660,420],m3:[6,6],l:'Hàng nhập đắt hơn',t:'Tỷ giá → Người mua hàng nhập',d:'Xăng, linh kiện, sữa nhập khẩu tính bằng USD. Đồng yếu đi thì giá bằng tiền đồng tăng.'}
 ],
 main:{k:'D',label:'Chỉ số sức mạnh USD (DXY)',min:80,max:130,step:1,presets:[90,100,110,120],fmt:v=>nf(v,0),
  show:S=>nf(S.Dx,1),set:(S,v)=>{S.D=v},note:S=>S.Dx>110?'USD rất mạnh':S.Dx<92?'USD yếu':'bình thường'},
 sliders:[{k:'imp',label:'Tỷ trọng hàng nhập trong giỏ chi tiêu',min:10,max:50,step:1,fmt:v=>v+'%'},{k:'ud',label:'Nợ vay bằng USD của doanh nghiệp (chỉ số)',min:0,max:100,step:5,fmt:v=>nf(v,0)}],
 fresh:()=>({D:100,Dx:100,fx:25000,R:90,imp:30,ud:40,fed:false,specul:false,sbv:false,rate:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fu:k(S.fed?0.9:0.3),uu:k(0.3+(S.Dx-100)/30),us:k(0.3+(S.Dx-100)/30),se:k(0.3+(S.fx-25000)/4000),sh:k(0.3+(S.fx-25000)/4000)}},
 step(S,c){
  S.Dx+=(c.dT-S.Dx)*0.2;
  const c2=core(S);S.fx+=(c2.fxT-S.fx)*0.25;
  S.R=clamp(S.R-c2.drain+(S.sbv?0:0.3)+(S.Dx<100?0.3:0),0,120);
  if(S.R<15&&S.sbv){S.sbv=false}                     // hết đạn: buộc thả tỷ giá
  const c3=core(S);
  if(S.Dx>=118&&c3.pus<95)S.t1=true;
  if(S.fx>27000)S.t2=true;
  if(S.sbv&&S.R<60)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'fed',label:'Fed nâng lãi suất mạnh (kiểu 2022)'},{act:'specul',label:'Người dân, doanh nghiệp găm USD'}],
 fuses:[{act:'sbv',label:'NHNN bán USD dự trữ giữ tỷ giá'},{act:'rate',label:'NHNN nâng lãi suất tiền đồng'}],
 flIntro:'Chỉ số DXY đo giá USD so với rổ 6 đồng tiền lớn (euro, yên, bảng Anh...). DXY tăng nghĩa là USD mạnh lên. Người Mỹ mua hàng ngoại rẻ hơn, còn ở Việt Nam tỷ giá chịu sức ép, hàng nhập đắt lên. Mỗi bước là một tháng.',
 overview:`<p>Năm 2022 Fed tăng lãi suất từ gần 0 lên hơn 4%. DXY lên khoảng 114 vào tháng 9, cao nhất 20 năm. Hàng nhập vào Mỹ rẻ đi, giúp Mỹ kéo lạm phát xuống.</p>
  <p>Cùng lúc, tỷ giá USD/VND vượt 24.800 vào tháng 10/2022. NHNN bán ra khoảng 20 tỷ USD dự trữ (theo ước tính của các tổ chức quốc tế), nới biên độ tỷ giá lên ±5% và nâng lãi suất điều hành 2 lần để giữ giá đồng Việt Nam.</p>
  <p>USD mạnh không tốt hay xấu tuyệt đối: doanh nghiệp xuất khẩu được lợi, người mua hàng nhập và doanh nghiệp vay nợ bằng USD chịu thiệt.</p>`,
 tasks:['Đẩy DXY lên quanh 120 và làm giá hàng nhập vào Mỹ giảm hơn 5%.','Để tỷ giá USD/VND vượt 27.000 đồng.','Bật "NHNN bán USD" và để dự trữ ngoại hối tụt dưới 60 tỷ USD.'],
 story(S,c){
  if(S.R<20)return `<b>Dự trữ cạn.</b> NHNN chỉ còn ${nf(S.R,0)} tỷ USD, phải thả cho tỷ giá tự chạy. Đây là điều các NHTW sợ nhất.`;
  if(S.fx>27000)return `<b>Đồng Việt Nam mất giá mạnh.</b> 1 USD = ${nf(S.fx,0)} đồng. Hàng nhập đắt thêm ${pct(c.pvn-100,1)}, nợ USD của doanh nghiệp quy ra đồng thành ${nf(c.burden,0)}.`;
  if(S.sbv&&S.Dx>105)return `<b>NHNN đang giữ tỷ giá.</b> Mỗi tháng bán khoảng ${nf(c.drain,1)} tỷ USD, dự trữ còn ${nf(S.R,0)} tỷ USD.`;
  if(S.Dx>105)return `<b>USD mạnh.</b> Người Mỹ mua hàng ngoại rẻ hơn ${pct(100-c.pus,1)}. Ở Việt Nam, 1 USD = ${nf(S.fx,0)} đồng, xuất khẩu lợi, người mua hàng nhập thiệt.`;
  return `<b>DXY ${nf(S.Dx,1)}.</b> Tỷ giá ${nf(S.fx,0)} đồng/USD, dự trữ ${nf(S.R,0)} tỷ USD.`;
 },
 labels:(S,c)=>({fed:S.fed?'Đang nâng lãi suất':'Giữ lãi suất',usd:'DXY '+nf(S.Dx,1),us:'Giá nhập '+pct(c.pus-100,1),sbv:nf(S.fx,0)+' đ/USD · dự trữ '+nf(S.R,0),exp:'Doanh thu quy đồng '+nf(c.exr,0),home:'Giá hàng nhập '+pct(c.pvn-100,1)}),
 bad:(S,c)=>({sbv:S.R<40,home:c.pvn>108}),
 vis:(S,c)=>({fed:{dial:S.fed?0.85:0.35},usd:{},us:{cont:clamp(0.5+(S.Dx-100)/40,0.1,1)},sbv:{fill:clamp(S.R/120,0.02,1),fillBad:S.R<40,chest:clamp(S.R/100,0.1,1)},exp:{smoke:clamp(0.3+(c.exr-100)/30,0.05,1)},home:{piggy:clamp(0.6-(c.pvn-100)/30,0.1,0.9)}}),
 chartRange:[80,130],
 series:[{lab:'DXY',col:'#1e2235',fn:S=>S.Dx},{lab:'USD/VND (÷250)',col:'#c8371e',fn:S=>S.fx/250},{lab:'Giá hàng nhập vào Mỹ',col:'#2a8c82',fn:S=>100-0.4*(S.Dx-100)},{lab:'Dự trữ ngoại hối',col:'#e2a72e',fn:S=>S.R}],
 tickers:(S,c)=>[['DXY',S.Dx,1],['USD/VND',S.fx,0],['Dự trữ tỷ USD',S.R,0]],
 blocks(S,c){return {
  fed:brow('Lãi suất Fed',S.fed?80:30,S.fed?'cao':'bình thường',S.fed?'r':'t',100),
  usd:'<p>DXY gồm euro (57,6%), yên (13,6%), bảng Anh (11,9%), đô la Canada (9,1%), krona Thụy Điển (4,2%), franc Thụy Sĩ (3,6%). Mốc 100 là tháng 3/1973.</p>'+brow('DXY',S.Dx-60,nf(S.Dx,1),'t',80),
  us:brow('Giá hàng nhập vào Mỹ',c.pus-60,pct(c.pus-100,1),'t',60),
  sbv:'<p>Hệ số truyền dẫn hiện tại: DXY tăng 10% thì tỷ giá USD/VND tăng khoảng '+pct(c.beta*10,0)+'.</p>'+brow('Dự trữ',S.R,nf(S.R,0)+' tỷ USD',S.R<40?'r':'t',120)+brow('Tỷ giá',(S.fx-22000)/80,nf(S.fx,0),'g',100),
  exp:brow('Doanh thu quy ra đồng',c.exr-60,nf(c.exr,0),'t',80)+brow('Nợ USD quy ra đồng',c.burden,nf(c.burden,0),'r',150),
  home:brow('Giá hàng nhập (đồng)',c.pvn-60,pct(c.pvn-100,1),c.pvn>108?'r':'t',80)+brow('Đóng góp vào lạm phát',c.cpi*10+20,'+'+nf(c.cpi,1)+' điểm %','r',100)}},
 maths(S,c){return `
  <h3>Tỷ giá USD/VND</h3><div class="eq">tỷ giá ≈ 25.000 × (1 + ${nf(c.beta,1)} × (DXY − 100)/100)${S.specul?' × 1,05':''}${S.rate?' × 0,985':''} → ${nf(c.fxT,0)}</div>
  <h3>Giá hàng nhập vào Việt Nam</h3><div class="eq">giá bằng đồng = (tỷ giá / 25.000) × giá thế giới bằng USD = ${nf(S.fx/25000,3)} × ${nf(c.wp,1)} = ${nf(c.pvn,1)}</div>
  <h3>Tác động lên lạm phát</h3><div class="eq">${S.imp}% × ${nf(c.pvn-100,1)} = ${nf(c.cpi,1)} điểm %</div>
  ${plot(d=>25000*(1+c.beta*(d-100)/100),80,130,S.Dx,x=>nf(x,0),v=>nf(v,0),'Tỷ giá USD/VND theo DXY')}`}
});
}
