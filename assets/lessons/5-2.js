{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const ratio=S.A>0?S.E/S.A*100:0;
  const lr=S.crisis?S.sev*Math.exp(-S.cm/10)*(S.conc?1.8:1):0.04;   // lỗ mỗi tháng, % tài sản
  const roa=S.nim-0.5;                                              // lợi nhuận trước lỗ, %/năm
  const roe=S.E>0?((roa/12-lr)*12*S.A/S.E):0;
  return {ratio,lr,roa,roe};
}
Engine.run({
 id:'5.2',
 title:'Vì sao ngân hàng cần vốn đệm?',
 nodes:{
  own:{x:-12,z:-8,h:6,name:'Cổ đông ngân hàng',short:'Cổ đông',kind:'office',s:[150,90]},
  bank:{x:0,z:0,h:6.4,name:'Ngân hàng',kind:'bank',s:[480,300],gauge:[3.2,0],gaugeColor:0x2a8c82},
  reg:{x:12,z:-8,h:5.4,name:'Cơ quan giám sát',short:'Giám sát',kind:'capitol',s:[810,90]},
  dep:{x:-12,z:9,h:5,name:'Người gửi tiền',short:'Người gửi',kind:'house',s:[150,510]},
  loan:{x:12,z:9,h:6,name:'Khoản cho vay',short:'Cho vay',kind:'factory',s:[810,510]},
  econ:{x:0,z:13,h:5,name:'Nền kinh tế',kind:'stocks',s:[480,560]}
 },
 edges:[
  {id:'ob',a:'own',b:'bank',m2:[300,180],m3:[-6,-4],l:'Góp vốn',t:'Cổ đông → Ngân hàng: vốn chủ sở hữu',d:'Vốn chủ là tiền của cổ đông. Khi ngân hàng lỗ, phần này mất trước, người gửi tiền được bảo vệ.'},
  {id:'db',a:'dep',b:'bank',m2:[300,420],m3:[-6,4],l:'Gửi tiền',t:'Người gửi → Ngân hàng',d:'Tiền gửi là nợ của ngân hàng. Phần lớn tài sản ngân hàng được tài trợ bằng nợ, chỉ khoảng 8–12% là vốn chủ.'},
  {id:'bl',a:'bank',b:'loan',m2:[660,420],m3:[6,4],l:'Cho vay',t:'Ngân hàng → Khoản cho vay',d:'Mỗi đồng vốn chủ cho phép cho vay khoảng 10 đồng. Vốn ít thì cho vay được nhiều, lãi trên vốn cao, nhưng chỉ cần lỗ vài phần trăm là mất hết.'},
  {id:'rb',a:'reg',b:'bank',m2:[660,180],m3:[6,-4],l:'Yêu cầu vốn tối thiểu',t:'Giám sát → Ngân hàng',d:'Theo chuẩn Basel mà Việt Nam áp dụng, tỷ lệ an toàn vốn tối thiểu là 8%.'},
  {id:'le',a:'loan',b:'econ',m2:[650,560],m3:[6,12],l:'Tín dụng cho nền kinh tế',t:'Cho vay → Nền kinh tế',d:'Khi ngân hàng mất vốn, nó phải thu hẹp cho vay để giữ tỷ lệ an toàn. Doanh nghiệp thiếu vốn, kinh tế chậm lại.'}
 ],
 main:{k:'K',label:'Tỷ lệ vốn chủ ngân hàng muốn giữ',min:3,max:20,step:0.5,presets:[4,8,12,16],fmt:v=>pct(v,v%1?1:0),
  show:S=>pct(core(S).ratio,1),set:(S,v)=>{S.K=v},note:S=>{const r=core(S).ratio;return r<0?'mất vốn':r<8?'dưới tối thiểu':r<12?'đủ':'dày'}},
 sliders:[{k:'nim',label:'Biên lãi ròng (%/năm)',min:1,max:5,step:0.1,fmt:v=>pct(v,1)},{k:'sev',label:'Độ nặng của khủng hoảng (% tài sản lỗ mỗi tháng lúc đầu)',min:0.3,max:1.5,step:0.1,fmt:v=>pct(v,1)}],
 fresh:()=>({K:10,nim:2.3,sev:0.9,A:100,E:10,cm:0,minR:10,lossCum:0,crisis:false,conc:false,raise:false,retain:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {ob:k(S.raise?0.9:0.3),db:k(0.4+S.A/300),bl:k(S.A/150),rb:k(c.ratio<8?0.9:0.2),le:k(S.A/150)}},
 step(S,c){
  if(S.crisis)S.cm++;
  const loss=S.A*c.lr/100;S.lossCum+=loss;
  S.E+=S.A*c.roa/100/12-loss;S.A-=loss;
  const tgt=S.K/100*S.A;
  if(S.E>tgt&&!S.retain)S.E-=(S.E-tgt)*0.15;                     // trả cổ tức phần dư
  if(S.raise&&S.E<tgt)S.E+=Math.min(0.6,tgt-S.E);
  // cho vay theo vốn: mỗi đồng vốn đỡ được 100/K đồng tài sản
  const At=S.E>0?S.E/(S.K/100):S.A*0.9;S.A+=(clamp(At,20,250)-S.A)*(At<S.A?0.06:0.03);
  const r=core(S).ratio;if(S.crisis)S.minR=Math.min(S.minR,r);
  if(core(S).roe>20&&r<6)S.t1=true;
  if(S.E<0)S.t2=true;
  if(S.crisis&&S.cm>=18&&S.minR>=8)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{crisis:S=>{S.crisis=!S.crisis;S.cm=0;S.minR=core(S).ratio;S.play=true}},
 breaks:[{act:'crisis',label:'Khủng hoảng: người vay không trả được'},{act:'conc',label:'Cho vay dồn vào bất động sản'}],
 fuses:[{act:'raise',label:'Cổ đông góp thêm vốn'},{act:'retain',label:'Cấm chia cổ tức, giữ lại lợi nhuận'}],
 flIntro:'Vốn đệm là phần tiền của cổ đông nằm giữa khoản lỗ và tiền của người gửi. Giữ ít vốn thì lãi trên vốn cao, nhưng một cú lỗ nhỏ cũng đủ quét sạch ngân hàng. Mỗi bước là một tháng.',
 overview:`<p>Ngân hàng tài trợ phần lớn tài sản bằng tiền gửi và tiền vay. Phần vốn của cổ đông thường chỉ 8–12% tổng tài sản. Lỗ 10% tài sản là đủ xóa sạch vốn của nhiều ngân hàng.</p>
  <p>Sau khủng hoảng 2008, chuẩn <b>Basel III</b> yêu cầu ngân hàng giữ nhiều vốn hơn và vốn chất lượng cao hơn. Ở Việt Nam, Thông tư 41/2016 của NHNN yêu cầu tỷ lệ an toàn vốn tối thiểu 8%, tính trên tài sản đã nhân hệ số rủi ro.</p>
  <p>Mô hình này dùng tỷ lệ vốn trên tổng tài sản cho dễ hiểu, không tính hệ số rủi ro.</p>`,
 tasks:['Đưa lợi nhuận trên vốn (ROE) lên trên 20% bằng cách giữ vốn dưới 6%.','Bật khủng hoảng và để ngân hàng mất hết vốn.','Vượt qua 18 tháng khủng hoảng mà tỷ lệ vốn không lần nào xuống dưới 8%.'],
 story(S,c){
  if(S.E<0)return `<b>Mất hết vốn.</b> Khoản lỗ ${nf(S.lossCum,1)} đã vượt vốn của cổ đông. Từ đây lỗ ăn vào tiền của người gửi: cần nhà nước can thiệp hoặc bảo hiểm tiền gửi chi trả.`;
  if(S.crisis&&c.ratio<8)return `<b>Dưới mức tối thiểu.</b> Tỷ lệ vốn còn ${pct(c.ratio,1)}. Ngân hàng phải thu hẹp cho vay (tài sản còn ${nf(S.A,0)}), doanh nghiệp khó vay.`;
  if(S.crisis)return `<b>Vốn đang đỡ khoản lỗ.</b> Lỗ tích lũy ${nf(S.lossCum,1)}, tỷ lệ vốn ${pct(c.ratio,1)}. Thấp nhất trong khủng hoảng: ${pct(S.minR,1)}.`;
  if(c.ratio<6)return `<b>Mỏng vốn, lãi cao.</b> ROE ${pct(c.roe,1)} nhờ mỗi đồng vốn gánh ${nf(100/Math.max(0.5,c.ratio),0)} đồng tài sản. Nhưng chỉ cần lỗ ${pct(c.ratio,1)} tài sản là hết vốn.`;
  return `<b>Tỷ lệ vốn ${pct(c.ratio,1)}.</b> ROE ${pct(c.roe,1)}. Tài sản ${nf(S.A,0)}, vốn ${nf(S.E,1)}.`;
 },
 labels:(S,c)=>({own:'Vốn '+nf(S.E,1),bank:'Tỷ lệ vốn '+pct(c.ratio,1),reg:'Tối thiểu 8%',dep:'Tiền gửi '+nf(S.A-S.E,0),loan:'Cho vay '+nf(S.A,0),econ:S.A<80?'Thiếu tín dụng':'Đủ vốn vay'}),
 bad:(S,c)=>({bank:c.ratio<8,dep:S.E<0,econ:S.A<80,reg:c.ratio<8}),
 vis:(S,c)=>({own:{},bank:{fill:clamp(c.ratio/20,0.02,1),fillBad:c.ratio<8,pile:clamp(S.E/20,0.05,1),vault:S.E<0},reg:{flag:true},dep:{piggy:clamp((S.A-S.E)/200,0.1,0.9)},loan:{smoke:clamp(S.A/160,0.05,1)},econ:{bars:clamp(S.A/150,0.05,1)}}),
 chartRange:[-5,25],
 series:[{lab:'Tỷ lệ vốn %',col:'#2a8c82',fn:S=>S.A>0?S.E/S.A*100:0},{lab:'ROE % (÷2)',col:'#e2a72e',fn:S=>{const c=core(S);return clamp(c.roe/2,-5,25)}},{lab:'Tối thiểu 8%',col:'#c8371e',fn:()=>8}],
 tickers:(S,c)=>[['Tỷ lệ vốn %',c.ratio,1],['ROE %',c.roe,1],['Tài sản',S.A,0]],
 blocks(S,c){return {
  own:'<p>Cổ đông muốn ROE cao, nên thích giữ ít vốn. Người gửi và cơ quan giám sát muốn ngược lại.</p>'+brow('Vốn chủ',S.E*4,nf(S.E,1),S.E<0?'r':'t',100)+brow('ROE',clamp(c.roe*2.5,0,100),pct(c.roe,1),'g',100),
  bank:brow('Tỷ lệ vốn',c.ratio*5,pct(c.ratio,1),c.ratio<8?'r':'t',100)+brow('Lỗ tháng này',c.lr*60,pct(c.lr,2),'r',100),
  reg:'<p>Basel III: vốn cấp 1 cơ bản tối thiểu 4,5%, cộng đệm bảo toàn 2,5%. Tổng vốn tối thiểu 8%, cộng đệm thành 10,5%.</p>',
  dep:brow('Tiền gửi',(S.A-S.E)/2,nf(S.A-S.E,0),'t',100),
  loan:brow('Cho vay',S.A/2,nf(S.A,0),'t',100),
  econ:brow('Tín dụng',S.A/2,nf(S.A,0),S.A<80?'r':'t',100)}},
 maths(S,c){return `
  <h3>Đòn bẩy và ROE</h3><div class="eq">ROE = ROA × (tài sản / vốn) = ${pct(c.roa,1)} × ${nf(S.A/Math.max(0.1,S.E),1)} ≈ ${pct(c.roe,1)}</div>
  <h3>Lỗ bao nhiêu thì hết vốn</h3><div class="eq">ngân hàng chịu được khoản lỗ bằng đúng tỷ lệ vốn: ${pct(c.ratio,1)} tài sản</div>
  <h3>Cho vay bị kẹp bởi vốn</h3><div class="eq">tài sản tối đa = vốn / tỷ lệ mục tiêu = ${nf(S.E,1)} / ${pct(S.K,1)} = ${nf(S.E/(S.K/100),0)}</div>
  ${plot(k=>c.roa*100/k,3,20,S.K,x=>pct(x,0),v=>pct(v,0),'ROE theo tỷ lệ vốn (không có lỗ)')}`}
});
}
