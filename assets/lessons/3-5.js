{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const LOANS=40;
Engine.run({
 id:'3.5',
 title:'Khi mọi người đổ xô rút tiền, ai cứu ngân hàng?',
 nodes:{
  fdic:{x:-13,z:-11,h:6.4,name:'Bảo hiểm tiền gửi (FDIC)',short:'FDIC',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0x2a8c82,s:[130,70]},
  fed:{x:0,z:-11,h:6,name:'Fed',kind:'fed',s:[480,70]},
  big:{x:13,z:-10,h:5.2,name:'Ngân hàng lớn',kind:'bank',s:[830,70]},
  bank:{x:0,z:0,h:5.2,name:'Ngân hàng vừa',kind:'bank',s:[480,300]},
  hh:{x:-13,z:7,h:5,name:'Người gửi tiền',short:'Người gửi',kind:'house',s:[130,500]},
  bond:{x:12,z:8,h:3,name:'Trái phiếu ngân hàng giữ',short:'Trái phiếu',kind:'bonds',s:[830,500]}
 },
 edges:[
  {id:'dep',a:'hh',b:'bank',m2:[330,360],m3:[-6,5],l:'Gửi tiền',t:'Người gửi → Ngân hàng vừa: gửi tiền',d:'Ngân hàng nhận tiền gửi có thể rút bất cứ lúc nào, rồi đem cho vay dài hạn và mua trái phiếu. Đó là bản chất của ngân hàng.'},
  {id:'run',a:'bank',b:'hh',m2:[300,300],m3:[-7,0.5],l:'Rút tiền ồ ạt',red:1,t:'Ngân hàng vừa → Người gửi: rút tiền ồ ạt',d:'Ai rút trước thì chắc chắn lấy được tiền. Vì vậy chỉ cần nghi ngờ là đủ để mọi người cùng chạy.'},
  {id:'fly',a:'hh',b:'big',m2:[480,480],m3:[2,13],l:'Chuyển sang ngân hàng lớn',red:1,t:'Người gửi → Ngân hàng lớn',d:'Tiền rút ra không biến mất: nó chạy sang nơi được coi là "quá lớn để sụp".'},
  {id:'sell',a:'bank',b:'bond',m2:[660,410],m3:[7,5],l:'Bán tháo trái phiếu',red:1,t:'Ngân hàng vừa → Thị trường: bán trái phiếu lỗ',d:'Hết tiền mặt thì phải bán trái phiếu. Bán lúc lãi suất cao nghĩa là chốt lỗ, lỗ ăn vào vốn, càng làm người gửi sợ.'},
  {id:'btfp',a:'fed',b:'bank',m2:[440,190],m3:[-1.8,-5.5],l:'Cho vay theo mệnh giá',red:1,t:'Fed → Ngân hàng: người cho vay cuối cùng',d:'Fed cho vay lấy trái phiếu làm tài sản đảm bảo, tính theo mệnh giá chứ không theo giá thị trường. Ngân hàng trả được người gửi mà không phải bán lỗ.'},
  {id:'ins',a:'fdic',b:'hh',m2:[110,290],m3:[-15,-2],l:'Bảo lãnh tiền gửi',red:1,t:'FDIC → Người gửi: bảo lãnh',d:'Mỗi tài khoản được bảo hiểm tới 250.000 USD. Khi chính phủ tuyên bố bảo lãnh toàn bộ, không ai còn lý do để chạy.'},
  {id:'sale',a:'bank',b:'big',m2:[655,190],m3:[7,-5],l:'Bán lại cho ngân hàng lớn',red:1,t:'FDIC đóng cửa và bán ngân hàng',d:'FDIC tiếp quản, chuyển tiền gửi và tài sản sang một ngân hàng lớn. Người gửi sáng thứ Hai vẫn rút được tiền.'},
  {id:'fd',a:'bank',b:'fed',m2:[520,190],m3:[1.8,-5.5],l:'Dự trữ',t:'Ngân hàng → Fed: tiền dự trữ',d:'Phần tiền mặt của ngân hàng nằm trong tài khoản dự trữ tại Fed. Đây là thứ trả cho người rút đầu tiên.'}
 ],
 main:{k:'un',label:'Tiền gửi không được bảo hiểm',min:10,max:95,step:1,presets:[20,50,94],fmt:v=>v+'%',
  show:S=>S.un+'%',set:(S,v)=>{S.un=v},note:S=>S.un>=85?'như SVB: khách là công ty khởi nghiệp':S.un>=50?'cao':'phần lớn là tài khoản nhỏ, được bảo hiểm'},
 sliders:[{k:'lossP',label:'Lỗ chưa ghi nhận trên trái phiếu',min:0,max:30,step:1,fmt:v=>v+'%'}],
 monthLabel:S=>'Ngày '+(S.m+1),
 unit:'ngày',
 fresh:()=>({un:94,lossP:15,dep:92,cash:8,face:60,fear:0.02,fedLoan:0,sold:0,dead:false,sold2:false,rumor:false,annc:false,btfp:false,guar:false,resol:false,big:100,fund:100,wdToday:0,failed:false,saved:false,usedFuse:false,lowRun:0,rumorDay:null}),
 calc(S){const mv=S.face*(1-S.lossP/100);
  const assets=S.cash+mv+LOANS,cap=assets-S.dep-S.fedLoan;
  const liq=S.cash+(S.btfp?S.face:mv);
  return {mv,cap,liq,assets,ins:100-S.un};
 },
 flows(S,c){const k=v=>clamp(v,0,1),d=S.dead||S.resol;
  return {dep:d?0:k(0.25+(1-S.fear)*0.4),run:!d&&S.wdToday>0.5?k(S.wdToday/15):0,fly:!d&&S.wdToday>0.5?k(S.wdToday/18):0,sell:!d&&S.sellToday>0?k(S.sellToday/10):0,
   btfp:S.btfp&&!d?k(0.3+S.fedLoan/60):0,ins:S.guar?0.8:0,sale:S.resol?0.85:0,fd:d?0:k(S.cash/12)}},
 step(S,c){
  S.sellToday=0;S.wdToday=0;
  if(S.dead||S.resol)return;
  const u=S.guar?0:S.un/100;
  // nỗi sợ lan theo lượng tiền vừa bị rút và theo vốn
  const capNow=c.cap;
  let df=-(0.07+0.25*(1-u))*S.fear;
  if(capNow<0&&!S.guar)df+=0.08;
  if(S.annc){df+=0.35;S.annc=false}
  if(S.btfp)df-=0.25*S.fear;
  if(S.guar)df=-0.6*S.fear;
  S.fear=clamp(S.fear+df+S.fear*u*0.5*(S.lastWd||0)/10,0,1);
  let w=S.dep*Math.max(0,S.fear-0.03)*(u*0.55+(1-u)*0.01);
  w=Math.min(w,S.dep);S.dep-=w;S.wdToday=w;S.lastWd=w;S.big+=w;
  // trả tiền: tiền mặt trước, rồi vay Fed hoặc bán trái phiếu
  let need=w;const pay=Math.min(S.cash,need);S.cash-=pay;need-=pay;
  if(need>0&&S.btfp){const b=Math.min(need,S.face-S.fedLoan*0);S.fedLoan+=b;need-=b}
  if(need>0){const mvRate=1-S.lossP/100,faceSold=Math.min(S.face,need/mvRate);S.face-=faceSold;S.sold+=faceSold;S.sellToday=faceSold*mvRate;need-=faceSold*mvRate;if(faceSold>0&&!S.sold2){S.sold2=true;S.fear=clamp(S.fear+0.15,0,1)}}
  if(need>0.01){S.dead=true;S.failed=true;S.fund=Math.max(0,S.fund-Math.max(0,-c.cap)*0.8)}
  if(S.rumor&&S.rumorDay==null)S.rumorDay=S.m;
  if(S.rumorDay!=null&&S.m-S.rumorDay>=10&&!S.dead){if(S.usedFuse)S.saved=true;else if(S.un<=30)S.lowRun=1}
 },
 check(S){if(S.failed&&S.un>=85)S.tasks[0]=1;if(S.saved&&!S.dead)S.tasks[1]=1;if(S.lowRun)S.tasks[2]=1},
 actions:{
  rumor:S=>{S.rumor=true;S.fear=Math.max(S.fear,0.45);S.rumorDay=S.m;S.play=true},
  annc:S=>{S.annc=true;S.rumor=true;const sell=Math.min(S.face,20);S.face-=sell;S.cash+=sell*(1-S.lossP/100);S.sold+=sell;S.play=true;S.rumorDay=S.rumorDay??S.m},
  btfp:S=>{S.btfp=!S.btfp;if(S.btfp)S.usedFuse=true},
  guar:S=>{S.guar=!S.guar;if(S.guar)S.usedFuse=true},
  resol:S=>{if(S.resol)return;S.resol=true;S.usedFuse=true;const loss=Math.max(0,-(S.cash+S.face*(1-S.lossP/100)+LOANS-S.dep-S.fedLoan));S.fund=Math.max(0,S.fund-loss*1.2);S.big+=S.dep;S.dep=0;S.fear=0;if(S.dead)S.saved=true}
 },
 breaks:[{act:'rumor',label:'Tin đồn lan trên mạng xã hội'},{act:'annc',label:'Công bố bán trái phiếu lỗ để lấy tiền mặt'}],
 fuses:[{act:'btfp',label:'Fed cho vay theo mệnh giá trái phiếu (BTFP)'},{act:'guar',label:'Bảo lãnh toàn bộ tiền gửi'},{act:'resol',label:'FDIC đóng cửa, bán cho ngân hàng lớn'}],
 flIntro:'Đơn vị thời gian là <b>ngày</b>, vì một cuộc rút tiền ồ ạt thời nay diễn ra trong vài ngày. Đống xu cạnh ngân hàng là tiền gửi còn lại. Tiền rút ra chạy sang ngân hàng lớn.',
 overview:`<p>Ngân hàng nhận tiền gửi rút được ngay, nhưng đem cho vay và mua trái phiếu kỳ hạn dài. Bình thường không sao, vì mỗi ngày chỉ một ít người rút. Nếu nhiều người cùng rút, không ngân hàng nào có đủ tiền mặt, dù nó hoàn toàn lành mạnh.</p>
  <p>Ba lớp bảo vệ: <b>bảo hiểm tiền gửi</b> (để người gửi nhỏ không cần chạy), <b>Fed là người cho vay cuối cùng</b> (để ngân hàng không phải bán tháo tài sản), và <b>FDIC xử lý</b> ngân hàng hỏng một cách trật tự. Bài này dựng lại tuần lễ Silicon Valley Bank sụp, tháng 3/2023.</p>`,
 tasks:['Với 94% tiền gửi không được bảo hiểm, tung tin đồn hoặc công bố bán trái phiếu lỗ, và để ngân hàng sụp.','Đặt lại, gây cùng sự cố, rồi cứu ngân hàng bằng một cầu chì. Giữ nó sống qua 10 ngày.','Hạ tiền gửi không bảo hiểm xuống 30% trở xuống, tung tin đồn, không bật cầu chì nào. Ngân hàng vẫn đứng sau 10 ngày.'],
 story(S,c){
  if(S.resol)return `<b>FDIC đã tiếp quản.</b> Tiền gửi được chuyển sang ngân hàng lớn, người gửi vẫn rút được tiền. Quỹ bảo hiểm còn ${nf(S.fund,0)}/100: khoản lỗ được bù bằng phí thu từ các ngân hàng khác, không phải từ thuế.`;
  if(S.dead)return `<b>Ngân hàng đã sụp.</b> Trong ${S.m-(S.rumorDay??S.m)+1} ngày, người gửi rút ${nf((92-S.dep)/92*100,0)}% tiền gửi. Bán tháo ${nf(S.sold,0)} trái phiếu vẫn không đủ. Thử "FDIC đóng cửa, bán cho ngân hàng lớn", hoặc đặt lại và cứu sớm hơn.`;
  if(S.guar)return `<b>Không còn lý do để chạy.</b> Mọi khoản tiền gửi đều được bảo lãnh. Nỗi sợ ${nf(S.fear*100,0)}% đang tắt nhanh.`;
  if(S.btfp&&S.fear>0.1)return `<b>Fed đang chống lưng.</b> Ngân hàng đã vay Fed ${nf(S.fedLoan,0)} bằng cách cầm cố trái phiếu theo mệnh giá. Người gửi vẫn rút nhưng không còn ai phải bán lỗ.`;
  if(S.fear>0.3)return `<b>Đang có cuộc tháo chạy.</b> Hôm nay rút ${nf(S.wdToday,1)}, tiền gửi còn ${nf(S.dep,0)}. Tiền mặt ${nf(S.cash,1)}, trái phiếu bán được ${nf(c.mv,0)}. Vốn ${nf(c.cap,1)}.`;
  if(c.cap<0)return `<b>Âm vốn trong im lặng.</b> Lỗ trái phiếu ${S.lossP}% làm vốn còn ${nf(c.cap,1)}. Chưa ai rút vì chưa ai để ý. Một tin đồn là đủ.`;
  return `<b>Ngày thường.</b> Tiền gửi ${nf(S.dep,0)}, tiền mặt ${nf(S.cash,1)}, trái phiếu theo giá thị trường ${nf(c.mv,0)}. Vốn ${nf(c.cap,1)}. ${S.un}% tiền gửi vượt mức bảo hiểm 250.000 USD.`;
 },
 labels:(S,c)=>({fdic:'Quỹ '+nf(S.fund,0),fed:S.btfp?'Đã cho vay '+nf(S.fedLoan,0):'Chờ',big:'Tiền gửi '+nf(S.big,0),bank:S.resol?'Đã bán lại':S.dead?'ĐÃ SỤP':'Vốn '+nf(c.cap,1),hh:'Sợ '+nf(S.fear*100,0)+'%',bond:'Lỗ '+S.lossP+'%'}),
 bad:(S,c)=>({bank:S.dead||S.fear>0.3||c.cap<0,hh:S.fear>0.3}),
 vis:(S,c)=>({fdic:{fill:S.fund/100},fed:{dial:clamp(S.fedLoan/60,0,1)},big:{pile:clamp(S.big/200,0.3,1)},bank:{pile:S.resol?0:S.dep/92,bad:S.fear>0.3,dead:S.dead},hh:{piggy:0.4+S.fear*0.6},bond:{stack:clamp(S.face/60,0.25,1)}}),
 chartRange:[0,100],
 series:[{lab:'Tiền gửi',col:'#1e2235',fn:S=>S.dep},{lab:'Nỗi sợ %',col:'#c8371e',fn:S=>S.fear*100},{lab:'Vay Fed',col:'#2a8c82',fn:S=>S.fedLoan}],
 tickers:(S,c)=>[['Tiền gửi',S.dep,0],['Tiền mặt',S.cash,1],['Vốn',c.cap,1],['Nỗi sợ %',S.fear*100,0]],
 blocks(S,c){const lossNow=S.face*S.lossP/100;return {
  bank:'<div class="sub">Tài sản</div>'+brow('Tiền mặt',S.cash,nf(S.cash,1),'',100)+brow('Cho vay',LOANS,nf(LOANS,0),'',100)+brow('Trái phiếu (thị trường)',c.mv,nf(c.mv,1),'g',100)+brow('Lỗ chưa ghi nhận',lossNow,nf(lossNow,1),'r',100)
   +'<div class="sub">Nguồn vốn</div>'+brow('Tiền gửi',S.dep,nf(S.dep,1),'',100)+(S.fedLoan>0?brow('Vay Fed',S.fedLoan,nf(S.fedLoan,1),'r',100):'')+brow('Vốn',Math.max(0,c.cap),nf(c.cap,1),c.cap<0?'r':'k',100)+'<p class="note">Khoản cho vay không bán nhanh được. Chỉ tiền mặt và trái phiếu dùng được để trả người rút.</p>',
  hh:brow('Được bảo hiểm',c.ins,c.ins+'%','t',100)+brow('Không bảo hiểm',S.un,S.un+'%','r',100)+brow('Nỗi sợ',S.fear*100,nf(S.fear*100,0)+'%','r',100)+'<p class="note">Ở SVB, khoảng 94% tiền gửi vượt mức bảo hiểm. Ở một ngân hàng bán lẻ thông thường, tỷ lệ này thường dưới một nửa.</p>',
  fed:brow('Cho vay khẩn cấp',S.fedLoan,nf(S.fedLoan,1),'k',60)+'<p class="note">Nguyên tắc Bagehot (1873): ngân hàng trung ương cho vay thoải mái, lấy tài sản tốt làm đảm bảo, với lãi phạt.</p>',
  fdic:brow('Quỹ bảo hiểm',S.fund,nf(S.fund,0),'t',100)+'<p class="note">Quỹ do các ngân hàng đóng phí. Khoản lỗ khi xử lý SVB và Signature năm 2023 được bù bằng phí đặc biệt thu từ các ngân hàng lớn.</p>',
  big:brow('Tiền gửi',S.big,nf(S.big,0),'t',220),
  bond:brow('Mệnh giá còn giữ',S.face,nf(S.face,1),'g',60)+brow('Đã bán',S.sold,nf(S.sold,1),'r',60)}},
 maths(S,c){const u=S.un/100;return `
  <h3>Tiền rút mỗi ngày</h3><div class="eq">rút = tiền gửi × nỗi sợ × (tỷ lệ không bảo hiểm × 0,55 + phần còn lại × 0,01) = ${nf(S.dep,1)} × ${nf(S.fear,2)} × ${nf(u*0.55+(1-u)*0.01,3)} = <b>${nf(S.dep*S.fear*(u*0.55+(1-u)*0.01),2)}</b></div>
  <p>Người có tiền được bảo hiểm gần như không chạy. Vì thế tỷ lệ không bảo hiểm quyết định một tin đồn có thành thảm họa hay không.</p>
  ${plot(x=>100*S.fear*(x/100*0.55+(1-x/100)*0.01),10,95,S.un,x=>x+'%',v=>nf(v,1),'Tiền rút mỗi ngày theo tỷ lệ không bảo hiểm')}
  <h3>Sức chịu đựng</h3><div class="eq">tiền trả được ngay = tiền mặt + ${S.btfp?'mệnh giá trái phiếu (vay Fed)':'giá thị trường trái phiếu'} = ${nf(S.cash,1)} + ${nf(S.btfp?S.face:c.mv,1)} = <b>${nf(c.liq,1)}</b></div>
  <h3>Vốn sau khi tính lỗ</h3><div class="eq">vốn = ${nf(S.cash,1)} + ${nf(c.mv,1)} + ${LOANS} − ${nf(S.dep,1)} − ${nf(S.fedLoan,1)} = <b>${nf(c.cap,1)}</b></div>`}
});
}
