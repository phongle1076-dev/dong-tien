{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const PRIM=3.7; // thâm hụt sơ cấp nền (% GDP) để thâm hụt tổng khớp 6,2% năm tài khóa 2026
function core(S){
  const tar=S.tarOn?S.tar:0;
  const boost=S.cut*S.dyn*Math.exp(-S.m/12);           // kích cầu ngắn hạn, phai dần trong vài năm
  const g=S.gr+2+boost-(S.rec?3:0);                          // tăng trưởng GDP danh nghĩa (%/năm)
  const prim=PRIM+S.cut-tar-S.spend+(S.rec?2.5:0)-0.15*boost*4;
  const int=S.ay*S.debt/100;
  const def=prim+int;
  const yT=4.1+S.ys*(S.debt-100)+0.15*Math.max(0,def-5)+(S.hike?1.2:0)-(S.plan?0.4:0)-(S.rec?0.8:0);
  return {tar,boost,g,prim,int,def,yT};
}
const Q=['Q1','Q2','Q3','Q4'];
Engine.run({
 id:'8.2',
 title:'Cắt thuế 2017 và 2025: ai bù phần thiếu?',
 unit:'quý',
 monthLabel:S=>{const i=3+S.m;return `${Q[i%4]}/${2026+Math.floor(i/4)}`},
 nodes:{
  cap:{x:-13,z:-10,h:7.6,name:'Quốc hội (luật thuế)',short:'Quốc hội',kind:'capitol',s:[140,70]},
  tre:{x:0,z:-10,h:6.4,name:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0xc8371e,s:[480,70]},
  port:{x:13,z:-10,h:4.6,name:'Hải quan (thuế quan)',short:'Thuế quan',kind:'port',s:[820,70]},
  bond:{x:0,z:1,h:3.4,name:'Thị trường trái phiếu',short:'Trái phiếu',kind:'bonds',s:[480,290]},
  firm:{x:12,z:10,h:6,name:'Doanh nghiệp',kind:'factory',s:[810,510]},
  hh:{x:-12,z:10,h:5,name:'Hộ gia đình',kind:'house',s:[150,510]}
 },
 edges:[
  {id:'ht',a:'hh',b:'tre',m2:[300,250],m3:[-7,-2],l:'Thuế thu nhập',t:'Hộ gia đình → Kho bạc: thuế thu nhập',d:'Nguồn thu lớn nhất của liên bang. Cắt thuế làm dòng này mỏng đi.'},
  {id:'ft',a:'firm',b:'tre',m2:[660,250],m3:[7,-2],l:'Thuế doanh nghiệp',t:'Doanh nghiệp → Kho bạc: thuế doanh nghiệp',d:'Luật năm 2017 hạ thuế doanh nghiệp từ 35% xuống 21%, vĩnh viễn.'},
  {id:'pt',a:'port',b:'tre',m2:[650,40],m3:[6.5,-13],l:'Thu thuế quan',t:'Hải quan → Kho bạc: thuế quan',d:'Nhiệm kỳ 2 dùng thuế quan như một nguồn bù cho cắt thuế. Nguồn này phụ thuộc tòa án và đàm phán.'},
  {id:'ct',a:'cap',b:'tre',m2:[310,40],m3:[-6.5,-13],l:'Luật cắt thuế',t:'Quốc hội → Kho bạc: luật thuế',d:'Quốc hội quyết thuế suất. Năm 2017 là TCJA, năm 2025 là luật One Big Beautiful Bill.'},
  {id:'bt',a:'bond',b:'tre',m2:[440,185],m3:[-1.5,-5],l:'Vay bù thâm hụt',t:'Trái phiếu → Kho bạc: tiền vay',d:'Phần chi vượt thu được vay bằng trái phiếu. Thâm hụt càng lớn, lượng phát hành càng nhiều.'},
  {id:'ti',a:'tre',b:'bond',m2:[520,185],m3:[1.5,-5],l:'Trả lãi',t:'Kho bạc → Người giữ trái phiếu: tiền lãi',d:'Lãi trên nợ đã là khoản chi lớn thứ hai của liên bang, sau An sinh xã hội.'},
  {id:'th',a:'tre',b:'hh',m2:[250,400],m3:[-7,5],l:'Chi tiêu, trợ cấp',t:'Kho bạc → Hộ gia đình: chi tiêu công',d:'Lương hưu, y tế, quốc phòng... Cắt chi là cách bù khó nhất về chính trị.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,540],m3:[0,13],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Thuế thấp hơn để lại nhiều tiền hơn trong túi, chi tiêu tăng trong ngắn hạn.'}
 ],
 main:{k:'cut',label:'Cắt thuế mới (% GDP mỗi năm)',min:0,max:3,step:0.1,presets:[0,0.6,1,2],fmt:v=>nf(v,1)+'%',
  show:S=>pct(S.cut,1)+' GDP',set:(S,v)=>{S.cut=v},note:S=>S.cut<0.3?'giữ nguyên':S.cut<0.8?'cỡ TCJA 2017':S.cut<1.4?'cỡ luật 2025':'rất lớn'},
 sliders:[{k:'tar',label:'Thuế quan bù (% GDP)',min:0,max:1.5,step:0.1,fmt:v=>nf(v,1)+'%'},{k:'spend',label:'Cắt chi tiêu (% GDP)',min:0,max:3,step:0.1,fmt:v=>nf(v,1)+'%'},{k:'gr',label:'Tăng trưởng thực nền (%/năm)',min:0,max:4,step:0.1,fmt:v=>nf(v,1)+'%'},{k:'dyn',label:'Cắt thuế kích tăng trưởng (hệ số)',min:0,max:1,step:0.05,fmt:v=>nf(v,2)},{k:'ys',label:'Lợi suất nhạy với nợ (điểm % mỗi 10% GDP)',min:0,max:0.15,step:0.01,fmt:v=>nf(v*10,1)}],
 fresh:()=>({gr:2,dyn:0.25,ys:0.05,cut:0,tar:0.6,tarOn:true,spend:0,plan:false,rec:false,hike:false,debt:100,ay:3.3,y:4.5,int0:3.3,hi110:false,intHi:false,flat:0}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {ht:k(0.75-S.cut/5-(S.rec?0.2:0)),ft:k(0.45-S.cut/10),pt:k(c.tar/1.2),ct:k(0.2+S.cut/3),bt:k(c.def/10),ti:k(c.int/6),th:k(0.75-S.spend/5),hf:k(0.55+c.boost/2-(S.rec?0.25:0))}},
 step(S,c){
  S.y+=(c.yT-S.y)/2;
  S.ay+=(S.y-S.ay)/16;                      // nợ cũ đáo hạn dần, khoảng 4 năm thay hết
  S.debt+=(c.def-c.g*S.debt/100)/4;
  if(S.debt>110&&!S.tarOn&&S.cut>=1)S.hi110=true;
  if(c.int>=4.5)S.intHi=true;
  const c2=core(S);S.flat=Math.abs(c2.def-c2.g*S.debt/100)<0.3&&S.cut>=0.6?S.flat+1:0;
 },
 check(S){if(S.hi110)S.tasks[0]=1;if(S.flat>=4)S.tasks[1]=1;if(S.intHi)S.tasks[2]=1},
 actions:{tarOn:S=>{S.tarOn=!S.tarOn}},
 breaks:[{act:'tarOn',label:'Thuế quan bị hủy hoặc đàm phán bỏ (tắt nguồn bù)'},{act:'rec',label:'Suy thoái: thu thuế sụt'},{act:'hike',label:'Lãi suất cao kéo dài'}],
 fuses:[{act:'plan',label:'Kế hoạch giảm thâm hụt nhiều năm, đáng tin'}],
 flIntro:'Mỗi đồng thuế được cắt phải được bù: bằng nguồn thu khác (như thuế quan), bằng cắt chi, bằng tăng trưởng, hoặc bằng vay thêm. Bồn đỏ cạnh Kho bạc là nợ so với GDP. Một bước là một quý.',
 overview:`<p>Cả hai nhiệm kỳ của ông Trump đều có một đạo luật cắt thuế lớn. <b>TCJA</b> (12/2017) hạ thuế doanh nghiệp từ 35% xuống 21% và giảm thuế thu nhập cá nhân đến hết 2025. Luật <b>One Big Beautiful Bill</b> (7/2025) làm phần lớn các mức giảm đó thành vĩnh viễn và thêm miễn thuế tiền tip, làm thêm giờ đến hết 2028. CBO ước tính luật 2025 cộng thêm khoảng 3.400 tỷ USD thâm hụt trong 10 năm.</p>
  <p>Sa bàn bắt đầu từ cuối năm tài khóa 2026: thâm hụt 6,2% GDP, nợ công chúng nắm giữ khoảng 100% GDP. Kéo thanh trượt để cắt thêm, rồi thử các cách bù.</p>`,
 tasks:['Cắt thêm từ 1% GDP và tắt nguồn bù thuế quan. Đẩy nợ vượt 110% GDP.','Cắt từ 0,6% GDP nhưng giữ nợ/GDP gần như đứng yên 4 quý liền. Dùng thuế quan và cắt chi để bù (cần bù khá nhiều).','Bật lãi suất cao kéo dài. Xem chi trả lãi vượt 4,5% GDP.'],
 story(S,c){
  if(c.int>=4.5)return `<b>Lãi ăn ngân sách.</b> Trả lãi ${pct(c.int,1)} GDP mỗi năm, hơn cả chi quốc phòng. Lợi suất trung bình trên nợ đã lên ${pct(S.ay,2)} vì nợ cũ rẻ đáo hạn và được vay lại ở lãi mới.`;
  if(S.rec)return `<b>Suy thoái.</b> Thu thuế sụt, thâm hụt lên ${pct(c.def,1)} GDP. Lợi suất giảm vì Fed hạ lãi, nhưng nợ/GDP vẫn tăng nhanh vì GDP co lại.`;
  if(!S.tarOn&&S.cut>0.5)return `<b>Mất nguồn bù.</b> Không còn thuế quan, toàn bộ phần cắt thuế ${pct(S.cut,1)} GDP được vay. Thâm hụt ${pct(c.def,1)}, nợ ${nf(S.debt,1)}% GDP.`;
  if(c.boost>0.15)return `<b>Đường ngắn hạn.</b> Cắt thuế làm tăng trưởng nhích thêm ${pct(c.boost,2)}, nhưng phần tự bù được qua tăng trưởng nhỏ hơn nhiều so với phần mất. Thâm hụt ${pct(c.def,1)} GDP.`;
  return `<b>Thâm hụt ${pct(c.def,1)} GDP.</b> Trong đó trả lãi ${pct(c.int,1)}. Nợ ${nf(S.debt,1)}% GDP, lợi suất 10 năm ${pct(S.y,2)}.`;
 },
 labels:(S,c)=>({cap:'Cắt '+pct(S.cut,1),tre:'Thâm hụt '+pct(c.def,1),port:S.tarOn?'Bù '+pct(c.tar,1):'Đã tắt',bond:'Lợi suất '+pct(S.y,2),firm:'Tăng trưởng '+pct(c.g,1),hh:'Lãi '+pct(c.int,1)+' GDP'}),
 bad:(S,c)=>({tre:c.def>8,bond:S.y>5.5,port:!S.tarOn}),
 vis:(S,c)=>({tre:{fill:clamp((S.debt-60)/80,0,1),fillBad:S.debt>110},bond:{pile:clamp(c.def/8,0.2,1.4)},cap:{ceil:0.95,debt:clamp(S.debt/140,0,1)},firm:{smoke:c.g/6},hh:{piggy:0.3+S.cut/6}}),
 chartRange:[0,12],
 series:[{lab:'Thâm hụt % GDP',col:'#c8371e',fn:(S)=>core(S).def},{lab:'Trả lãi % GDP',col:'#e2a72e',fn:(S)=>core(S).int},{lab:'Lợi suất 10 năm',col:'#1e2235',fn:S=>S.y},{lab:'Nợ/GDP ÷10',col:'#2a8c82',fn:S=>S.debt/10}],
 tickers:(S,c)=>[['Thâm hụt',c.def,1],['Nợ/GDP',S.debt,0],['Trả lãi',c.int,1],['Lợi suất',S.y,2]],
 blocks(S,c){return {
  cap:'<p>Luật thuế phải qua Quốc hội. Cả TCJA và luật 2025 đều đi bằng thủ tục ngân sách (reconciliation), chỉ cần đa số đơn giản ở Thượng viện.</p>'+brow('Cắt thuế mới',S.cut*30,pct(S.cut,1)+' GDP','r',100),
  tre:brow('Thâm hụt sơ cấp',c.prim*10,pct(c.prim,1),'r',100)+brow('Trả lãi',c.int*10,pct(c.int,1),'g',100)+brow('Thâm hụt tổng',c.def*10,pct(c.def,1),c.def>7?'r':'k',120)+brow('Nợ/GDP',S.debt,nf(S.debt,1)+'%','r',150)+'<p class="note">Thâm hụt sơ cấp là chi trừ thu, chưa tính tiền lãi.</p>',
  port:brow('Thuế quan bù',c.tar*50,pct(c.tar,1)+' GDP','t',100)+'<p class="note">Tài khóa 2026 thuế quan thu khoảng 0,6% GDP sau hoàn thuế. Nguồn này có thể mất nếu tòa án hủy hoặc thỏa thuận hạ thuế.</p>',
  bond:brow('Lợi suất 10 năm',S.y*12,pct(S.y,2),'k',100)+brow('Lãi trung bình trên nợ',S.ay*12,pct(S.ay,2),'g',100),
  firm:brow('Tăng trưởng danh nghĩa',c.g*12,pct(c.g,1),'t',100)+brow('Phần do cắt thuế',c.boost*100,pct(c.boost,2),'g',100),
  hh:'<p>Ai được lợi nhiều nhất? Theo CBO, luật 2025 cộng với cắt giảm Medicaid và tem phiếu thực phẩm làm nhóm thu nhập thấp nhất mất nguồn lực, nhóm cao nhất được lợi nhiều nhất.</p>'}},
 maths(S,c){const r=S.ay,g=c.g;return `
  <h3>Nợ/GDP tăng hay giảm?</h3><p>Thay đổi nợ/GDP mỗi năm ≈ thâm hụt − tăng trưởng danh nghĩa × nợ/GDP:</p>
  <div class="eq">${pct(c.def,2)} − ${pct(g,2)} × ${nf(S.debt/100,2)} = <b>${pct(c.def-g*S.debt/100,2)}</b> mỗi năm</div>
  <h3>Thâm hụt sơ cấp giữ nợ đứng yên</h3><div class="eq">p* = (g − r) × nợ/GDP = (${nf(g,2)} − ${nf(r,2)}) × ${nf(S.debt/100,2)} = <b>${pct((g-r)*S.debt/100,2)}</b></div>
  <p>Hiện thâm hụt sơ cấp là ${pct(c.prim,2)}. ${c.prim>(g-r)*S.debt/100?'Cao hơn mức này nên nợ/GDP còn tăng.':'Thấp hơn nên nợ/GDP đang giảm.'}</p>
  ${plot(d=>d-g*S.debt/100,0,12,c.def,x=>pct(x,0),v=>pct(v,1),'Nợ/GDP thay đổi theo thâm hụt')}`}
});
}
