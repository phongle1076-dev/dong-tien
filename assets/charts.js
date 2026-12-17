/* DTChart: biểu đồ SVG nhỏ, có rê chuột xem số, bật tắt từng đường, dùng cho sa bàn và phần phân tích. */
(function(){
const NS='http://www.w3.org/2000/svg';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmtN=(v,d)=>{if(v==null||isNaN(v))return '–';const s=(+v).toFixed(d).split('.');s[0]=s[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return s.join(',')};
function nice(lo,hi,n){const span=hi-lo||1,step0=span/n,mag=Math.pow(10,Math.floor(Math.log10(step0))),f=step0/mag,step=(f<1.5?1:f<3?2:f<7?5:10)*mag;return {lo:Math.floor(lo/step)*step,hi:Math.ceil(hi/step)*step,step}}
/* spec: {x:[nhãn], series:[{name,col,data,dash}], type:'line'|'bar', yMin,yMax, unit, dec, h, bands:[{from,to,label,col}], pad (số điểm tối thiểu), note} */
function draw(box,spec){
  const st=box._st||(box._st={hid:new Set(),hov:null});
  if(!box._built){box.classList.add('dch');box.innerHTML=`<div class="dch-w"><svg role="img"></svg><div class="dch-tip" hidden></div></div><div class="dch-lg"></div>`;box._built=true;
    const svg=box.querySelector('svg');
    const mv=e=>{const s=box._spec,r=svg.getBoundingClientRect(),x=(e.touches?e.touches[0].clientX:e.clientX)-r.left;const g=box._geo;if(!g)return;
      const i=Math.round((x-g.l)/g.dx);st.hov=i>=0&&i<s.x.length?i:null;draw(box,s)};
    svg.addEventListener('mousemove',mv);svg.addEventListener('touchstart',mv,{passive:true});
    svg.addEventListener('mouseleave',()=>{st.hov=null;draw(box,box._spec)});
    box.querySelector('.dch-lg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;
      const vis=box._spec.series.filter(s=>!st.hid.has(s.name));if(st.hid.has(k))st.hid.delete(k);else if(vis.length>1)st.hid.add(k);draw(box,box._spec)})}
  box._spec=spec;
  const svg=box.querySelector('svg'),tip=box.querySelector('.dch-tip'),lg=box.querySelector('.dch-lg');
  const W=svg.clientWidth||box.clientWidth||320,H=spec.h||svg.clientHeight||170;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.height=H+'px';
  svg.setAttribute('aria-label',spec.title||'Biểu đồ');
  const ser=spec.series.filter(s=>!st.hid.has(s.name)),n=Math.max(spec.pad||0,spec.x.length),bar=spec.type==='bar';
  const all=ser.flatMap(s=>s.data.filter(v=>v!=null));
  let lo=spec.yMin!=null?spec.yMin:Math.min(0,...all),hi=spec.yMax!=null?spec.yMax:Math.max(...all,lo+1);
  const nk=spec.yMin!=null&&spec.yMax!=null?{lo,hi,step:(hi-lo)/4}:nice(lo,hi,4);lo=nk.lo;hi=nk.hi;
  const dec=spec.dec??(hi-lo<10?1:0),yl=fmtN(hi,dec).length;
  const p={l:Math.max(24,yl*6.5+10),r:12,t:10,b:22};
  const dx=(W-p.l-p.r)/Math.max(1,bar?n:n-1),X=i=>p.l+(bar?(i+0.5)*dx:i*dx),Y=v=>H-p.b-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*(H-p.t-p.b);
  box._geo={l:bar?p.l+dx/2:p.l,dx};
  let o='';
  for(const b of spec.bands||[]){const i0=spec.x.indexOf(b.from),i1=spec.x.indexOf(b.to);if(i0<0)continue;const x0=bar?X(i0)-dx/2:X(i0),x1=i1<0?W-p.r:bar?X(i1)+dx/2:X(i1);
    o+=`<rect x="${x0}" y="${p.t}" width="${Math.max(0,x1-x0)}" height="${H-p.t-p.b}" fill="${b.col||'#e2a72e'}" opacity=".10"/><text x="${x0+4}" y="${p.t+11}" font-size="10" fill="#6b6658">${esc(b.label)}</text>`}
  for(let g=lo;g<=hi+1e-9;g+=nk.step)o+=`<line x1="${p.l}" x2="${W-p.r}" y1="${Y(g)}" y2="${Y(g)}" stroke="#e6ddca"/><text x="${p.l-5}" y="${Y(g)+3.5}" font-size="10" fill="#6b6658" text-anchor="end">${fmtN(g,dec)}</text>`;
  if(lo<0)o+=`<line x1="${p.l}" x2="${W-p.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="#b9ad93"/>`;
  const lw=Math.max(...spec.x.map(t=>String(t).length))*5.6+10,every=Math.max(1,Math.ceil(lw*1.3/dx)),last=spec.x.length-1;
  spec.x.forEach((t,i)=>{if(i===last||(i%every===0&&X(last)-X(i)>=lw*1.5))o+=`<text x="${X(i)}" y="${H-6}" font-size="10" fill="#6b6658" text-anchor="${bar?'middle':i===0?'start':i===spec.x.length-1?'end':'middle'}">${esc(t)}</text>`});
  if(bar){const bw=Math.max(3,dx*0.72/ser.length);ser.forEach((s,j)=>s.data.forEach((v,i)=>{if(v==null)return;const x=X(i)-dx*0.36+j*bw,y=Y(Math.max(0,v)),y0=Y(Math.min(0,v));
      o+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw-1).toFixed(1)}" height="${Math.max(0.5,y0-y).toFixed(1)}" rx="2" fill="${s.col}" opacity="${st.hov==null||st.hov===i?1:0.45}"${s.est&&s.est.includes(i)?' stroke="#1e2235" stroke-dasharray="3 2"':''}/>`}))}
  else ser.forEach(s=>{let d='',pen=false;s.data.forEach((v,i)=>{if(v==null){pen=false;return}d+=(pen?'L':'M')+X(i).toFixed(1)+','+Y(v).toFixed(1);pen=true});
      o+=`<path d="${d}" fill="none" stroke="${s.col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"${s.dash?' stroke-dasharray="5 4"':''}/>`;
      const li=s.data.length-1;if(s.data[li]!=null&&st.hov==null)o+=`<circle cx="${X(li)}" cy="${Y(s.data[li])}" r="3" fill="${s.col}"/>`});
  const hv=st.hov;
  if(hv!=null&&hv<spec.x.length){o+=`<line x1="${X(hv)}" x2="${X(hv)}" y1="${p.t}" y2="${H-p.b}" stroke="#1e2235" stroke-width="1" stroke-dasharray="3 3"/>`;
    if(!bar)ser.forEach(s=>{const v=s.data[hv];if(v!=null)o+=`<circle cx="${X(hv)}" cy="${Y(v)}" r="4" fill="#fff" stroke="${s.col}" stroke-width="2"/>`});
    tip.hidden=false;tip.innerHTML=`<b>${esc(spec.x[hv])}</b>`+ser.map(s=>`<div><i style="background:${s.col}"></i>${esc(s.name)}<em>${fmtN(s.data[hv],s.dec??spec.dec??1)}${spec.unit?'\u202f'+esc(spec.unit):''}</em></div>`).join('');
    const tw=tip.offsetWidth||140;tip.style.left=Math.min(W-tw-4,Math.max(4,X(hv)+(X(hv)>W/2?-tw-10:10)))+'px';tip.style.top=p.t+'px'}else tip.hidden=true;
  svg.innerHTML=o;
  lg.innerHTML=spec.series.map(s=>`<button type="button" data-k="${esc(s.name)}" aria-pressed="${!st.hid.has(s.name)}" class="${st.hid.has(s.name)?'off':''}"><i style="background:${s.col}"></i>${esc(s.name)}${!bar&&s.data.length?` <em>${fmtN(s.data[s.data.length-1],s.dec??spec.dec??1)}</em>`:''}</button>`).join('');
}
function mountAll(root){(root||document).querySelectorAll('[data-dchart]').forEach(el=>{if(el._spec)return;try{draw(el,JSON.parse(el.getAttribute('data-dchart')))}catch(e){console.warn(e)}})}
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>document.querySelectorAll('.dch').forEach(b=>b._spec&&draw(b,b._spec)),150)});
/* Dùng trong guides: DTChart.fig({...}) trả về HTML một hình có tiêu đề và nguồn. */
function fig(spec){return `<figure class="dfig"><figcaption>${esc(spec.title)}</figcaption><div data-dchart="${esc(JSON.stringify(spec))}"></div>${spec.note?`<p class="note">${spec.note}</p>`:''}</figure>`}
window.DTChart={draw,mountAll,fig};
})();
