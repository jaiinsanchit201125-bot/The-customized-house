/* TCH Love Lab - store, real Love Cards (?c=) and partner invites (?join=) */
{
const CFG={price:1199,upi:'8431573282@fam',payee:'The Customized House',site:'https://thecustomizedhouse.com/love/',wa:'918431573282',plen:6};
const D=[['manifest','Manifest More Love','Black + Brown'],['problem',"Somebody's Problem",'Cream + Mocha'],['puzzle','You Complete Me','Cream + Bottle green'],['dino','Miss You Dino','Cream + Black'],['somebody',"Somebody's Love",'Black + Black'],['everything','I Am Everything','Cream + Green'],['boss','The Boss / The Real Boss','Black + Black'],['pretty','Pretty Girl With Problem','Beige + Pink']];
const SIZES=['XS','S','M','L','XL','XXL'];
const LETTERS=["I practised saying hi to you for a whole week before I actually did. Best week of my life.","You're the first person I want to tell everything to. Even the boring stuff.","I don't say it enough, so I'm printing it: you're my favourite person. Always."];
const OPENWHEN=[['Open when you miss me',"Close your eyes. I'm probably thinking about you right now too."],['Open when we fight',"I'm sorry. Even when I'm angry, I'm still on your side."],["Open when you can't sleep","Count my bad jokes instead of sheep. You'll be asleep in two."],['Open on our anniversary',"Another year of choosing you. I'd do it every time."]];
const ASKS=['What did you first think of me?',"What's one thing you've never told me?",'What should I do more often?','Which moment of ours do you replay the most?',"What's your dream date with me?"];
const MATCH=[['Chai or coffee?','Chai','Coffee'],['Beach or mountains?','Beach','Mountains'],['Night in or night out?','Night in','Night out'],['Text or call?','Text','Call'],['Sweet or spicy?','Sweet','Spicy'],['Movies or series?','Movies','Series'],['Early bird or night owl?','Early bird','Night owl'],['Dogs or cats?','Dogs','Cats']];
const NAMES={letters:'Letters',voice:'Voice note',song:'Song swap',ask:'Questions',match:'Match test',mem:'Memory wall',reply:'Write back'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const inr=n=>'₹'+n.toLocaleString('en-IN');
const upiLink=(amt,note)=>`upi://pay?pa=${encodeURIComponent(CFG.upi)}&pn=${encodeURIComponent(CFG.payee)}&am=${amt}&cu=INR&tn=${encodeURIComponent(note)}`;
function qr(el,text,size){if(!el)return;el.innerHTML='';if(window.QRCode)new QRCode(el,{text,width:size,height:size,correctLevel:QRCode.CorrectLevel.M});else el.innerHTML=`<div style="width:${size}px;height:${size}px;display:grid;place-items:center;color:#111;font:700 12px Inter;border:2px dashed #999">QR</div>`}
const bars=n=>Array.from({length:n},(_,i)=>`<i style="height:${25+Math.round(70*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6)))}%;animation-delay:${(i%7)*.08}s"></i>`).join('');
const spId=u=>{const m=String(u||'').match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([A-Za-z0-9]+)/);return m?[m[1],m[2]]:null};
const spEmbed=u=>{const s=spId(u);return s&&s[1]!=='demo'?`<iframe style="border-radius:14px;margin-top:12px;width:100%" src="https://open.spotify.com/embed/${s[0]}/${s[1]}" height="152" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="Song"></iframe>`:''};
function setMode(m){document.body.classList.toggle('him',m==='him')}
const payBox=(amt,note,id)=>`<div class="pay"><div class="qr" id="${id}"></div><div><b style="font-size:18px">Pay ${inr(amt)}</b><div class="small mut">Scan with GPay, PhonePe or Paytm. The amount fills in by itself.</div><a class="btn" href="${upiLink(amt,note)}" style="margin-top:10px;padding:10px 16px;font-size:14px">Pay with UPI app</a><div class="small mut" style="margin-top:8px">UPI ID: <b>${esc(CFG.upi)}</b></div></div></div>`;

$('dropGrid').innerHTML=D.map((d,i)=>`<button class="d" data-i="${i}"><img src="img/${d[0]}.jpg" alt="${esc(d[1])} couple hoodies in ${esc(d[2])}" loading="lazy"><div class="lab"><b>${esc(d[1])}</b><div class="row"><span>${esc(d[2])}</span><span>₹1,199 · free shipping</span></div></div></button>`).join('');

/* ---------- builder ---------- */
const fresh=m=>({mode:m||'her',together:false,pay:'full',d:0,pair:true,sz:{a:m==='him'?'S':'L',b:m==='him'?'L':'S'},a:'',b:'',step:0,
  on:{letters:true,voice:false,song:true,ask:true,match:true,mem:false},
  letter:'',ow:[],voice:null,voiceBlob:null,song:'',ask:[ASKS[0],ASKS[1]],match:MATCH.map(()=>null),mem:[],
  c:{name:'',phone:'',addr:'',pin:'',utr:''},order:null,busy:false});
let S=fresh('her');
const total=()=>CFG.price*(S.pair?2:1);
const payNow=()=>S.together&&S.pay==='half'?CFG.price:total();
const STEPS=['The hoodie','The surprises','Checkout'];
const them=()=>S.mode==='her'?'her':'him', They=()=>S.mode==='her'?'Her':'His', partner=()=>S.b||(S.mode==='her'?'her':'him');

function v0(){return `<div class="mode"><button class="${S.mode==='her'?'on':''}" data-mode="her">&#128151; For her</button><button class="${S.mode==='him'?'on':''}" data-mode="him">&#128153; For him</button></div>
 <h2>Make it for ${them()}</h2>
 <div class="way"><button class="wy ${!S.together?'on':''}" data-way="0"><span class="ic">&#127873;</span><b>Surprise ${them()}</b><small>You make everything. ${S.mode==='her'?'She':'He'} finds out when it arrives.</small></button><button class="wy ${S.together?'on':''}" data-way="1"><span class="ic">&#128107;</span><b>Make it together</b><small>Send ${them()} a link. You both hide surprises for each other.</small></button></div>
 <div class="strip2">${D.map((d,i)=>`<button class="th ${S.d===i?'on':''}" data-d="${i}"><img src="img/${d[0]}.jpg" alt=""><small>${esc(d[1])}</small></button>`).join('')}</div>
 ${S.together?'<p class="small mut" style="margin:14px 0 0">Together mode = a matching pair. '+(S.mode==='her'?'She':'He')+' picks '+them()+' own size from the invite.</p>':`<span class="lbl">How many hoodies?</span><div class="chips"><button class="chip ${S.pair?'on':''}" data-p="1">Matching pair · ${inr(CFG.price*2)}</button><button class="chip ${!S.pair?'on':''}" data-p="0">Only ${S.mode==='her'?'hers':'his'} · ${inr(CFG.price)}</button></div>`}
 <div class="two" style="margin-top:16px">
  <div class="box"><span class="lbl" style="margin-top:0">${They()} name</span><input type="text" id="ib" value="${esc(S.b)}" placeholder="${S.mode==='her'?'e.g. Myra':'e.g. Aarav'}" maxlength="20">${S.together?`<p class="small mut" style="margin:10px 0 0">${They()} size: ${S.mode==='her'?'she':'he'} picks it from your invite.</p>`:`<span class="lbl">${They()} size</span><div class="chips">${SIZES.map(z=>`<button class="chip ${S.sz.b===z?'on':''}" data-sb="${z}">${z}</button>`).join('')}</div>`}</div>
  <div class="box"><span class="lbl" style="margin-top:0">Your name</span><input type="text" id="ia" value="${esc(S.a)}" placeholder="Your name" maxlength="20">${S.pair?`<span class="lbl">Your size</span><div class="chips">${SIZES.map(z=>`<button class="chip ${S.sz.a===z?'on':''}" data-sa="${z}">${z}</button>`).join('')}</div>`:''}</div>
 </div><p class="small mut">Not sure of ${them()} size? It's a relaxed fit; most people pick M.</p>`}

function v1(){const o=S.on,sp=spId(S.song),P=esc(partner());return `<h2>Hide your heart</h2><p class="mut" style="margin-top:-4px">Tap what goes inside ${P}'s Love Card. Keep as many as you like.</p>
 <div class="tiles">${[['letters','&#128140;','Letters'],['voice','&#127897;','Voice note'],['song','&#127925;','Song swap'],['ask','&#10067;','Ask me anything'],['match','&#128158;','Match test'],['mem','&#128248;','Memory wall']].map(t=>`<button class="tile ${o[t[0]]?'on':''}" data-on="${t[0]}"><span class="ic">${t[1]}</span><b>${t[2]}</b></button>`).join('')}</div>
 ${o.letters?`<div class="blk"><h3>&#128140; Letters</h3><textarea id="lt" maxlength="3000" placeholder="Your main letter to ${P}...">${esc(S.letter)}</textarea><div class="chips" style="margin-top:8px">${LETTERS.map((l,i)=>`<button class="sug" data-lt="${i}">${esc(l.slice(0,36))}...</button>`).join('')}</div>
   <span class="lbl">"Open when…" letters <span class="mut small">(optional)</span></span><div class="chips">${OPENWHEN.filter(w=>!S.ow.some(x=>x.t===w[0])).map(w=>`<button class="sug" data-ow="${esc(w[0])}">+ ${esc(w[0])}</button>`).join('')}</div>
   ${S.ow.map((w,i)=>`<div class="ow"><div class="t"><span>${esc(w.t)}</span><button class="rm" data-rmow="${i}" aria-label="Remove">&#10005;</button></div><textarea data-owt="${i}" maxlength="1500">${esc(w.x)}</textarea>${w.t.includes('anniversary')?`<span class="lbl" style="margin-top:8px">Unlocks on</span><input type="date" data-owd="${i}" value="${esc(w.d||'')}">`:''}</div>`).join('')}</div>`:''}
 ${o.voice?`<div class="blk"><h3>&#127897; Voice note</h3><p class="small mut" style="margin-top:0">Up to 60 seconds. ${P} can record one back.</p><div class="recrow"><button class="rec" id="rec" aria-label="Record">&#9679;</button><span id="rect" class="mut">${S.voice?'Voice note added &#10003;':'Tap to record'}</span><label class="file">Upload audio<input type="file" id="vf" accept="audio/*"></label></div>${S.voice?`<audio controls src="${S.voice}" style="width:100%;margin-top:12px"></audio>`:''}<div class="small mut" id="vmsg"></div></div>`:''}
 ${o.song?`<div class="blk"><h3>&#127925; Song swap</h3><p class="small mut" style="margin-top:0">Your song for ${P}. They'll pick one back for you.</p><input type="url" id="sg" value="${esc(S.song)}" placeholder="Paste a Spotify link (Share → Copy link)"><div id="spbox">${sp?spEmbed(S.song):''}</div></div>`:''}
 ${o.ask?`<div class="blk"><h3>&#10067; Ask me anything</h3><p class="small mut" style="margin-top:0">Questions you're too shy to ask. ${P} answers them privately.</p>${S.ask.map((q,i)=>`<div class="ow"><div class="t"><input type="text" data-ask="${i}" value="${esc(q)}" maxlength="200" placeholder="Your question"><button class="rm" data-rmask="${i}" aria-label="Remove">&#10005;</button></div></div>`).join('')}<div class="chips" style="margin-top:10px">${ASKS.filter(q=>!S.ask.includes(q)).slice(0,3).map(q=>`<button class="sug" data-addask="${esc(q)}">+ ${esc(q)}</button>`).join('')}${S.ask.length<6?'<button class="sug" data-addask="">+ Write my own</button>':''}</div></div>`:''}
 ${o.match?`<div class="blk"><h3>&#128158; Match test</h3><p class="small mut" style="margin-top:0">Answer for yourself. ${P} answers the same, without seeing yours, then you both see your match %.</p>${MATCH.map((m,i)=>`<div class="mq"><span>${esc(m[0])}</span><button class="${S.match[i]===0?'on':''}" data-mt="${i}-0">${esc(m[1])}</button><button class="${S.match[i]===1?'on':''}" data-mt="${i}-1">${esc(m[2])}</button></div>`).join('')}</div>`:''}
 ${o.mem?`<div class="blk"><h3>&#128248; Memory wall</h3><p class="small mut" style="margin-top:0">Up to 6 photos of you two, with a caption.</p><div class="ph">${S.mem.map((m,i)=>`<figure><img src="${m.u}" alt="Memory ${i+1}"><input type="text" data-cap="${i}" value="${esc(m.c)}" maxlength="60" placeholder="Caption / date"></figure>`).join('')}${S.mem.length<6?'<label class="add2">+ Add photo<input type="file" id="pf" accept="image/*" multiple></label>':''}</div></div>`:''}`}

function v2(){const n=[S.on.letters&&'letters',S.on.voice&&'voice note',S.on.song&&'song swap',S.on.ask&&'questions',S.on.match&&'match test',S.on.mem&&'memory wall'].filter(Boolean).join(', ');return `<h2>Checkout</h2>
 ${S.together?`<span class="lbl" style="margin-top:0">Who pays?</span><div class="chips" style="margin-bottom:14px"><button class="chip ${S.pay==='full'?'on':''}" data-pay="full">I'll pay for both · ${inr(total())}</button><button class="chip ${S.pay==='half'?'on':''}" data-pay="half">Split it · ${inr(CFG.price)} each</button></div>`:''}
 <div class="sum"><div><span>${esc(D[S.d][1])} × ${S.pair?2:1}</span><b>${inr(total())}</b></div><div><span>Sizes</span><span>${S.together?'You '+S.sz.a+' · '+esc(partner())+' picks':(S.mode==='her'?'Her':'His')+' '+S.sz.b+(S.pair?' · You '+S.sz.a:'')}</span></div>${S.together&&S.pay==='half'?`<div><span>${esc(partner())} pays the other half from the invite</span><span>-${inr(CFG.price)}</span></div>`:''}<div><span>Love Card${S.pair?'s':''}: ${esc(n)}</span><span>Free</span></div><div><span>Shipping (anywhere in India)</span><span>Free</span></div><div><b>You pay now</b><b>${inr(payNow())}</b></div></div>
 <span class="lbl">Full name (for delivery)</span><input type="text" id="cn" value="${esc(S.c.name)}" autocomplete="name" maxlength="60">
 <span class="lbl">WhatsApp number</span><input type="tel" id="cp" value="${esc(S.c.phone)}" inputmode="numeric" autocomplete="tel" placeholder="10 digits">
 <span class="lbl">Delivery address${S.together?' (both hoodies ship here together)':''}</span><textarea id="ca" autocomplete="street-address" maxlength="300" style="min-height:76px" placeholder="House no, street, area, city, state">${esc(S.c.addr)}</textarea>
 <span class="lbl">Pincode</span><input type="text" id="cz" value="${esc(S.c.pin)}" inputmode="numeric" maxlength="6">
 ${payBox(payNow(),'TCH Love Lab','upiQr')}
 <span class="lbl">UPI reference number (UTR)</span><input type="text" id="cu" value="${esc(S.c.utr)}" inputmode="numeric" maxlength="12" placeholder="12 digits from your payment app">
 <p class="small mut" style="margin-top:10px">After paying, open the payment in your UPI app and copy the 12-digit UTR / reference number. We match it with our bank before printing.</p>`}

function v3(){const O=S.order,P=esc(partner());
 if(S.together){const link=CFG.site+'?join='+O.invite,msg=encodeURIComponent(`${S.a||'Me'} here ❤️ I started our matching hoodies on TCH Love Lab. Add your size and hide your surprises for me (no peeking at mine!): ${link}`);return `<div style="text-align:center"><h2>Now invite ${P} &#128140;</h2><p>Your part of order <b>${esc(O.no)}</b> is saved and sealed. ${P} can't see your surprises until the hoodies arrive.</p></div>
 <div class="inv"><b>${P}'s private invite link</b><div class="link"><span>${esc(link)}</span></div><div style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn wa" href="https://wa.me/?text=${msg}" target="_blank" rel="noopener">Send on WhatsApp</a><button class="btn ghost" id="cpy">Copy link</button></div><div class="small mut" id="cpym" style="margin-top:8px">Only send this to ${P}. Anyone with it can fill in ${them()} part.</div>
 <ul class="track"><li><span class="st">&#10003;</span><div><b>You</b><div class="small mut">Size ${S.sz.a} · surprises sealed · ${S.pay==='half'?'paid your half':'paid for both'}</div></div></li><li><span class="st w">2</span><div><b>${P}</b><div class="small mut">Picks size, hides surprises for you${S.pay==='half'?', pays the other half':''}</div></div></li><li><span class="st w">3</span><div><b>We check payment, print &amp; ship free</b><div class="small mut">Both hoodies + two sealed Love Cards, 3-5 days after ${P} finishes</div></div></li></ul></div>
 <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px"><a class="btn ghost" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent('Hi TCH, my Love Lab order is '+O.no)}" target="_blank" rel="noopener">Message us</a><button class="btn ghost" id="again">Back to the store</button></div>`}
 return `<div style="text-align:center"><h2>Sealed with love &#10084;</h2><p>Order <b>${esc(O.no)}</b> is in. Save this number.</p></div>
 <ul class="track"><li><span class="st">&#10003;</span><div><b>Your surprises are sealed</b><div class="small mut">Saved privately. Only the Love Card can open them.</div></div></li><li><span class="st w">2</span><div><b>We check your payment</b><div class="small mut">We match your UPI reference and confirm on WhatsApp.</div></div></li><li><span class="st w">3</span><div><b>Printed &amp; shipped free</b><div class="small mut">${S.pair?'Both hoodies':'Your hoodie'} in 3-5 days, with ${S.pair?'two Love Cards':'a Love Card and your key card'} in sealed envelopes.</div></div></li></ul>
 <div class="inv"><b>&#128274; Even you won't see ${P}'s PIN</b><div class="small mut">Each card gets its own secret QR and 6-digit PIN, printed straight onto the card under a scratch panel. ${S.pair?'Your own card':'Your key card'} lets you see what ${P} says back.</div></div>
 <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px"><button class="btn" id="try">&#9654; Preview what ${P} will see</button><a class="btn ghost" href="https://wa.me/${CFG.wa}?text=${encodeURIComponent('Hi TCH, my Love Lab order is '+O.no)}" target="_blank" rel="noopener">Message us</a><button class="btn ghost" id="again">Back to the store</button></div>`}
const V=[v0,v1,v2,v3];
function render(){
  setMode(S.mode);
  $('steps').innerHTML=STEPS.map((s,i)=>`<span class="${i<=S.step?'on':''}">${i+1}. ${s}</span>`).join('');
  $('body').innerHTML=V[S.step]()+'<div class="err" id="err"></div>';
  $('bar').style.display=S.step===3?'none':'';
  $('back').style.visibility=S.step&&S.step<3?'visible':'hidden';
  $('next').textContent=S.busy?'Sealing your surprises...':S.step===2?'Place order':'Next';
  $('next').disabled=S.busy;
  $('bart').innerHTML=`${S.step<3?STEPS[S.step]:''}<b>${inr(S.step===2?payNow():total())}</b>`;
  if(S.step===0){const t=document.querySelector('.th.on');if(t)t.scrollIntoView({inline:'center',block:'nearest'})}
  if(S.step===2)qr($('upiQr'),upiLink(payNow(),'TCH Love Lab'),150);
}
const err=m=>{$('err').textContent=m;return false};
function ok(){
  if(S.step===0&&(!S.a.trim()||!S.b.trim()))return err('Add both names - they show on the Love Card.');
  if(S.step===1){const o=S.on;
    if(!Object.values(o).some(Boolean))return err('Pick at least one surprise.');
    if(o.letters&&!S.letter.trim())return err('Write your letter, or tap a suggestion.');
    if(o.voice&&!S.voiceBlob)return err('Record or upload your voice note, or turn it off.');
    if(o.song&&!spId(S.song))return err('Paste a Spotify link, or turn Song swap off.');
    if(o.ask&&!S.ask.some(q=>q.trim()))return err('Add at least one question.');
    if(o.match&&S.match.some(x=>x===null))return err('Answer all the match-test questions for yourself.');
    if(o.mem&&!S.mem.length)return err('Add at least one photo, or turn Memory wall off.');}
  if(S.step===2){const c=S.c;
    if(!c.name.trim())return err('Add your full name.');
    if(!/^[6-9]\d{9}$/.test(c.phone.replace(/\D/g,'').slice(-10)))return err('Add a valid 10-digit WhatsApp number.');
    if(c.addr.trim().length<10)return err('Add your full delivery address.');
    if(!/^\d{6}$/.test(c.pin))return err('Add a 6-digit pincode.');
    if(!/^\d{12}$/.test(c.utr.trim()))return err('Pay first, then type the 12-digit UPI reference number.');}
  return true;
}
async function placeOrder(){
  S.busy=true;render();
  try{
    const o=S.on,gift={on:{...o}};
    if(o.letters){gift.letter=S.letter.trim();gift.ow=S.ow.filter(w=>w.x.trim()).map(w=>({t:w.t,x:w.x.trim(),d:w.d||''}))}
    if(o.voice)gift.voice=await LL.upload(S.voiceBlob);
    if(o.song)gift.song=S.song.trim();
    if(o.ask)gift.ask=S.ask.map(q=>q.trim()).filter(Boolean);
    if(o.match)gift.match=S.match.slice();
    if(o.mem){gift.mem=[];for(const m of S.mem)gift.mem.push({u:await LL.upload(m.f),c:(m.c||'').trim()})}
    const p={mode:S.mode,together:S.together,qty:S.pair?2:1,pay_mode:S.together?S.pay:'full',design:D[S.d][1],
      buyer_name:S.a.trim(),partner_name:S.b.trim(),size_buyer:S.pair?S.sz.a:null,size_partner:S.together?null:S.sz.b,
      phone:S.c.phone.replace(/\D/g,'').slice(-10),address:S.c.name.trim()+', '+S.c.addr.trim(),pincode:S.c.pin.trim(),utr:S.c.utr.trim(),gift};
    const r=await LL.rpc('create_order',{p});
    S.order={no:r.order_no,invite:r.invite};S.busy=false;S.step=3;render();$('bld').scrollTop=0;
  }catch(x){S.busy=false;render();err(x.message||'Something went wrong. Please try again.')}
}
function openB(m,i){S=fresh(m);if(i!=null)S.d=i;$('bld').classList.add('show');document.body.style.overflow='hidden';render();$('bld').scrollTop=0}
function shut(){if(S.busy)return;$('bld').classList.remove('show');document.body.style.overflow='';setMode('her')}
document.querySelectorAll('[data-make]').forEach(b=>b.addEventListener('click',()=>openB(b.dataset.make)));
$('dropGrid').addEventListener('click',e=>{const b=e.target.closest('.d');if(b)openB('her',+b.dataset.i)});
$('close').addEventListener('click',shut);
$('back').addEventListener('click',()=>{if(S.step&&!S.busy){S.step--;render();$('bld').scrollTop=0}});
$('next').addEventListener('click',()=>{if(S.busy||!ok())return;if(S.step===2)return placeOrder();S.step++;render();$('bld').scrollTop=0});
let mr=null;
async function record(){
  if(mr&&mr.state==='recording'){mr.stop();return}
  try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];mr=new MediaRecorder(st);
    mr.ondataavailable=e=>ch.push(e.data);
    mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());const b=new Blob(ch,{type:(mr.mimeType||'audio/webm').split(';')[0]});S.voiceBlob=b;S.voice=URL.createObjectURL(b);render()};
    mr.start();$('rec').classList.add('on');$('rec').innerHTML='&#9632;';$('rect').textContent='Recording... tap to stop';
    setTimeout(()=>{if(mr&&mr.state==='recording')mr.stop()},60000);
  }catch(x){$('vmsg').textContent='Your browser blocked the microphone. Allow it, or use "Upload audio".'}
}
const B=$('body');
B.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.mode){S.mode=d.mode;render()}
  else if(d.way){S.together=d.way==='1';if(S.together)S.pair=true;render()}
  else if(d.pay){S.pay=d.pay;render()}
  else if(t.id==='cpy'){const l=document.querySelector('.link span').textContent;(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>$('cpym').textContent='Copied ✓',()=>$('cpym').textContent='Copy failed - press and hold the link to copy it.')}
  else if(d.d){S.d=+d.d;render()}
  else if(d.p){S.pair=d.p==='1';render()}
  else if(d.sa){S.sz.a=d.sa;render()}
  else if(d.sb){S.sz.b=d.sb;render()}
  else if(d.on){S.on[d.on]=!S.on[d.on];render()}
  else if(d.lt){S.letter=LETTERS[+d.lt];render()}
  else if(d.ow){const w=OPENWHEN.find(x=>x[0]===d.ow);S.ow.push({t:w[0],x:w[1],d:''});render()}
  else if(d.rmow){S.ow.splice(+d.rmow,1);render()}
  else if(d.rmask){S.ask.splice(+d.rmask,1);render()}
  else if(d.addask!==undefined){S.ask.push(d.addask);render()}
  else if(d.mt){const [i,j]=d.mt.split('-').map(Number);S.match[i]=j;render()}
  else if(t.id==='rec')record();
  else if(t.id==='try')openP(fromOrder(),{preview:true});
  else if(t.id==='again'){S=fresh('her');shut();$('drop').scrollIntoView()}
});
B.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  const m={ia:v=>S.a=v,ib:v=>S.b=v,lt:v=>S.letter=v,cn:v=>S.c.name=v,cp:v=>S.c.phone=v,ca:v=>S.c.addr=v,cz:v=>S.c.pin=v,cu:v=>S.c.utr=v};
  if(m[t.id])return m[t.id](t.value);
  if(t.id==='sg'){S.song=t.value;$('spbox').innerHTML=spId(S.song)?spEmbed(S.song):(S.song?'<div class="small mut" style="margin-top:8px">That doesn\'t look like a Spotify link yet.</div>':'');return}
  if(d.owt)S.ow[+d.owt].x=t.value;
  if(d.owd)S.ow[+d.owd].d=t.value;
  if(d.ask)S.ask[+d.ask]=t.value;
  if(d.cap)S.mem[+d.cap].c=t.value;
});
B.addEventListener('change',async e=>{const t=e.target;
  if(t.id==='vf'&&t.files[0]){const f=t.files[0];if(f.size>5*1024*1024){$('vmsg').textContent='That file is over 5 MB. Try a shorter clip.';return}S.voiceBlob=f;S.voice=URL.createObjectURL(f);render()}
  if(t.id==='pf'){for(const f of [...t.files].slice(0,6-S.mem.length)){const b=await LL.shrink(f);S.mem.push({u:URL.createObjectURL(b),f:b,c:''})}render()}
});
function fromOrder(){return{mode:S.mode,a:S.a,b:S.b,pin:'',on:{...S.on},letter:S.letter,ow:S.ow.map(w=>({...w})),voice:S.voice,song:S.song,ask:S.ask.filter(q=>q.trim()),match:S.match.slice(),mem:S.mem.map(m=>({...m}))}}

