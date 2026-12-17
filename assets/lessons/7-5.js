{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function rnd(S){                                                   // số ngẫu nhiên có hạt giống, chạy lại giống nhau
  S.seed=(S.seed*1664525+1013904223)%4294967296;return S.seed/4294967296}
function gauss(S){const u=Math.max(1e-9,rnd(S)),v=rnd(S);return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function core(S){
  const rho=S.crisis?0.85:S.rho/100;
  const sig=8;                                                    // biến động mỗi tháng của một cổ phiếu, %
  const sp=sig*Math.sqrt(rho+(1-rho)/S.N);                        // biến động danh mục cổ phiếu
  const w=S.hedge?0.5:0;                                          // tỷ trọng trái phiếu, vàng
  const spH=Math.sqrt((1-w)*(1-w)*sp*sp+w*w*9+2*(1-w)*w*(-0.2)*sp*3);
  return {rho,sig,sp,w,spH,ratio:sp/sig};
}
Engine.run({
 id:'7.5',
 title:'Vì sao không bỏ hết trứng vào một giỏ?',
 nodes:{
  you:{x:0,z:12,h:5,name:'Tiền của bạn',short:'Bạn',kind:'house',s:[480,560]},
  one:{x:-12,z:-6,h:6,name:'Dồn hết vào một cổ phiếu',short:'Một cổ phiếu',kind:'factory',s:[150,160]},
  many:{x:0,z:-9,h:6,name:'Rổ nhiều cổ phiếu',short:'Rổ cổ phiếu',kind:'stocks',s:[480,100]},
  safe:{x:12,z:-6,h:5,name:'Trái phiếu, vàng',short:'Trái phiếu, vàng',kind:'gold',s:[810,160]},
  mkt:{x:0,z:1,h:5,name:'Cú sốc chung của thị trường',short:'Thị trường',kind:'globe',s:[480,330]},
  co:{x:-12,z:8,h:5,name:'Rủi ro riêng của từng công ty',short:'Rủi ro riêng',kind:'office',s:[150,480]}
 },
 edges:[
  {id:'yo',a:'you',b:'one',m2:[300,400],m3:[-6,4],l:'Cách 1',t:'Bạn → Một cổ phiếu',d:'Dồn hết vào một công ty: nếu công ty gặp chuyện (bê bối, mất khách lớn, phá sản), bạn mất gần hết.'},
  {id:'ym',a:'you',b:'many',m2:[480,330],m3:[0,0],l:'Cách 2',t:'Bạn → Rổ cổ phiếu',d:'Chia đều cho nhiều công ty: chuyện xấu của một công ty chỉ ảnh hưởng một phần nhỏ.'},
  {id:'ys',a:'you',b:'safe',m2:[660,400],m3:[6,4],l:'Cách 3',t:'Bạn → Trái phiếu, vàng',d:'Thêm tài sản ít đi cùng chiều với cổ phiếu. Khi cổ phiếu giảm mạnh, chúng thường đứng yên hoặc tăng.'},
  {id:'cm',a:'co',b:'one',m2:[150,320],m3:[-12,1],l:'Đánh mạnh',t:'Rủi ro riêng → Một cổ phiếu',d:'Rủi ro riêng có thể giảm gần hết bằng cách đa dạng hóa.'},
  {id:'mk',a:'mkt',b:'many',m2:[480,210],m3:[0,-4],l:'Không tránh được',t:'Rủi ro thị trường → Rổ',d:'Rủi ro chung (suy thoái, lãi suất, khủng hoảng) vẫn còn dù có bao nhiêu cổ phiếu. Đa dạng hóa không xóa được phần này.'}
 ],
 main:{k:'N',label:'Số cổ phiếu trong rổ',min:1,max:40,step:1,presets:[1,5,15,30],fmt:v=>v+' mã',
  show:S=>S.N+' mã',set:(S,v)=>{S.N=v},note:S=>{const c=core(S);return 'biến động còn '+pct(c.ratio*100,0)}},
 sliders:[{k:'rho',label:'Các cổ phiếu đi cùng chiều nhau (tương quan, %)',min:0,max:90,step:5,fmt:v=>v+'%'},{k:'mu',label:'Lợi nhuận kỳ vọng mỗi năm',min:0,max:15,step:1,fmt:v=>pct(v,0)}],
 fresh:()=>({N:1,rho:30,mu:8,seed:7,one:100,port:100,mix:100,pk1:100,pkP:100,pkM:100,dd1:0,ddP:0,ddM:0,cm:0,crisis:false,blow:false,hedge:false,reb:false,t1:false,t2:false,t3:false}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {yo:k(S.N===1?0.9:0.2),ym:k(S.N>1?0.4+S.N/60:0.1),ys:k(S.hedge?0.8:0.05),cm:k(0.7),mk:k(c.rho)}},
 step(S,c){
  if(S.crisis)S.cm++;
  const zm=gauss(S),zi=gauss(S),zp=gauss(S),zb=gauss(S);
  const drift=S.mu/12-(S.crisis?3.5:0);
  const rOne=drift+c.sig*(Math.sqrt(c.rho)*zm+Math.sqrt(1-c.rho)*zi)-(S.blow?60:0);
  const rPort=drift+c.sig*(Math.sqrt(c.rho)*zm+Math.sqrt((1-c.rho)/S.N)*zp)-(S.blow?60/S.N:0);
  const rSafe=0.3+(S.crisis?1.5:0)+3*(-0.2*zm+Math.sqrt(1-0.04)*zb);
  S.blow=false;
  S.one=Math.max(0.5,S.one*(1+rOne/100));S.port=Math.max(0.5,S.port*(1+rPort/100));
  S.mix=Math.max(0.5,S.mix*(1+((1-c.w)*rPort+c.w*rSafe)/100));
  S.pk1=Math.max(S.pk1,S.one);S.pkP=Math.max(S.pkP,S.port);S.pkM=Math.max(S.pkM,S.mix);
  S.dd1=Math.max(S.dd1,(1-S.one/S.pk1)*100);S.ddP=Math.max(S.ddP,(1-S.port/S.pkP)*100);S.ddM=Math.max(S.ddM,(1-S.mix/S.pkM)*100);
  if(S.dd1>60)S.t1=true;
  if(S.N>=20&&c.ratio<0.65)S.t2=true;
  if(S.crisis&&S.cm>=6&&S.hedge&&(1-S.mix/S.pkM)*100<20&&(1-S.port/S.pkP)*100>25)S.t3=true;
 },
 check(S){if(S.t1)S.tasks[0]=1;if(S.t2)S.tasks[1]=1;if(S.t3)S.tasks[2]=1},
 actions:{blow:S=>{S.blow=true;S.play=true},crisis:S=>{S.crisis=!S.crisis;S.cm=0;S.play=true}},
 breaks:[{act:'blow',label:'Một công ty sụp (mất 60% trong tháng)'},{act:'crisis',label:'Khủng hoảng: mọi thứ cùng giảm'}],
 fuses:[{act:'hedge',label:'Giữ một nửa bằng trái phiếu, vàng'}],
 flIntro:'Ba danh mục chạy song song từ 100: một cổ phiếu, một rổ N cổ phiếu, và rổ đó trộn thêm trái phiếu, vàng. Cùng lợi nhuận kỳ vọng, nhưng đường đi rất khác nhau. Mỗi bước là một tháng.',
 overview:`<p>Rủi ro của một cổ phiếu gồm hai phần: <b>rủi ro riêng</b> của công ty và <b>rủi ro chung</b> của thị trường. Gộp nhiều cổ phiếu, các rủi ro riêng bù trừ nhau. Harry Markowitz gọi đây là "bữa trưa miễn phí duy nhất" trong tài chính, và nhận giải Nobel năm 1990 cho lý thuyết danh mục.</p>
  <p>Nhưng trong khủng hoảng, mọi thứ có xu hướng cùng giảm: tương quan tăng vọt và lợi ích đa dạng hóa giữa các cổ phiếu co lại. Lúc đó cần tài sản khác loại, như trái phiếu chính phủ hay vàng.</p>`,
 tasks:['Để danh mục một cổ phiếu sụt hơn 60% từ đỉnh.','Chọn từ 20 mã trở lên để biến động của rổ còn dưới 65% so với một cổ phiếu.','Trong khủng hoảng 6 tháng, giữ danh mục có trái phiếu, vàng giảm dưới 20% trong khi rổ chỉ có cổ phiếu giảm trên 25%.'],
 story(S,c){
  const d1=(1-S.one/S.pk1)*100,dP=(1-S.port/S.pkP)*100,dM=(1-S.mix/S.pkM)*100;
  if(S.crisis)return `<b>Khủng hoảng, tháng ${S.cm}.</b> Mọi cổ phiếu cùng giảm (tương quan ${pct(c.rho*100,0)}). Một cổ phiếu −${nf(d1,0)}%, rổ −${nf(dP,0)}%, rổ có trái phiếu, vàng −${nf(dM,0)}% từ đỉnh.`;
  return `<b>${S.N===1?'Một giỏ duy nhất.':'Rổ '+S.N+' mã.'}</b> Biến động mỗi tháng: một cổ phiếu ${pct(c.sig,1)}, rổ ${pct(c.sp,1)}${S.hedge?', có trái phiếu, vàng '+pct(c.spH,1):''}. Giá trị: ${nf(S.one,0)} / ${nf(S.port,0)} / ${nf(S.mix,0)}.`;
 },
 labels:(S,c)=>({you:'Đang có '+nf(S.mix,0),one:nf(S.one,0)+' · sụt tối đa '+nf(S.dd1,0)+'%',many:nf(S.port,0)+' · sụt tối đa '+nf(S.ddP,0)+'%',safe:S.hedge?'50% danh mục':'Chưa có',mkt:'Tương quan '+pct(c.rho*100,0),co:'Biến động '+pct(c.sig,0)+'/tháng'}),
 bad:(S,c)=>({one:S.one<S.pk1*0.6,many:S.port<S.pkP*0.75,mkt:S.crisis}),
 vis:(S,c)=>({you:{piggy:clamp(S.mix/200,0.1,0.9)},one:{smoke:clamp(S.one/200,0.03,1)},many:{bars:clamp(S.port/200,0.05,1)},safe:{gold:S.hedge?0.8:0.15},mkt:{},co:{}}),
 chartRange:[0,250],
 series:[{lab:'Một cổ phiếu',col:'#c8371e',fn:S=>S.one},{lab:'Rổ cổ phiếu',col:'#1e2235',fn:S=>S.port},{lab:'Rổ + trái phiếu, vàng',col:'#2a8c82',fn:S=>S.mix}],
 tickers:(S,c)=>[['Một mã',S.one,0],['Rổ',S.port,0],['Rổ + an toàn',S.mix,0]],
 blocks(S,c){return {
  many:'<p>Công thức: biến động rổ = biến động một mã × √(tương quan + (1 − tương quan) / N). Khi N rất lớn, chỉ còn √tương quan.</p>'+brow('Biến động so với một mã',c.ratio*100,pct(c.ratio*100,0),'t',100)+brow('Mức sàn khi N vô hạn',Math.sqrt(c.rho)*100,pct(Math.sqrt(c.rho)*100,0),'g',100),
  one:brow('Sụt tối đa',S.dd1,pct(S.dd1,0),'r',100),
  safe:brow('Sụt tối đa (có trái phiếu, vàng)',S.ddM,pct(S.ddM,0),'t',100),
  mkt:brow('Tương quan',c.rho*100,pct(c.rho*100,0),c.rho>0.6?'r':'t',100),
  co:'<p>Rủi ro riêng: phần biến động chỉ của công ty đó, không liên quan thị trường.</p>'+brow('Phần rủi ro riêng',(1-c.rho)*100,pct((1-c.rho)*100,0),'g',100),
  you:brow('Giá trị',S.mix/2.5,nf(S.mix,0),'t',100)}},
 maths(S,c){return `
  <h3>Biến động của rổ N cổ phiếu</h3><div class="eq">σ<sub>rổ</sub> = σ × √(ρ + (1 − ρ)/N) = ${nf(c.sig,1)} × √(${nf(c.rho,2)} + ${nf(1-c.rho,2)}/${S.N}) = ${pct(c.sp,2)} mỗi tháng</div>
  <h3>Thêm tài sản ít tương quan</h3><div class="eq">σ<sub>trộn</sub> = √(0,5²σ<sub>rổ</sub>² + 0,5² × 3² + 2 × 0,5 × 0,5 × (−0,2) × σ<sub>rổ</sub> × 3) = ${pct(c.spH,2)}</div>
  ${plot(n=>c.sig*Math.sqrt(c.rho+(1-c.rho)/n),1,40,S.N,x=>nf(x,0)+' mã',v=>pct(v,1),'Biến động theo số mã trong rổ')}`}
});
}
