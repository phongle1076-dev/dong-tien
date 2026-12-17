{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const RS=0.75;let USTAR=4.2;
function core(S){USTAR=S.ust;
  const forced=S.press&&!S.indep;
  const cred=clamp(1-(forced?0.45:0)-Math.max(0,S.pe-2.5)*0.15+(S.indep?0.08:0),0.05,1);
  const neutral=RS+S.pe,gap=S.r-neutral;
  const tp=0.4+1.6*(1-cred)+0.3*Math.max(0,S.pe-2.5);
  const yT=0.5*S.r+0.5*neutral+tp;
  const taylor=RS+S.pi+0.5*(S.pi-2)+0.5*(USTAR-S.u);
  return {forced,cred,neutral,gap,tp,yT,taylor,mort:S.y+1.8,tarC:S.tsh*S.tsz};
}
const MON=['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
Engine.run({
 id:'8.3',
 title:'Tổng thống muốn lãi thấp, Fed nghe ai?',
 monthLabel:S=>{const i=11+S.m;return `${MON[i%12]}/${2026+Math.floor(i/12)}`},
 nodes:{
  wh:{x:-13,z:-10,h:7.6,name:'Nhà Trắng',kind:'capitol',s:[140,70]},
  fed:{x:0,z:-10,h:6,name:'Fed',kind:'fed',gauge:[5.6,1.2],gaugeColor:0x2a8c82,s:[480,70]},
  bond:{x:13,z:-10,h:3.4,name:'Trái phiếu 10 năm',short:'Trái phiếu',kind:'bonds',s:[820,70]},
  bank:{x:0,z:1,h:5.2,name:'Ngân hàng cho vay mua nhà',short:'Ngân hàng',kind:'bank',s:[480,300]},
  hh:{x:-12,z:10,h:5,name:'Hộ gia đình',kind:'house',s:[150,520]},
  firm:{x:12,z:10,h:6,name:'Doanh nghiệp',kind:'factory',s:[810,520]}
 },
 edges:[
  {id:'wf',a:'wh',b:'fed',m2:[310,40],m3:[-6.5,-13],l:'Ép hạ lãi',red:1,t:'Nhà Trắng → Fed: sức ép',d:'Tổng thống công khai đòi hạ lãi, chỉ trích chủ tịch Fed, tìm cách thay thống đốc. Fed có nghe hay không là chuyện niềm tin.'},
  {id:'fb',a:'fed',b:'bank',m2:[440,190],m3:[-2,-4.5],l:'Lãi ngắn hạn',t:'Fed → Ngân hàng: lãi qua đêm',d:'Fed chỉ trực tiếp quyết lãi ngắn hạn. Thẻ tín dụng, vay ô tô đi theo lãi này khá sát.'},
  {id:'fy',a:'fed',b:'bond',m2:[650,40],m3:[6.5,-13],l:'Kỳ vọng lãi',t:'Fed → Trái phiếu: kỳ vọng lãi tương lai',d:'Lợi suất 10 năm phản ánh lãi ngắn hạn người ta dự đoán trong 10 năm, cộng phần bù rủi ro.'},
  {id:'yb',a:'bond',b:'bank',m2:[650,190],m3:[6,-4.5],l:'Định giá vay nhà',t:'Trái phiếu → Ngân hàng: lãi vay mua nhà',d:'Lãi vay mua nhà 30 năm ở Mỹ đi theo lợi suất 10 năm, không theo lãi Fed. Đây là chỗ mà ép Fed có thể phản tác dụng.'},
  {id:'bh',a:'bank',b:'hh',m2:[300,420],m3:[-7,6],l:'Vay mua nhà',t:'Ngân hàng → Hộ gia đình: vay mua nhà',d:'Lãi vay nhà thấp thì người dân vay nhiều, giá nhà và chi tiêu tăng.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,470],m3:[0,7.5],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Chi tiêu vượt khả năng cung ứng thì giá tăng.'},
  {id:'fh',a:'firm',b:'hh',m2:[480,580],m3:[0,14],l:'Lương',t:'Doanh nghiệp → Hộ gia đình: lương, việc làm',d:'Bán chạy thì tuyển thêm. Lạm phát kỳ vọng cao thì công nhân đòi tăng lương theo.'}
 ],
 main:{k:'tr',label:'Lãi suất Fed muốn đặt',min:0,max:8,step:0.25,presets:[1.75,3.5,4.25,5.5],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.r,2),set:(S,v)=>{S.tr=v;S.r=core(S).forced?Math.min(v,S.prs):v},note:(S,c)=>c.forced&&S.tr>S.prs?'bị ép giữ ở '+pct(S.prs,2):c.gap>0.75?'đang hãm':c.gap<-0.75?'đang đạp ga':'gần trung tính'},
 fresh:()=>({ust:4.2,tsz:1.4,prs:2.5,tr:4.25,r:4.25,pi:3.7,pe:3.0,u:4.0,y:4.6,y0:4.6,tsh:0,press:false,indep:false,look:false,tarf:false,backfire:false,anch:0,good:0}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {wf:S.press?(c.forced?0.95:0.55):0,fb:k(S.r/8+0.1),fy:k(0.3+c.cred/2),yb:k(S.y/8),bh:k(1.1-c.mort/10),hf:k(0.55-c.gap/10),fh:k(0.85*(1-(S.u-3.5)/8))}},
 step(S){
  let c=core(S);
  S.r=c.forced?Math.min(S.tr,S.prs):S.tr;
  if(S.tsh>0)S.tsh=Math.max(0,S.tsh-1/14);
  const piT=S.pe+0.4*(USTAR-S.u)+c.tarC;
  S.pi+=(piT-S.pi)*0.3;
  const k=0.02+0.16*(1-c.cred);
  const seen=S.pi-(S.look&&c.cred>0.6?c.tarC:0);
  S.pe+=(seen-S.pe)*k+(c.cred>0.7?(2.2-S.pe)*0.02*c.cred:0);
  c=core(S);
  S.u+=(USTAR+0.4*clamp(c.gap,-4,8)-S.u)/8;S.u=clamp(S.u,3.2,12);
  S.y+=(c.yT-S.y)/3;
  if(c.forced&&S.r<=2.75&&S.y>S.y0+0.2)S.backfire=true;
  S.anch=S.tarf&&S.tsh>0.2&&S.pe<3.2?S.anch+1:S.anch;
  S.good=S.pi<2.8&&S.u<5?S.good+1:0;
 },
 check(S){if(S.backfire)S.tasks[0]=1;if(S.anch>=8)S.tasks[1]=1;if(S.good>=3)S.tasks[2]=1},
 actions:{press:S=>{S.press=!S.press;if(S.press)S.indep=false;S.r=core(S).forced?Math.min(S.tr,S.prs):S.tr},
  indep:S=>{S.indep=!S.indep;if(S.indep)S.r=S.tr},
  tarf:S=>{S.tarf=true;S.tsh=1;S.play=true}},
 sliders:[{k:'prs',label:'Mức lãi Nhà Trắng đòi',min:0,max:4,step:0.25,fmt:v=>pct(v,2)},{k:'tsz',label:'Cú sốc thuế quan đẩy lạm phát thêm',min:0,max:3,step:0.1,fmt:v=>nf(v,1)+' điểm'},{k:'ust',label:'Thất nghiệp tự nhiên',min:3.5,max:5.5,step:0.1,fmt:v=>pct(v,1)}],
 breaks:[{act:'press',label:'Nhà Trắng ép Fed hạ lãi, Fed nghe theo'},{act:'tarf',label:'Đợt thuế quan mới đẩy giá hàng lên'}],
 fuses:[{act:'indep',label:'Fed giữ độc lập (Thượng viện, tòa án bảo vệ)'},{act:'look',label:'Fed nói rõ: thuế quan chỉ đẩy giá một lần'}],
 flIntro:'Fed chỉ quyết lãi ngắn hạn. Lãi vay mua nhà, vay doanh nghiệp dài hạn đi theo <b>lợi suất trái phiếu 10 năm</b>, do thị trường quyết. Bồn cạnh Fed là niềm tin của thị trường rằng Fed sẽ giữ lạm phát quanh 2%. Mỗi bước là một tháng, bắt đầu từ 12/2026.',
 overview:`<p>Ông Trump công khai muốn lãi suất thấp ở cả hai nhiệm kỳ. Năm 2018 ông chỉ trích Chủ tịch Jerome Powell, người do chính ông chọn, vì tăng lãi. Năm 2019 Fed hạ lãi ba lần. Ở nhiệm kỳ 2, ông gây sức ép mạnh hơn: chỉ trích Powell, tìm cách cho thống đốc Lisa Cook thôi việc (8/2025), rồi đưa Kevin Warsh lên làm Chủ tịch (tuyên thệ 22/5/2026).</p>
  <p>Nhưng ngày 9/12/2026, Fed dưới thời Warsh vẫn <b>tăng</b> lãi lên 4,00–4,25% vì lạm phát còn 3,7%. Sa bàn bắt đầu từ đó. Thử nghe theo Nhà Trắng và xem lãi vay mua nhà đi đâu.</p>`,
 tasks:['Bật sức ép và để Fed nghe theo (lãi về mức Nhà Trắng đòi, từ 2,75% trở xuống). Chờ đến khi lợi suất 10 năm cao hơn lúc đầu: hạ lãi mà vay mua nhà lại đắt hơn.','Tung đợt thuế quan mới nhưng giữ lạm phát kỳ vọng dưới 3,2% suốt 8 tháng có cú sốc.','Đưa lạm phát về dưới 2,8% với thất nghiệp dưới 5%, giữ 3 tháng liền.'],
 story(S,c){
  if(c.forced&&S.y>S.y0)return `<b>Phản tác dụng.</b> Lãi Fed bị ép về ${pct(S.r,2)}, nhưng thị trường mất niềm tin (${nf(c.cred*100,0)}%), đòi phần bù rủi ro cao hơn. Lợi suất 10 năm ${pct(S.y,2)}, lãi vay nhà khoảng ${pct(c.mort,1)}.`;
  if(c.forced)return `<b>Fed đang nghe theo.</b> Lãi ngắn hạn ${pct(S.r,2)}. Lạm phát kỳ vọng bắt đầu trôi: ${pct(S.pe,1)}. Phần bù rủi ro trên trái phiếu ${pct(c.tp,2)}.`;
  if(S.tsh>0.3)return `<b>Cú sốc thuế quan.</b> Giá hàng nhập tăng, lạm phát ${pct(S.pi,1)}. ${S.look?'Fed nói rõ đây là tăng giá một lần, kỳ vọng ít bị kéo theo.':'Câu hỏi là kỳ vọng ('+pct(S.pe,1)+') có bị kéo theo không.'}`;
  if(S.pi<2.8&&S.u<5)return `<b>Hạ cánh mềm.</b> Lạm phát ${pct(S.pi,1)}, thất nghiệp ${pct(S.u,1)}. Lợi suất 10 năm ${pct(S.y,2)}.`;
  return `<b>Lạm phát ${pct(S.pi,1)}, thất nghiệp ${pct(S.u,1)}.</b> Lãi ${pct(S.r,2)} so với trung tính ${pct(c.neutral,1)}. Quy tắc Taylor gợi ý ${pct(c.taylor,1)}.`;
 },
 labels:(S,c)=>({wh:S.press?'Đang ép':'Im lặng',fed:pct(S.r,2)+' · tin '+nf(c.cred*100,0)+'%',bond:'10 năm '+pct(S.y,2),bank:'Vay nhà '+pct(c.mort,1),hh:'Thất nghiệp '+pct(S.u,1),firm:'Lạm phát '+pct(S.pi,1)}),
 bad:(S,c)=>({fed:c.forced,bond:S.y>S.y0+0.3,firm:S.pi>4.5,hh:S.u>6}),
 vis:(S,c)=>({fed:{dial:S.r/8,fill:c.cred,fillBad:c.cred<0.6},wh:{ceil:0.95,debt:S.press?0.9:0.3},bank:{pile:clamp(1.3-c.mort/10,0.2,1.2)},bond:{pile:clamp(1.4-S.y/8,0.2,1.3)},firm:{smoke:clamp(0.6-c.gap/8,0.1,1)}}),
 chartRange:[0,8],
 series:[{lab:'Lãi Fed',col:'#1e2235',fn:S=>S.r},{lab:'Lợi suất 10 năm',col:'#3d6fb6',fn:S=>S.y},{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Kỳ vọng',col:'#e2a72e',fn:S=>S.pe},{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u}],
 tickers:(S,c)=>[['Lạm phát',S.pi,1],['Kỳ vọng',S.pe,1],['10 năm',S.y,2],['Niềm tin',c.cred*100,0]],
 blocks(S,c){return {
  wh:'<p>Tổng thống đề cử Chủ tịch và thống đốc Fed, Thượng viện phê chuẩn. Theo luật, thống đốc chỉ bị cho thôi việc "vì lý do chính đáng", không phải vì bất đồng về lãi suất.</p>'+brow('Sức ép',S.press?90:10,S.press?'Cao':'Thấp',S.press?'r':'t',100),
  fed:brow('Lãi đang đặt',S.r*12,pct(S.r,2),'k',100)+brow('Quy tắc Taylor gợi ý',clamp(c.taylor,0,8)*12,pct(c.taylor,1),'',100)+brow('Niềm tin',c.cred*100,nf(c.cred*100,0)+'%',c.cred<0.6?'r':'t',100)+'<p class="note">Lãi quyết bởi FOMC 12 người biểu quyết, không phải một mình Chủ tịch.</p>',
  bond:brow('Lợi suất 10 năm',S.y*12,pct(S.y,2),'k',100)+brow('Phần bù rủi ro',c.tp*30,pct(c.tp,2),'r',100)+'<p class="note">Lợi suất = trung bình lãi ngắn hạn dự đoán + phần bù rủi ro. Ép Fed hạ lãi có thể làm vế đầu giảm nhưng vế sau tăng.</p>',
  bank:brow('Lãi vay nhà 30 năm',c.mort*10,pct(c.mort,1),'g',100),
  hh:brow('Thất nghiệp',S.u*8,pct(S.u,1),'r',100)+brow('Kỳ vọng lạm phát',S.pe*15,pct(S.pe,1),'g',100),
  firm:brow('Lạm phát',Math.max(0,S.pi)*12,pct(S.pi,1),'r',100)+brow('Phần do thuế quan',c.tarC*30,pct(c.tarC,2),'g',100)}},
 maths(S,c){return `
  <h3>Lợi suất 10 năm gồm hai phần</h3>
  <div class="eq">y₁₀ ≈ ½·lãi hiện tại + ½·lãi trung tính + phần bù = ½·${nf(S.r,2)} + ½·${nf(c.neutral,2)} + ${nf(c.tp,2)} = <b>${pct(c.yT,2)}</b></div>
  <p>Phần bù = 0,4 + 1,6 × (1 − niềm tin) + 0,3 × (kỳ vọng vượt 2,5%). Khi Fed bị ép, niềm tin rơi, phần bù tăng nhanh hơn mức lãi ngắn hạn giảm.</p>
  ${plot(r=>0.5*r+0.5*c.neutral+c.tp,0,8,S.r,x=>pct(x,0),v=>pct(v,1),'Lợi suất 10 năm theo lãi Fed (niềm tin giữ nguyên)')}
  <h3>Quy tắc Taylor</h3><div class="eq">${nf(RS,2)} + ${nf(S.pi,2)} + 0,5·(${nf(S.pi,2)} − 2) + 0,5·(${nf(USTAR,1)} − ${nf(S.u,2)}) = <b>${pct(c.taylor,2)}</b></div>`}
});
}
