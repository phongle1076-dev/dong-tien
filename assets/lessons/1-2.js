{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const want=clamp(32-2.4*(S.rate-4)+(S.bub?14:0)-(S.repay?30:0),-25,45); // nhu cầu vay (%/năm)
  const capMax=S.K/(S.req/100);                                            // dư nợ tối đa theo vốn
  const roomMax=S.room?S.L0*(1+0.15*S.m/12):Infinity;                      // hạn mức tăng trưởng tín dụng 15%/năm
  const lim=Math.min(capMax,roomMax);
  const g=S.L>=lim-0.5&&want>0?0:want;
  return {want,capMax,roomMax,lim,g,ratio:S.K/S.L*100,base:S.D*S.rr/100+S.cash};
}
Engine.run({
 id:'1.2',
 title:'Ai tạo ra tiền?',
 nodes:{
  sbv:{x:0,z:-10,h:6,name:'Ngân hàng Nhà nước',short:'NH Nhà nước',kind:'fed',s:[480,70]},
  bank:{x:0,z:1,h:5.2,name:'Ngân hàng thương mại',short:'Ngân hàng',kind:'bank',gauge:[-5,1],gaugeColor:0x2a8c82,s:[480,300]},
  hh:{x:-13,z:-9,h:5,name:'Người mua nhà',kind:'house',s:[140,80]},
  firm:{x:13,z:-9,h:6,name:'Doanh nghiệp',kind:'factory',s:[820,80]},
  shop:{x:-12,z:10,h:5,name:'Người bán, thợ xây',short:'Người nhận tiền',kind:'office',s:[150,520]},
  dep:{x:12,z:10,h:3.4,name:'Tiền gửi (tiền trong hệ thống)',short:'Tiền gửi',kind:'bonds',s:[810,520]}
 },
 edges:[
  {id:'bh',a:'bank',b:'hh',m2:[300,190],m3:[-7,-4],l:'Cho vay mua nhà',t:'Ngân hàng → Người vay: khoản vay',d:'Khi ngân hàng duyệt vay, nó ghi một khoản nợ cho bạn và đồng thời ghi một con số tiền gửi mới. Tiền đó trước đó chưa tồn tại.'},
  {id:'bf',a:'bank',b:'firm',m2:[660,190],m3:[7,-4],l:'Cho vay kinh doanh',t:'Ngân hàng → Doanh nghiệp: khoản vay',d:'Tương tự với doanh nghiệp: khoản vay tạo ra tiền gửi mới.'},
  {id:'hs',a:'hh',b:'shop',m2:[140,300],m3:[-13,0],l:'Trả tiền nhà',t:'Người vay → Người bán: tiêu tiền vay',d:'Người vay chuyển tiền cho người bán nhà, thợ xây. Tiền gửi chuyển chủ nhưng vẫn nằm trong hệ thống ngân hàng.'},
  {id:'fs',a:'firm',b:'shop',m2:[480,470],m3:[0,6],l:'Trả lương, mua hàng',t:'Doanh nghiệp → Người nhận: chi tiêu',d:'Tiền vay được tiêu, trở thành thu nhập và tiền gửi của người khác.'},
  {id:'sd',a:'shop',b:'dep',m2:[480,560],m3:[0,13],l:'Gửi lại ngân hàng',t:'Người nhận → Tiền gửi',d:'Phần lớn tiền chúng ta dùng là tiền gửi ngân hàng, không phải tiền mặt. Ở Việt Nam cũng như ở Mỹ, tiền gửi lớn gấp nhiều lần tiền mặt.'},
  {id:'sr',a:'sbv',b:'bank',m2:[480,185],m3:[0,-5],l:'Cấp dự trữ',t:'NH Nhà nước → Ngân hàng: dự trữ',d:'Ngân hàng cần dự trữ để thanh toán với nhau và giữ dự trữ bắt buộc. NH Nhà nước cung cấp đủ ở mức lãi suất nó đặt ra.'},
  {id:'rp',a:'hh',b:'bank',m2:[300,250],m3:[-6,-2],l:'Trả nợ',red:1,t:'Người vay → Ngân hàng: trả nợ',d:'Khi bạn trả nợ, tiền gửi của bạn và khoản nợ cùng biến mất. Tiền bị xóa khỏi nền kinh tế.'}
 ],
 main:{k:'rate',label:'Lãi suất cho vay',min:4,max:16,step:0.5,presets:[6,9,12,15],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(S.rate,1),set:(S,v)=>{S.rate=v},note:(S,c)=>c.g<=0&&c.want>0?'chạm giới hạn':c.want>20?'vay rất mạnh':c.want>8?'vay vừa':c.want>0?'vay chậm':'đang trả nợ ròng'},
 sliders:[{k:'req',label:'Tỷ lệ vốn tối thiểu (vốn/dư nợ)',min:4,max:16,step:0.5,fmt:v=>nf(v,1)+'%'},{k:'rr',label:'Dự trữ bắt buộc',min:0,max:10,step:0.5,fmt:v=>nf(v,1)+'%'}],
 fresh:()=>({rate:9,req:8,rr:3,K:10,L:100,L0:100,D:100,cash:10,bub:false,repay:false,room:false,hi:false,shrink:false,capHit:false,D0:100,g12:[]}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1),g=Math.max(0,c.g);return {bh:k(g/30*0.9),bf:k(g/30*0.7),hs:k(g/30*0.8+0.1),fs:k(g/30*0.7+0.15),sd:k(0.3+g/40),sr:k(0.2+S.rr/12),rp:c.g<0?k(-c.g/25):0}},
 step(S,c){
  const dL=S.L*c.g/1200;
  S.L=Math.max(30,Math.min(S.L+dL,c.lim));
  S.D=S.L*1.0-S.K+10;                           // tiền gửi đi theo dư nợ (bảng cân đối)
  S.K+=S.L*(0.03/12)*0.6-(S.bub&&S.m>18?S.L*0.002:0);
  S.g12.push(S.D);if(S.g12.length>13)S.g12.shift();
  const gy=S.g12.length>12?(S.D/S.g12[0]-1)*100:null;S.gy=gy;
  if(gy!=null&&gy>20)S.hi=true;
  if(S.repay&&S.D<S.D0*0.95)S.shrink=true;
  if(S.bub&&c.g===0&&c.want>0&&c.lim===c.capMax)S.capHit=true;
 },
 check(S){if(S.hi)S.tasks[0]=1;if(S.shrink)S.tasks[1]=1;if(S.capHit)S.tasks[2]=1},
 actions:{repay:S=>{S.repay=!S.repay;S.D0=S.D;S.play=true},room:S=>{S.room=!S.room;S.L0=S.L;S.m0=S.m}},
 breaks:[{act:'bub',label:'Cho vay bất động sản ồ ạt'},{act:'repay',label:'Mọi người đồng loạt trả nợ'}],
 fuses:[{act:'room',label:'Hạn mức tín dụng 15%/năm (room)'}],
 flIntro:'Phần lớn tiền không do Ngân hàng Nhà nước in ra, mà do <b>ngân hàng thương mại tạo ra khi cho vay</b>. Mỗi khoản vay mới đẻ ra một khoản tiền gửi mới. Trả nợ thì tiền biến mất. Bồn cạnh ngân hàng là vốn của nó so với mức tối thiểu. Mỗi bước là một tháng.',
 overview:`<p>Nhiều người nghĩ ngân hàng nhận tiền gửi rồi mới đem cho vay. Thực tế ngược lại: khi ngân hàng duyệt khoản vay 2 tỷ cho bạn mua nhà, nó ghi vào tài khoản của bạn 2 tỷ tiền gửi mới. Ngân hàng Trung ương Anh giải thích điều này rất rõ trong bài "Money creation in the modern economy" (2014).</p>
  <p>Vậy cái gì giới hạn ngân hàng? Nhu cầu vay (phụ thuộc lãi suất), vốn của chính ngân hàng (phải đủ tỷ lệ tối thiểu), và ở Việt Nam là hạn mức tăng trưởng tín dụng ("room") Ngân hàng Nhà nước giao mỗi năm.</p>`,
 tasks:['Hạ lãi cho vay để lượng tiền gửi tăng hơn 20% trong 12 tháng.','Bật "mọi người đồng loạt trả nợ". Xem tiền gửi trong hệ thống co lại hơn 5%: tiền bị xóa.','Bật cho vay bất động sản ồ ạt cho đến khi ngân hàng chạm giới hạn vốn và không cho vay thêm được.'],
 story(S,c){
  if(c.g<0)return `<b>Tiền đang biến mất.</b> Người vay trả nợ nhanh hơn vay mới. Mỗi đồng trả nợ xóa một đồng tiền gửi. Tiền trong hệ thống còn ${nf(S.D,0)}.`;
  if(c.g===0&&c.want>0)return `<b>Chạm giới hạn.</b> ${c.lim===c.capMax?'Vốn ngân hàng chỉ đủ cho dư nợ '+nf(c.capMax,0)+'. Muốn cho vay thêm phải tăng vốn.':'Hạn mức tín dụng năm nay đã dùng hết.'} Nhu cầu vay vẫn còn ${pct(c.want,0)}/năm.`;
  if(S.bub)return `<b>Cho vay bất động sản ồ ạt.</b> Tín dụng tăng ${pct(c.g,0)}/năm, tiền gửi phình theo. Tỷ lệ vốn còn ${pct(c.ratio,1)} so với mức tối thiểu ${pct(S.req,1)}.`;
  return `<b>Cho vay tạo tiền.</b> Ở lãi ${pct(S.rate,1)}, tín dụng tăng ${pct(c.g,0)}/năm. ${S.gy!=null?'Tiền gửi 12 tháng qua tăng '+pct(S.gy,1)+'.':''} Tiền cơ sở NH Nhà nước cấp: ${nf(c.base,1)}.`;
 },
 labels:(S,c)=>({sbv:'Tiền cơ sở '+nf(c.base,0),bank:'Vốn '+pct(c.ratio,1),hh:'Vay '+pct(Math.max(0,c.g),0)+'/năm',firm:'Dư nợ '+nf(S.L,0),shop:'Nhận tiền',dep:'Tiền gửi '+nf(S.D,0)}),
 bad:(S,c)=>({bank:c.ratio<S.req+0.3,dep:c.g<0}),
 vis:(S,c)=>({bank:{fill:clamp((c.ratio-S.req+4)/10,0.02,1),fillBad:c.ratio<S.req+0.5,pile:clamp(S.L/150,0.2,1.4)},dep:{stack:clamp(S.D/120,0.3,1.6)},hh:{piggy:0.3},firm:{smoke:clamp(0.3+c.g/40,0.1,1)},sbv:{dial:S.rr/10}}),
 chartRange:[0,200],
 series:[{lab:'Tiền gửi',col:'#2a8c82',fn:S=>S.D},{lab:'Dư nợ',col:'#1e2235',fn:S=>S.L},{lab:'Giới hạn theo vốn',col:'#c8371e',fn:S=>Math.min(200,S.K/(S.req/100))},{lab:'Tiền cơ sở ×5',col:'#e2a72e',fn:S=>core(S).base*5}],
 tickers:(S,c)=>[['Tiền gửi',S.D,0],['Dư nợ',S.L,0],['Tỷ lệ vốn',c.ratio,1],['Tín dụng/năm',c.g,0]],
 blocks(S,c){return {
  sbv:'<p>NH Nhà nước tạo <b>tiền cơ sở</b>: tiền mặt và dự trữ của ngân hàng. Nó chỉ là phần nhỏ trong tổng tiền. NH Nhà nước điều khiển gián tiếp qua lãi suất, dự trữ bắt buộc và hạn mức tín dụng.</p>'+brow('Tiền cơ sở',c.base,nf(c.base,1),'k',40),
  bank:brow('Dư nợ',S.L/2,nf(S.L,0),'k',100)+brow('Vốn',S.K*5,nf(S.K,1),'t',100)+brow('Tỷ lệ vốn',c.ratio*5,pct(c.ratio,1),c.ratio<S.req+0.5?'r':'t',100)+'<p class="note">Tài sản (cho vay) = Nợ phải trả (tiền gửi) + Vốn. Cho vay thêm 1 thì tiền gửi tăng 1.</p>',
  hh:'<p>Nhu cầu vay giảm khi lãi suất tăng. Trên sa bàn: '+pct(c.want,0)+'/năm.</p>',
  firm:'<p>Doanh nghiệp vay để đầu tư, trả lương. Tiền vay trở thành thu nhập của người khác.</p>',
  shop:'<p>Người bán nhà, thợ xây nhận tiền và gửi lại ngân hàng (có thể là ngân hàng khác). Toàn hệ thống, tiền gửi vẫn tăng.</p>',
  dep:brow('Tiền gửi',S.D/2,nf(S.D,0),'t',100)}},
 maths(S,c){return `
  <h3>Bảng cân đối ngân hàng</h3><div class="eq">Cho vay ${nf(S.L,1)} = Tiền gửi ${nf(S.D-10,1)} + Vốn ${nf(S.K,1)} (+ dự trữ, tiền mặt)</div>
  <h3>Giới hạn theo vốn</h3><div class="eq">Dư nợ tối đa = Vốn ÷ tỷ lệ tối thiểu = ${nf(S.K,1)} ÷ ${nf(S.req/100,3)} = <b>${nf(c.capMax,0)}</b></div>
  <p>Ngân hàng giữ lại một phần lợi nhuận làm vốn, nên giới hạn này tăng dần theo thời gian.</p>
  <h3>Nhu cầu vay theo lãi suất</h3>
  ${plot(r=>32-2.4*(r-4)+(S.bub?14:0),4,16,S.rate,x=>pct(x,0),v=>pct(v,0),'Tăng trưởng tín dụng mong muốn (%/năm)')}`}
});
}
