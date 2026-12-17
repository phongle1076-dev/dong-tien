{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const RSTAR=0.5,USTAR=4.2;
Engine.run({
 id:'3.1',
 title:'Fed thực sự là ai?',
 nodes:{
  cap:{x:-13,z:-10,h:7.6,name:'Quốc hội',kind:'capitol',s:[130,70]},
  fed:{x:0,z:-10,h:6,name:'Fed',kind:'fed',gauge:[5.6,1.2],gaugeColor:0x2a8c82,s:[480,70]},
  tre:{x:13,z:-10,h:6.4,name:'Kho bạc',kind:'treasury',s:[830,70]},
  bank:{x:0,z:1,h:5.2,name:'Ngân hàng thương mại',short:'Ngân hàng',kind:'bank',s:[480,300]},
  hh:{x:-12,z:10,h:5,name:'Hộ gia đình',kind:'house',s:[150,520]},
  firm:{x:12,z:10,h:6,name:'Doanh nghiệp',kind:'factory',s:[810,520]}
 },
 edges:[
  {id:'cf',a:'cap',b:'fed',m2:[300,40],m3:[-6.5,-13],l:'Giao nhiệm vụ kép',t:'Quốc hội → Fed: nhiệm vụ kép',d:'Luật năm 1977 giao cho Fed hai mục tiêu: việc làm tối đa và giá cả ổn định. Fed tự chọn cách làm, Quốc hội chỉ giám sát.'},
  {id:'pr',a:'cap',b:'fed',m2:[300,120],m3:[-6.5,-6.5],l:'Ép giữ lãi thấp',red:1,t:'Chính trị → Fed: áp lực hạ lãi',d:'Chính trị gia luôn muốn tiền rẻ trước bầu cử. Fed thiếu độc lập thì lạm phát bị bỏ mặc.'},
  {id:'fb',a:'fed',b:'bank',m2:[440,190],m3:[-2,-4.5],l:'Lãi dự trữ',t:'Fed → Ngân hàng: lãi trên dự trữ',d:'Fed là ngân hàng của các ngân hàng. Lãi Fed trả trên dự trữ là sàn cho mọi lãi suất khác.'},
  {id:'ft',a:'fed',b:'tre',m2:[655,40],m3:[6.5,-13],l:'Nộp lợi nhuận',t:'Fed → Kho bạc: nộp lợi nhuận',d:'Fed có lãi từ trái phiếu đang giữ, trừ chi phí rồi nộp phần dư cho Kho bạc. Lãi suất cao thì phần này có thể về 0.'},
  {id:'tf',a:'tre',b:'fed',m2:[655,120],m3:[6.5,-6.5],l:'Tài khoản Kho bạc',t:'Kho bạc → Fed: tài khoản TGA',d:'Kho bạc gửi tiền ở Fed. Fed là ngân hàng của chính phủ, nhưng không được cho chính phủ vay trực tiếp.'},
  {id:'bh',a:'bank',b:'hh',m2:[300,400],m3:[-7,6],l:'Cho vay',t:'Ngân hàng → Hộ gia đình: cho vay',d:'Lãi vay đi theo lãi Fed. Vay rẻ thì vay nhiều, chi nhiều.'},
  {id:'bf',a:'bank',b:'firm',m2:[660,400],m3:[7,6],l:'Vay kinh doanh',t:'Ngân hàng → Doanh nghiệp: vay kinh doanh',d:'Doanh nghiệp vay để mở rộng, tuyển người. Tiền đắt thì hoãn lại.'},
  {id:'hf',a:'hh',b:'firm',m2:[480,470],m3:[0,7.5],l:'Chi tiêu',t:'Hộ gia đình → Doanh nghiệp: chi tiêu',d:'Chi tiêu vượt khả năng sản xuất thì giá tăng.'},
  {id:'fh',a:'firm',b:'hh',m2:[480,580],m3:[0,14],l:'Lương',t:'Doanh nghiệp → Hộ gia đình: lương',d:'Bán chạy thì tuyển thêm, thất nghiệp giảm.'}
 ],
 main:{k:'tr',label:'Lãi suất điều hành của Fed',min:0,max:20,step:0.25,presets:[1,3,5,10,18],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(S.r),set:(S,v)=>{S.tr=v;S.r=S.press?Math.min(v,2):v},note:(S,c)=>S.press&&S.tr>2?'bị ép giữ ở 2%':c.gap>1?'thắt chặt':c.gap<-1?'nới lỏng':'trung tính'},
 fresh:()=>({r:2.5,tr:2.5,pi:2.6,pe:2.3,u:4.3,press:false,oil:0,indep:false,target:false,hiE:false,volck:false,ok2:0,volSeen:false,lowAfter:false}),
 calc(S){const neutral=RSTAR+S.pe,gap=S.r-neutral;
  const anchor=(S.indep?0.5:0)+(S.target?0.35:0);
  return {neutral,gap,real:S.r-S.pi,loan:clamp(100*Math.exp(-0.06*gap),30,160),spend:clamp(100-4*gap,55,130),
   cred:clamp(1-Math.abs(S.pe-2)/8+anchor*0.2,0.05,1),remit:Math.max(0,100*(0.9-0.12*S.r)),anchor};
 },
 flows(S,c){const k=v=>clamp(v,0,1);return {cf:0.5,pr:S.press?0.9:0,fb:k(S.r/12+0.1),ft:k(c.remit/110),tf:0.35,
  bh:k(0.85*c.loan/120),bf:k(0.85*c.loan/120),hf:k(0.8*c.spend/110),fh:k(0.85*(1-(S.u-3.5)/8))}},
 step(S,c){
  S.r=S.press?Math.min(S.tr,2):S.tr;
  if(S.oil>0)S.oil=Math.max(0,S.oil-0.08);
  const slack=USTAR-S.u;
  const piT=S.pe+0.4*slack+S.oil*5;
  S.pi+=(piT-S.pi)*0.35;
  const k=clamp(0.3-c.anchor*0.4,0.04,0.3);
  S.pe+=(S.pi-S.pe)*k+(c.anchor>0?(2-S.pe)*c.anchor*0.06:0);
  S.u+=(USTAR+0.45*clamp(c.gap,-4,12)-S.u)/7;S.u=clamp(S.u,3.2,14);
  if(Math.abs(S.pi-2.5)<=0.7&&S.u<5)S.ok2++;else S.ok2=0;
  if(S.pe>6)S.hiE=true;
  if(S.r>=12)S.volSeen=true;
 },
 check(S){if(S.ok2>=6)S.tasks[0]=1;if(S.hiE)S.tasks[1]=1;if(S.hiE&&S.volSeen&&S.pe<4)S.tasks[2]=1},
 actions:{oil:S=>{S.oil=1;S.play=true},press:S=>{S.press=!S.press;if(S.press){S.indep=false;S.r=Math.min(S.tr,2)}},
  indep:S=>{S.indep=!S.indep;if(S.indep){S.press=false;S.r=S.tr}}},
 breaks:[{act:'oil',label:'Cú sốc giá dầu (kiểu 1973, 1979)'},{act:'press',label:'Chính trị ép Fed giữ lãi thấp'}],
 fuses:[{act:'indep',label:'Bảo vệ tính độc lập của Fed'},{act:'target',label:'Công bố mục tiêu lạm phát 2%'}],
 flIntro:'Fed là ngân hàng của các ngân hàng và của chính phủ. Quốc hội giao nhiệm vụ, Fed tự chọn lãi suất. Bồn bên cạnh Fed là <b>niềm tin</b>: người dân tin lạm phát sẽ về 2% đến mức nào.',
 overview:`<p>Fed (Cục Dự trữ Liên bang) gồm Hội đồng Thống đốc 7 người ở Washington và 12 ngân hàng Dự trữ Liên bang khu vực. Lãi suất do Ủy ban Thị trường Mở (FOMC) quyết định: 7 thống đốc cộng 5 chủ tịch ngân hàng khu vực, họp 8 lần một năm.</p>
  <p>Fed có hai việc theo luật: giữ <b>việc làm tối đa</b> và <b>giá cả ổn định</b> (Fed hiểu là lạm phát 2%). Công cụ chính là lãi suất. Thứ giúp công cụ đó hiệu quả là <b>niềm tin</b>: nếu mọi người tin lạm phát sẽ về 2%, họ không đòi tăng lương, tăng giá theo kiểu xoắn ốc.</p>`,
 tasks:['Giữ lạm phát trong khoảng 1,8–3,2% và thất nghiệp dưới 5% suốt 6 tháng liền.','Bật cú sốc dầu và để chính trị ép Fed giữ lãi thấp. Đẩy lạm phát kỳ vọng lên trên 6%, như thập niên 1970.','Làm như Volcker: kéo lãi lên từ 12% trở lên cho đến khi lạm phát kỳ vọng về dưới 4%. Để ý thất nghiệp phải trả giá.'],
 story(S,c){
  if(S.press&&S.pi>4)return `<b>Fed bị trói tay.</b> Lạm phát ${pct(S.pi,1)} nhưng lãi bị ép ở ${pct(S.r)}. Lãi suất thực ${pct(c.real,1)}: tiền gần như cho không, mọi người bắt đầu tin giá sẽ còn tăng (kỳ vọng ${pct(S.pe,1)}).`;
  if(S.r>=12)return `<b>Liều thuốc đắng.</b> Lãi ${pct(S.r)}, vay gần như đóng băng, thất nghiệp ${pct(S.u,1)}. Đổi lại, kỳ vọng lạm phát rơi dần: ${pct(S.pe,1)}.`;
  if(S.oil>0.3)return `<b>Giá dầu vọt lên.</b> Lạm phát nhảy lên ${pct(S.pi,1)}. Nếu Fed để kỳ vọng trôi theo, cú sốc tạm thời sẽ thành lạm phát kéo dài.`;
  if(S.pe>4)return `<b>Kỳ vọng lạm phát đã trôi.</b> Mọi người tin giá sẽ tăng ${pct(S.pe,1)} mỗi năm nên đòi tăng lương, doanh nghiệp tăng giá trước. Fed phải giữ lãi trên ${pct(c.neutral,1)} mới kéo được xuống.`;
  if(Math.abs(S.pi-2.5)<=0.7&&S.u<5)return `<b>Vùng cân bằng.</b> Lạm phát ${pct(S.pi,1)}, thất nghiệp ${pct(S.u,1)}. Đây là cả hai nhiệm vụ cùng đạt. Lãi trung tính lúc này khoảng ${pct(c.neutral,1)}.`;
  return `<b>Lạm phát ${pct(S.pi,1)}, thất nghiệp ${pct(S.u,1)}.</b> Lãi ${pct(S.r)} so với mức trung tính ${pct(c.neutral,1)}: ${c.gap>0?'đang hãm':'đang đạp ga'} nền kinh tế.`;
 },
 labels:(S,c)=>({cap:S.press?'Đang gây sức ép':'Giám sát',fed:pct(S.r)+' · tin '+nf(c.cred*100,0)+'%',tre:'Nhận '+nf(c.remit,0),bank:'Vay mới '+nf(c.loan,0),hh:'Thất nghiệp '+pct(S.u,1),firm:'Lạm phát '+pct(S.pi,1)}),
 bad:(S,c)=>({fed:S.press||S.pe>5,firm:S.pi>6,hh:S.u>7}),
 vis:(S,c)=>({fed:{dial:S.r/20,fill:c.cred,fillBad:c.cred<0.5},cap:{ceil:0.95,debt:S.press?0.92:0.4},bank:{pile:c.loan/140},hh:{piggy:0.3+S.r/25},firm:{smoke:c.spend/110}}),
 chartRange:[0,20],
 series:[{lab:'Lãi suất',col:'#1e2235',fn:S=>S.r},{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi},{lab:'Kỳ vọng',col:'#e2a72e',fn:S=>S.pe},{lab:'Thất nghiệp',col:'#2a8c82',fn:S=>S.u}],
 tickers:(S,c)=>[['Lạm phát',S.pi,1],['Kỳ vọng',S.pe,1],['Thất nghiệp',S.u,1],['Niềm tin',c.cred*100,0]],
 blocks(S,c){return {
  cap:'<p>Quốc hội lập ra Fed năm 1913 sau loạt hoảng loạn ngân hàng, và giao nhiệm vụ kép năm 1977. Tổng thống đề cử thống đốc, Thượng viện phê chuẩn, nhiệm kỳ thống đốc 14 năm để tránh bị chi phối theo từng kỳ bầu cử.</p>'+brow('Áp lực chính trị',S.press?90:15,S.press?'Cao':'Thấp',S.press?'r':'t',100),
  fed:brow('Lãi điều hành',S.r,pct(S.r),'k',20)+brow('Lãi trung tính',c.neutral,pct(c.neutral,1),'',20)+brow('Lãi suất thực',c.real+10,pct(c.real,1),c.real<0?'r':'t',30)+brow('Niềm tin 2%',c.cred*100,nf(c.cred*100,0)+'%',c.cred<0.5?'r':'t',100)+'<p class="note">Lãi trung tính ≈ lãi thực trung tính 0,5% + kỳ vọng lạm phát. Trên mức này là hãm, dưới là đạp ga.</p>',
  tre:brow('Fed nộp về',c.remit,nf(c.remit,0),'g',100)+'<p class="note">Năm 2021 Fed nộp cho Kho bạc khoảng 107 tỷ USD. Từ cuối 2022, lãi Fed phải trả trên dự trữ vượt thu nhập, phần nộp về bằng 0.</p>',
  bank:brow('Vay mới',c.loan,nf(c.loan,0),'t',160)+'<p class="note">Ngân hàng giữ dự trữ ở Fed và vay nhau qua đêm. Lãi qua đêm bám theo mục tiêu Fed đặt.</p>',
  hh:brow('Thất nghiệp',S.u,pct(S.u,1),'r',14)+brow('Kỳ vọng lạm phát',S.pe,pct(S.pe,1),'g',14),
  firm:brow('Chi tiêu',c.spend,nf(c.spend,0),'t',130)+brow('Lạm phát',Math.max(0,S.pi),pct(S.pi,1),'r',14)}},
 maths(S,c){return `
  <h3>Đường cong Phillips có kỳ vọng</h3><p>Lạm phát = kỳ vọng + độ nóng thị trường lao động + cú sốc:</p>
  <div class="eq">π = πᵉ + 0,4·(u* − u) + sốc = ${nf(S.pe,2)} + 0,4·(${nf(USTAR,1)} − ${nf(S.u,2)}) + ${nf(S.oil*5,2)} ≈ <b>${pct(S.pe+0.4*(USTAR-S.u)+S.oil*5,2)}</b></div>
  <p>Kỳ vọng nằm ngay trong công thức. Vì vậy niềm tin là công cụ mạnh nhất của Fed.</p>
  ${plot(u=>S.pe+0.4*(USTAR-u),2.5,10,S.u,x=>pct(x,0),v=>pct(v,1),'Lạm phát theo thất nghiệp')}
  <h3>Quy tắc Taylor (gợi ý lãi suất)</h3>
  <div class="eq">i = r* + π + 0,5·(π − 2) + 0,5·(u* − u)·2 = ${nf(RSTAR,1)} + ${nf(S.pi,2)} + 0,5·${nf(S.pi-2,2)} + ${nf(USTAR-S.u,2)} = <b>${pct(RSTAR+S.pi+0.5*(S.pi-2)+(USTAR-S.u),2)}</b></div>
  <p>Fed đang đặt ${pct(S.r)}. ${S.r<RSTAR+S.pi+0.5*(S.pi-2)+(USTAR-S.u)-1?'Thấp hơn quy tắc gợi ý: chính sách đang lỏng.':'Gần hoặc cao hơn quy tắc gợi ý.'}</p>
  <h3>Lãi suất thực</h3><div class="eq">${pct(S.r)} − ${pct(S.pi,2)} = <b>${pct(c.real,2)}</b></div>`}
});
}
