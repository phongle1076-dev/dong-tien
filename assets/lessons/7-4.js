{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const MAT=[0.25,2,5,10,30];
function core(S){
  const pol=S.pol;
  // thị trường kỳ vọng lãi suất ngắn hạn trong tương lai quay về mức trung tính, thấp hơn nếu lo suy thoái
  const neut=S.neu-1.2*S.rp;
  const tp=S.tp+(S.qt?0.8:0);
  const curve=MAT.map(m=>{const w=Math.exp(-m/S.spd);return pol*w*(m<1?1:1)+(neut)*(1-w)+tp*Math.min(1,m/10)});
  const spr=curve[3]-curve[1];                                    // 10 năm − 2 năm
  const spr3m=curve[3]-curve[0];
  return {neut,tp,curve,spr,spr3m};
}
Engine.run({
 id:'7.4',
 title:'Đường cong lợi suất đảo ngược báo hiệu gì?',
 nodes:{
  fed:{x:-12,z:-8,h:5.6,name:'Fed: lãi suất ngắn hạn',short:'Fed',kind:'fed',s:[150,90]},
  short:{x:-6,z:2,h:5,name:'Trái phiếu 2 năm',short:'2 năm',kind:'bonds',s:[320,330]},
  long:{x:6,z:2,h:6,name:'Trái phiếu 10 năm',short:'10 năm',kind:'bonds',s:[640,330]},
  mkt:{x:12,z:-8,h:5,name:'Nhà đầu tư: kỳ vọng tương lai',short:'Kỳ vọng',kind:'globe',s:[810,90]},
  bank:{x:-6,z:13,h:5.4,name:'Ngân hàng: vay ngắn, cho vay dài',short:'Ngân hàng',kind:'bank',s:[300,550]},
  econ:{x:6,z:13,h:5,name:'Nền kinh tế',kind:'factory',s:[660,550]}
 },
 edges:[
  {id:'fs',a:'fed',b:'short',m2:[200,230],m3:[-10,-3],l:'Kéo lãi ngắn hạn',t:'Fed → Lợi suất 2 năm',d:'Lợi suất ngắn hạn bám sát lãi suất của Fed và những gì Fed dự kiến làm trong 1–2 năm tới.'},
  {id:'ml',a:'mkt',b:'long',m2:[760,230],m3:[10,-3],l:'Kỳ vọng lãi suất dài hạn',t:'Kỳ vọng → Lợi suất 10 năm',d:'Lợi suất 10 năm gần bằng trung bình lãi suất ngắn hạn mà thị trường kỳ vọng trong 10 năm, cộng phần bù kỳ hạn.'},
  {id:'sl',a:'short',b:'long',m2:[480,300],m3:[0,2],l:'Độ dốc',t:'2 năm ↔ 10 năm',d:'Bình thường, vay dài phải trả lãi cao hơn: đường cong dốc lên. Khi lãi ngắn hạn cao hơn dài hạn, đường cong đảo ngược.'},
  {id:'sb',a:'short',b:'bank',m2:[300,440],m3:[-6,8],l:'Chi phí vốn',t:'Lãi ngắn → Ngân hàng',d:'Ngân hàng huy động ngắn hạn, cho vay dài hạn. Đường cong đảo ngược làm biên lãi co lại, ngân hàng siết cho vay.'},
  {id:'be',a:'bank',b:'econ',m2:[480,580],m3:[0,13],l:'Tín dụng',t:'Ngân hàng → Nền kinh tế',d:'Tín dụng chậm lại, đầu tư giảm. Kỳ vọng suy thoái có thể tự trở thành sự thật.'}
 ],
 main:{k:'polT',label:'Lãi suất của Fed',min:0,max:8,step:0.25,presets:[0.25,2.5,4,5.5],fmt:v=>pct(v,2),
  show:S=>pct(S.pol,2),set:(S,v)=>{S.polT=v},note:S=>{const c=core(S);return c.spr<0?'đảo ngược':'dốc lên'}},
 sliders:[{k:'neu',label:'Lãi suất trung tính dài hạn thị trường tin',min:1,max:5,step:0.25,fmt:v=>pct(v,2)},{k:'tp',label:'Phần bù kỳ hạn (10 năm)',min:-0.5,max:2,step:0.1,fmt:v=>nf(v,1)},{k:'spd',label:'Thị trường tin Fed giữ lãi bao lâu (năm)',min:0.5,max:5,step:0.25,fmt:v=>nf(v,2)}],
 fresh:()=>({polT:2.5,pol:2.5,neu:3,tp:0.3,spd:3,cutOn:false,rp:0,invM:0,wasInv:false,hike:false,qt:false,cut:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {fs:k(S.pol/8),ml:k(c.curve[3]/8),sl:k(0.5+c.spr/3),sb:k(S.pol/8),be:k(0.7-S.rp*0.6)}},
 step(S,c){
  if(S.cut&&S.rp>0.3)S.cutOn=true;if(!S.cut)S.cutOn=false;
  const tgt=(S.hike?S.polT+2:S.polT)-(S.cutOn?Math.min(S.polT,3):0);
  S.pol+=(clamp(tgt,0,10)-S.pol)*0.2;
  const c2=core(S);
  S.invM=c2.spr<0?S.invM+1:Math.max(0,S.invM-1);
  S.rp=clamp(S.rp+(c2.spr<0?0.03*(1-c2.spr):-0.03)-(S.cutOn?0.05:0),0,1);       // xác suất suy thoái thị trường gán
  if(c2.spr<-1)S.t1=true;
  if(S.rp>0.6)S.t2=true;
  if(c2.spr<0)S.wasInv=true;
  if(S.wasInv&&c2.spr>0.5)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'hike',label:'Fed nâng thêm 2 điểm để chống lạm phát'},{act:'qt',label:'Nhà đầu tư đòi thêm bù kỳ hạn (thâm hụt lớn)'}],
 fuses:[{act:'cut',label:'Fed hạ lãi suất khi thấy suy thoái'}],
 flIntro:'Đường cong lợi suất nối lợi suất trái phiếu từ 3 tháng đến 30 năm. Bình thường nó dốc lên. Khi Fed đẩy lãi ngắn hạn lên cao trong khi thị trường tin lãi suất tương lai sẽ phải giảm, đường cong đảo ngược. Mỗi bước là một tháng.',
 overview:`<p><b>Đường cong đảo ngược</b> nghĩa là vay 2 năm đắt hơn vay 10 năm. Nó xảy ra khi thị trường tin Fed đang giữ lãi suất quá cao và sẽ phải hạ, thường vì kinh tế sắp yếu đi.</p>
  <p>Ở Mỹ, chênh lệch 10 năm − 2 năm đã âm trước hầu hết các cuộc suy thoái từ thập niên 1970, thường trước 6–24 tháng. Lần đảo ngược dài nhất bắt đầu tháng 7/2022 và kéo dài đến tháng 9/2024, sâu nhất khoảng −1,1 điểm vào tháng 7/2023. Lần này suy thoái chưa xảy ra như dự báo, cho thấy tín hiệu không phải định luật.</p>`,
 tasks:['Đảo ngược đường cong sâu hơn 1 điểm (10 năm thấp hơn 2 năm trên 1 điểm %).','Giữ đảo ngược đủ lâu để thị trường gán xác suất suy thoái trên 60%.','Sau khi đảo ngược, làm đường cong dốc lên lại hơn 0,5 điểm.'],
 story(S,c){
  if(c.spr<0)return `<b>Đảo ngược ${nf(c.spr,2)} điểm.</b> Đã ${S.invM} tháng. Thị trường tin Fed sẽ phải hạ lãi suất, xác suất suy thoái được gán ${pct(S.rp*100,0)}. Ngân hàng vay ngắn cho vay dài đang bị ép biên lãi.`;
  if(S.wasInv&&c.spr>0)return `<b>Đường cong dốc lại (${nf(c.spr,2)} điểm).</b> Lịch sử cho thấy suy thoái thường bắt đầu đúng giai đoạn này, khi Fed đã bắt đầu hạ lãi suất.`;
  return `<b>Đường cong dốc lên ${nf(c.spr,2)} điểm.</b> 2 năm ${pct(c.curve[1],2)}, 10 năm ${pct(c.curve[3],2)}. Bình thường.`;
 },
 labels:(S,c)=>({fed:'Lãi suất '+pct(S.pol,2),short:pct(c.curve[1],2),long:pct(c.curve[3],2),mkt:'Lo suy thoái '+pct(S.rp*100,0),bank:'Chênh lệch '+nf(c.spr,2),econ:S.rp>0.6?'Chậm lại':'Bình thường'}),
 bad:(S,c)=>({long:c.spr<0,bank:c.spr<0,econ:S.rp>0.6}),
 vis:(S,c)=>({fed:{dial:S.pol/8},short:{stack:clamp(c.curve[1]/8,0.05,1)},long:{stack:clamp(c.curve[3]/8,0.05,1)},mkt:{},bank:{pile:clamp(0.5+c.spr/3,0.05,1)},econ:{smoke:clamp(0.8-S.rp*0.7,0.05,1)}}),
 chartRange:[-2,9],
 series:[{lab:'Lợi suất 2 năm',col:'#c8371e',fn:S=>core(S).curve[1]},{lab:'Lợi suất 10 năm',col:'#1e2235',fn:S=>core(S).curve[3]},{lab:'Chênh lệch 10 năm − 2 năm',col:'#2a8c82',fn:S=>core(S).spr}],
 tickers:(S,c)=>[['2 năm',c.curve[1],2],['10 năm',c.curve[3],2],['Chênh lệch',c.spr,2]],
 blocks(S,c){const lab=['3 tháng','2 năm','5 năm','10 năm','30 năm'];return {
  long:'<p>Đường cong hiện tại:</p>'+c.curve.map((v,i)=>brow(lab[i],v*11,pct(v,2),i&&v<c.curve[i-1]?'r':'t',100)).join(''),
  short:brow('Lợi suất 2 năm',c.curve[1]*11,pct(c.curve[1],2),'t',100),
  fed:brow('Lãi suất Fed',S.pol*12,pct(S.pol,2),'t',100),
  mkt:brow('Xác suất suy thoái',S.rp*100,pct(S.rp*100,0),S.rp>0.6?'r':'g',100)+brow('Trung tính kỳ vọng',c.neut*15,pct(c.neut,2),'t',100),
  bank:brow('Chênh lệch dài − ngắn',50+c.spr*20,nf(c.spr,2),c.spr<0?'r':'t',100),
  econ:brow('Sức khỏe',100-S.rp*80,S.rp>0.6?'yếu':'ổn','t',100)}},
 maths(S,c){return `
  <h3>Lý thuyết kỳ vọng</h3><div class="eq">lợi suất kỳ hạn m ≈ lãi Fed × e<sup>−m/${nf(S.spd,2)}</sup> + trung tính × (1 − e<sup>−m/${nf(S.spd,2)}</sup>) + phần bù kỳ hạn</div>
  <div class="eq">trung tính kỳ vọng = ${pct(S.neu,2)} − 1,2 × xác suất suy thoái = ${pct(c.neut,2)}</div>
  <h3>Chênh lệch</h3><div class="eq">10 năm − 2 năm = ${pct(c.curve[3],2)} − ${pct(c.curve[1],2)} = ${nf(c.spr,2)} điểm; 10 năm − 3 tháng = ${nf(c.spr3m,2)}</div>
  ${plot(m=>{const w=Math.exp(-m/S.spd);return S.pol*w+c.neut*(1-w)+c.tp*Math.min(1,m/10)},0.25,30,10,x=>nf(x,0)+' năm',v=>pct(v,1),'Đường cong lợi suất theo kỳ hạn')}`}
});
}