/* ---------- unboxing: demo, preview and real cards ---------- */
const today=new Date();const fut=new Date(today.getFullYear()+(today.getMonth()>1||(today.getMonth()===1&&today.getDate()>14)?1:0),1,14);
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const DEMO={demo:true,mode:'her',a:'Aarav',b:'Myra',pin:'472913',on:{letters:true,voice:true,song:true,ask:true,match:true,mem:true},letter:LETTERS[0],
  ow:[{t:'Open when you miss me',x:OPENWHEN[0][1],d:''},{t:'Open when we fight',x:OPENWHEN[1][1],d:''},{t:'Open on our anniversary',x:OPENWHEN[3][1],d:ymd(fut)}],
  voice:null,song:'https://open.spotify.com/track/demo',ask:[ASKS[0],ASKS[2],ASKS[3]],match:[0,1,0,1,1,0,1,0],
  mem:[{u:'',c:'First coffee, 12 Feb',e:'&#9749;'},{u:'',c:'Goa trip!!',e:'&#127965;'},{u:'',c:'Your birthday surprise',e:'&#127874;'},{u:'',c:'That rainy day',e:'&#127783;'}]};
let G=null;const R={};
function freshR(){Object.assign(R,{st:'env',entered:'',busy:false,view:null,ow:{},mi:0,mans:[],asks:{},rep:'',sent:{},msg:''})}
function openP(g,o){o=o||{};G=g;I.st=null;setMode(g.mode);freshR();if(o.preview){R.st='hub';G.preview=true}if(o.st)R.st=o.st;$('ptn').classList.add('show');document.body.style.overflow='hidden';drawP();$('ptn').scrollTop=0}
function closeP(){$('ptn').classList.remove('show');I.st=null;if(G&&G.live)history.replaceState(null,'',location.pathname);if(!$('bld').classList.contains('show')){document.body.style.overflow='';setMode('her')}else setMode(S.mode)}
function hearts(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=$('rain');r.innerHTML=Array.from({length:28},()=>`<span style="left:${Math.random()*100}%;animation-duration:${2.5+Math.random()*2.5}s;animation-delay:${Math.random()*1.2}s;font-size:${16+Math.random()*20}px">${G&&G.mode==='him'?'&#128153;':'&#10084;&#65039;'}</span>`).join('');setTimeout(()=>r.innerHTML='',6000)}
const A=()=>esc(G.a||'Someone'),Bn=()=>esc(G.b||'you');
function hasReplies(){if(!G.live)return false;const r=G.theirReply||{};return G.role==='buyer'||Object.keys(r).length>0||(G.seen||[]).length>0}
function tiles(){return [G.on.letters&&['letters','&#128140;','Letters',(1+G.ow.length)+' inside'],G.on.voice&&['voice','&#127897;','Voice note','Tap to listen'],G.on.song&&['song','&#127925;','Song swap','Pick one back'],G.on.ask&&['ask','&#10067;','Questions for you',G.ask.length+' to answer'],G.on.match&&['match','&#128158;','Match test','How matched are you?'],G.on.mem&&['mem','&#128248;','Memory wall',G.mem.length+' photos'],hasReplies()&&['replies','&#128235;',`${A()}'s replies`,(G.seen||[]).length?'See what they opened':'Check what they said']].filter(Boolean)}
const dots=()=>Array.from({length:CFG.plen},(_,i)=>`<i class="${i<R.entered.length?'f':''}"></i>`).join('');
function drawP(){
  let h=`<button class="pback" id="px">&#8592; ${G.live?'TCH Love Lab store':'Close'}</button>`;
  if(R.st==='load')h+=`<div class="stage"><h2>Opening your Love Card...</h2><p class="mut">One second &#10084;</p></div>`;
  else if(R.st==='bad')h+=`<div class="stage"><h2>${esc(R.msg||'This link is not valid')}</h2><p class="mut">Scan the QR on your card again, or message us on WhatsApp.</p><a class="btn" href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener">WhatsApp TCH</a></div>`;
  else if(R.st==='env')h+=`<div class="stage"><h2>A sealed envelope<br>came with your hoodie</h2><p class="mut">Tap to open it.</p><button class="env" id="env" aria-label="Open the envelope"><span class="flap" id="flap"></span><span class="wax">&#10084;</span></button></div>`;
  else if(R.st==='card')h+=`<div class="stage"><div class="scard"><div class="hand">Something's hidden for you, ${Bn()}...</div><p class="small" style="color:#7a5560;margin:6px 0 0">Scratch the silver panel</p><div class="scr"><div class="qr" id="cardQr" style="padding:0"></div><div class="pinv">${esc(G.pin)}</div><canvas id="scratch" aria-label="Scratch panel - drag to reveal"></canvas></div><p class="small" style="color:#7a5560;margin:0">TCH &#10084; Love Lab</p></div><button class="btn" id="scanned" style="margin-top:18px;visibility:hidden">I scanned the QR</button><p class="small mut" id="scrhint">Drag your finger over the panel.</p></div>`;
  else if(R.st==='pin')h+=`<div class="stage"><h2>${G.live?'Your Love Card &#10084;':'Enter your PIN'}</h2><p class="mut">Enter the ${CFG.plen}-digit PIN from under the scratch panel.${G.demo?' (Demo PIN: '+G.pin+')':''}</p><div class="dots" id="dots">${dots()}</div><div class="err" id="perr" style="text-align:center">${esc(R.msg||'')}</div><div class="keys">${[1,2,3,4,5,6,7,8,9,'',0,'&#9003;'].map(k=>k===''?'<span></span>':`<button data-k="${k==='&#9003;'?'del':k}" aria-label="${k==='&#9003;'?'Delete':k}" ${R.busy?'disabled':''}>${k}</button>`).join('')}</div></div>`;
  else{
    h+=`<h1 style="font-size:54px;margin-top:16px">For ${Bn()}<br><span style="color:var(--acc)">from ${A()}</span></h1>`;
    if(!R.view)h+=`<p class="mut" style="margin:0">${tiles().length>1||!hasReplies()?`Everything ${A()} hid for you. Take your time.`:`See what ${A()} opened and said back.`}</p><div class="seen">&#128064; ${A()} sees a little "opened" tick when you open each one.</div><div class="hub">${tiles().map(t=>`<button class="hi" data-v="${t[0]}"><span class="ic">${t[1]}</span>${t[2]}<small>${t[3]}</small></button>`).join('')}<button class="hi" data-v="reply"><span class="ic">&#128172;</span>Write back<small>${A()} will see it</small></button></div>${G.live?`<p class="small mut" style="margin-top:22px">This phone stays signed in to your card. <button class="sug" id="forget" style="margin-left:6px">Sign out of this phone</button></p>`:''}${G.preview?'<p class="small mut" style="margin-top:18px">This is a preview. Nothing you do here is saved.</p>':''}`;
    else h+=`<button class="pback" id="hub" style="margin-top:8px">&#8592; All surprises</button><div class="pc">${part()}</div>`;
  }
  $('pin').innerHTML=h;
  if(R.st==='card')setupScratch();
  if(R.view==='match'&&R.mi>=MATCH.length)setTimeout(()=>{const b=document.querySelector('.lm b');if(b)b.style.width=b.dataset.w+'%'},60);
}
function matchResult(mine,theirs,me,them){const n=MATCH.length,same=mine.filter((a,i)=>a===theirs[i]).length,p=Math.round(same/n*100);
  return `<div style="text-align:center"><div class="small mut">${me} and ${them} are</div><div class="pct">${p}%</div><div class="lm"><b data-w="${p}"></b></div><p style="font-size:20px;font-weight:700">${p>=75?'Basically the same person.':p>=50?'Different enough to never get bored.':'Opposites attract, right?'}</p><div class="share"><b style="font-size:20px">${Bn()} &amp; ${A()} · ${p}% matched</b><div class="small">Screenshot this and post it &#128064;</div></div>${theirs.map((a,i)=>`<div class="mq" style="text-align:left"><span>${esc(MATCH[i][0])}</span><span>You: <b>${esc(MATCH[i][1+mine[i]])}</b></span><span>${A()}: <b>${esc(MATCH[i][1+a])}</b> ${a===mine[i]?'&#10004;&#65039;':''}</span></div>`).join('')}</div>`}
