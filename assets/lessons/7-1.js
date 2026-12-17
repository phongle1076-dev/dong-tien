{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const rf=S.rf-(S.cut?1.5:0);
  const r=rf+S.erp;                                               // lợi suất nhà đầu tư đòi hỏi
  const g=Math.min(S.g,r-0.75);
  const eps=S.eps;
  const fair=eps*S.pay/100*(1+g/100)/((r-g)/100);                // mô hình chiết khấu cổ tức (Gordon)
  const pe=S.P/eps;
  const fpe=fair/eps;
  const ey=eps/S.P*100;                                           // lợi suất lợi nhuận
  return {rf,r,g,fair,pe,fpe,ey};
}
Engine.run({
 id:'7.1',
 title:'Giá cổ phiếu đến từ đâu?',
 nodes:{
  co:{x:-12,z:-8,h:6,name:'Công ty: lợi nhuận mỗi cổ phiếu',short:'Lợi nhuận',kind:'factory',s:[150,90]},
  div:{x:-12,z:8,h:5,name:'Cổ tức trả cho cổ đông',short:'Cổ tức',kind:'house',s:[150,500]},
  mkt:{x:0,z:0,h:6.4,name:'Sàn chứng khoán',short:'Giá cổ phiếu',kind:'stocks',s:[480,300]},
  bond:{x:12,z:-8,h:5,name:'Trái phiếu chính phủ: lãi phi rủi ro',short:'Lãi phi rủi ro',kind:'bonds',s:[820,90]},
  crowd:{x:12,z:8,h:5,name:'Tâm lý đám đông',short:'Tâm lý',kind:'globe',s:[820,500]},
  cb:{x:0,z:-13,h:5,name:'Ngân hàng trung ương',short:'NHTW',kind:'fed',s:[480,40]}
 },
 edges:[
  {id:'cm',a:'co',b:'mkt',m2:[300,180],m3:[-6,-4],l:'Lợi nhuận tương lai',t:'Lợi nhuận → Giá',d:'Mua một cổ phiếu là mua một phần lợi nhuận của công ty trong mọi năm tương lai. Lợi nhuận càng lớn và tăng càng nhanh, cổ phiếu càng đáng giá.'},
  {id:'cd',a:'co',b:'div',m2:[150,300],m3:[-12,0],l:'Chia cổ tức',t:'Công ty → Cổ đông',d:'Một phần lợi nhuận chia ra làm cổ tức, phần còn lại giữ lại để tái đầu tư và tăng trưởng.'},
  {id:'bm',a:'bond',b:'mkt',m2:[660,180],m3:[6,-4],l:'Lãi để so sánh',t:'Lãi phi rủi ro → Giá',d:'Trái phiếu chính phủ trả 5% không rủi ro thì cổ phiếu phải hứa hẹn nhiều hơn thế mới có người mua. Lãi suất tăng kéo giá cổ phiếu xuống.'},
  {id:'xm',a:'crowd',b:'mkt',m2:[660,420],m3:[6,4],l:'Tham lam, sợ hãi',t:'Tâm lý → Giá',d:'Trong ngắn hạn, giá chạy theo đám đông. Về dài hạn, giá có xu hướng quay về giá trị mà lợi nhuận đỡ được.'},
  {id:'cbb',a:'cb',b:'bond',m2:[660,40],m3:[6,-12],l:'Lãi suất điều hành',t:'NHTW → Trái phiếu',d:'NHTW hạ lãi suất kéo lợi suất trái phiếu xuống, làm cổ phiếu hấp dẫn hơn.'}
 ],
 main:{k:'rf',label:'Lãi suất trái phiếu chính phủ 10 năm',min:0.5,max:10,step:0.25,presets:[1,3,5,7],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(core(S).rf,2),set:(S,v)=>{S.rf=v},note:S=>{const c=core(S);return 'P/E hợp lý '+nf(c.fpe,1)}},
 sliders:[{k:'g',label:'Lợi nhuận tăng mỗi năm (dài hạn)',min:0,max:8,step:0.25,fmt:v=>pct(v,2)},{k:'erp',label:'Phần bù rủi ro cổ phiếu đòi hỏi',min:2,max:8,step:0.25,fmt:v=>pct(v,2)},{k:'pay',label:'Tỷ lệ chia lợi nhuận làm cổ tức',min:20,max:90,step:5,fmt:v=>v+'%'}],
 fresh:()=>({rf:4,g:4,erp:5,pay:60,eps:5,P:70,sent:0,peak:70,dd:0,euph:false,miss:false,cut:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {cm:k(S.eps/8),cd:k(S.pay/90),bm:k(c.rf/10),xm:k(0.3+Math.abs(S.sent)),cbb:k(S.cut?0.9:0.2)}},
 step(S,c){
  S.eps+=((S.miss?3.5:5)*Math.pow(1+S.g/100,S.m/12)-S.eps)*0.15;
  const sT=S.euph?0.6:0;S.sent+=(sT-S.sent)*(S.euph?0.12:0.08);
  const c2=core(S);
  S.P+=(c2.fair*(1+S.sent)-S.P)*0.15;
  S.peak=Math.max(S.peak,S.P);S.dd=(1-S.P/S.peak)*100;
  const c3=core(S);
  if(c3.pe>25)S.t1=true;
  if(S.dd>30)S.t2=true;
  if(S.P>c3.fair*1.3)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 breaks:[{act:'euph',label:'Hưng phấn: ai cũng mua'},{act:'miss',label:'Lợi nhuận hụt 30% so với kỳ vọng'}],
 fuses:[{act:'cut',label:'NHTW hạ lãi suất 1,5 điểm'}],
 flIntro:'Giá một cổ phiếu là tiền bạn sẵn sàng trả hôm nay cho phần lợi nhuận công ty sẽ kiếm được trong tương lai. Ba thứ quyết định: lợi nhuận lớn cỡ nào, tăng nhanh cỡ nào, và lãi suất bạn có thể kiếm ở chỗ an toàn hơn. Mỗi bước là một tháng.',
 overview:`<p>Mô hình chiết khấu cổ tức của Gordon: <b>giá = cổ tức năm tới / (lợi suất đòi hỏi − tốc độ tăng)</b>. Lợi suất đòi hỏi = lãi phi rủi ro + phần bù rủi ro. Mẫu số nhỏ thì giá rất nhạy: lãi suất giảm 1 điểm có thể làm giá hợp lý tăng 20–30%.</p>
  <p>Đó là lý do năm 2020–2021 lãi suất gần 0 đẩy cổ phiếu công nghệ lên rất cao, và năm 2022 khi Fed nâng lãi suất, chỉ số Nasdaq giảm khoảng 33%.</p>
  <p>Trong ngắn hạn, tâm lý đám đông có thể kéo giá xa khỏi giá trị hợp lý. Benjamin Graham ví thị trường ngắn hạn như cỗ máy bỏ phiếu, dài hạn như chiếc cân.</p>`,
 tasks:['Đẩy hệ số giá trên lợi nhuận (P/E) lên trên 25.','Làm giá cổ phiếu giảm hơn 30% từ đỉnh.','Tạo bong bóng: giá thị trường cao hơn giá trị hợp lý trên 30%.'],
 story(S,c){
  if(S.P>c.fair*1.3)return `<b>Bong bóng.</b> Giá ${nf(S.P,1)}, giá trị hợp lý ${nf(c.fair,1)}. Người mua đang trả cho niềm tin, không phải cho lợi nhuận. Khi tâm lý nguội, giá sẽ rơi về.`;
  if(S.dd>20)return `<b>Giảm ${pct(S.dd,0)} từ đỉnh.</b> ${S.miss?'Lợi nhuận hụt làm giá trị hợp lý giảm. ':''}Lợi suất lợi nhuận giờ là ${pct(c.ey,1)}.`;
  return `<b>Giá ${nf(S.P,1)}, P/E ${nf(c.pe,1)}.</b> Nhà đầu tư đòi lợi suất ${pct(c.r,1)} (lãi phi rủi ro ${pct(c.rf,1)} + bù rủi ro ${pct(S.erp,1)}), lợi nhuận tăng ${pct(c.g,1)}/năm.`;
 },
 labels:(S,c)=>({co:'Lãi/cổ phiếu '+nf(S.eps,2),div:'Cổ tức '+nf(S.eps*S.pay/100,2),mkt:'Giá '+nf(S.P,1)+' · P/E '+nf(c.pe,1),bond:'Lãi '+pct(c.rf,2),crowd:S.sent>0.2?'Tham lam':S.sent<-0.1?'Sợ hãi':'Bình tĩnh',cb:S.cut?'Hạ lãi suất':'Giữ nguyên'}),
 bad:(S,c)=>({mkt:S.P>c.fair*1.3||S.dd>30,co:S.miss,crowd:S.sent>0.3}),
 vis:(S,c)=>({co:{smoke:clamp(S.eps/8,0.1,1)},div:{piggy:clamp(S.eps*S.pay/100/5,0.1,0.9)},mkt:{bars:clamp(S.P/200,0.05,1)},bond:{stack:clamp(c.rf/10,0.1,1)},crowd:{},cb:{dial:c.rf/10}}),
 chartRange:[0,250],
 series:[{lab:'Giá thị trường',col:'#1e2235',fn:S=>S.P},{lab:'Giá trị hợp lý',col:'#2a8c82',fn:S=>core(S).fair},{lab:'P/E (×5)',col:'#e2a72e',fn:S=>S.P/S.eps*5}],
 tickers:(S,c)=>[['Giá',S.P,1],['Giá trị hợp lý',c.fair,1],['P/E',c.pe,1]],
 blocks(S,c){return {
  co:brow('Lợi nhuận mỗi cổ phiếu',S.eps*10,nf(S.eps,2),'t',100)+brow('Tăng trưởng',c.g*10,pct(c.g,2),'t',100),
  div:brow('Cổ tức',S.eps*S.pay/10,nf(S.eps*S.pay/100,2),'g',100),
  mkt:'<p>P/E = giá / lợi nhuận mỗi cổ phiếu: trả bao nhiêu đồng cho một đồng lợi nhuận năm nay. Lợi suất lợi nhuận là nghịch đảo của P/E.</p>'+brow('P/E',c.pe*2.5,nf(c.pe,1),c.pe>25?'r':'t',100)+brow('Lệch giá trị hợp lý',50+(S.P/c.fair-1)*100,pct((S.P/c.fair-1)*100,0),S.P>c.fair*1.3?'r':'g',100),
  bond:brow('Lãi phi rủi ro',c.rf*10,pct(c.rf,2),'t',100),
  crowd:brow('Tâm lý',50+S.sent*80,S.sent>0?'tham lam':'bình thường',S.sent>0.3?'r':'t',100),
  cb:brow('Lãi suất',c.rf*10,pct(c.rf,2),'t',100)}},
 maths(S,c){return `
  <h3>Mô hình Gordon</h3><div class="eq">giá trị = lợi nhuận × tỷ lệ chia × (1 + g) / (r − g) = ${nf(S.eps,2)} × ${S.pay}% × ${nf(1+c.g/100,3)} / (${pct(c.r,2)} − ${pct(c.g,2)}) = ${nf(c.fair,1)}</div>
  <h3>P/E hợp lý</h3><div class="eq">P/E = tỷ lệ chia × (1 + g) / (r − g) = ${nf(c.fpe,1)}</div>
  ${plot(x=>{const T={...S,rf:x+(S.cut?1.5:0)};return Math.min(300,core(T).fair)},0.5,10,c.rf,x=>pct(x,0),v=>nf(v,0),'Giá trị hợp lý theo lãi suất phi rủi ro')}`}
});
}
