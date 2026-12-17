{
const {nf,pct,clamp,brow,plot}=Engine.ui;
function core(S){
  const lev=S.debt/100;                                        // nợ hộ gia đình / thu nhập năm
  const ne=clamp((lev*0.45/(S.hp/100)-0.85)*1.5,0,1);           // tỷ lệ hộ có nhà rẻ hơn khoản nợ
  const svc=lev*S.rate;                           // tiền lãi phải trả / thu nhập (%)
  const stress=Math.max(0,svc-12)/30;
  const defT=clamp((1+30*ne+30*stress)*(1+(S.u-4)/6)*(S.restr?0.45:1),0.5,30);
  return {lev,ne,svc,defT,ratio:S.K};
}
Engine.run({
 id:'1.4',
 title:'Vì sao nợ của người này là tài sản của người kia?',
 nodes:{
  hh:{x:-13,z:-9,h:5,name:'Hộ gia đình đi vay',short:'Người vay',kind:'house',s:[140,80]},
  bank:{x:0,z:-9,h:5.2,name:'Ngân hàng',kind:'bank',gauge:[-5,1],gaugeColor:0x2a8c82,s:[480,80]},
  saver:{x:13,z:-9,h:5,name:'Người gửi tiết kiệm',short:'Người gửi tiền',kind:'house',s:[820,80]},
  re:{x:-12,z:9,h:7,name:'Nhà đất',kind:'office',s:[150,510]},
  firm:{x:0,z:6,h:6,name:'Doanh nghiệp',kind:'factory',s:[480,430]},
  bond:{x:12,z:9,h:3.4,name:'Trái phiếu doanh nghiệp',short:'Trái phiếu',kind:'bonds',s:[810,510]}
 },
 edges:[
  {id:'sb',a:'saver',b:'bank',m2:[650,40],m3:[6.5,-13],l:'Gửi tiết kiệm',t:'Người gửi → Ngân hàng: tiền gửi',d:'Tiền gửi của bạn là tài sản của bạn và là khoản nợ của ngân hàng.'},
  {id:'bh',a:'bank',b:'hh',m2:[310,40],m3:[-6.5,-13],l:'Cho vay mua nhà',t:'Ngân hàng → Người vay: khoản vay',d:'Khoản vay là tài sản của ngân hàng và là khoản nợ của người vay.'},
  {id:'hb',a:'hh',b:'bank',m2:[310,130],m3:[-6.5,-6],l:'Trả góp',t:'Người vay → Ngân hàng: trả lãi, gốc',d:'Tiền lãi người vay trả là nguồn để ngân hàng trả lãi cho người gửi.'},
  {id:'hr',a:'hh',b:'re',m2:[140,300],m3:[-13,0],l:'Mua nhà',t:'Người vay → Nhà đất: tài sản thế chấp',d:'Ngôi nhà là tài sản của người vay và là vật bảo đảm cho ngân hàng.'},
  {id:'fb',a:'firm',b:'bond',m2:[660,470],m3:[6,7],l:'Phát hành trái phiếu',t:'Doanh nghiệp → Trái phiếu: vay của nhà đầu tư',d:'Trái phiếu là khoản nợ của doanh nghiệp, là tài sản của người mua.'},
  {id:'sbd',a:'saver',b:'bond',m2:[820,300],m3:[13,0],l:'Mua trái phiếu',t:'Người gửi → Trái phiếu: cho doanh nghiệp vay',d:'Năm 2022 ở Việt Nam, nhiều người mua trái phiếu doanh nghiệp bất động sản rồi không được trả đúng hạn.'},
  {id:'dl',a:'hh',b:'bank',m2:[480,200],m3:[-3,-3],l:'Vỡ nợ',red:1,t:'Người vay → Ngân hàng: nợ xấu',d:'Khi người vay không trả được, tài sản của ngân hàng mất giá. Mất mát đi tiếp đến vốn ngân hàng, rồi đến người gửi nếu vốn không đủ.'},
  {id:'bf',a:'bank',b:'firm',m2:[480,260],m3:[0,-1],l:'Cho vay kinh doanh',t:'Ngân hàng → Doanh nghiệp: tín dụng',d:'Ngân hàng mất vốn thì cắt cho vay, doanh nghiệp cắt việc, người vay mất thu nhập: vòng xoáy.'}
 ],
 main:{k:'debt',label:'Nợ hộ gia đình so với thu nhập năm',min:20,max:250,step:5,presets:[40,100,150,220],fmt:v=>v+'%',
  show:S=>pct(S.debt,0),set:(S,v)=>{S.debt=v},note:S=>S.debt<60?'nhẹ':S.debt<120?'vừa':S.debt<180?'cao':'rất cao'},
 sliders:[{k:'rate',label:'Lãi vay mua nhà',min:4,max:16,step:0.5,fmt:v=>pct(v,1)},{k:'K',label:'Vốn đệm của ngân hàng (chỉnh lúc này)',min:4,max:16,step:0.5,fmt:v=>pct(v,1)}],
 fresh:()=>({debt:100,rate:9,K:10,hp:100,u:4,dr:1,crash:false,restr:false,inject:false,hiDef:false,safe:false,low:false,c0:null}),
 calc:core,
 flows(S,c){const k=v=>clamp(v,0,1);return {sb:0.6,bh:k(0.2+S.debt/300-(S.K<6?0.3:0)),hb:k(0.3+c.svc/40),hr:k(S.debt/250),fb:0.4,sbd:0.35,dl:S.dr>2.5?k(S.dr/12):0,bf:k(S.K/14)}},
 step(S,c){
  S.hp+=((S.crash?65:100+(S.debt-100)*0.05)-S.hp)*0.12;
  S.dr+=(c.defT-S.dr)*0.25;
  const loss=S.dr*0.45*(c.lev/2)/12;              // mất mát mỗi tháng, tính theo điểm % vốn
  S.K+=-loss+(S.inject?0.6:0)+0.05;
  S.K=clamp(S.K,-5,20);
  const credit=clamp((S.K-4)/6,0,1.2);
  S.u+=((4+(1-credit)*5+(S.crash?1:0))-S.u)*0.1;
  if(S.crash&&S.debt>=150&&S.dr>8)S.hiDef=true;
  if(S.crash&&S.m-S.c0>=12&&S.minK>6)S.safe=true;
  if(S.crash)S.minK=Math.min(S.minK??99,S.K);
  if(S.crash&&S.debt<=60&&S.m-S.c0>=12&&S.maxD<4)S.low=true;
  if(S.crash)S.maxD=Math.max(S.maxD??0,S.dr);
 },
 check(S){if(S.hiDef)S.tasks[0]=1;if(S.safe)S.tasks[1]=1;if(S.low)S.tasks[2]=1},
 actions:{crash:S=>{S.crash=!S.crash;S.c0=S.m;S.minK=99;S.maxD=0;S.play=true}},
 breaks:[{act:'crash',label:'Giá nhà đất giảm 35%'}],
 fuses:[{act:'restr',label:'Giãn, cơ cấu lại nợ'},{act:'inject',label:'Bơm thêm vốn cho ngân hàng'}],
 flIntro:'Mỗi khoản nợ có hai mặt: là nợ phải trả của người này và là tài sản của người kia. Cộng cả nền kinh tế lại, nợ và tài sản tài chính triệt tiêu nhau. Nhưng khi một người không trả được, mất mát truyền sang người đang giữ tài sản đó. Bồn cạnh ngân hàng là vốn đệm. Mỗi bước là một tháng.',
 overview:`<p>Khoản vay mua nhà của bạn là tài sản trên sổ sách của ngân hàng. Tiền gửi của bạn ở ngân hàng là khoản nợ của ngân hàng. Trái phiếu bạn mua là khoản nợ của doanh nghiệp phát hành. Tài chính là một mạng lưới những lời hứa trả tiền.</p>
  <p>Vì thế nợ nhiều không tự nó là thảm họa: có người nợ thì có người có. Rủi ro nằm ở chỗ khi người nợ không trả được, mất mát lan qua mạng lưới. Ngân hàng mất vốn thì cắt cho vay, doanh nghiệp cắt việc, người vay khác mất thu nhập và cũng vỡ nợ.</p>`,
 tasks:['Đẩy nợ hộ gia đình lên từ 150% thu nhập rồi cho giá nhà giảm. Xem tỷ lệ nợ xấu vượt 8%.','Cho giá nhà giảm nhưng giữ vốn ngân hàng luôn trên 6% trong 12 tháng, bằng cầu chì và vốn đệm.','Với nợ hộ gia đình từ 60% trở xuống, cho giá nhà giảm. Nợ xấu giữ dưới 4% suốt 12 tháng: nợ ít thì cú sốc nhẹ.'],
 story(S,c){
  if(S.K<4)return `<b>Ngân hàng cạn vốn.</b> Nợ xấu ${pct(S.dr,1)} đã ăn mòn vốn còn ${pct(S.K,1)}. Ngân hàng gần như ngừng cho vay, thất nghiệp lên ${pct(S.u,1)}. Người gửi tiền bắt đầu lo.`;
  if(S.crash&&S.dr>5)return `<b>Mất mát lan ra.</b> Giá nhà còn ${nf(S.hp,0)}, ${pct(c.ne*100,0)} người vay có nhà rẻ hơn khoản nợ. Nợ xấu ${pct(S.dr,1)}.`;
  if(S.crash)return `<b>Giá nhà giảm.</b> Với nợ ${pct(S.debt,0)} thu nhập, mất mát còn trong sức chịu: nợ xấu ${pct(S.dr,1)}, vốn ngân hàng ${pct(S.K,1)}.`;
  return `<b>Mạng lưới lời hứa.</b> Người vay trả lãi ${pct(c.svc,1)} thu nhập mỗi năm. Nợ xấu ${pct(S.dr,1)}, vốn ngân hàng ${pct(S.K,1)}.`;
 },
 labels:(S,c)=>({hh:'Nợ '+pct(S.debt,0),bank:'Vốn '+pct(S.K,1),saver:'Tài sản = nợ của NH',re:'Giá nhà '+nf(S.hp,0),firm:'Thất nghiệp '+pct(S.u,1),bond:'Nợ xấu '+pct(S.dr,1)}),
 bad:(S,c)=>({bank:S.K<6,hh:S.dr>5,re:S.hp<80}),
 vis:(S,c)=>({bank:{fill:clamp(S.K/14,0.02,1),fillBad:S.K<6,bad:S.K<4,dead:S.K<0,pile:clamp(S.debt/150,0.2,1.5)},hh:{piggy:clamp(0.6-S.debt/500,0.1,0.6)},saver:{piggy:0.6},firm:{smoke:clamp(1-(S.u-4)/8,0.1,1)},bond:{stack:0.8}}),
 chartRange:[0,20],
 series:[{lab:'Nợ xấu %',col:'#c8371e',fn:S=>S.dr},{lab:'Vốn ngân hàng %',col:'#2a8c82',fn:S=>S.K},{lab:'Thất nghiệp %',col:'#1e2235',fn:S=>S.u},{lab:'Giá nhà ÷10',col:'#e2a72e',fn:S=>S.hp/10}],
 tickers:(S,c)=>[['Nợ xấu',S.dr,1],['Vốn NH',S.K,1],['Giá nhà',S.hp,0],['Thất nghiệp',S.u,1]],
 blocks(S,c){const L=S.debt,H=S.hp*1.6;
  return {
  hh:'<p><b>Bảng cân đối người vay</b> (theo thu nhập năm = 100)</p>'+brow('Tài sản: nhà',H/3,nf(H,0),'t',100)+brow('Nợ: khoản vay',L/3,nf(L,0),'r',100)+brow('Phần của mình',Math.max(0,H-L)/3,nf(H-L,0),H-L<0?'r':'g',100),
  bank:'<p><b>Bảng cân đối ngân hàng</b></p>'+brow('Tài sản: cho vay',90,'100','t',100)+brow('Nợ: tiền gửi',90-S.K*0.9,nf(100-S.K,0),'r',100)+brow('Vốn',S.K*5,pct(S.K,1),S.K<6?'r':'g',100),
  saver:'<p>Tiền gửi là tài sản của bạn và là nợ của ngân hàng. Ở Việt Nam, bảo hiểm tiền gửi chi trả tối đa 125 triệu đồng mỗi người mỗi ngân hàng.</p>',
  re:brow('Giá nhà',S.hp,nf(S.hp,0),S.hp<80?'r':'t',120)+brow('Người vay có nhà rẻ hơn nợ',c.ne*100,pct(c.ne*100,0),'r',100),
  firm:brow('Thất nghiệp',S.u*6,pct(S.u,1),'r',100),
  bond:'<p>Cộng mọi bảng cân đối lại: mỗi khoản nợ của người này đúng bằng một tài sản của người kia. Của cải thật của nền kinh tế là nhà, máy móc, con người, không phải các tờ giấy nợ.</p>'}},
 maths(S,c){return `
  <h3>Tổng nợ tài chính bằng 0</h3><div class="eq">Σ tài sản tài chính − Σ nợ = 0 trên toàn nền kinh tế (tính cả nước ngoài)</div>
  <h3>Tiền lãi so với thu nhập</h3><div class="eq">${nf(S.debt,0)}% × ${pct(S.rate,1)} = <b>${pct(c.svc,1)}</b> thu nhập mỗi năm (chưa tính trả gốc)</div>
  <h3>Mất mát của ngân hàng</h3><div class="eq">Mỗi năm ≈ nợ xấu × tỷ trọng cho vay × 45% không thu hồi = ${pct(S.dr,1)} × ${nf(c.lev,2)} × 0,45 ÷ 2</div>
  ${plot(d=>clamp((1+30*clamp((d/100*0.45/(S.hp/100)-0.85)*1.5,0,1)+30*Math.max(0,d*S.rate/100-12)/30)*(1+(S.u-4)/6)*(S.restr?0.45:1),0.5,30),20,250,S.debt,x=>pct(x,0),v=>pct(v,1),'Nợ xấu dài hạn theo mức nợ (giá nhà hiện tại)')}`}
});
}