function part(){
  const sv=k=>R.sent[k]?`<div class="small" style="color:var(--acc2);margin-top:8px">Sent &#10003; ${A()} can see it on their card.</div>`:'';
  if(R.view==='letters'){const now=ymd(new Date());return `<div class="paper hand">${esc(G.letter)}<div class="sig">- ${A()}</div></div>${G.ow.length?`<h3 style="margin-top:20px">Open when…</h3>`:''}${G.ow.map((w,i)=>{const locked=w.d&&w.d>now;return R.ow[i]&&!locked?`<div class="paper hand" style="font-size:23px;margin-top:10px"><b style="font-family:Inter;font-size:13px;color:#c2185b;display:block;margin-bottom:6px">${esc(w.t)}</b>${esc(w.x)}</div>`:`<button class="owl ${locked?'lock':''}" data-ow="${i}" ${locked?'disabled':''}><span>&#9993;&#65039; ${esc(w.t)}</span><span class="small mut">${locked?'Opens '+new Date(w.d).toLocaleDateString('en-IN',{day:'numeric',month:'short'}):'Tap to open'}</span></button>`}).join('')}`}
  if(R.view==='voice')return `<h3>${A()}'s voice note</h3>${G.voice?`<audio controls src="${esc(G.voice)}" style="width:100%;margin:8px 0"></audio>`:`<div class="player"><button class="play" id="vp" aria-label="Play">&#9654;</button><div class="wv2" id="wv">${bars(34)}</div></div><p class="small mut">Demo: the real voice note plays here.</p>`}<h3 style="margin-top:20px;font-size:24px">Record one back</h3><div class="recrow"><button class="rec" id="rrec" aria-label="Record a reply">&#9679;</button><span class="mut small" id="rmsg">${R.sent.voice?'Sent &#10003; '+A()+' can listen on their card.':'Tap to record your reply (up to 60 seconds)'}</span></div>`;
  if(R.view==='song'){const two=R.sent.song;return `<h3>${A()}'s song for you</h3>${spEmbed(G.song)||`<div class="swap"><div class="sw2" style="background:linear-gradient(135deg,var(--acc),#8a2be2)"><div class="disc"></div><b>${A()}'s song for you</b><div class="small" style="opacity:.85">Plays here on real cards</div></div></div>`}<h3 style="margin-top:22px;font-size:24px">${two?'Your song for '+A():'Pick one back'}</h3>${two?spEmbed(R.song2)+sv('song'):`<input type="url" id="s2" placeholder="Paste your Spotify link for ${A()}"><button class="btn" id="s2b" style="margin-top:10px">Send my song</button><div class="err" id="s2e"></div>`}`}
  if(R.view==='ask')return `<h3>${A()} wants to know…</h3>${G.ask.map((q,i)=>`<label style="display:block;font-weight:700;margin:14px 0 6px">${esc(q)}</label><textarea data-aq="${i}" maxlength="1000" placeholder="Only ${A()} will see this">${esc(R.asks[i]||'')}</textarea>`).join('')}<button class="btn" id="askb" style="margin-top:12px">${R.sent.ask?'Update answers':'Send answers'}</button><div class="small" id="askm" style="color:var(--acc2);margin-top:8px">${R.sent.ask?'Sent &#10003;':''}</div>`;
  if(R.view==='match'){const n=MATCH.length;
    if(R.mi>=n)return matchResult(R.mans,G.match,'You',A())+`<div style="text-align:center"><button class="btn ghost" id="mre" style="margin-top:12px">Play again</button></div>`;
    const m=MATCH[R.mi];return `<div class="small mut">Question ${R.mi+1} of ${n} · ${A()} already answered</div><h3 style="font-size:40px;margin-top:8px">${esc(m[0])}</h3><button class="big2" data-ma="0">${esc(m[1])}</button><button class="big2" data-ma="1">${esc(m[2])}</button>`}
  if(R.view==='mem')return `<h3>Our memory wall</h3><div class="mem">${G.mem.map((m,i)=>`<figure>${m.u?`<img class="pimg" src="${esc(m.u)}" alt="${esc(m.c||'Memory')}">`:`<div class="pimg" style="background:linear-gradient(135deg,#ffd1dc,#c9d6ff)">${m.e||'&#128247;'}</div>`}<figcaption>${esc(m.c||'')}</figcaption></figure>`).join('')}</div>${G.demo?'<p class="small mut" style="margin-top:16px">Demo: real photos appear here.</p>':''}`;
  if(R.view==='reply')return `<h3>Write back to ${A()}</h3><textarea id="rp" maxlength="3000" placeholder="Your turn...">${esc(R.rep||'')}</textarea><button class="btn" id="rpb" style="margin-top:12px">${R.sent.rep?'Update':'Send'}</button><div class="small" id="rpm" style="color:var(--acc2);margin-top:8px">${R.sent.rep?'Sent &#10003; It shows on '+A()+"'s card.":''}</div>`;
  if(R.view==='replies'){const r=G.theirReply||{},mine=G.mine||{},seen=G.seen||[];let h=`<h3>What ${A()} said back</h3><p class="small mut" style="margin-top:0">${seen.length?'Opened: '+seen.map(s=>esc(NAMES[s]||s)+' &#10003;').join(' · '):A()+" hasn't opened anything yet."}</p>`;let any=false;
    if(r.rep){any=true;h+=`<div class="paper hand">${esc(r.rep)}<div class="sig">- ${A()}</div></div>`}
    if(r.answers&&mine.ask){any=true;h+=`<h3 style="margin-top:20px;font-size:24px">Your questions</h3>`+mine.ask.map((q,i)=>r.answers[i]?`<div class="ow"><b>${esc(q)}</b><p style="margin:6px 0 0">${esc(r.answers[i])}</p></div>`:'').join('')}
    if(r.song2){any=true;h+=`<h3 style="margin-top:20px;font-size:24px">${A()}'s song for you</h3>${spEmbed(r.song2)}`}
    if(r.voice2){any=true;h+=`<h3 style="margin-top:20px;font-size:24px">${A()}'s voice note</h3><audio controls src="${esc(r.voice2)}" style="width:100%"></audio>`}
    if(r.match&&mine.match){any=true;h+=`<h3 style="margin-top:20px;font-size:24px">Match test</h3>`+matchResult(mine.match,r.match,'You',A())}
    if(!any)h+=`<p class="mut">Nothing yet. Replies show up here as soon as ${A()} sends them.</p>`;
    return h+`<button class="btn ghost" id="rfr" style="margin-top:16px">Refresh</button>`}
  return '';
}
function setupScratch(){
  qr($('cardQr'),CFG.site+'?c=demo',96);
  const c=$('scratch'),ctx=c.getContext('2d'),r=c.getBoundingClientRect(),dpr=devicePixelRatio||1;
  c.width=r.width*dpr;c.height=r.height*dpr;ctx.scale(dpr,dpr);
  const g=ctx.createLinearGradient(0,0,r.width,r.height);g.addColorStop(0,'#a9a9b0');g.addColorStop(.45,'#f2f2f5');g.addColorStop(.6,'#9c9ca4');g.addColorStop(1,'#dedee4');
  ctx.fillStyle=g;ctx.fillRect(0,0,r.width,r.height);ctx.fillStyle='#6b6b73';ctx.font='700 15px Inter';ctx.textAlign='center';ctx.fillText('SCRATCH HERE',r.width/2,r.height/2+5);
  ctx.globalCompositeOperation='destination-out';let down=false,done=false;
  const pt=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  const draw=e=>{const [x,y]=pt(e);ctx.beginPath();ctx.arc(x,y,20,0,7);ctx.fill();check()};
  function check(){if(done)return;const d=ctx.getImageData(0,0,c.width,c.height).data;let clear=0;for(let i=3;i<d.length;i+=64)if(d[i]===0)clear++;if(clear/(d.length/64)>.45){done=true;c.style.transition='opacity .5s';c.style.opacity=0;setTimeout(()=>c.remove(),500);$('scanned').style.visibility='visible';$('scrhint').textContent='There it is. Scan the QR with your camera, then enter the PIN.';}}
  c.addEventListener('pointerdown',e=>{down=true;c.setPointerCapture(e.pointerId);draw(e)});
  c.addEventListener('pointermove',e=>{if(down)draw(e)});
  c.addEventListener('pointerup',()=>down=false);
  c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){ctx.fillRect(0,0,c.width,c.height);check()}});c.tabIndex=0;
}

