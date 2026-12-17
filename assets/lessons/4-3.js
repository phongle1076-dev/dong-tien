{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const REV=430;
function core(S){
  const april=S.m%12===3,rev=REV*(april?1.6:0.95),def=S.spend-rev;
  const bound=S.ceil&&!S.raised;
  const ceiling=S.raised?33.6:31.4;
  const fear=bound&&S.tga<250?1:0;
  const billT=5.3+(S.xdate?3.2:fear?1.3:0);
  const stkT=100-(S.xdate?18:fear?6:0);
  return {april,rev,def,bound,ceiling,fear,billT,stkT,days:bound&&def>0?Math.max(0,(S.tga+S.room)/def*30):null};
}
Engine.run({
 id:'4.3',
  view:{zoom:1.13,tgt:[1.5,0,0]},
 title:'Mỹ có thể vỡ nợ không?',
 nodes:{
  cap:{x:-13,z:-10,h:7.6,name:'Quốc hội',kind:'capitol',s:[130,70]},
  tre:{x:0,z:-10,h:6.4,name:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0x2a8c82,s:[480,70]},
  bank:{x:13,z:-10,h:5.2,name:'Ngân hàng',kind:'bank',s:[830,70]},
  hh:{x:-13,z:4,h:5,name:'Người nhận chi trả',short:'Người dân',kind:'house',s:[130,330]},
  bond:{x:0,z:4,h:3.2,name:'Tín phiếu kho bạc',short:'Tín phiếu',kind:'bonds',s:[480,330]},
  stk:{x:13,z:4,h:4.6,name:'Cổ phiếu',kind:'stocks',s:[830,330]}
 },
 edges:[
  {id:'Th',a:'tre',b:'hh',m2:[280,170],m3:[-9,-4],l:'Lương hưu, trợ cấp',t:'Kho bạc → Người dân: lương hưu, trợ cấp, lương',d:'Mỗi tháng Kho bạc phải chi hàng trăm tỷ: lương hưu, y tế, lương quân đội, tiền lãi.'},
  {id:'hT',a:'hh',b:'tre',m2:[330,230],m3:[-3,-7],l:'Thuế',t:'Người dân → Kho bạc: thuế',d:'Thu thuế không đủ bù chi, nên bình thường Kho bạc vay phần chênh lệch.'},
  {id:'miss',a:'tre',b:'hh',m2:[230,280],m3:[-8,1.5],l:'Chi trả bị trễ',red:1,t:'Kho bạc → Người dân: khoản phải trả nhưng chưa trả',d:'Hết tiền trong TGA mà không được vay thêm: lương hưu, lương, có thể cả tiền lãi bị trễ. Đó là "ngày X".'},
  {id:'bT',a:'bond',b:'tre',m2:[440,200],m3:[-2,-3],l:'Vay mới',t:'Tín phiếu → Kho bạc: vay mới',d:'Kho bạc bán tín phiếu để có tiền. Đụng trần nợ thì dòng này bị khóa.'},
  {id:'Tb',a:'tre',b:'bond',m2:[520,200],m3:[2,-3],l:'Trả nợ đáo hạn',t:'Kho bạc → Tín phiếu: trả nợ đáo hạn',d:'Nợ cũ đến hạn vẫn được trả và vay lại bằng chừng ấy, nên tổng nợ không đổi.'},
  {id:'kb',a:'bank',b:'bond',m2:[680,200],m3:[8,-2],l:'Mua tín phiếu',t:'Ngân hàng, quỹ → Tín phiếu',d:'Khi trần được nâng, Kho bạc bán ồ ạt tín phiếu để làm đầy lại TGA, hút tiền khỏi ngân hàng.'},
  {id:'ks',a:'stk',b:'bank',m2:[900,200],m3:[17,-3],l:'Tháo chạy về tiền mặt',red:1,t:'Cổ phiếu → Ngân hàng: bán tháo',d:'Nhà đầu tư sợ hãi bán cổ phiếu, giữ tiền mặt.'}
 ],
 main:{k:'spend',label:'Chi tiêu của Kho bạc mỗi tháng (tỷ USD)',min:450,max:700,step:10,presets:[450,520,600,700],fmt:v=>nf(v,0),
  show:S=>nf(S.spend,0),set:(S,v)=>{S.spend=v},note:S=>`thu bình thường khoảng ${REV} tỷ`},
 monthLabel:S=>(S.m%12)+1,
 fresh:()=>({spend:560,ceil:false,extra:false,raised:false,tga:700,room:0,usedExtra:false,xdate:false,missed:0,bill:5.3,stk:100,debt:31.1,res:100,lowSeen:false,refill:0}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1),pay=S.xdate?0.35:0.85;
  return {Th:k(pay*S.spend/700),hT:k(c.rev/700),miss:S.xdate?k(0.4+S.missed/1500):0,bT:c.bound?(S.room>0?0.25:0):k(0.15+Math.max(0,c.def)/300+S.refill/600),Tb:0.55,kb:k(0.3+S.refill/400),ks:c.fear||S.xdate?k(S.xdate?0.9:0.4):0}},
 step(S){
  const c=core(S);
  if(S.extra&&!S.usedExtra){S.room+=350;S.usedExtra=true}
  if(!c.bound){
    const need=Math.max(0,c.def)+(700-S.tga)*0.5;S.refill=Math.max(0,(700-S.tga)*0.5);
    S.tga+=c.rev-S.spend+need;S.debt+=need/1000;S.res=clamp(S.res-S.refill/40+ (S.refill<20?2:0),70,100);
    if(S.tga>0)S.xdate=false;if(S.raised&&S.missed>0)S.missed=Math.max(0,S.missed-400);
  }else{
    S.refill=0;
    const shortfall=Math.max(0,S.spend-c.rev-S.tga);let use=Math.min(S.room,Math.max(0,c.def));
    S.room-=use;S.tga+=c.rev-S.spend+use;S.debt=Math.min(c.ceiling,S.debt+use/1000);
    if(S.tga<0){S.xdate=true;S.missed+=-S.tga;S.tga=0}
  }
  if(c.bound&&S.debt<c.ceiling)S.debt=c.ceiling;
  S.bill+=(core(S).billT-S.bill)/2;S.stk+=(core(S).stkT-S.stk)/3;
  if(c.bound&&S.tga<350)S.lowSeen=true;
 },
 check(S){if(S.lowSeen)S.tasks[0]=1;if(S.usedExtra&&S.ceil)S.tasks[1]=1;if(S.ceil&&S.raised&&S.tga>500)S.tasks[2]=1},
 actions:{ceil:S=>{S.ceil=!S.ceil;if(S.ceil){S.raised=false;S.debt=31.4}}},
 breaks:[{act:'ceil',label:'Đụng trần nợ'}],
 fuses:[{act:'extra',label:'Biện pháp phi thường (thêm 350 tỷ)'},{act:'raised',label:'Quốc hội nâng trần nợ'}],
 flIntro:'Trần nợ là con số Quốc hội đặt ra cho tổng nợ. Đụng trần, Kho bạc vẫn phải chi tiêu như luật đã duyệt, nhưng không được vay thêm: chỉ còn tiêu dần số dư trong tài khoản TGA.',
 overview:`<p>Nước Mỹ chi nhiều hơn thu, nên Kho bạc vay phần chênh lệch mỗi tháng. Trần nợ không cắt chi tiêu: nó chỉ cấm vay thêm. Khi đụng trần, Kho bạc dùng tiền còn trong <b>TGA</b> và các "biện pháp phi thường" (tạm ngưng đóng góp vào vài quỹ của chính phủ) để cầm cự.</p>
  <p>Ngày TGA cạn gọi là <b>ngày X</b>: Kho bạc phải trễ một số khoản chi. Chưa lần nào Mỹ để đến ngày X; năm 2011 và 2023 chỉ còn vài ngày. Riêng nỗi lo cũng đủ làm lãi tín phiếu sắp đáo hạn vọt lên. Năm 2011, S&P hạ xếp hạng tín nhiệm của Mỹ.</p>`,
 tasks:['Bấm "Đụng trần nợ". Xem bồn TGA cạnh Kho bạc cạn dần xuống dưới 350 tỷ.','Dùng biện pháp phi thường để lùi ngày X.','Nâng trần nợ và để TGA đầy lại trên 500 tỷ. Xem đống xu dự trữ ở ngân hàng vơi đi khi Kho bạc vay bù.'],
 story(S,c){
  if(S.xdate)return `<b>Ngày X.</b> TGA đã cạn. Đã có ${nf(S.missed,0)} tỷ chi trả bị trễ. Lãi tín phiếu ${pct(S.bill)}, cổ phiếu giảm. Chỉ Quốc hội nâng trần mới gỡ được.`;
  if(c.bound)return `<b>Đụng trần nợ.</b> Không được vay thêm. TGA còn ${nf(S.tga,0)} tỷ${S.room>0?`, cộng ${nf(S.room,0)} tỷ từ biện pháp phi thường`:''}. ${c.days!=null?`Với chi ${nf(S.spend,0)} tỷ/tháng, còn khoảng ${nf(c.days,0)} ngày.`:'Thu đang đủ bù chi.'}`;
  if(S.raised&&S.refill>30)return `<b>Đã nâng trần.</b> Kho bạc bán ồ ạt tín phiếu để làm đầy TGA, hút tiền khỏi ngân hàng: dự trữ giảm còn ${nf(S.res,0)}.`;
  return `<b>Bình thường.</b> Thu ${nf(c.rev,0)} tỷ, chi ${nf(S.spend,0)} tỷ mỗi tháng. Phần thiếu ${nf(Math.max(0,c.def),0)} tỷ được vay bằng tín phiếu. Nợ ${nf(S.debt,1)} nghìn tỷ, trần ${nf(c.ceiling,1)}.`;
 },
 labels:(S,c)=>({cap:'Trần '+nf(c.ceiling,1)+' nghìn tỷ',tre:'TGA '+nf(S.tga,0)+' tỷ',bank:'Dự trữ '+nf(S.res,0),hh:S.xdate?'Bị trễ '+nf(S.missed,0)+' tỷ':'Được trả đủ',bond:'Lãi '+pct(S.bill),stk:'Chỉ số '+nf(S.stk,0)}),
 bad:(S,c)=>({cap:c.bound,tre:c.bound&&S.tga<300,hh:S.xdate,bond:S.bill>6}),
 vis:(S,c)=>({cap:{ceil:c.ceiling/34,debt:S.debt/34},tre:{fill:S.tga/900,fillBad:c.bound&&S.tga<300,chest:S.tga/900},bank:{pile:(S.res-60)/40},stk:{bars:S.stk/100},bond:{stack:1-(S.bill-5)/6},hh:{piggy:S.xdate?0.1:0.5}}),
 chartRange:[0,10],
 series:[{lab:'TGA trăm tỷ',col:'#2a8c82',fn:S=>S.tga/100},{lab:'Lãi tín phiếu',col:'#c8371e',fn:S=>S.bill},{lab:'Trễ trăm tỷ',col:'#1e2235',fn:S=>S.missed/100}],
 tickers:(S,c)=>[['TGA',S.tga],['Lãi TP',S.bill,2],['Cổ phiếu',S.stk],['Nợ',S.debt,1]],
 blocks(S,c){return {
  cap:brow('Trần nợ',c.ceiling,nf(c.ceiling,1),'r',36)+brow('Nợ hiện tại',S.debt,nf(S.debt,1),c.bound?'r':'k',36)+'<p class="note">Nghìn tỷ USD. Thanh đỏ trên sa bàn là trần, cột xanh là nợ.</p>',
  tre:brow('TGA',S.tga,nf(S.tga,0),'t',900)+brow('Biện pháp phi thường',S.room,nf(S.room,0),'g',400)+brow('Thu tháng này',c.rev,nf(c.rev,0),'t',800)+brow('Chi tháng này',S.spend,nf(S.spend,0),'r',800),
  hh:brow('Chi trả bị trễ',S.missed,nf(S.missed,0)+' tỷ','r',2000),
  bond:brow('Lãi tín phiếu 1 tháng',S.bill,pct(S.bill),'r',10),
  bank:brow('Dự trữ (gốc 100)',S.res,nf(S.res,0),'',100),
  stk:brow('Chỉ số',S.stk,nf(S.stk,0),'t',110)}},
 maths(S,c){const d=Math.max(1,S.spend-REV*0.95);return `
  <h3>Còn bao lâu đến ngày X</h3><div class="eq">số ngày ≈ (TGA + biện pháp phi thường) / thiếu hụt mỗi tháng × 30 = (${nf(S.tga,0)} + ${nf(S.room,0)}) / ${nf(d,0)} × 30 = <b>${nf((S.tga+S.room)/d*30,0)} ngày</b></div>
  ${plot(x=>(700+350)/Math.max(1,x-REV*0.95)*30,460,700,S.spend,x=>nf(x,0),v=>nf(v,0),'Số ngày cầm cự theo chi tiêu mỗi tháng')}
  <p>Tháng 4 thu thuế nhiều, nên ngày X có thể lùi lại vài tuần. Đó là lý do Kho bạc thường công bố ngày X sau mùa thuế.</p>
  <h3>Tiền làm đầy lại TGA đến từ đâu</h3><div class="eq">dự trữ ngân hàng giảm ≈ lượng TGA tăng thêm</div>
  <p>Sau khi nâng trần, Kho bạc bán tín phiếu; người mua trả bằng tiền trong ngân hàng. Năm 2023, TGA tăng từ khoảng 50 tỷ lên hơn 500 tỷ trong vài tháng.</p>`}
});
}
