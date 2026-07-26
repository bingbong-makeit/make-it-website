const qs=(s,c=document)=>c.querySelector(s),qsa=(s,c=document)=>[...c.querySelectorAll(s)];
const escapeHTML=value=>String(value??'').replace(/[&<>'"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
const normalPath=value=>String(value||'').replace(/^\//,'');
let siteEmail='hello@makeit.example';
let revealObserver;

function observeReveals(){
  if(!('IntersectionObserver' in window)){qsa('.reveal').forEach(el=>el.classList.add('visible'));return}
  if(!revealObserver){
    revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}
    }),{threshold:.12});
  }
  qsa('.reveal:not(.visible)').forEach(el=>revealObserver.observe(el));
}
function text(id,value){const el=qs('#'+id);if(el&&value!==undefined&&value!==null)el.textContent=value}
function html(id,value){const el=qs('#'+id);if(el&&value!==undefined&&value!==null)el.innerHTML=value}
function link(id,label,href){const el=qs('#'+id);if(!el)return;if(label){const span=el.querySelector('span');span?span.textContent=label:el.textContent=label}if(href)el.href=href}

function applySite(data){
  if(!data)return;
  const brand=data.brand||{},seo=data.seo||{},nav=data.navigation||{},hero=data.hero||{},work=data.work||{},services=data.services||{},process=data.process||{},contact=data.contact||{},footer=data.footer||{};
  document.title=seo.title||document.title;
  const meta=qs('#metaDescription');if(meta&&seo.description)meta.content=seo.description;
  qsa('#brandLogo,#footerLogo').forEach(img=>{if(brand.logo)img.src=normalPath(brand.logo);img.alt=brand.name||'Brand'});
  const navCta=qs('#navCta');if(navCta){navCta.textContent=nav.cta_text||navCta.textContent;navCta.href=nav.cta_link||'#contact'}
  text('heroEyebrow',hero.eyebrow);
  if(hero.headline_first||hero.headline_highlight)html('heroHeadline',`${escapeHTML(hero.headline_first||'')}<br><span class="gradient-text">${escapeHTML(hero.headline_highlight||'')}</span>`);
  text('heroDescription',hero.description);link('heroPrimary',hero.primary_button,hero.primary_link);link('heroSecondary',hero.secondary_button,hero.secondary_link);
  text('websiteCardLabel',hero.website_card_label);text('websiteCardTitle',hero.website_card_title);text('websiteCardText',hero.website_card_text);
  text('videoCardLabel',hero.video_card_label);text('videoCardTitle',hero.video_card_title);text('videoCardText',hero.video_card_text);
  const rail=qs('#capabilityRail');if(rail&&Array.isArray(hero.capabilities))rail.innerHTML=hero.capabilities.map((item,i)=>`<span>${escapeHTML(item)}</span>${i<hero.capabilities.length-1?'<i></i>':''}`).join('');
  text('workEyebrow',work.eyebrow);if(work.heading)html('workHeading',escapeHTML(work.heading).replace(' start ','<br>start '));text('workDescription',work.description);
  text('servicesEyebrow',services.eyebrow);if(services.heading)html('servicesHeading',escapeHTML(services.heading).replace(' Strong ','<br>Strong '));text('servicesDescription',services.description);
  const serviceList=qs('#serviceList');if(serviceList&&Array.isArray(services.items))serviceList.innerHTML=services.items.map(item=>`<article class="service-item reveal"><span>${escapeHTML(item.number)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p><b>${escapeHTML(item.keywords)}</b></article>`).join('');
  text('processEyebrow',process.eyebrow);if(process.heading)html('processHeading',escapeHTML(process.heading).replace(' to ','<br>to '));text('processDescription',process.description);
  const processSteps=qs('#processSteps');if(processSteps&&Array.isArray(process.items))processSteps.innerHTML=process.items.map(item=>`<li><span>${escapeHTML(item.number)}</span><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></div></li>`).join('');
  text('contactEyebrow',contact.eyebrow);if(contact.heading)html('contactHeading',escapeHTML(contact.heading).replace(' worth ','<br>worth '));text('contactDescription',contact.description);
  siteEmail=contact.email||siteEmail;const email=qs('#contactEmail');if(email){email.href=`mailto:${siteEmail}`;email.textContent=`${siteEmail} ↗`}
  text('submitButtonText',contact.submit_button);text('formNote',contact.form_note);
  const serviceSelect=qs('#serviceSelect');if(serviceSelect&&Array.isArray(contact.service_options))serviceSelect.innerHTML=contact.service_options.map(option=>`<option>${escapeHTML(option)}</option>`).join('');
  text('footerTagline',brand.tagline);text('backToTop',footer.back_to_top);
  const copyright=qs('#footerCopyright');if(copyright)copyright.innerHTML=`© <span id="year">${new Date().getFullYear()}</span> ${escapeHTML(brand.name||'Make it')}`;
  observeReveals();
}