/* --- real cards --- */
const CID=new URLSearchParams(location.search).get('c');
const tkKey=()=>'tchll:'+CID;
function toG(d,token){const c=(d.theirs&&d.theirs.content)||{},on=c.on||{},mr=(d.mine&&d.mine.reply)||{};
  return {live:true,token,role:d.role,together:d.together,mode:d.role==='buyer'?(d.mode==='her'?'him':'her'):d.mode,a:d.from_name,b:d.to_name,
    on:{letters:!!(on.letters&&c.letter),voice:!!(on.voice&&c.voice),song:!!(on.song&&spId(c.song)),ask:!!(on.ask&&c.ask&&c.ask.length),match:!!(on.match&&c.match&&c.match.length===MATCH.length),mem:!!(on.mem&&c.mem&&c.mem.length)},
    letter:c.letter||'',ow:c.ow||[],voice:c.voice||null,song:c.song||'',ask:c.ask||[],match:c.match||[],mem:c.mem||[],
    theirReply:(d.theirs&&d.theirs.reply)||{},mine:(d.mine&&d.mine.content)||{},myReply:mr,seen:d.seen_by_them||[]}}
function restoreR(){const m=G.myReply||{};if(m.answers){R.asks={...m.answers};R.sent.ask=true}if(m.song2){R.song2=m.song2;R.sent.song=true}if(m.voice2)R.sent.voice=true;if(m.rep){R.rep=m.rep;R.sent.rep=true}if(Array.isArray(m.match)&&m.match.length===MATCH.length){R.mans=m.match.slice();R.mi=MATCH.length;R.sent.match=true}}
function showCard(d,token,fresh){openP(toG(d,token),{st:'hub'});restoreR();drawP();if(fresh)hearts()}
async function startCard(){
  G={live:true,mode:'her',a:'',b:''};freshR();R.st='load';$('ptn').classList.add('show');document.body.style.overflow='hidden';drawP();
  let tok=null;try{tok=localStorage.getItem(tkKey())}catch(e){}
  if(tok){try{const d=await LL.rpc('get_card',{t:tok});return showCard(d,tok,false)}catch(e){try{localStorage.removeItem(tkKey())}catch(x){}}}
  R.st='pin';drawP();
}
async function tryPin(code){
  R.busy=true;drawP();
  try{const r=await LL.rpc('open_card',{card:CID,pin:code});R.busy=false;
    if(r.token){try{localStorage.setItem(tkKey(),r.token)}catch(e){}return showCard(r.data,r.token,true)}
    R.entered='';
    if(r.error==='locked')R.msg='Too many wrong tries. The card is locked until '+new Date(r.until).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})+'.';
    else if(r.left===0){R.st='bad';R.msg="We couldn't find this Love Card";}
    else R.msg=`Wrong PIN. ${r.left} ${r.left===1?'try':'tries'} left before a 30-minute lock.`;
    drawP();if(R.st==='pin'){const dt=$('dots');if(dt)dt.classList.add('shake')}
  }catch(e){R.busy=false;R.entered='';R.msg=e.message;drawP()}
}
async function save(patch,okFn,errEl){
  if(!G.live){okFn();return}
  try{await LL.rpc('save_reply',{t:G.token,patch});Object.assign(G.myReply,patch);okFn()}
  catch(e){if(/open your card again/i.test(e.message)){try{localStorage.removeItem(tkKey())}catch(x){}freshR();R.st='pin';R.msg='Please enter your PIN again.';drawP();return}
    const el=errEl&&$(errEl);if(el)el.textContent=e.message;else alert(e.message)}
}
function seen(v){if(G.live&&v!=='replies'&&v!=='reply')LL.rpc('mark_seen',{t:G.token,item:v}).catch(()=>{})}
let mr2=null;
$('pin').addEventListener('click',async e=>{
  if(I.st)return;
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(t.id==='px')return closeP();
  if(t.id==='hub'){R.view=null;return drawP()}
  if(t.id==='env'){$('flap').style.transform='rotateX(180deg)';setTimeout(()=>{R.st='card';drawP()},650);return}
  if(t.id==='scanned'){R.st='pin';return drawP()}
  if(t.id==='forget'){if(G.live){LL.rpc('forget_phone',{t:G.token}).catch(()=>{});try{localStorage.removeItem(tkKey())}catch(x){}}freshR();R.st='pin';G={live:true,mode:G.mode,a:'',b:''};return drawP()}
  if(d.k){if(R.busy)return;R.msg='';if(d.k==='del')R.entered=R.entered.slice(0,-1);else if(R.entered.length<CFG.plen)R.entered+=d.k;drawP();
    if(R.entered.length===CFG.plen){if(G.live)return tryPin(R.entered);if(R.entered===G.pin){setTimeout(()=>{R.st='hub';drawP();hearts()},250)}else{const dt=$('dots');dt.classList.add('shake');R.msg='Wrong PIN. Check your card.';R.entered='';setTimeout(drawP,600)}}return}
  if(d.v){R.view=d.v;if(d.v==='match'&&!R.sent.match){R.mi=0;R.mans=[]}seen(d.v);drawP();$('ptn').scrollTop=0;return}
  if(d.ow){R.ow[d.ow]=true;drawP();return}
  if(t.id==='vp'){const w=$('wv');if(w)w.classList.toggle('on');return}
  if(t.id==='rrec'){
    if(mr2&&mr2.state==='recording'){mr2.stop();return}
    try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const ch=[];mr2=new MediaRecorder(st);mr2.ondataavailable=x=>ch.push(x.data);
      mr2.onstop=async()=>{st.getTracks().forEach(x=>x.stop());const b=new Blob(ch,{type:(mr2.mimeType||'audio/webm').split(';')[0]});
        if(!G.live){R.sent.voice=true;return drawP()}
        $('rmsg').textContent='Sending...';try{const u=await LL.upload(b);await save({voice2:u},()=>{R.sent.voice=true;drawP()},'rmsg')}catch(x){$('rmsg').textContent=x.message}};
      mr2.start();t.classList.add('on');t.innerHTML='&#9632;';$('rmsg').textContent='Recording... tap again to stop and send';setTimeout(()=>mr2&&mr2.state==='recording'&&mr2.stop(),60000)
    }catch(x){$('rmsg').textContent='Your browser blocked the microphone. Allow it and try again.'}return}
  if(t.id==='s2b'){const v=$('s2').value.trim();if(!spId(v)){$('s2e').textContent='Paste a Spotify link (Share → Copy link).';return}t.disabled=true;return save({song2:v},()=>{R.song2=v;R.sent.song=true;drawP()},'s2e')}
  if(t.id==='askb'){t.disabled=true;return save({answers:{...R.asks}},()=>{R.sent.ask=true;drawP();$('askm').textContent='Sent ✓ Only '+(G.a||'they')+' can see your answers.'},'askm')}
  if(d.ma){R.mans.push(+d.ma);R.mi++;drawP();if(R.mi>=MATCH.length){hearts();save({match:R.mans.slice()},()=>{R.sent.match=true})}return}
  if(t.id==='mre'){R.mi=0;R.mans=[];R.sent.match=false;return drawP()}
  if(t.id==='rpb'){R.rep=$('rp').value;if(!R.rep.trim()){$('rpm').textContent='Write something first.';return}t.disabled=true;return save({rep:R.rep.trim()},()=>{R.sent.rep=true;drawP()},'rpm')}
  if(t.id==='rfr'){t.textContent='Refreshing...';try{const dd=await LL.rpc('get_card',{t:G.token});const keep=R.view;Object.assign(G,toG(dd,G.token));R.view=keep;drawP()}catch(x){t.textContent=x.message}return}
});
$('pin').addEventListener('input',e=>{if(I.st)return;if(e.target.dataset.aq)R.asks[e.target.dataset.aq]=e.target.value});

