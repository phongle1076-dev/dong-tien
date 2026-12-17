{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const END=25,MON=['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'];
const SC={
 base:{name:'Cơ sở: giữ nguyên',t:7,taxx:0,press:false,fix:false,retal:false},
 esc:{name:'Thuế quan leo thang',t:17,taxx:0,press:false,fix:false,retal:true},
 pre:{name:'Kích thích trước bầu cử 2028',t:7,taxx:1,press:true,fix:false,retal:false},
 calm:{name:'Hạ nhiệt: thỏa thuận và siết ngân sách',t:4,taxx:0,press:false,fix:true,retal:false}
};
const plT=t=>0.09*Math.max(0,t-2.3);
function start(S,k){const o=SC[k];for(const [kk,v] of [['oil',0],['ai',0],['prs',2.5],['spd',8]])if(S[kk]==null)S[kk]=v;
  Object.assign(S,{m:0,hist:[],t:o.t,taxx:o.taxx,press:o.press,fix:o.fix,retal:o.retal,rec:false,bond:false,indep:false,
   r:4.125,piU:3.45,pi:3.7,pe:3.0,u:4.0,y:4.6,ay:3.3,debt:100,pl:plT(7)-0.15,tarInf:0.25,end:false,play:true,sk:k,
   base:false,esc:false,pre:false,calm:false,r0:4.125,y0:4.6});S[k]=true}
function core(S){
  const forced=S.press&&!S.indep;
  const cred=clamp(1-(forced?0.45:0)-Math.max(0,S.pe-2.5)*0.15+(S.indep?0.05:0)-(S.bond?0.2:0),0.05,1);
  const tay=0.5+S.piU+0.5*(S.piU-2)+0.5*(4.2-S.u);
  const tarRev=S.t/100*11*Math.max(0,1-0.012*S.t)*0.9;
  const int=S.ay*S.debt/100;
  const def=3.5+S.taxx-tarRev+int-(S.fix?1.5:0)+(S.rec?2:0)+0.5*Math.max(0,S.u-4.2);
  const tp=0.4+1.6*(1-cred)+0.3*Math.max(0,S.pe-2.5)+0.05*Math.max(0,def-5)+(S.bond?1.2:0)-(S.fix?0.3:0)-(S.rec?0.5:0);
  const yT=0.5*S.r+0.5*(0.75+S.pe)+tp;
  const g=1.8+S.ai+S.pi-0.5*(S.u-4.2)-(S.rec?2:0);
  return {forced,cred,tay,tarRev,int,def,tp,yT,g,hh:S.pl*1350};
}
const L8={
 id:'8.5',
 title:'Kịch bản đến hết nhiệm kỳ (1/2029)',
 monthLabel:S=>{const i=11+S.m;return `${MON[i%12]}/${2026+Math.floor(i/12)}`},
 nodes:{
  wh:{x:-13,z:-10,h:7.6,name:'Nhà Trắng',kind:'capitol',s:[140,70]},
  fed:{x:0,z:-10,h:6,name:'Fed',kind:'fed',gauge:[5.6,1.2],gaugeColor:0x2a8c82,s:[480,70]},
  tre:{x:13,z:-10,h:6.4,name:'Kho bạc',kind:'treasury',gauge:[-5.4,0.6],gaugeColor:0xc8371e,s:[820,70]},
  port:{x:-13,z:2,h:4.6,name:'Thương mại (thuế quan)',short:'Thuế quan',kind:'port',s:[140,300]},
  bond:{x:13,z:2,h:3.4,name:'Trái phiếu 10 năm',short:'Trái phiếu',kind:'bonds',s:[820,300]},
  hh:{x:-6,z:11,h:5,name:'Hộ gia đình',kind:'house',s:[300,520]},
  firm:{x:6,z:11,h:6,name:'Doanh nghiệp',kind:'factory',s:[660,520]}
 },
 edges:[
  {id:'wp',a:'wh',b:'port',m2:[140,185],m3:[-13,-4],l:'Đặt thuế quan',t:'Nhà Trắng → Thương mại: thuế quan',d:'Sau phán quyết 2/2026, thuế quan dựa vào Mục 232, 301 và các luật khác. Mức thuế vẫn do Nhà Trắng quyết phần lớn.'},
  {id:'wf',a:'wh',b:'fed',m2:[310,40],m3:[-6.5,-13],l:'Sức ép',red:1,t:'Nhà Trắng → Fed: sức ép hạ lãi',d:'Trước bầu cử, chính quyền nào cũng muốn tiền rẻ. Câu hỏi là Fed có nghe không.'},
  {id:'pt',a:'port',b:'tre',m2:[480,185],m3:[0,-5],l:'Thu thuế quan',t:'Thương mại → Kho bạc: tiền thuế quan',d:'Thuế quan thu về cho Kho bạc, khoảng 0,6% GDP ở mức hiện tại.'},
  {id:'ph',a:'port',b:'hh',m2:[200,420],m3:[-10,7],l:'Giá hàng nhập',t:'Thương mại → Hộ gia đình: giá cao hơn',d:'Phần lớn thuế quan đi vào giá bán lẻ sau vài tháng.'},
  {id:'fh',a:'fed',b:'hh',m2:[390,300],m3:[-3,0],l:'Lãi ngắn hạn',t:'Fed → Hộ gia đình: lãi vay',d:'Thẻ tín dụng, vay mua xe đi theo lãi Fed.'},
  {id:'tb',a:'tre',b:'bond',m2:[820,185],m3:[13,-4],l:'Phát hành nợ',t:'Kho bạc → Trái phiếu: vay bù thâm hụt',d:'Thâm hụt quanh 6% GDP nghĩa là Kho bạc phải bán thêm khoảng 2.000 tỷ USD trái phiếu mỗi năm.'},
  {id:'bf',a:'bond',b:'firm',m2:[760,420],m3:[10,7],l:'Lãi dài hạn',t:'Trái phiếu → Doanh nghiệp: chi phí vốn',d:'Doanh nghiệp vay dài hạn và người mua nhà trả lãi theo lợi suất 10 năm.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,560],m3:[0,13],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Chi tiêu của hộ gia đình là khoảng hai phần ba nền kinh tế Mỹ.'}
 ],
 main:{k:'t',label:'Thuế quan bình quân thực tế',min:0,max:25,step:0.5,presets:[2.3,7,12,17],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(S.t,1),set:(S,v)=>{S.t=v},note:S=>S.t<3?'về mức 2024':S.t<9?'quanh mức hiện nay':S.t<14?'cao hơn hiện nay':'leo thang'},
 sliders:[{k:'taxx',label:'Cắt thuế, tăng chi thêm (% GDP)',min:0,max:2,step:0.1,fmt:v=>nf(v,1)+'%'},{k:'oil',label:'Giá dầu thay đổi',min:-30,max:60,step:5,fmt:v=>(v>0?'+':'')+v+'%'},{k:'ai',label:'Năng suất tăng thêm nhờ AI (điểm %/năm)',min:0,max:1.5,step:0.1,fmt:v=>nf(v,1)},{k:'prs',label:'Mức lãi Fed bị ép về (khi nghe theo)',min:1,max:4,step:0.25,fmt:v=>pct(v,2)},{k:'spd',label:'Thời gian thuế quan vào giá bán lẻ',min:2,max:18,step:1,fmt:v=>v+' tháng'}],
 scen:[{act:'base',label:SC.base.name},{act:'esc',label:SC.esc.name},{act:'pre',label:SC.pre.name},{act:'calm',label:SC.calm.name}],
 scenTitle:'Chọn kịch bản (chạy lại từ 12/2026)',
 scenNote:'Đây là mô hình để học cách các lực kéo nhau, không phải dự báo. Vẫn có thể kéo thanh trượt hoặc bật nút trong lúc chạy.',
 cmp:{title:'So sánh 4 kịch bản đến 1/2029',note:'Mỗi đường là một kịch bản chạy từ 12/2026 với cùng các giả định bạn đang chỉnh (giá dầu, AI, mức lãi bị ép, tốc độ vào giá). Kéo thanh giả định để xem cả 4 đường thay đổi.',
  metrics:[['pi','Lạm phát','%',1],['u','Thất nghiệp','%',1],['r','Lãi Fed','%',2],['y','Lợi suất 10 năm','%',2],['def','Thâm hụt','% GDP',1],['debt','Nợ/GDP','% GDP',0]],
  run(S){const cols={base:'#1e2235',esc:'#c8371e',pre:'#e2a72e',calm:'#2a8c82'},x=[],runs=[];
   for(const k of Object.keys(SC)){const T={oil:S.oil,ai:S.ai,prs:S.prs,spd:S.spd};start(T,k);const rows=[];
    for(let m=0;m<=END;m++){if(m>0){T.m=m;L8.step(T)}const c=core(T);rows.push({pi:T.pi,u:T.u,r:T.r,y:T.y,def:c.def,debt:T.debt});if(runs.length===0)x.push(L8.monthLabel(T))}
    runs.push({name:SC[k].name,col:cols[k],rows,dash:k==='pre'})}
   return {x,runs}}},
 fresh:()=>{const S={};start(S,'base');S.play=true;S.done1=false;S.soft=false;S.backf=false;return S},
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {wp:k(S.t/20+0.1),wf:S.press?(c.forced?0.95:0.5):0,pt:k(c.tarRev/1.2),ph:k(S.t/20),fh:k(S.r/7),tb:k(c.def/9),bf:k(S.y/7),hf:k(0.65-(S.u-4)/8)}},
 step(S){
  if(S.end){S.m--;S.play=false;return}
  let c=core(S);
  const pl0=S.pl;S.pl+=(plT(S.t)-S.pl)/S.spd;S.tarInf=(S.pl-pl0)*12;
  S.r+=((c.forced?S.prs:clamp(c.tay,0,8))-S.r)*(c.forced?0.2:0.08);
  S.piU+=(S.pe+0.4*(4.2-S.u)+S.taxx*0.25-0.3*S.ai-S.piU)*0.15;
  S.pi=S.piU+S.tarInf+0.03*S.oil;
  S.pe+=(S.pi-S.pe)*(0.02+0.12*(1-c.cred))+(c.cred>0.7?(2.3-S.pe)*0.015:0);
  S.u+=(4.2+0.4*clamp(S.r-(0.75+S.pe),-4,8)+0.02*(S.t-2.3)*(S.retal?1.6:1)+(S.rec?2.5:0)-S.taxx*0.3-S.u)/10;
  S.u=clamp(S.u,3.2,12);
  c=core(S);
  S.y+=(c.yT-S.y)/3;S.ay+=(S.y-S.ay)/60;
  S.debt+=(c.def-c.g*S.debt/100)/12;
  if(S.m>=END){S.end=true;S.play=false;S.done1=true;
    if(S.pi<3&&S.u<5)S.soft=true;
    if(S.sk==='pre'&&S.y>S.y0&&S.r<S.r0)S.backf=true}
 },
 check(S){if(S.done1)S.tasks[0]=1;if(S.soft)S.tasks[1]=1;if(S.backf)S.tasks[2]=1},
 actions:{base:S=>start(S,'base'),esc:S=>start(S,'esc'),pre:S=>start(S,'pre'),calm:S=>start(S,'calm'),
  press:S=>{S.press=!S.press;if(S.press)S.indep=false},indep:S=>{S.indep=!S.indep}},
 breaks:[{act:'rec',label:'Suy thoái toàn cầu'},{act:'bond',label:'Thị trường trái phiếu nổi loạn'},{act:'press',label:'Fed nghe theo sức ép hạ lãi'}],
 fuses:[{act:'indep',label:'Fed giữ độc lập'},{act:'fix',label:'Kế hoạch giảm thâm hụt đáng tin'}],
 flIntro:'Sa bàn ghép ba bài trước: thuế quan đẩy giá, cắt thuế đẩy thâm hụt, sức ép lên Fed đẩy phần bù rủi ro. Bắt đầu từ số liệu thật tháng 12/2026 và chạy từng tháng đến khi nhiệm kỳ kết thúc ngày 20/1/2029. Chọn một kịch bản, hoặc tự kéo.',
 overview:`<p>Điểm xuất phát (12/2026): thuế quan thực tế khoảng 7%, lạm phát 3,7%, thất nghiệp quanh 4%, Fed vừa tăng lãi lên 4,00–4,25%, thâm hụt năm tài khóa 2026 là 6,2% GDP và nợ công chúng nắm giữ khoảng 100% GDP.</p>
  <p>Còn 25 tháng nữa là hết nhiệm kỳ. Những mốc đã biết: các vụ kiện về thuế Mục 301 đang ở Tòa Thương mại Quốc tế, miễn thuế tiền tip và làm thêm giờ hết hạn cuối 2028, bầu cử tổng thống tháng 11/2028. Bốn kịch bản bên dưới là bốn cách các lực đó có thể kéo nhau. Mô hình đơn giản hóa, dùng để hiểu cơ chế chứ không phải để đoán số.</p>`,
 tasks:['Chạy một kịch bản đến hết nhiệm kỳ (1/2029).','Kết thúc nhiệm kỳ với lạm phát dưới 3% và thất nghiệp dưới 5%.','Chạy hết kịch bản "Kích thích trước bầu cử 2028". Lãi Fed cuối kỳ thấp hơn đầu kỳ nhưng lợi suất 10 năm lại cao hơn.'],
 story(S,c){
  const tag=`<i>${SC[S.sk].name}</i>. `;
  if(S.end)return `<b>Hết nhiệm kỳ, 1/2029.</b> ${tag}Lạm phát ${pct(S.pi,1)}, thất nghiệp ${pct(S.u,1)}, lãi Fed ${pct(S.r,2)}, lợi suất 10 năm ${pct(S.y,2)}, nợ ${nf(S.debt,1)}% GDP. Thuế quan làm mỗi hộ tốn thêm khoảng ${nf(c.hh,0)} USD/năm so với 2024.`;
  if(S.bond)return `<b>Trái phiếu nổi loạn.</b> ${tag}Nhà đầu tư đòi phần bù ${pct(c.tp,2)}, lợi suất ${pct(S.y,2)}. Chi trả lãi ${pct(c.int,1)} GDP và còn tăng.`;
  if(c.forced)return `<b>Fed bị ép.</b> ${tag}Lãi ngắn hạn về ${pct(S.r,2)} nhưng kỳ vọng lạm phát trôi lên ${pct(S.pe,1)}, lợi suất 10 năm ${pct(S.y,2)}.`;
  if(S.rec)return `<b>Suy thoái.</b> ${tag}Thất nghiệp ${pct(S.u,1)}, Fed hạ lãi về ${pct(S.r,2)}, thâm hụt phình lên ${pct(c.def,1)} GDP.`;
  return `<b>${S.m===0?'Xuất phát':'Đang chạy'}.</b> ${tag}Lạm phát ${pct(S.pi,1)} (thuế quan góp ${pct(S.tarInf,2)}), thất nghiệp ${pct(S.u,1)}, lãi Fed ${pct(S.r,2)}, thâm hụt ${pct(c.def,1)} GDP.`;
 },
 labels:(S,c)=>({wh:S.press?'Đang ép Fed':'Thuế quan '+pct(S.t,1),fed:pct(S.r,2)+' · tin '+nf(c.cred*100,0)+'%',tre:'Thâm hụt '+pct(c.def,1),port:'Thu '+pct(c.tarRev,1)+' GDP',bond:'10 năm '+pct(S.y,2),hh:'Thất nghiệp '+pct(S.u,1),firm:'Lạm phát '+pct(S.pi,1)}),
 bad:(S,c)=>({fed:c.forced,tre:c.def>8,bond:S.y>5.5,firm:S.pi>4.5,hh:S.u>6}),
 vis:(S,c)=>({fed:{dial:S.r/8,fill:c.cred,fillBad:c.cred<0.6},tre:{fill:clamp((S.debt-60)/80,0,1),fillBad:S.debt>110},wh:{ceil:0.95,debt:S.press?0.9:0.3},bond:{pile:clamp(1.4-S.y/8,0.2,1.3)},port:{pile:clamp(1-S.t/30,0.2,1)},firm:{smoke:clamp(0.9-(S.u-4)/6,0.1,1)}}),
 chartRange:[0,8],
 series:[{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u},{lab:'Lãi Fed',col:'#1e2235',fn:S=>S.r},{lab:'Lợi suất 10 năm',col:'#3d6fb6',fn:S=>S.y},{lab:'Thâm hụt % GDP',col:'#e2a72e',fn:S=>core(S).def}],
 tickers:(S,c)=>[['Lạm phát',S.pi,1],['Thất nghiệp',S.u,1],['10 năm',S.y,2],['Nợ/GDP',S.debt,0]],
 blocks(S,c){return {
  wh:'<p>Ba đòn bẩy chính của Nhà Trắng: thuế quan (đặt gần như một mình), luật thuế (cần Quốc hội), và lời nói gây sức ép lên Fed.</p>'+brow('Thuế quan',S.t*4,pct(S.t,1),'k',100)+brow('Cắt thuế, chi thêm',S.taxx*40,pct(S.taxx,1)+' GDP','r',100),
  fed:brow('Lãi Fed',S.r*12,pct(S.r,2),'k',100)+brow('Quy tắc Taylor (bỏ qua thuế quan)',clamp(c.tay,0,8)*12,pct(c.tay,2),'',100)+brow('Niềm tin',c.cred*100,nf(c.cred*100,0)+'%',c.cred<0.6?'r':'t',100)+'<p class="note">Dự báo của Fed tháng 12/2026 hàm ý còn ít nhất một lần tăng lãi trong 2027.</p>',
  tre:brow('Thâm hụt',c.def*10,pct(c.def,1)+' GDP','r',100)+brow('Trả lãi',c.int*15,pct(c.int,1)+' GDP','g',100)+brow('Nợ/GDP',S.debt*0.7,nf(S.debt,1)+'%','r',100),
  port:brow('Thu thuế quan',c.tarRev*60,pct(c.tarRev,2)+' GDP','t',100)+brow('Chi phí mỗi hộ',c.hh/40,nf(c.hh,0)+' USD','r',100),
  bond:brow('Lợi suất 10 năm',S.y*12,pct(S.y,2),'k',100)+brow('Phần bù rủi ro',c.tp*30,pct(c.tp,2),'r',100),
  hh:brow('Thất nghiệp',S.u*8,pct(S.u,1),'r',100)+brow('Kỳ vọng lạm phát',S.pe*15,pct(S.pe,1),'g',100),
  firm:brow('Lạm phát',Math.max(0,S.pi)*12,pct(S.pi,1),'r',100)+brow('Trong đó do thuế quan',Math.max(0,S.tarInf)*30,pct(S.tarInf,2),'g',100)}},
 maths(S,c){return `
  <h3>Bốn phương trình của sa bàn</h3>
  <div class="eq">Lạm phát = nền (kỳ vọng + độ nóng việc làm + kích cầu) + phần thuế quan đang truyền vào giá = ${nf(S.piU,2)} + ${nf(S.tarInf,2)} = <b>${pct(S.pi,2)}</b></div>
  <div class="eq">Fed (nếu độc lập) tiến dần về quy tắc Taylor, nhìn qua phần thuế quan: <b>${pct(c.tay,2)}</b></div>
  <div class="eq">Lợi suất 10 năm = ½·lãi Fed + ½·lãi trung tính + phần bù ${nf(c.tp,2)} = <b>${pct(c.yT,2)}</b></div>
  <div class="eq">Nợ/GDP thay đổi mỗi năm ≈ thâm hụt − tăng trưởng danh nghĩa × nợ = ${nf(c.def,2)} − ${nf(c.g,2)} × ${nf(S.debt/100,2)} = <b>${pct(c.def-c.g*S.debt/100,2)}</b></div>
  <p>Mọi hệ số được chọn để khớp điểm xuất phát 12/2026 và các nghiên cứu phổ biến về độ nhạy (thuế quan vào giá, kỳ vọng vào lợi suất). Chúng đơn giản hơn nhiều so với mô hình của CBO hay Fed.</p>`}
};
Engine.run(L8);
}
