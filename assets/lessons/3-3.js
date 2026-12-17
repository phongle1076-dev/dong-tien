{
const {nf,pct,clamp,brow,plot}=Engine.ui;
const B0=4.2,OTHER=2.4;
const ML=t=>{const y=2020+Math.floor(t/12);return `${t%12+1}/${y}`};
Engine.run({
 id:'3.3',
 title:'QE: Fed "in tiền" như thế nào?',
 nodes:{
  fed:{x:0,z:-11,h:6,name:'Fed',kind:'fed',gauge:[-5.6,1.2],gaugeColor:0xe2a72e,s:[480,70]},
  tre:{x:-13,z:-11,h:6.4,name:'Kho bạc',kind:'treasury',s:[130,70]},
  bank:{x:13,z:-9,h:5.2,name:'Ngân hàng',kind:'bank',s:[830,90]},
  bond:{x:0,z:0,h:3,name:'Trái phiếu chính phủ',short:'Trái phiếu',kind:'bonds',s:[480,300]},
  hh:{x:-13,z:7,h:5,name:'Người mua nhà',kind:'house',s:[130,470]},
  stk:{x:12,z:8,h:4.6,name:'Cổ phiếu',kind:'stocks',s:[830,470]},
  firm:{x:0,z:12,h:6,name:'Doanh nghiệp',kind:'factory',s:[480,540]}
 },
 edges:[
  {id:'tb',a:'tre',b:'bond',m2:[300,180],m3:[-7,-6],l:'Phát hành',t:'Kho bạc → Thị trường: phát hành trái phiếu',d:'Chính phủ vay bằng cách bán trái phiếu cho nhà đầu tư, không bán thẳng cho Fed.'},
  {id:'qe',a:'fed',b:'bank',m2:[655,40],m3:[7,-13.5],l:'Tạo dự trữ mới',t:'Fed → Ngân hàng: tiền dự trữ mới',d:'Fed trả tiền mua trái phiếu bằng cách ghi thêm số dư vào tài khoản dự trữ của ngân hàng. Không có tờ tiền nào được in: chỉ là một dòng trên sổ.'},
  {id:'bq',a:'bond',b:'fed',m2:[440,180],m3:[-1.5,-5],l:'Fed mua trái phiếu',t:'Thị trường → Fed: Fed mua trái phiếu',d:'Fed mua lại trái phiếu đang lưu hành từ ngân hàng và nhà đầu tư. Nhiều người mua hơn thì giá lên, lợi suất xuống.'},
  {id:'rb',a:'bank',b:'stk',m2:[900,280],m3:[15,0],l:'Đi tìm lợi suất',t:'Nhà đầu tư → Cổ phiếu: đi tìm lợi suất',d:'Người bán trái phiếu cho Fed cầm tiền mặt lãi thấp, nên đổ sang tài sản rủi ro hơn.'},
  {id:'bh',a:'bank',b:'hh',m2:[480,400],m3:[-3,-4],l:'Vay mua nhà rẻ',t:'Ngân hàng → Người mua nhà: vay rẻ',d:'Lợi suất dài hạn giảm kéo lãi vay nhà xuống. Năm 2021 lãi vay nhà 30 năm ở Mỹ xuống dưới 3%.'},
  {id:'bf',a:'bank',b:'firm',m2:[700,500],m3:[9,7],l:'Vay doanh nghiệp',t:'Ngân hàng → Doanh nghiệp',d:'Doanh nghiệp phát hành trái phiếu lãi thấp kỷ lục, đầu tư và giữ người.'},
  {id:'dash',a:'bond',b:'bank',m2:[660,200],m3:[6,-3],l:'Bán tháo lấy tiền mặt',red:1,t:'Thị trường → Tiền mặt: bán tháo',d:'Tháng 3/2020, ai cũng cần tiền mặt ngay, kể cả bán trái phiếu chính phủ. Thị trường an toàn nhất thế giới bị kẹt.'}
 ],
 main:{k:'qe',label:'Fed mua trái phiếu mỗi tháng (tỷ USD)',min:0,max:200,step:10,presets:[0,40,120,200],fmt:v=>nf(v,0),
  show:S=>nf(S.qe,0)+' tỷ',set:(S,v)=>{S.qe=v},note:(S,c)=>S.qe===0?'không mua thêm':S.qe<=60?'QE vừa phải':S.qe<=130?'mức năm 2020–2021: 120 tỷ/tháng':'mua rất mạnh'},
 monthLabel:S=>ML(S.m),
 fresh:()=>({qe:0,B:B0,panic:0,inf:false,hot:false,pi:1.8,big:false,calmed:false,panicSeen:false,hiPi:false,stkU:100,hp:100}),
 calc(S){const res=S.B-OTHER;
  const shield=S.inf?0.85:Math.min(0.85,S.qe/250);
  const p=S.panic*(1-shield);
  const y10=clamp(1.9-0.26*(S.B-B0)+1.6*p,0.4,5);
  const mort=y10+1.6;
  return {res,y10,mort,p,stock:clamp(100*(1+0.09*(S.B-B0))*(1-0.3*p),40,250),loanIdx:clamp(100*Math.exp(-0.25*(mort-3.5)),40,200)};
 },
 flows(S,c){const k=v=>clamp(v,0,1),buy=S.qe/200+(S.inf?0.6:0);
  return {tb:k(0.3+(S.hot?0.4:0)),qe:k(buy),bq:k(buy),rb:k(0.15+(S.B-B0)/6),bh:k(c.loanIdx/180),bf:k(0.25+(S.B-B0)/8-c.p*0.4),dash:c.p>0.08?k(c.p):0}},
 step(S,c){
  S.B+=S.qe/1000+(S.inf?0.45:0);
  if(S.inf)S.infM=(S.infM||0)+1;if(S.infM>=3){S.inf=false;S.infM=0}
  if(S.panic>0){S.panicSeen=true;S.panic=Math.max(0,S.panic-(S.qe>=100||S.inf?0.25:0.04));if(S.panic<0.1&&S.panicSeen)S.calmed=true}
  const demand=(S.B-6)*0.55+(S.hot?2.2:0);
  S.pi+=(1.8+Math.max(0,demand)-S.pi)/8;
  if(S.B>=7)S.big=true;if(S.pi>5)S.hiPi=true;
 },
 check(S){if(S.big)S.tasks[0]=1;if(S.panicSeen&&S.calmed)S.tasks[1]=1;if(S.hiPi)S.tasks[2]=1},
 actions:{panic:S=>{S.panic=1;S.calmed=false;S.play=true},inf:S=>{S.inf=true;S.infM=0;if(S.qe<120)S.qe=120},
  taper:S=>{S.qe=Math.max(0,S.qe-40)}},
 breaks:[{act:'panic',label:'Hoảng loạn tháng 3/2020: tháo chạy về tiền mặt'},{act:'hot',label:'Chính phủ chi mạnh khi kinh tế đã mở cửa'}],
 fuses:[{act:'inf',label:'Fed mua "không giới hạn" (23/3/2020)'},{act:'taper',label:'Giảm dần tốc độ mua (taper)'}],
 flIntro:'QE là Fed mua trái phiếu và trả bằng <b>dự trữ mới tạo ra</b>. Bồn vàng cạnh Fed là tổng tài sản của Fed. Nó càng đầy, càng nhiều dự trữ chảy vào hệ thống ngân hàng.',
 overview:`<p>Khi lãi suất đã về 0 mà kinh tế vẫn cần đỡ, Fed dùng QE (nới lỏng định lượng): mua trái phiếu chính phủ và trái phiếu thế chấp nhà ở với khối lượng lớn.</p>
  <p>Fed không in tờ tiền nào. Fed ghi thêm số dư vào tài khoản dự trữ của ngân hàng bán trái phiếu. Tài sản của Fed tăng (trái phiếu), nợ của Fed tăng đúng bằng ấy (dự trữ). Tác động chính: lợi suất dài hạn giảm, giá tài sản tăng, vay rẻ hơn.</p>`,
 tasks:['Mua 120 tỷ mỗi tháng trở lên cho tới khi tài sản của Fed vượt 7.000 tỷ USD.','Gây hoảng loạn tháng 3/2020, rồi chặn nó bằng QE mạnh hoặc mua "không giới hạn".','Để Fed mua tiếp khi chính phủ chi mạnh. Đẩy lạm phát vượt 5%, như năm 2021–2022.'],
 story(S,c){
  if(c.p>0.4)return `<b>Thị trường kẹt.</b> Ai cũng bán để lấy tiền mặt, lợi suất 10 năm vọt lên ${pct(c.y10)} dù đang khủng hoảng. Cổ phiếu rơi. Fed cần mua mạnh và nói rõ sẽ mua bao nhiêu cũng được.`;
  if(S.inf)return `<b>Mua không giới hạn.</b> Fed mua khoảng 1.500 tỷ USD trong 3 tháng. Thị trường hiểu rằng luôn có người mua cuối cùng, hoảng loạn tắt dần.`;
  if(S.pi>4)return `<b>Mặt trái xuất hiện.</b> Tài sản Fed ${nf(S.B*1000,0)} tỷ, lạm phát ${pct(S.pi,1)}. Tiền rẻ và chi tiêu mạnh gặp nguồn cung có hạn. Đến lúc giảm tốc (taper) rồi chuyển sang QT ở bài sau.`;
  if(S.qe>0)return `<b>QE đang chạy.</b> Mỗi tháng thêm ${nf(S.qe,0)} tỷ dự trữ. Lợi suất 10 năm ${pct(c.y10)}, lãi vay nhà ${pct(c.mort,1)}, cổ phiếu ${nf(c.stock,0)}.`;
  return `<b>Đầu năm 2020.</b> Fed giữ ${nf(S.B*1000,0)} tỷ USD tài sản. Kéo thanh trượt để bắt đầu mua, hoặc bấm nút hoảng loạn để thấy vì sao Fed phải ra tay.`;
 },
 labels:(S,c)=>({fed:'Tài sản '+nf(S.B,1)+' nghìn tỷ',tre:S.hot?'Chi mạnh':'Phát hành',bank:'Dự trữ '+nf(c.res,1)+' nghìn tỷ',bond:'Lợi suất 10N '+pct(c.y10),hh:'Vay nhà '+pct(c.mort,1),stk:'Chỉ số '+nf(c.stock,0),firm:'Lạm phát '+pct(S.pi,1)}),
 bad:(S,c)=>({bond:c.p>0.3,firm:S.pi>5}),
 vis:(S,c)=>({fed:{dial:S.qe/200,fill:clamp((S.B-3)/6.5,0.05,1)},bank:{pile:clamp(c.res/5,0.1,1)},bond:{stack:clamp(1.25-c.y10/4,0.3,1.2)},hh:{piggy:clamp(0.9-c.mort/10,0.2,1)},stk:{bars:c.stock/110},firm:{smoke:clamp(0.4+S.pi/8,0.3,1)}}),
 chartRange:[0,10],
 series:[{lab:'Tài sản Fed',col:'#e2a72e',fn:S=>S.B},{lab:'Lợi suất 10N',col:'#1e2235',fn:(S)=>clamp(1.9-0.26*(S.B-B0)+1.6*S.panic*(1-(S.inf?0.85:Math.min(0.85,S.qe/250))),0.4,5)},{lab:'Lạm phát',col:'#c8371e',fn:S=>S.pi}],
 tickers:(S,c)=>[['Tài sản Fed',S.B*1000,0],['Lợi suất 10N',c.y10,2],['Cổ phiếu',c.stock,0],['Lạm phát',S.pi,1]],
 blocks(S,c){return {
  fed:'<div class="sub">Tài sản</div>'+brow('Trái phiếu',S.B*10,nf(S.B,2),'g',100)+'<div class="sub">Nguồn vốn</div>'+brow('Dự trữ ngân hàng',c.res*10,nf(c.res,2),'t',100)+brow('Tiền mặt, khác',OTHER*10,nf(OTHER,2),'',100)+'<p class="note">Đơn vị: nghìn tỷ USD. Hai bên luôn bằng nhau: mỗi đồng trái phiếu Fed mua tạo ra đúng một đồng dự trữ.</p>',
  bank:brow('Dự trữ tại Fed',c.res,nf(c.res,2),'t',7)+'<p class="note">Dự trữ chỉ nằm trong hệ thống ngân hàng, người dân không tiêu trực tiếp được. Nó ảnh hưởng tới kinh tế qua lãi suất và giá tài sản.</p>',
  bond:brow('Lợi suất 10 năm',c.y10,pct(c.y10),'k',5)+brow('Fed nắm giữ',S.B,nf(S.B,2),'g',10),
  tre:'<p>Kho bạc vẫn bán trái phiếu cho nhà đầu tư như thường. Luật cấm Fed mua thẳng từ Kho bạc, Fed chỉ mua lại trên thị trường.</p>',
  hh:brow('Lãi vay nhà',c.mort,pct(c.mort,1),'r',7)+brow('Lượng vay',c.loanIdx,nf(c.loanIdx,0),'t',200),
  stk:brow('Chỉ số',c.stock,nf(c.stock,0),'t',250),
  firm:brow('Lạm phát',Math.max(0,S.pi),pct(S.pi,1),'r',10)}},
 maths(S,c){return `
  <h3>Bảng cân đối của Fed luôn cân</h3><div class="eq">Tài sản ${nf(S.B,2)} = Dự trữ ${nf(c.res,2)} + Tiền mặt và khác ${nf(OTHER,2)} (nghìn tỷ USD)</div>
  <h3>QE kéo lợi suất xuống thế nào</h3><p>Mô hình trong bài: mỗi 1.000 tỷ USD Fed mua thêm làm lợi suất 10 năm giảm khoảng 0,26 điểm. Các nghiên cứu về QE ở Mỹ cho kết quả cùng cỡ.</p>
  <div class="eq">y₁₀ ≈ 1,9% − 0,26·(${nf(S.B,2)} − ${B0}) + hoảng loạn = <b>${pct(c.y10)}</b></div>
  ${plot(b=>clamp(1.9-0.26*(b-B0),0.4,5),4,9,S.B,x=>nf(x,1),v=>pct(v,1),'Lợi suất theo tài sản Fed')}
  <h3>Lãi vay nhà</h3><div class="eq">lãi vay nhà ≈ lợi suất 10 năm + 1,6% = <b>${pct(c.mort,2)}</b></div>`}
});
}