/* ---------- together: the partner's invite (?join=) ---------- */
const I={st:null};
const JOIN=new URLSearchParams(location.search).get('join');
async function startInvite(){
  Object.assign(I,{st:'load',tok:JOIN,info:null,sz:'M',letter:'',song:'',ask:[ASKS[2]],utr:'',busy:false});
  $('ptn').classList.add('show');document.body.style.overflow='hidden';drawI();
  try{const info=await LL.rpc('get_invite',{token:JOIN});
    if(!info){I.st='bad';I.msg='This invite link is not valid';}
    else{I.info=info;I.st=info.joined?'already':'intro';I.sz=info.mode==='her'?'S':'L';setMode(info.mode)}
  }catch(e){I.st='bad';I.msg=e.message}
  drawI();
}
function drawI(){const X=I.info||{},A2=esc(X.buyer_name||'Your partner'),Bn2=esc(X.partner_name||'you'),di=Math.max(0,D.findIndex(d=>d[1]===X.design)),half=X.pay_mode==='half',price=X.price||CFG.price;
 let h=`<button class="pback" id="ix">&#8592; TCH Love Lab store</button>`;
 if(I.st==='load')h+=`<div class="stage"><h2>Opening your invite...</h2></div>`;
 else if(I.st==='bad')h+=`<div class="stage"><h2>${esc(I.msg||'This invite link is not valid')}</h2><p class="mut">Ask for the link again, or message us on WhatsApp.</p><a class="btn" href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener">WhatsApp TCH</a></div>`;
 else if(I.st==='already')h+=`<div class="stage"><h2>You've already added your part &#128149;</h2><p class="mut">Order <b>${esc(X.order_no)}</b> is with us. Your hoodies and sealed Love Cards ship in 3-5 days.</p></div>`;
 else if(I.st==='intro')h+=`<div class="stage"><h2 style="margin-top:10px">${A2} wants matching hoodies with you &#128158;</h2><img src="img/${D[di][0]}.jpg" alt="${esc(D[di][1])}" style="border-radius:20px;max-width:300px;width:100%;margin:16px auto;aspect-ratio:4/5;object-fit:cover"><div class="inv" style="text-align:left"><b>&#128274; ${A2} already hid ${X.surprises} surprise${X.surprises===1?'':'s'} for you</b><div class="small mut">They unlock only when your hoodie arrives and you scratch your Love Card. No peeking!</div></div><button class="btn" id="i1" style="margin-top:18px;width:100%">Add my part</button></div>`;
 else if(I.st==='form')h+=`<div class="pc"><h3>Your size</h3><div class="chips">${SIZES.map(z=>`<button class="chip ${I.sz===z?'on':''}" data-isz="${z}">${z}</button>`).join('')}</div>
  <h3 style="margin-top:22px">&#128140; Your letter for ${A2}</h3><textarea id="il" maxlength="3000" placeholder="Say what you never said...">${esc(I.letter)}</textarea><div class="chips" style="margin-top:8px">${LETTERS.map((l,i)=>`<button class="sug" data-il="${i}">${esc(l.slice(0,32))}...</button>`).join('')}</div>
  <h3 style="margin-top:22px">&#127925; Your song for ${A2}</h3><input type="url" id="is" value="${esc(I.song)}" placeholder="Paste a Spotify link (optional)">
  <h3 style="margin-top:22px">&#10067; Ask ${A2} anything</h3>${I.ask.map((q,i)=>`<input type="text" data-iq="${i}" value="${esc(q)}" maxlength="200" style="margin-top:8px">`).join('')}${I.ask.length<4?'<button class="sug" id="iqa" style="margin-top:8px">+ Add a question</button>':''}
  <div class="err" id="ie"></div><button class="btn" id="i2" style="width:100%;margin-top:14px" ${I.busy?'disabled':''}>${half?'Next: pay my half':I.busy?'Sealing...':'Seal my surprises'}</button></div>`;
 else if(I.st==='pay')h+=`<div class="pc"><h3>Pay your half</h3><p class="mut" style="margin-top:0">${A2} already paid ${inr(price)}. Shipping is free.</p>${payBox(price,'Order '+(X.order_no||''),'iqr')}<span class="lbl">UPI reference number (UTR)</span><input type="text" id="iu" inputmode="numeric" maxlength="12" placeholder="12 digits" value="${esc(I.utr)}"><div class="err" id="ie"></div><button class="btn" id="i3" style="width:100%;margin-top:6px" ${I.busy?'disabled':''}>${I.busy?'Sealing...':'Seal my surprises'}</button></div>`;
 else h+=`<div class="stage"><h2>You're both in! &#128149;</h2><ul class="track" style="text-align:left"><li><span class="st">&#10003;</span><div><b>${A2}</b><div class="small mut">Surprises sealed</div></div></li><li><span class="st">&#10003;</span><div><b>${Bn2}</b><div class="small mut">Size ${esc(I.sz)} · surprises sealed${half?' · paid':''}</div></div></li><li><span class="st w">&#128666;</span><div><b>Printing &amp; free shipping</b><div class="small mut">Two hoodies + two sealed Love Cards in 3-5 days after payment is checked</div></div></li></ul><p class="mut" style="margin-top:16px">When they arrive: open the envelopes together, scratch, and read what the other one hid. &#129392;</p><button class="btn" id="ix2" style="margin-top:8px">Done</button></div>`;
 $('pin').innerHTML=h;if(I.st==='pay')qr($('iqr'),upiLink(price,'Order '+(X.order_no||'')),140);if(I.st==='done')hearts2()}
