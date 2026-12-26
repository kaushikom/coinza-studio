const designs = ['Studio','Loop','Circle'];
const requestedDesign = new URLSearchParams(location.search).get('design');
const design = designs.find(name => name.toLowerCase() === requestedDesign) || (requestedDesign === 'index' ? 'Loop' : 'Studio');
document.body.className = design.toLowerCase();
document.title = 'Coinza · ' + design + ' — Watch ads. Get Paid.';
document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).getPropertyValue('--bg').trim();
const switcher = `<nav class="designs" id="top" aria-label="Choose a design">${designs.map(name =>
  `<a href="?design=${name.toLowerCase()}" ${design === name ? 'aria-current="page"' : ''}>${name}</a>`
).join('')}</nav>`;

const icons = {
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  shield:'<path d="M12 2 3 5v6q0 7 9 11 9-4 9-11V5Z"/><path d="m8 11 3 3 5-5"/>',
  play:'<path d="M7 4.5a1 1 0 0 1 1.5-.85l12 7.5a1 1 0 0 1 0 1.7l-12 7.5a1 1 0 0 1-1.5-.85Z" fill="currentColor" stroke="none"/>',
  ads:'<rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 9v6l5-3z" fill="currentColor"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  wallet:'<path d="M20 9V7H5a2 2 0 0 1 0-4h12m-14 2v13a3 3 0 0 0 3 3h14v-4"/><rect x="14" y="10" width="8" height="6" rx="2"/><path d="M17 13h.1"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M9 15l2 2 4-4"/>',
  spark:'<path d="M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z" fill="currentColor"/><path d="M19 2v6m-3-3h6"/>',
  tick:'<path d="m4 12 5 5L20 6"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  menu:'<path d="M3 7h18M3 17h18"/>',
  star:'<path d="M12 2 15 8.5l7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1Z" fill="currentColor"/>',
  chat:'<path d="M21 12a9 9 0 0 1-12 8.5L3 22l1.4-5.3A9 9 0 1 1 21 12Z"/><path d="M8 12h.1m4 0h.1m4 0h.1"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.2"/>',
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${icons[name]}</svg>`;
const logo = `<a class="brand" href="#top" aria-label="Coinza home"><svg aria-hidden="true" viewBox="0 0 44 44"><path d="M36 11.5a17.5 17.5 0 1 0 0 21" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M18 13.7q0-1.8 1.7-.9l14 8.1q1.6 1.1 0 2.2l-14 8.1q-1.7.9-1.7-.9Z" fill="currentColor"/></svg>Coinza</a>`;
const links = '<a href="#how">How it works</a><a href="#dashboard">Dashboard</a><a href="#tiers">Fees & payouts</a><a href="#payments">Payments</a><a href="#faq">FAQs</a>';
const sample = `<button class="sample" data-demo><i>${icon('play')}</i>Try a sample ad</button>`;
const earningsButton = `<button class="btn" data-calc>Check my earnings</button>`;
const tiers = [
  ['Starter','Everyday products',2000],
  ['Plus','Higher-priced products',5000],
  ['Premium','Top-end products',10000]
];
const privateTiers = [
  ['Select',20000],
  ['Signature',50000]
];
const payoutFor = fee => fee * 1.5;
const money = n => '₹' + n.toLocaleString('en-IN');
const amounts = fee => {
  const total = payoutFor(fee);
  return `<dl class="amounts"><dt>Upfront fee</dt><dd>${money(fee)}</dd>
    <dt>Proposed payout</dt><dd>${money(total)}</dd></dl>
    <p class="net">Includes your ${money(fee)} fee. Earnings after the fee would be <b>${money(total-fee)}</b>.</p>`;
};
const people = [
  ['Ananya Rao','Schoolteacher','Bengaluru','Can I complete ten reviews each day, even when I have homework to mark?'],
  ['Karan Mehta','Accountant','Mumbai','How much of the total payout would be left after I subtract the upfront fee?'],
  ['Riya Sharma','Pharmacist','Jaipur','My shifts change every week. What happens to my fee if I miss a review?'],
  ['Arjun Nair','IT support specialist','Kochi','Can I try a sample on my phone before deciding whether to take part?'],
  ['Meera Das','Boutique owner','Kolkata','Would I have to pay more for a different group of products?'],
  ['Vikram Shah','Shopkeeper','Pune','How would I confirm the payment has reached my bank account?']
];
const face = i => `<span class="face f${i}" aria-hidden="true"></span>`;
const products = ['Orange running shoes','Red headphones','Sparkling lemon drink'];
const studio = design === 'Studio';
const loop = design === 'Loop';
const stats = [['date','15 days','Duration'],['ads','~10 ads','Per day'],['layers',tiers.length+privateTiers.length+' tiers','Campaign levels'],['wallet',money(tiers[0][2]),'Starting fee']];
const statsBar = `<div class="stats"><div class="wrap">${stats.map(([type,title,label])=>`<div><i>${icon(type)}</i><span><b>${title}</b>${label}</span></div>`).join('')}</div></div>`;
const studioDeck = `<div class="deck" role="region" aria-label="Sample ads" aria-roledescription="carousel">
  ${products.map((product,i)=>`<div class="poster p${i}" data-slot="${i}" aria-hidden="true"></div>`).join('')}
  <div class="ad-tools">
    <button class="ad-count" aria-label="Pause ad rotation"></button>
    <button class="next-ad" aria-label="Show next ad"></button>
    <div class="votes"><button data-vote="Skip">${icon('close')} Skip</button><button data-vote="Watch">${icon('play')} Watch</button></div>
  </div>
</div>`;
const loopArt = `
  <div class="art">
    <div class="backdrop"></div>
    <div class="model"><img src="assets/hero.webp" alt="A woman wearing headphones smiling at her phone"></div>
    <svg class="rays" viewBox="0 0 65 62" aria-hidden="true"><path d="M9 34 4 7M24 40 40 6M36 54l24-12"/></svg>
    <svg class="doodle" viewBox="0 0 120 94" aria-hidden="true"><path d="M5 5C-9 75 89 83 80 42C75 17 45 37 58 64Q73 93 113 79M101 67l14 12-11 12"/></svg>
    <button data-demo class="video" aria-label="Try the trainer ad"><span class="shoe"><i>${icon('play')}</i><span class="progress"></span></span></button>
    <button data-demo="0" class="rating" aria-label="Try rating an ad"><b>Rate this ad</b><span>${icon('star').repeat(5)}</span><svg class="cursor" viewBox="0 0 38 43" aria-hidden="true"><path d="M2 2 34 18l-13 3 9 14-6 4-9-15-9 10Z" fill="#201938" stroke="white" stroke-width="3" stroke-linejoin="round"/></svg></button>
    <span class="shine" aria-hidden="true">✦</span>
  </div>`;
const portrait = (side, person, badge) => `<div class="portrait ${side}" aria-hidden="true">${face(person)}<i>${icon(badge)}</i></div>`;
const underline = '<svg viewBox="0 0 330 26" preserveAspectRatio="none" aria-hidden="true"><path d="M3 18Q125-8 323 9Q335 12 325 15C221 10 116 19 55 24Q51 24 56 21L95 14Q40 17 5 23Q-1 23 3 18" fill="currentColor"/></svg>';
const hero = `
<section class="wrap hero">
  ${design === 'Circle' ? portrait('left',0,'chat') : ''}
  <div class="lead">
    ${loop ? `<span class="pill">${icon('spark')}Paid ad reviews in India</span>` : '<div class="kicker"><span></span> Coinza &nbsp; / &nbsp; 15-day programme</div>'}
    <h1>Watch ads. <br><em>Get Paid.${loop ? underline : ''}</em></h1>
    <p>Review about 10 ads a day for 15 days. Try a sample on your phone and see what you could earn after fees.</p>
    <div class="actions">${earningsButton}${studio ? '<a class="text-link" href="#how">How it works</a>' : sample}</div>
    <small>Upfront fee from ₹2,000 · Payouts aren’t guaranteed</small>
  </div>
  ${studio ? studioDeck : loop ? loopArt : portrait('right',3,'play')}
</section>
${studio ? `<div class="ticker"><div class="wrap">${['15 days','~10 ads daily','5 tiers','Fee from ₹2,000'].map(t=>`<span>${icon('spark')}${t}</span>`).join('')}</div></div>` : statsBar}`;
const steps = [
  ['layers','Compare tiers','Compare the products you’ll see, the upfront fee and the proposed payout for each tier.'],
  ['ads','Watch and review','Watch around 10 ads each day. Tell brands what caught your eye, what you remember and what you’d change.'],
  ['wallet','Complete all 15 days','Submit every assigned review over 15 days to qualify for your tier’s proposed payout.']
];
const how = `<section class="wrap block how" id="how"><div class="heading"><div><div class="kicker">How it works</div><h2>Watch. Rate. Repeat.</h2></div>${sample}</div>
<div class="cards">${steps.map(([i,t,p],n)=>`<article><div class="row"><i>${icon(i)}</i><b>0${n+1}</b></div><h3>${t}</h3><p>${p}</p></article>`).join('')}</div></section>`;
const dashboard = `<section class="wrap block dashboard" id="dashboard" aria-labelledby="dashboard-title">
  <div class="dash-copy">
    <div class="kicker">Campaign dashboard</div>
    <h2 id="dashboard-title">Your 15 days<br>at a glance</h2>
    <p>Pick a day to see how many reviews are left. Try the next one and watch your progress update.</p>
    <div class="day-picker" role="group" aria-label="Choose an example day">
      ${[1,8,15].map(day=>`<button data-day="${day}" aria-pressed="${day===8}">Day ${day}</button>`).join('')}
    </div>
    <div class="pay-note"><i>${icon('wallet')}</i><div><b>One proposed payout after day 15</b><p>Reviews count towards completion. There’s no daily payout. You must finish every review to qualify, and payment isn’t guaranteed.</p></div></div>
  </div>
  <div class="dash-stage">
    <div class="dash-screen">
      <div class="dash-top">${logo}<span>Example day</span></div>
      <div class="dash-status" aria-live="polite" aria-atomic="true"></div>
      <div class="dash-chart" aria-hidden="true"></div>
      <div class="dash-axis"><span>Day 1</span><span>Day 8</span><span>Day 15</span></div>
      <div class="dash-next"></div>
      <div class="dash-pay"><div>Starter · Proposed payout<b>${money(payoutFor(tiers[0][2]))}</b></div>
      <div>Includes ${money(tiers[0][2])} upfront fee<br><button data-calc>Check earnings</button></div></div>
    </div>
  </div>
</section>`;
const lastCall = `<section class="outro wrap">
  <div><div class="kicker">15-day earnings calculator</div>
  <h2>See what you could earn <br>after fees.</h2></div>
  <div class="outro-action"><button class="btn" data-calc>Calculate my earnings</button>
    <small>Upfront fee from ₹2,000 · Payouts aren’t guaranteed</small></div>
</section>`;
const plans = `<section id="tiers"><div class="wrap block"><div class="kicker">Campaign tiers</div><h2>Fees & payouts</h2><p>Three public tiers. Each proposed payout includes your upfront fee and depends on completing all 15 days.</p>
<div class="cards">${tiers.map(([title,desc,fee],n)=>`<article><h3>${title}</h3><p>${desc}</p>${amounts(fee)}
<button class="btn" data-plan="${n}">Explore ${title}</button></article>`).join('')}</div>
<div class="exclusive">
  <div class="private-title"><i>${icon('lock')}</i><div><h3>Invite only</h3><p>Two additional tiers for selected Premium customers. No public signup.</p></div></div>
  <div class="private-list">${privateTiers.map(([name,fee])=>`<div class="private-tier"><b>${name}</b><span>Upfront fee<strong>${money(fee)}</strong></span><span>Proposed payout<strong>${money(payoutFor(fee))}</strong></span><span>After fee<strong>${money(payoutFor(fee)-fee)}</strong></span></div>`).join('')}</div>
</div>
<div class="notice">${icon('info')}<p><b>Payouts aren’t guaranteed.</b> You must finish every assigned review. Missing one could put your fee at risk. Payment dates, eligibility and cancellation terms are still pending.</p></div>
</div></section>`;
const payments = `<section id="payments" class="wrap block">
  <div><div class="kicker">Payment safety</div><h2>UPI & bank transfers</h2>
  <p>Coinza plans to use UPI for most payments, with bank transfers as an alternative.</p>
  <div class="apps">${[['phonepe','PhonePe'],['paytm','Paytm'],['googlepay','Google Pay']].map(([file,name])=>`<div><img alt="" loading="lazy" width="36" height="36" src="assets/${file}.jpg">${name}</div>`).join('')}</div>
  <small>Examples of UPI apps. No partnership or endorsement is implied.</small></div>
  <aside><i>${icon('shield')}</i><h3>Protect your account</h3>
  <p>You never need a UPI PIN to receive money. Keep your PIN and one-time passwords private. Check the recipient and amount before authorising a transfer.</p>
  <a href="https://www.npci.org.in/what-we-do/upi/faqs" target="_blank" rel="noopener noreferrer">Read NPCI’s UPI guidance</a></aside>
</section>`;
const stories = `<section id="stories" class="wrap block"><div class="heading"><div><div class="kicker">Different routines</div><h2>Before you decide</h2></div></div>
<p>Questions to consider, illustrated with fictional profiles and AI-generated portraits.</p>
<div class="marquee" role="region" tabindex="0" aria-label="Questions to consider" aria-description="Swipe or use the arrow keys to browse. Tap or press Space to pause or resume."><div class="track"></div></div></section>`;
const questions = [
 ['What would I do each day?', 'You watch an ad and answer short questions about it. For example, you might rate how clearly it explains the product or say which detail you remember first. Try a sample on this page.'],
 ['How much time should I set aside?', 'Plan for around 10 ads per day for 15 days, or roughly 150 ads in all. The length of each ad and review can vary.'],
 ['Why do the fees differ?', 'The proposed tiers group ads by the price of the products they feature. Higher tiers cost more upfront and cover higher-priced products. The daily number of ads stays about the same.'],
 ['How much would I earn?', 'The proposed total payout includes your upfront fee. For example, the Starter tier costs ₹2,000 and the proposed payout is ₹3,000. That leaves ₹1,000 in earnings after the fee. You must complete every assigned review over 15 days. Payment dates and eligibility are still pending.'],
 ['What if I miss a day or leave early?', 'Missing a review could affect your whole payout, including the amount you paid upfront. Rules for missed days and cancellations are still pending.'],
 ['Who can join the invite-only tiers?', 'Select and Signature are reserved for Premium customers who receive an invitation. Neither tier is open to public enrolment.'],
 ['Can I enrol today?', 'Enrolment is currently closed. You can still try a sample review and compare the five tiers.']
];
const faq = `<section id="faq"><div class="wrap block"><div><div class="kicker">FAQs</div><h2>Your questions, <br>answered</h2></div><div>${questions.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
document.body.innerHTML = `
${switcher}
<header><div class="wrap">${logo}<nav id="links">${links}</nav><a class="btn small" href="#tiers">See payouts</a><button class="menu" aria-label="Toggle menu" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>
<main>${hero}
${how}${dashboard}${plans}${payments}${stories}${faq}
${lastCall}</main>
<footer><div class="wrap"><div>${logo}<small>Enrolment is currently closed</small></div><div class="options"><a href="#payments">Payment safety</a><a href="#faq">FAQs</a><a href="#top">Back to top</a></div></div></footer>
<dialog aria-labelledby="modal-title"><button class="close" aria-label="Close dialog">${icon('close')}</button><div class="content"></div></dialog>`;
const $ = s => document.querySelector(s);
const menu = $('.menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.innerHTML=icon(open?'close':'menu');
  $('#links').classList.toggle('open',open);
}
menu.onclick = ()=>toggleMenu(!$('#links').classList.contains('open'));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') toggleMenu(false) });
// Only move the review strip while it is visible. Manual navigation pauses it.
const reviewRail = $('.marquee');
const track = $('.track');
const fewerEffects = matchMedia('(prefers-reduced-motion: reduce)');

// The faces change slots, while the controls keep their position and keyboard focus.
const deck = $('.deck');
let adTimer;
if (deck) {
  const posters = [...deck.querySelectorAll('.poster')];
  const counter = $('.ad-count');
  let front = 0, deckVisible = false, stopped = fewerEffects.matches;
  function scheduleAd(){
    clearTimeout(adTimer);
    if(stopped || !deckVisible || document.hidden || $('dialog').open ||
       deck.querySelector('.votes button:is(:hover,:focus-visible)')) return;
    adTimer = setTimeout(nextAd,5000);
  }
  function labelAd(){
    counter.innerHTML = `Sample ad &nbsp; 0${front+1} / 03 <span aria-hidden="true">${stopped?'▶':'Ⅱ'}</span>`;
    counter.setAttribute('aria-label',stopped?'Resume ad rotation':'Pause ad rotation');
    $('.next-ad').setAttribute('aria-label',`${products[front]}. Show next ad`);
    for(const button of deck.querySelectorAll('[data-vote]'))button.dataset.demo=front;
  }
  function nextAd(){
    front=(front+1)%products.length;
    deck.classList.add('cycling');
    posters.forEach((poster,i)=>poster.dataset.slot=(i-front+products.length)%products.length);
    labelAd();
    scheduleAd();
  }
  $('.next-ad').onclick=nextAd;
  counter.onclick=()=>{stopped=!stopped;labelAd();scheduleAd()};
  fewerEffects.addEventListener('change',()=>{stopped=fewerEffects.matches;labelAd();scheduleAd()});
  new IntersectionObserver(([entry])=>{
    deckVisible=entry.isIntersecting;
    scheduleAd();
  }).observe(deck);
  for(const event of ['pointerover','pointerleave','focusin','focusout']){
    $('.votes').addEventListener(event,()=>requestAnimationFrame(scheduleAd));
  }
  document.addEventListener('visibilitychange',scheduleAd);
  $('dialog').addEventListener('close',scheduleAd);
  labelAd();
}

let current = 0, paused = fewerEffects.matches, visible = false;
function renderReviews(){
  const items = people.map((_,offset)=>{
    const n=(current+offset)%people.length;
    const [name,job,city,quote]=people[n];
    return `<article>
      <div class="profile">${face(n)}
        <div class="byline"><h3>${name}</h3>${job} · ${city}</div>
      </div>
      <blockquote>“${quote}”</blockquote>
      <small>Illustrative profile</small>
    </article>`;
  }).join('');
  track.innerHTML=`<div class="group">${items}</div><div class="group" aria-hidden="true">${items}</div>`;
  // Keep the preceding card visible in the leading gutter across the loop boundary.
  const previous = track.lastElementChild.lastElementChild.cloneNode(true);
  previous.setAttribute('aria-hidden','true');
  track.append(previous);
}
function updateMotion(){
  track.classList.toggle('moving', visible && !paused && !document.hidden && !$('dialog').open);
}
function moveReviews(step){
  // Snap to the next card relative to the current scrolling position.
  const x=reviewRail.getBoundingClientRect().left + parseFloat(getComputedStyle(reviewRail).paddingLeft) - track.getBoundingClientRect().left;
  const width=track.firstElementChild.getBoundingClientRect().width / people.length;
  current=(current+Math.round(x/width)+step+people.length)%people.length;
  paused=true;
  track.getAnimations().forEach(a=>{a.currentTime=0});
  renderReviews();
  updateMotion();
}
renderReviews();
function toggleReviews(){
  if(paused){paused=false;updateMotion()}
  else moveReviews(0);
}
reviewRail.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
    e.preventDefault();
    moveReviews(e.key==='ArrowRight'?1:-1);
  }else if(e.key===' ' || e.key==='Enter'){
    e.preventDefault();
    if(!e.repeat) toggleReviews();
  }
});
fewerEffects.addEventListener('change',()=>{paused=fewerEffects.matches;updateMotion()});
document.addEventListener('visibilitychange',updateMotion);
$('dialog').addEventListener('close',updateMotion);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateMotion()}).observe(reviewRail);
updateMotion();
let startX;
reviewRail.addEventListener('pointerdown',e=>{
  if(!e.isPrimary || e.button!==0) return;
  startX=e.clientX;
  reviewRail.setPointerCapture(e.pointerId);
});
reviewRail.addEventListener('pointercancel',()=>{startX=undefined});
reviewRail.addEventListener('pointerup',e=>{
  if(!e.isPrimary || startX===undefined) return;
  const dx=e.clientX-startX;
  startX=undefined;
  if(Math.abs(dx)>45) moveReviews(dx<0?1:-1);
  else if(e.pointerType!=='mouse') toggleReviews();
});
const modal = $('dialog');
function show(html) {
  $('.content').innerHTML=html;
  if(!modal.open) modal.showModal();
  clearTimeout(adTimer);
  updateMotion();
  modal.scrollTop = 0;
  $('.close').focus({preventScroll:true});
}
function showTier(n) {
  const [name,desc,fee]=tiers[n];
  show(`<div class="kicker">Campaign details</div><h2 id="modal-title">Coinza ${name}</h2>
  <label>Public tier<select id="tier">${tiers.map(([t,,f],i)=>`<option value="${i}" ${i===n?'selected':''}>${t} · ${money(f)} upfront</option>`).join('')}</select></label>
  <p>${desc} · Around 10 ads daily for 15 days.</p>
  ${amounts(fee)}
  <p>Enrolment is closed. You could lose your fee if you don’t receive a payout.</p>
  <button class="btn" data-demo="${n}">Try a sample review</button>`);
  $('#tier').onchange=e=>{showTier(+e.target.value);$('#tier').focus()};
}
// Simulated sessions. Day 1, 8 and 15 are separate snapshots, not a live account.
const initialCounts = {1:0, 8:8, 15:9};
const dailyCounts = {...initialCounts};
let selectedDay=8;
function renderDashboard(day){
  selectedDay=day;
  const completed=dailyCounts[day];
  const total=(day-1)*10+completed;
  const ad=total%products.length;
  document.querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.day===day));
  $('.dash-status').innerHTML=`<div><span>Day ${day} of 15</span>
    <strong>${total===150?'All reviews complete':completed===10?'Done for today':'Today’s reviews'}</strong>
    <small>${total} of 150 reviews complete</small></div>
    <div class="count-ring" style="--done:${completed*10}%"><span>${completed}<small>/10</small></span></div>`;
  $('.dash-chart').innerHTML=Array.from({length:15},(_,i)=>
    `<span class="${i===day-1?'today':''}"><i style="height:${i<day-1?100:i===day-1?completed*10:0}%"></i></span>`).join('');
  $('.dash-next').innerHTML=completed<10?
    `<div class="thumb p${ad}"></div><div><small>Up next · ${completed+1} of 10</small><b>${products[ad]}</b></div>
    <button data-practice="${ad}" aria-label="Try the next sample review">${icon('play')} Try it</button>`:
    `<i>${icon('tick')}</i><div><small>Sample complete</small><b>${day===15?'All 15 days complete':'10 of 10 reviewed'}</b></div><button data-reset-day>Reset</button>`;
}
renderDashboard(selectedDay);
function calculator(){
  show(`<div class="kicker">Public tiers · 15-day estimate</div><h2 id="modal-title">Earnings after fees</h2>
    <label>Public tier<select id="calc-tier">${tiers.map(([name,,fee],i)=>`<option value="${i}">${name} · ${money(fee)} upfront</option>`).join('')}</select></label>
    <div class="calc-result" aria-live="polite"></div>
    <p>Completing all reviews is required. Eligibility and payment dates are unconfirmed. The figures above are estimates.</p>
    <a class="btn" href="#tiers">Compare all tiers</a>`);
  const select=$('#calc-tier');
  function calculate(){
    const fee=tiers[+select.value][2], payout=payoutFor(fee);
    $('.calc-result').innerHTML=`<dl><dt>Proposed total payout</dt><dd>${money(payout)}</dd>
      <dt>Upfront fee</dt><dd>− ${money(fee)}</dd>
      <dt>If paid in full</dt><dd>+ ${money(payout-fee)}</dd></dl>
      <p><b>If there’s no payout</b>, you could lose the full ${money(fee)} fee.</p>`;
  }
  select.onchange=calculate;
  calculate();
}
function demo(n,vote,practice=false) {
  show(`<div class="kicker">Sample review &nbsp; 0${n+1} / 03</div>
  <h2 id="modal-title">What’s your first impression?</h2>
  <div class="creative p${n}" role="img" aria-label="${products[n]}"></div>
  <form><fieldset><legend>How would you rate this ad?</legend>
  <div class="stars">${[1,2,3,4,5].map(v=>`<label><input type="radio" name="score" required value="${v}" aria-label="${v} out of 5">${icon('star')}</label>`).join('')}</div></fieldset>
  <fieldset><legend>Would you keep watching?</legend>
  ${['Skip','Watch'].map(answer=>`<label><input type="radio" name="vote" value="${answer}" required ${vote===answer?'checked':''}> ${answer}</label>`).join('')}</fieldset>
  <label>What stood out? <span>(optional)</span><textarea maxlength="300" rows="2" placeholder="A colour, a detail, a question…"></textarea></label>
  <button class="btn">Finish sample ${icon('tick')}</button><small>Practice only. Your answers stay on this page.</small></form>`);
  $('dialog form').onsubmit=e=>{
    e.preventDefault();
    if(practice){
      dailyCounts[selectedDay]=Math.min(10,dailyCounts[selectedDay]+1);
      renderDashboard(selectedDay);
      modal.close();
      $('.content').replaceChildren();
      $('.dash-next button').focus({preventScroll:true});
      return;
    }
    show(`<div class="kicker">Sample complete</div><h2 id="modal-title">That’s one ad reviewed.</h2><p>On the panel you’d do about 10 of these a day. Your sample answers have been discarded.</p>
    <button class="btn" data-demo="${(n+1)%3}">Try another ad</button><a class="back" href="#tiers">Compare campaign tiers</a>`);
  };
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button,a');
  if(!e.composedPath().includes($('header')) && $('#links').classList.contains('open')) toggleMenu(false);
  if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
  }
  if(!button) return;
  if(button.matches('a,.close')){toggleMenu(false);modal.close()}
  const data=button.dataset;
  if('day' in data) renderDashboard(+data.day);
  if('calc' in data) calculator();
  if('practice' in data) demo(+data.practice,undefined,true);
  if('resetDay' in data){
    dailyCounts[selectedDay]=initialCounts[selectedDay];
    renderDashboard(selectedDay);
    $('.dash-next button').focus({preventScroll:true});
  }
  if('plan' in data) showTier(+data.plan);
  if('demo' in data || data.vote) demo(+data.demo||0,data.vote);
});
