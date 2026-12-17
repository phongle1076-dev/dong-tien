{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const s=clamp(S.s+(S.fear?20:0),0,90)/100,t=S.t/100,m=S.mi/100;
  const back=S.lend?0.6:0;                        // phần tiết kiệm được ngân hàng cho vay lại để đầu tư
  const keep=(1-t)*(1-s*(1-back))*(1-m);           // phần mỗi đồng thu nhập quay lại làm thu nhập trong nước
  const A=100+(S.cut?-20:0)+(S.gov?25:0);           // chi tiêu tự định; đầu tư còn giảm theo thu nhập (xem Toán)
  const mult=1/(1-keep);
  const q=Math.min(1.8,mult/2.577);
  return {s,t,m,keep,A,mult,q,Ystar:clamp((A-50)*q/(1-0.5*q),5,200)};
}
Engine.run({
 id:'1.3',
 title:'Lương của tôi đi đâu sau khi tiêu?',
 nodes:{
  hh:{x:-12,z:-9,h:5,name:'Gia đình bạn',kind:'house',s:[150,80]},
  shop:{x:12,z:-9,h:6,name:'Quán phở, cửa hàng',short:'Cửa hàng',kind:'factory',s:[810,80]},
  work:{x:0,z:1,h:5,name:'Người làm công',short:'Người làm công',kind:'school',s:[480,300]},
  bank:{x:-13,z:9,h:5.2,name:'Ngân hàng (tiết kiệm)',short:'Tiết kiệm',kind:'bank',s:[140,520]},
  gov:{x:0,z:12,h:6.4,name:'Nhà nước (thuế)',short:'Thuế',kind:'treasury',s:[480,540]},
  port:{x:13,z:9,h:4.6,name:'Hàng nhập khẩu',short:'Nhập khẩu',kind:'port',s:[820,520]}
 },
 edges:[
  {id:'hs',a:'hh',b:'shop',m2:[480,40],m3:[0,-13],l:'Chi tiêu',t:'Gia đình → Cửa hàng: tiêu lương',d:'Đồng tiền bạn tiêu trở thành doanh thu của người khác.'},
  {id:'sw',a:'shop',b:'work',m2:[660,200],m3:[7,-4],l:'Trả lương',t:'Cửa hàng → Người làm công: lương, tiền hàng',d:'Doanh thu lại thành lương của nhân viên, tiền của người cung cấp thịt, rau.'},
  {id:'wh',a:'work',b:'hh',m2:[300,200],m3:[-7,-4],l:'Họ lại chi tiêu',t:'Người làm công → Gia đình khác: chi tiêu tiếp',d:'Người nhận lương lại tiêu một phần. Vòng quay cứ thế tiếp, mỗi vòng nhỏ đi một chút.'},
  {id:'hb',a:'hh',b:'bank',m2:[140,300],m3:[-13,0],l:'Để dành',red:1,t:'Rò rỉ: tiết kiệm',d:'Phần để dành rời khỏi vòng chi tiêu, trừ khi ngân hàng cho người khác vay lại để đầu tư.'},
  {id:'hg',a:'work',b:'gov',m2:[480,430],m3:[0,7],l:'Nộp thuế',red:1,t:'Rò rỉ: thuế',d:'Thuế rời vòng chi tiêu của tư nhân, quay lại khi nhà nước chi.'},
  {id:'hp',a:'work',b:'port',m2:[660,420],m3:[7,6],l:'Mua hàng nhập',red:1,t:'Rò rỉ: nhập khẩu',d:'Tiền mua hàng nhập chạy ra nước ngoài, không thành thu nhập trong nước.'},
  {id:'bs',a:'bank',b:'shop',m2:[480,250],m3:[0,-2],l:'Cho vay đầu tư',t:'Ngân hàng → Doanh nghiệp: tiết kiệm quay lại',d:'Khi ngân hàng cho vay tiền tiết kiệm để doanh nghiệp đầu tư, phần rò rỉ quay lại vòng quay.'},
  {id:'gs',a:'gov',b:'shop',m2:[700,320],m3:[7,4],l:'Nhà nước chi',t:'Nhà nước → Doanh nghiệp: chi tiêu công',d:'Nhà nước xây đường, trả lương giáo viên: tiền thuế quay lại vòng quay.'}
 ],
 main:{k:'s',label:'Phần thu nhập để dành',min:0,max:60,step:1,presets:[5,15,30,50],fmt:v=>v+'%',
  show:S=>pct(core(S).s*100,0),set:(S,v)=>{S.s=v},note:(S,c)=>c.s<0.1?'tiêu gần hết':c.s<0.25?'vừa phải':'để dành nhiều'},
 sliders:[{k:'t',label:'Thuế trên thu nhập',min:0,max:40,step:1,fmt:v=>v+'%'},{k:'mi',label:'Phần chi cho hàng nhập',min:0,max:50,step:1,fmt:v=>v+'%'}],
 fresh:()=>({s:15,t:10,mi:20,Y:100,Yp:100,fear:false,cut:false,gov:false,lend:false,sv0:null,thrift:false,back:false,dip:false,big:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1),y=S.Y/120;return {hs:k(y*0.8),sw:k(y*0.8),wh:k(y*c.keep),hb:k(c.s*2*y),hg:k(c.t*2*y),hp:k(c.m*1.6*y),bs:S.lend?k(c.s*1.4*y):0,gs:S.gov?0.7:k(0.25+c.t)}},
 step(S,c){
  S.Y+=(c.Ystar-S.Y)*0.25;
  const sv=c.s*S.Y;
  if(!S.fear)S.Yp=S.Y;
  const plan=c.s*S.Yp;
  if(S.fear&&S.m>3&&sv<=plan*0.6)S.thrift=true;
  if(S.Y<90)S.dip=true;
  if(S.dip&&S.gov&&S.Y>=100)S.back=true;
  if(c.mult>3.5)S.big=true;
 },
 check(S){if(S.big)S.tasks[0]=1;if(S.thrift)S.tasks[1]=1;if(S.back)S.tasks[2]=1},
 actions:{fear:S=>{S.fear=!S.fear;S.play=true}},
 breaks:[{act:'fear',label:'Ai cũng sợ, để dành thêm 20%'},{act:'cut',label:'Doanh nghiệp cắt đầu tư'}],
 fuses:[{act:'gov',label:'Nhà nước tăng chi tiêu'},{act:'lend',label:'Ngân hàng cho vay lại tiền tiết kiệm'}],
 flIntro:'Đồng tiền bạn tiêu là thu nhập của người khác, người đó lại tiêu tiếp. Mỗi vòng có ba chỗ rò: tiết kiệm, thuế và hàng nhập. Rò càng ít, đồng tiền đi càng nhiều vòng. Mỗi bước là một tháng.',
 overview:`<p>Bạn trả 60.000 đồng cho bát phở. Chủ quán trả lương cho người phụ bếp, mua thịt của người bán thịt. Người phụ bếp lại đi chợ, đóng học cho con. Một đồng chi tiêu ban đầu tạo ra nhiều đồng thu nhập trong nền kinh tế. Đó là <b>số nhân chi tiêu</b>.</p>
  <p>Mặt trái: khi ai cũng sợ và cùng để dành, chi tiêu của người này giảm làm thu nhập người kia giảm. Tổng tiền để dành được có khi lại ít hơn. Keynes gọi đó là <b>nghịch lý tiết kiệm</b>.</p>`,
 tasks:['Đẩy số nhân chi tiêu vượt 3,5 bằng cách giảm các chỗ rò.','Bật "ai cũng sợ". Chờ đến khi số tiền để dành thực tế chỉ còn dưới 60% số mọi người định để dành: nghịch lý tiết kiệm.','Sau khi thu nhập rơi dưới 90, dùng chi tiêu của nhà nước kéo nó về từ 100 trở lên.'],
 story(S,c){
  if(S.fear&&S.thrift)return `<b>Nghịch lý tiết kiệm.</b> Mọi người để dành ${pct(c.s*100,0)} thu nhập, nhưng thu nhập đã rơi về ${nf(S.Y,0)}. Định để dành ${nf(c.s*S.Yp,1)} mỗi tháng, thực tế chỉ được ${nf(c.s*S.Y,1)}.`;
  if(S.fear)return `<b>Thắt lưng buộc bụng.</b> Ai cũng chi ít đi nên doanh thu, lương của người khác giảm theo. Thu nhập đang về ${nf(c.Ystar,0)}.`;
  if(S.gov&&S.Y<c.Ystar-1)return `<b>Nhà nước bơm chi tiêu.</b> Mỗi đồng chi thêm tạo ra khoảng ${nf(c.mult,2)} đồng thu nhập qua các vòng quay.`;
  return `<b>Một đồng đi ${nf(c.mult,2)} vòng.</b> Mỗi vòng, ${pct(c.keep*100,0)} quay lại làm thu nhập trong nước, phần còn lại rò ra tiết kiệm, thuế, hàng nhập. Thu nhập ${nf(S.Y,0)}.`;
 },
 labels:(S,c)=>({hh:'Để dành '+pct(c.s*100,0),shop:'Doanh thu '+nf(S.Y,0),work:'Số nhân '+nf(c.mult,2),bank:'Tiết kiệm '+nf(c.s*S.Y,1),gov:'Thuế '+nf(c.t*S.Y,1),port:'Nhập '+nf(c.m*S.Y,1)}),
 bad:(S,c)=>({shop:S.Y<90,work:S.Y<90}),
 vis:(S,c)=>({hh:{piggy:clamp(c.s*1.5,0.1,0.9)},shop:{smoke:clamp(S.Y/120,0.1,1)},bank:{pile:clamp(c.s*S.Y/15,0.1,1.4)},gov:{chest:clamp(c.t*3,0.2,1.2)},port:{cont:clamp(c.m*2,0.1,1)},work:{}}),
 chartRange:[0,160],
 series:[{lab:'Thu nhập',col:'#1e2235',fn:S=>S.Y},{lab:'Tiết kiệm ×5',col:'#2a8c82',fn:S=>core(S).s*S.Y*5},{lab:'Số nhân ×20',col:'#e2a72e',fn:S=>core(S).mult*20}],
 tickers:(S,c)=>[['Thu nhập',S.Y,0],['Số nhân',c.mult,2],['Tiết kiệm',c.s*S.Y,1],['Để dành',c.s*100,0]],
 blocks(S,c){const r=[];let v=100;for(let i=0;i<6;i++){r.push(v);v*=c.keep}
  return {
  hh:'<p>Một đồng bạn tiêu đi qua các vòng như sau:</p>'+r.map((x,i)=>brow('Vòng '+(i+1),x,nf(x,0)+' đồng','t',100)).join(''),
  shop:brow('Doanh thu',S.Y/1.6,nf(S.Y,0),'t',100),
  work:brow('Số nhân',c.mult*20,nf(c.mult,2),'g',100),
  bank:brow('Để dành',c.s*100,pct(c.s*100,0),'g',100)+(S.lend?'<p class="note">Ngân hàng đang cho vay lại 60% tiền tiết kiệm để đầu tư.</p>':''),
  gov:brow('Thuế',c.t*100,pct(c.t*100,0),'g',100),
  port:brow('Hàng nhập',c.m*100,pct(c.m*100,0),'g',100)}},
 maths(S,c){return `
  <h3>Phần giữ lại mỗi vòng</h3><div class="eq">k = (1 − thuế) × (1 − để dành) × (1 − nhập khẩu) = ${nf(1-c.t,2)} × ${nf(1-c.s*(S.lend?0.4:1),2)} × ${nf(1-c.m,2)} = <b>${nf(c.keep,3)}</b></div>
  <h3>Số nhân</h3><div class="eq">1 + k + k² + k³ + … = 1 ÷ (1 − k) = <b>${nf(c.mult,2)}</b></div>
  ${plot(s=>1/(1-(1-c.t)*(1-s/100)*(1-c.m)),0,60,c.s*100,x=>pct(x,0),v=>nf(v,1),'Số nhân theo phần để dành')}
  <p>Trên sa bàn, đầu tư của doanh nghiệp còn giảm theo thu nhập: bán ế thì cắt đầu tư. Thu nhập cân bằng = (A − 50) × q ÷ (1 − 0,5q), với q = số nhân ÷ 2,58.</p>
  <p>Ở Việt Nam, tỷ trọng hàng nhập trong chi tiêu khá cao, nên số nhân thực tế thấp hơn so với một nền kinh tế lớn và khép kín như Mỹ.</p>`}
});
}