function hearts2(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=$('rain');r.innerHTML=Array.from({length:24},()=>`<span style="left:${Math.random()*100}%;animation-duration:${2.5+Math.random()*2.5}s;font-size:${16+Math.random()*18}px">&#128149;</span>`).join('');setTimeout(()=>r.innerHTML='',5500)}
async function submitJoin(){
  const song=I.song.trim(),ask=I.ask.map(q=>q.trim()).filter(Boolean);
  const gift={on:{letters:true,song:!!spId(song),ask:ask.length>0},letter:I.letter.trim()};if(spId(song))gift.song=song;if(ask.length)gift.ask=ask;
  I.busy=true;drawI();
  try{await LL.rpc('join_order',{token:I.tok,p:{size:I.sz,utr:I.utr.trim(),gift}});I.busy=false;I.st='done';drawI();$('ptn').scrollTop=0}
  catch(e){I.busy=false;drawI();$('ie').textContent=e.message}
}
$('pin').addEventListener('click',e=>{if(!I.st)return;const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(t.id==='ix'||t.id==='ix2'){I.st=null;closeP();history.replaceState(null,'',location.pathname);return}
 if(I.busy)return;
 if(t.id==='i1'){I.st='form';drawI();$('ptn').scrollTop=0;return}
 if(d.isz){I.sz=d.isz;drawI();return}
 if(d.il){I.letter=LETTERS[+d.il];drawI();return}
 if(t.id==='iqa'){I.ask.push('');drawI();return}
 if(t.id==='i2'){if(!I.letter.trim()){$('ie').textContent='Write your letter, or tap a suggestion.';return}if(I.song.trim()&&!spId(I.song)){$('ie').textContent="That song link doesn't look like a Spotify link. Fix it or clear it.";return}
   if(I.info.pay_mode==='half'){I.st='pay';drawI();$('ptn').scrollTop=0;return}return submitJoin()}
 if(t.id==='i3'){if(!/^\d{12}$/.test(I.utr.trim())){$('ie').textContent='Pay first, then type the 12-digit UPI reference number.';return}return submitJoin()}
});
$('pin').addEventListener('input',e=>{const t=e.target;if(!I.st)return;if(t.id==='il')I.letter=t.value;if(t.id==='is')I.song=t.value;if(t.id==='iu')I.utr=t.value;if(t.dataset.iq)I.ask[+t.dataset.iq]=t.value});

document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>openP(DEMO)));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if($('ptn').classList.contains('show'))closeP();else if($('bld').classList.contains('show'))shut()});
if(CID)startCard();else if(JOIN)startInvite();
}
