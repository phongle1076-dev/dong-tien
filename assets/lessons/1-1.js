{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const forced=S.print&&!S.indep;
  const m=S.mg+(forced?35:0);                       // tăng cung tiền thực tế (%/năm)
  const vel=S.vg;                                    // tốc độ quay vòng tiền tăng (%/năm)
  const piT=m+vel-S.y;                               // MV = PY ⇒ π ≈ m + v − y
  return {forced,m,piT,real:S.dep-S.pi};
}
Engine.run({
 id:'1.1',
 title:'Tờ 100 nghìn trong ví thực ra là gì?',
 nodes:{
  sbv:{x:0,z:-10,h:6,name:'Ngân hàng Nhà nước',short:'NH Nhà nước',kind:'fed',gauge:[5.6,1.2],gaugeColor:0x2a8c82,s:[480,70]},
  gov:{x:-13,z:-10,h:6.4,name:'Chính phủ',kind:'treasury',s:[140,70]},
  bank:{x:13,z:-10,h:5.2,name:'Ngân hàng thương mại',short:'Ngân hàng',kind:'bank',s:[820,70]},
  hh:{x:-12,z:9,h:5,name:'Người dân',kind:'house',s:[150,510]},
  firm:{x:0,z:3,h:6,name:'Người bán hàng',kind:'factory',s:[480,320]},
  gold:{x:12,z:9,h:3.6,name:'Vàng và đô la',kind:'gold',s:[810,510]}
 },
 edges:[
  {id:'sb',a:'sbv',b:'bank',m2:[650,40],m3:[6.5,-13],l:'Phát hành tiền',t:'NH Nhà nước → Ngân hàng: tiền mặt, dự trữ',d:'Tờ tiền là khoản nợ của Ngân hàng Nhà nước. Nó không đổi ra được vàng, chỉ có giá trị vì ai cũng nhận nó.'},
  {id:'gs',a:'gov',b:'sbv',m2:[310,40],m3:[-6.5,-13],l:'In tiền bù chi',red:1,t:'Chính phủ → NH Nhà nước: vay để chi',d:'Khi chính phủ thiếu tiền và bắt ngân hàng trung ương in ra để chi, lượng tiền tăng nhanh hơn hàng hóa. Việt Nam giữa thập niên 1980 đã trải qua điều này.'},
  {id:'bh',a:'bank',b:'hh',m2:[480,200],m3:[0,-3],l:'Rút tiền, vay',t:'Ngân hàng → Người dân: tiền vào ví',d:'Tiền đến tay người dân qua lương, rút tiền gửi và vay.'},
  {id:'hf',a:'hh',b:'firm',m2:[300,420],m3:[-6,6],l:'Mua hàng',t:'Người dân → Người bán: chi tiêu',d:'Mỗi lần tờ tiền đổi chủ là một lần nó làm việc. Tiền quay càng nhanh, cùng lượng tiền mua được càng nhiều hàng, hoặc đẩy giá càng nhanh.'},
  {id:'fh',a:'firm',b:'hh',m2:[300,300],m3:[-6,0],l:'Lương, hàng hóa',t:'Người bán → Người dân: lương và hàng',d:'Thứ thật sự nuôi sống nền kinh tế là hàng hóa và dịch vụ. Tiền chỉ là phiếu để đổi.'},
  {id:'hg',a:'hh',b:'gold',m2:[480,560],m3:[0,13],l:'Chạy sang vàng, USD',red:1,t:'Người dân → Vàng, đô la: mất niềm tin',d:'Khi giá tăng quá nhanh, người dân đổi tiền đồng sang vàng hoặc đô la để giữ giá trị. Tiền đồng quay vòng nhanh hơn, giá càng tăng.'}
 ],
 main:{k:'mg',label:'Lượng tiền tăng thêm mỗi năm',min:0,max:60,step:1,presets:[3,8,14,30],fmt:v=>v+'%',
  show:S=>pct(core(S).m,0),set:(S,v)=>{S.mg=v},note:(S,c)=>c.forced?'đang in tiền bù chi':S.mg<=S.y+3?'theo kịp hàng hóa':S.mg<20?'nhanh hơn hàng hóa':'rất nhanh'},
 sliders:[{k:'y',label:'Hàng hóa tăng thêm mỗi năm (tăng trưởng thực)',min:0,max:10,step:0.5,fmt:v=>nf(v,1)+'%'},{k:'dep',label:'Lãi tiền gửi tiết kiệm',min:0,max:80,step:1,fmt:v=>v+'%'}],
 fresh:()=>({mg:8,y:6,dep:5,pi:3,pe:3,vg:0,trust:0.9,price:100,print:false,indep:false,anch:false,calm:0,hyper:false,lowT:false,rec:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {sb:k(c.m/40+0.15),gs:c.forced?0.9:0,bh:k(0.4+c.m/80),hf:k(0.45+S.vg/30+S.pi/200),fh:k(0.6-S.pi/300),hg:S.trust<0.7?k(1-S.trust):0}},
 step(S){
  let c=core(S);
  S.pi+=(c.piT-S.pi)*0.25;
  const realDep=S.dep-S.pi;
  // niềm tin giảm khi giá tăng nhanh và lãi gửi tiết kiệm thua lạm phát
  const good=S.anch&&realDep>-3&&!core(S).forced;
  S.trust+=(-(Math.max(0,S.pi-10)/220)*(good?0.25:1)-(realDep<0?Math.min(0.02,-realDep/600):0)+(S.pi<6?0.012:0)+(S.indep?0.01:0)+(good?0.045:0));
  S.trust=clamp(S.trust,0.05,1);
  S.vg+=((1-S.trust)*40-S.vg)*0.2;                 // mất niềm tin thì tiền quay nhanh hơn
  S.price*=1+S.pi/1200;
  S.calm=S.pi>=2&&S.pi<=5?S.calm+1:0;
  if(S.pi>50)S.hyper=true;
  if(S.trust<0.5)S.lowT=true;
  if(S.lowT&&S.trust>0.8)S.rec=true;
 },
 check(S){if(S.calm>=6)S.tasks[0]=1;if(S.hyper)S.tasks[1]=1;if(S.rec)S.tasks[2]=1},
 actions:{rumor:S=>{S.trust=Math.max(0.05,S.trust-0.3);S.play=true},print:S=>{S.print=!S.print;if(S.print)S.indep=false;S.play=true},indep:S=>{S.indep=!S.indep;if(S.indep)S.print=false},
  anch:S=>{S.anch=!S.anch;if(S.anch&&S.dep<S.pi+2)S.dep=Math.min(80,Math.ceil(S.pi+3))}},
 breaks:[{act:'print',label:'In tiền để chính phủ chi tiêu'},{act:'rumor',label:'Tin đồn đổi tiền, mất niềm tin'}],
 fuses:[{act:'indep',label:'Cấm in tiền bù ngân sách'},{act:'anch',label:'Lãi tiết kiệm cao hơn lạm phát (kiểu 1989)'}],
 flIntro:'Tờ tiền không có giá trị tự thân. Nó là một lời hứa của Ngân hàng Nhà nước, và mọi người nhận nó vì tin người khác cũng nhận. Bồn cạnh Ngân hàng Nhà nước là <b>niềm tin</b> vào tiền đồng. Mỗi bước là một tháng.',
 overview:`<p>Tờ 100.000 đồng in tốn vài nghìn đồng, nhưng mua được một bát phở và hơn thế. Giá trị của nó đến từ ba thứ: luật quy định nó là phương tiện thanh toán, Ngân hàng Nhà nước kiểm soát lượng tiền, và niềm tin của mọi người rằng người bán sẽ nhận nó.</p>
  <p>Nếu tiền in ra nhanh hơn hàng hóa làm ra, mỗi tờ mua được ít hơn. Nếu người dân mất niềm tin, họ tiêu tiền thật nhanh hoặc đổi sang vàng, đô la, và giá còn tăng nhanh hơn nữa.</p>`,
 tasks:['Giữ lạm phát trong khoảng 2–5% suốt 6 tháng liền.','Bật in tiền bù chi tiêu và đẩy lạm phát vượt 50%/năm.','Sau khi niềm tin rơi dưới 50%, kéo nó trở lại trên 80%.'],
 story(S,c){
  if(S.pi>50)return `<b>Mất kiểm soát.</b> Giá tăng ${pct(S.pi,0)} mỗi năm. Tờ tiền mất giá từng tuần, người dân tiêu ngay khi nhận lương hoặc đổi sang vàng, đô la. Niềm tin còn ${nf(S.trust*100,0)}%.`;
  if(c.forced)return `<b>In tiền bù chi.</b> Lượng tiền tăng ${pct(c.m,0)}/năm trong khi hàng hóa chỉ tăng ${pct(S.y,1)}. Phần chênh sẽ thành giá cao hơn.`;
  if(S.trust<0.7)return `<b>Niềm tin lung lay.</b> Lãi tiết kiệm ${pct(S.dep,0)} so với lạm phát ${pct(S.pi,1)}: giữ tiền đồng là lỗ. Tiền quay nhanh hơn ${nf(S.vg,0)}%/năm.`;
  if(S.pi>=2&&S.pi<=5)return `<b>Tiền giữ giá.</b> Lạm phát ${pct(S.pi,1)}. Tờ 100.000 đồng sau một năm vẫn mua được khoảng ${nf(100/(1+S.pi/100),0)} nghìn đồng hàng hóa theo giá hôm nay.`;
  return `<b>Lạm phát ${pct(S.pi,1)}.</b> Tiền tăng ${pct(c.m,0)}, hàng hóa tăng ${pct(S.y,1)}. Niềm tin ${nf(S.trust*100,0)}%.`;
 },
 labels:(S,c)=>({sbv:'Tiền +'+pct(c.m,0)+' · tin '+nf(S.trust*100,0)+'%',gov:c.forced?'Đang vay để chi':'Tự thu đủ',bank:'Lãi gửi '+pct(S.dep,0),hh:'100k còn '+nf(100000/S.price*100/1000,0)+'k',firm:'Lạm phát '+pct(S.pi,0),gold:S.trust<0.7?'Đang được gom':'Yên ắng'}),
 bad:(S,c)=>({sbv:c.forced,firm:S.pi>20,gold:S.trust<0.6}),
 vis:(S,c)=>({sbv:{dial:clamp(c.m/60,0,1),fill:S.trust,fillBad:S.trust<0.5},bank:{pile:clamp(c.m/30,0.1,1.3)},hh:{piggy:clamp(S.trust*0.6,0.05,0.6)},firm:{smoke:clamp(0.3+S.pi/60,0.1,1)},gold:{gold:clamp(1.1-S.trust,0.1,1)},gov:{chest:c.forced?1:0.4}}),
 chartRange:[0,80],
 series:[{lab:'Lạm phát %',col:'#c8371e',fn:S=>S.pi},{lab:'Tăng tiền %',col:'#1e2235',fn:S=>core(S).m},{lab:'Niềm tin %',col:'#2a8c82',fn:S=>S.trust*80},{lab:'Lãi gửi %',col:'#e2a72e',fn:S=>S.dep}],
 tickers:(S,c)=>[['Lạm phát',S.pi,1],['Tăng tiền',c.m,0],['Niềm tin',S.trust*100,0],['Giá cả',S.price,0]],
 blocks(S,c){return {
  sbv:'<p>Ngân hàng Nhà nước Việt Nam là nơi duy nhất được phát hành tiền. Tờ tiền ghi nợ trên bảng cân đối của NHNN, không đổi được ra vàng từ khi thế giới bỏ chế độ bản vị vàng.</p>'+brow('Niềm tin',S.trust*100,nf(S.trust*100,0)+'%',S.trust<0.5?'r':'t',100),
  gov:'<p>Chính phủ chi tiêu bằng thuế và vay. Khi bắt ngân hàng trung ương in tiền để chi, đó là cách nhanh nhất làm mất giá đồng tiền.</p>',
  bank:brow('Lãi tiền gửi',S.dep,pct(S.dep,0),'g',40)+brow('Lãi thực',c.real+20,pct(c.real,1),c.real<0?'r':'t',40),
  hh:brow('Sức mua của 100k',100000/S.price*100/1000,nf(100000/S.price*100/1000,0)+'k','t',100),
  firm:brow('Lạm phát',Math.min(S.pi,100),pct(S.pi,1),'r',100)+brow('Chỉ số giá',Math.min(S.price,300)/3,nf(S.price,0),'g',100),
  gold:brow('Tiền quay nhanh thêm',S.vg,nf(S.vg,0)+'%/năm','r',40)}},
 maths(S,c){return `
  <h3>Phương trình trao đổi</h3><p>Tiền × số vòng quay = Giá × lượng hàng (M·V = P·Y). Viết theo tốc độ tăng mỗi năm:</p>
  <div class="eq">π ≈ tăng tiền + tăng vòng quay − tăng hàng hóa = ${nf(c.m,1)} + ${nf(S.vg,1)} − ${nf(S.y,1)} = <b>${pct(c.piT,1)}</b></div>
  <p>Lạm phát trên sa bàn đuổi dần theo con số này.</p>
  ${plot(m=>m+S.vg-S.y,0,60,c.m,x=>pct(x,0),v=>pct(v,0),'Lạm phát dài hạn theo tốc độ tăng tiền')}
  <h3>Lãi thực</h3><div class="eq">${pct(S.dep,0)} − ${pct(S.pi,1)} = <b>${pct(c.real,1)}</b></div><p>Lãi thực âm thì giữ tiền là lỗ, người dân tìm chỗ khác cất giữ.</p>`}
});
}
