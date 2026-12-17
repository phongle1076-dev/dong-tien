{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const rr=S.counter?clamp(3+0.8*S.y+0.02*(S.d-100),0,10):S.r;
  const crd=S.cr*(S.mania?2.2:1)*(S.macro?0.45:1);
  const g=5+S.y;
  return {rr,crd,g};
}
Engine.run({
 id:'2.4',
 title:'Vì sao cứ vài năm lại suy thoái?',
 nodes:{
  cb:{x:0,z:-11,h:5.6,name:'Ngân hàng trung ương',short:'NHTW',kind:'fed',s:[480,70]},
  bank:{x:-12,z:-2,h:5.6,name:'Ngân hàng cho vay',short:'Ngân hàng',kind:'bank',s:[150,290]},
  firm:{x:0,z:1,h:6.4,name:'Doanh nghiệp đầu tư',short:'Đầu tư',kind:'factory',s:[480,300]},
  home:{x:12,z:-2,h:5,name:'Hộ gia đình chi tiêu',short:'Tiêu dùng',kind:'house',s:[810,290]},
  debt:{x:-6,z:12,h:5.6,name:'Núi nợ tư nhân',short:'Nợ',kind:'capitol',s:[300,530],gauge:[2.8,0],gaugeColor:0xe2a72e},
  gdp:{x:6,z:12,h:5.4,name:'Tăng trưởng GDP',short:'GDP',kind:'stocks',s:[660,530]}
 },
 edges:[
  {id:'cb',a:'cb',b:'bank',m2:[300,150],m3:[-7,-7],l:'Lãi suất',t:'NHTW → Ngân hàng',d:'Lãi suất thấp làm vay rẻ, ngân hàng cho vay dễ hơn.'},
  {id:'bf',a:'bank',b:'firm',m2:[310,300],m3:[-6,0],l:'Cho vay đầu tư',t:'Ngân hàng → Doanh nghiệp',d:'Khi kinh tế tốt, ai cũng lạc quan: ngân hàng cho vay nhiều, doanh nghiệp mở rộng.'},
  {id:'fh',a:'firm',b:'home',m2:[650,300],m3:[6,0],l:'Việc làm, lương',t:'Doanh nghiệp → Hộ gia đình',d:'Đầu tư tạo việc làm, lương tăng, hộ gia đình chi tiêu nhiều hơn, doanh nghiệp càng bán được. Vòng lặp này khuếch đại cả lúc lên lẫn lúc xuống.'},
  {id:'bd',a:'bank',b:'debt',m2:[200,450],m3:[-10,7],l:'Nợ tích lại',t:'Ngân hàng → Nợ',d:'Mỗi khoản vay hôm nay là nợ phải trả ngày mai. Nợ càng cao, phần thu nhập dành trả lãi càng lớn.'},
  {id:'dg',a:'debt',b:'gdp',m2:[480,560],m3:[0,13],l:'Gánh trả nợ',t:'Nợ → GDP: lực kéo xuống',d:'Đến lúc gánh nợ quá nặng, mọi người phải cắt chi tiêu để trả nợ. Cầu giảm, doanh nghiệp cắt giảm: bắt đầu suy thoái.'},
  {id:'hg',a:'home',b:'gdp',m2:[780,450],m3:[10,7],l:'Chi tiêu',t:'Hộ gia đình → GDP',d:'Tiêu dùng chiếm khoảng một nửa GDP Việt Nam và hai phần ba GDP Mỹ.'}
 ],
 main:{k:'r',label:'Lãi suất chính sách',min:0,max:10,step:0.25,presets:[1,3,5,7],fmt:v=>pct(v,v%1?2:0),
  show:S=>pct(core(S).rr,2),set:(S,v)=>{S.r=v},note:S=>{const rr=core(S).rr;return S.counter?'tự động':rr<2?'rất nới':rr>5?'thắt chặt':'trung tính'}},
 sliders:[{k:'cr',label:'Độ hăng vay nợ khi kinh tế tốt',min:0,max:0.6,step:0.05,fmt:v=>nf(v,2)},{k:'dm',label:'Độ nhạy chi tiêu với gánh nợ',min:0.002,max:0.012,step:0.001,fmt:v=>nf(v*1000,0)}],
 fresh:()=>({r:3,cr:0.25,dm:0.006,y:0.5,v:0.25,d:100,hi:false,okm:0,mania:false,macro:false,counter:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {cb:k(0.7-c.rr/10),bf:k(0.4+S.v*2),fh:k(0.4+S.y/8),bd:k(0.3+c.crd*S.y/2),dg:k((S.d-90)/60),hg:k(0.4+S.y/8)}},
 step(S,c){
  const acc=-0.012*S.y-S.dm*(S.d-100)+0.03*(3-c.rr)+(S.mania?0.02:0)+0.04*Math.sin(S.m*0.9)*Math.sin(S.m*0.31);
  S.v=S.v*(S.counter?0.9:0.955)+acc;S.y=clamp(S.y+S.v,-14,10);
  S.d=clamp(S.d+c.crd*Math.max(0,S.y+1)-0.03*Math.max(0,-S.y)-0.012*(S.d-100),60,200);
  if(c.g>7)S.hi=true;if(S.hi&&c.g<3)S.t1=true;
  if(S.mania&&c.g<0)S.t2=true;
  S.okm=(S.counter&&c.g>3&&c.g<7)?S.okm+1:0;if(S.okm>=24)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{shock:S=>{S.v-=1.6;S.play=true}},
 breaks:[{act:'mania',label:'Hưng phấn tín dụng: ai cũng vay'},{act:'shock',label:'Cú sốc bất ngờ (đại dịch, chiến tranh)'}],
 fuses:[{act:'counter',label:'Lãi suất tự động ngược chu kỳ'},{act:'macro',label:'Siết cho vay khi nợ tăng nhanh'}],
 flIntro:'Không ai lên lịch cho suy thoái, nhưng nó cứ quay lại. Lúc tốt, người ta vay nhiều, đầu tư nhiều, nợ tích lại. Đến khi gánh trả nợ nặng, chi tiêu chững lại và cả nền kinh tế đi xuống. Mỗi bước là một tháng.',
 overview:`<p><b>Chu kỳ kinh tế</b> là nhịp lên xuống của sản xuất quanh xu hướng dài hạn. Mỹ có 4 lần suy thoái từ 1990 (1990–91, 2001, 2008–09, 2020), trung bình 7–8 năm một lần.</p>
  <p>Nguyên nhân thường gặp: lãi suất thấp kéo dài, nợ tư nhân tích tụ, rồi một cú sốc làm mọi người cùng lúc cắt chi tiêu. NHTW và chính phủ có thể làm chu kỳ êm hơn bằng lãi suất ngược chu kỳ và quy định hạn chế cho vay, nhưng hiếm khi xóa hẳn được nó.</p>`,
 tasks:['Quan sát đủ một chu kỳ: tăng trưởng lên trên 7% rồi rơi xuống dưới 3%.','Bật hưng phấn tín dụng và để kinh tế rơi vào suy thoái (tăng trưởng âm).','Bật lãi suất tự động và giữ tăng trưởng trong khoảng 3–7% suốt 24 tháng liền.'],
 story(S,c){
  if(c.g<0)return `<b>Suy thoái.</b> Tăng trưởng ${pct(c.g,1)}. Nợ tư nhân ${nf(S.d,0)} (100 = bình thường) buộc mọi người cắt chi tiêu để trả nợ.`;
  if(c.g>7&&S.d>115)return `<b>Bùng nổ dựa trên nợ.</b> Tăng trưởng ${pct(c.g,1)} nhưng nợ đã lên ${nf(S.d,0)}. Càng lên cao bằng nợ, cú rơi sau càng sâu.`;
  if(S.counter)return `<b>Lãi suất ngược chu kỳ.</b> Nóng thì NHTW nâng lên ${pct(c.rr,2)}, nguội thì hạ. Chu kỳ êm hơn: tăng trưởng ${pct(c.g,1)}.`;
  return `<b>Tăng trưởng ${pct(c.g,1)}.</b> ${S.v>0?'Đang đi lên':'Đang đi xuống'}, nợ ${nf(S.d,0)}, lãi suất ${pct(c.rr,2)}.`;
 },
 labels:(S,c)=>({cb:'Lãi suất '+pct(c.rr,2),bank:'Cho vay '+(S.v>0?'nới':'siết'),firm:S.v>0?'Mở rộng':'Thu hẹp',home:S.y>0?'Chi mạnh':'Thắt lưng',debt:'Nợ '+nf(S.d,0),gdp:'Tăng trưởng '+pct(c.g,1)}),
 bad:(S,c)=>({gdp:c.g<0,debt:S.d>130,bank:S.d>130&&S.v<0}),
 vis:(S,c)=>({cb:{dial:c.rr/10},bank:{pile:clamp(S.d/160,0.2,1),vault:S.d>140&&S.v<0},firm:{smoke:clamp(0.4+S.y/8,0.05,1)},home:{piggy:clamp(0.5+S.y/12,0.1,0.9)},debt:{fill:clamp((S.d-70)/100,0.05,1),fillBad:S.d>130,debt:clamp((S.d-70)/100,0,1)},gdp:{bars:clamp(0.5+S.y/12,0.05,1)}}),
 chartRange:[-6,12],
 series:[{lab:'Tăng trưởng GDP',col:'#1e2235',fn:(S)=>5+S.y},{lab:'Lãi suất',col:'#2a8c82',fn:(S)=>S.counter?clamp(3+0.8*S.y+0.02*(S.d-100),0,10):S.r},{lab:'Nợ (độ lệch / 5)',col:'#e2a72e',fn:S=>(S.d-100)/5}],
 tickers:(S,c)=>[['Tăng trưởng %',c.g,1],['Lãi suất %',c.rr,2],['Nợ',S.d,0]],
 blocks(S,c){return {
  cb:'<p>Lãi suất thấp hơn 3% đẩy kinh tế lên, cao hơn thì kéo xuống. Bật "tự động" để NHTW phản ứng theo nhịp.</p>'+brow('Lãi suất',c.rr*10,pct(c.rr,2),'t',100),
  bank:brow('Độ hăng cho vay',c.crd*100,nf(c.crd,2),c.crd>0.4?'r':'t',100),
  firm:brow('Đà tăng',50+S.v*40,nf(S.v,2),S.v<0?'r':'t',100),
  home:brow('Chi tiêu',50+S.y*5,S.y>0?'mạnh':'yếu','t',100),
  debt:'<p>Nợ là nhiên liệu của lúc bùng nổ và là gánh nặng của lúc suy thoái.</p>'+brow('Nợ tư nhân',S.d-50,nf(S.d,0),S.d>130?'r':'g',150),
  gdp:brow('Tăng trưởng',50+S.y*5,pct(c.g,1),c.g<0?'r':'t',100)}},
 maths(S,c){return `
  <h3>Gia tốc của nền kinh tế</h3><div class="eq">gia tốc = −0,012 × lệch − ${nf(S.dm,3)} × (nợ − 100) + 0,03 × (3 − lãi suất)${S.mania?' + 0,02':''} + nhiễu</div>
  <div class="eq">đà mới = ${S.counter?'0,9':'0,975'} × đà cũ + gia tốc; tăng trưởng = 5% + lệch</div>
  <h3>Nợ</h3><div class="eq">nợ tăng ${nf(c.crd,2)} × (lệch + 1) khi kinh tế tốt, giảm dần khi suy thoái</div>
  <p>Lực kéo về (−0,012 × lệch) cộng với độ trễ của đà tạo ra dao động. Chu kỳ tự nhiên của mô hình khoảng ${nf(2*Math.PI/Math.sqrt(0.012)/12,1)} năm.</p>`}
});
}