function projectCard(project){
  const type=project.type==='video'?'video':'website';
  const title=escapeHTML(project.title);const category=escapeHTML(project.category||type);const button=escapeHTML(project.button|| (type==='video'?'Play video ↗':'Open project ↗'));
  const image=`<div class="project-media"><img src="${escapeHTML(normalPath(project.thumbnail))}" alt="${escapeHTML(project.alt||project.title)}">${type==='video'?'<span class="card-play">▶</span>':''}</div>`;
  const meta=`<div class="project-meta"><div><span>${category}</span><h3>${title}</h3></div><b>${button}</b></div>`;
  if(type==='video'){
    const video=project.video_file||project.video_url||'';
    if(/^https?:\/\//.test(video))return `<article class="project-card reveal" data-type="video"><a href="${escapeHTML(video)}" target="_blank" rel="noopener">${image}${meta}</a></article>`;
    return `<article class="project-card reveal video-project" data-type="video" data-video="${escapeHTML(normalPath(video))}" data-title="${title}"><button type="button" class="video-open">${image}${meta}</button></article>`;
  }
  return `<article class="project-card reveal" data-type="website"><a href="${escapeHTML(project.link||'#')}" ${project.new_tab!==false?'target="_blank" rel="noopener"':''}>${image}${meta}</a></article>`;
}
function renderProjects(projects){
  const grid=qs('#projectGrid');if(!grid||!Array.isArray(projects))return;
  const visible=projects.filter(p=>p.published!==false).sort((a,b)=>(a.order||999)-(b.order||999));
  grid.innerHTML=visible.map(projectCard).join('');observeReveals();applyCurrentFilter();
}
async function loadCMS(){
  try{
    const stamp=Date.now();
    const [siteRes,projectRes]=await Promise.all([fetch(`content/site.json?v=${stamp}`),fetch(`content/projects.json?v=${stamp}`)]);
    if(!siteRes.ok||!projectRes.ok)throw new Error('Content files could not be loaded');
    applySite(await siteRes.json());renderProjects(await projectRes.json());
  }catch(error){
    console.info('Using built-in fallback content. For editable JSON preview, run the site through a local web server.',error);
    observeReveals();
  }
}

const glow=qs('.cursor-glow');window.addEventListener('pointermove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});
const toggle=qs('.menu-toggle'),nav=qs('.nav-links');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open))});qsa('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');document.body.classList.remove('menu-open')}));
let activeFilter='all';function applyCurrentFilter(){qsa('.project-card').forEach(card=>card.classList.toggle('hidden',activeFilter!=='all'&&card.dataset.type!==activeFilter))}
qsa('.filter').forEach(btn=>btn.addEventListener('click',()=>{qsa('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;applyCurrentFilter()}));
const modal=qs('.video-modal'),modalVideo=qs('#modalVideo'),modalTitle=qs('#modalTitle');function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modalVideo.pause();modalVideo.removeAttribute('src');modalVideo.load()}
document.addEventListener('click',e=>{const card=e.target.closest('.video-project');if(!card)return;modalTitle.textContent=card.dataset.title;modalVideo.src=normalPath(card.dataset.video);modal.classList.add('open');modal.setAttribute('aria-hidden','false');modalVideo.play().catch(()=>{})});
qs('.modal-close')?.addEventListener('click',closeModal);qs('.modal-backdrop')?.addEventListener('click',closeModal);window.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.addEventListener('pointermove',e=>{const btn=e.target.closest('.magnetic');if(!btn)return;const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.08}px,${(e.clientY-r.top-r.height/2)*.1}px)`});document.addEventListener('pointerout',e=>{const btn=e.target.closest('.magnetic');if(btn)btn.style.transform=''});
qs('#contactForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  data.append('access_key', '207c0c4a-794c-4edc-8d8c-eeb3b63f173d');
  data.append('subject', `Project enquiry: ${data.get('service')}`);
  const noteEl = qs('#formNote');
  if (noteEl) noteEl.textContent = 'Sending...';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    });
    const result = await res.json();
    if (result.success) {
      form.reset();
      if (noteEl) noteEl.textContent = "Thanks — we've received your enquiry and will be in touch shortly.";
    } else {
      if (noteEl) noteEl.textContent = 'Something went wrong. Please try again.';
    }
  } catch {
    if (noteEl) noteEl.textContent = 'Something went wrong. Please try again.';
  }
});
const year=qs('#year');if(year)year.textContent=new Date().getFullYear();observeReveals();loadCMS();
