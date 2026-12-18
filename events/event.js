{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate=d=>{if(!/^\d{4}-\d\d-\d\d$/.test(d))return d;const [y,m,day]=d.split('-').map(Number);return new Date(y,m-1,day).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})};
const mmss=s=>`${Math.floor(s/60)}:${String(Math.round(s%60)).padStart(2,'0')}`;
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const counts=e=>{const p=e.media.filter(m=>m.t==='photo').length,v=e.media.length-p;return [p&&plural(p,'photo'),v&&plural(v,'video')].filter(Boolean).join(' · ')};
const EV=window.EVENTS||[];

const navEl=document.querySelector('nav.top');
const onScroll=()=>navEl.classList.toggle('sc',scrollY>8);addEventListener('scroll',onScroll,{passive:true});onScroll();

const list=document.getElementById('elist');
if(list){
  list.innerHTML=EV.length?EV.map(e=>`<a class="ecard" href="/events/${esc(e.slug)}/">
    <div class="pic"><img src="/events/${esc(e.slug)}/media/${esc(e.cover)}" alt="${esc(e.name)}"></div>
    <div class="txt"><span class="when">${esc(e.part)} · ${esc(fmtDate(e.date))}</span><h2>${esc(e.name)}</h2><p class="where">${esc(e.venue)}</p><p class="count">${esc(counts(e))}</p><span class="go">See the photos and videos</span></div></a>`).join(''):'<p class="empty">No events yet.</p>';
}

const slug=document.body.dataset.event;
const ev=slug&&EV.find(e=>e.slug===slug);
if(ev){
  const base=`/events/${ev.slug}/media/`;
  document.getElementById('ename').textContent=ev.name;
  document.getElementById('epart').textContent=ev.part;
  document.getElementById('eintro').textContent=ev.intro;
  document.getElementById('emeta').innerHTML=`<div><b>${esc(fmtDate(ev.date))}</b>Date</div><div><b>${esc(ev.venue)}</b>Venue</div><div><b>${esc(counts(ev))}</b>Photos and videos</div>`;
  const play='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const grid=document.getElementById('grid');
  grid.innerHTML=ev.media.map((m,i)=>`<button type="button" class="tile" data-i="${i}" data-t="${m.t}" aria-label="${m.t==='video'?'Play video':'View photo'}: ${esc(m.alt)}">
    <img src="${base}${esc(m.t==='video'?m.poster:m.src)}" alt="${esc(m.alt)}" loading="lazy">
    ${m.t==='video'?`<span class="badge">${play}${esc(mmss(m.dur))}</span>`:''}</button>`).join('');
  const tabs=[...document.querySelectorAll('.tabs button')];
  let shown=ev.media.map((_,i)=>i);
  tabs.forEach(b=>b.addEventListener('click',()=>{
    tabs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    const f=b.dataset.f;shown=[];
    grid.querySelectorAll('.tile').forEach(t=>{const on=f==='all'||t.dataset.t===f;t.hidden=!on;if(on)shown.push(+t.dataset.i)});
  }));
  const dlg=document.getElementById('lb'),stage=document.getElementById('stage'),cap=document.getElementById('lbcap');
  let cur=0;
  function show(pos){
    cur=(pos+shown.length)%shown.length;const m=ev.media[shown[cur]];
    stage.querySelector('video')?.pause();
    stage.innerHTML=m.t==='video'
      ?`<video src="${base}${esc(m.src)}" poster="${base}${esc(m.poster)}" controls autoplay playsinline preload="metadata"></video>`
      :`<img src="${base}${esc(m.src)}" alt="${esc(m.alt)}">`;
    cap.textContent=`${m.alt} · ${cur+1} of ${shown.length}`;
  }
  function close(){stage.querySelector('video')?.pause();stage.innerHTML='';dlg.close()}
  grid.addEventListener('click',e=>{const t=e.target.closest('.tile');if(!t)return;show(shown.indexOf(+t.dataset.i));try{dlg.showModal()}catch(err){dlg.setAttribute('open','')}});
  document.getElementById('lbx').addEventListener('click',close);
  document.getElementById('lbp').addEventListener('click',()=>show(cur-1));
  document.getElementById('lbn').addEventListener('click',()=>show(cur+1));
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);if(e.key==='Escape'){e.preventDefault();close()}});
  dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.classList.contains('lb')||e.target===stage)close()});
}
}
