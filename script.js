(function(){
 function $(i){return document.getElementById(i)}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
 var HOW=[["Pin the card above your workstation", "Use the front before you type anything into an AI tool."], ["Use the back when you mask and declare", "It has the masking steps, the disclosure sentence and who to ask."], ["Fill in your own rule", "Your institution or employer decides if AI is allowed. Write their rule on the card."], ["Ask before you paste", "If you are not sure, ask first. Do not guess."]];
 var NEVER=[["Names, phone numbers, addresses and ID numbers", "In a job card or a survey sheet these point to one real person. Use a label such as [CUSTOMER 1] instead."], ["Bank, card and UPI details, salary or fee records", "Money details can be misused. A task almost never needs them."], ["Health information", "This is very private. Never type a medical report or health details."], ["Customer records and job cards", "They belong to the customer and the business. Mask them first, and only if your rule allows an approved tool."], ["Confidential employer or institution material", "Internal notes, unpublished results, question papers and price lists. If you are unsure, ask before you paste."], ["Passwords and one-time codes", "These are for you alone. No tool needs them."]];
 var MASK=[["Check the rule", "Is AI allowed for this task? Is the tool approved? If not, stop here."], ["Replace names and numbers with labels", "Use [CUSTOMER 1] or [STUDENT 2]. Keep the same label for the same person. Do not keep initials or last digits."], ["Delete comments and tracked changes", "Old notes and old text can stay inside a file."], ["Remove hidden rows, sheets and layers", "Hidden is not deleted. The data is still there."], ["Clear the file properties", "Some files store an author name, a device name and dates."], ["Export a new copy and inspect it", "Open the new copy. Select all and copy it into a plain notepad. Search for the real names and numbers you removed."], ["If anything real appears, start again", "Go back to a clean copy of the original. Do not patch the same file."]];
 var LIMS=[["It cannot know your rule", "Only your institution or employer can say whether AI is allowed and how to disclose."], ["It cannot check your file", "A tool cannot tell you if a file is safe. You inspect the exported copy yourself."], ["It cannot make a banned use allowed", "Masking and disclosure do not give permission."], ["It can be wrong", "Read any disclosure line it writes. Remove anything you did not do."]];
 var OPT1=["Never type it in", "Mask it first, if the rule allows", "Fine, if the rule allows AI"];
 var PRACT1=[{"m": "A one-time code that has just come to your phone.", "a": 0, "e": "Codes and passwords are for you alone. Never type them into any tool."}, {"m": "A job card with a customer name, phone number and address (made-up test data).", "a": 1, "e": "Mask it first. Replace the details with labels and keep only what the task needs."}, {"m": "A general question: \"What is a torque wrench used for?\"", "a": 2, "e": "It has no personal or confidential detail. Your rule on AI use still applies."}, {"m": "A family member's medical report.", "a": 0, "e": "Health information needs strict protection. Never type it in."}, {"m": "A survey extract with student names and roll numbers (made-up test data).", "a": 1, "e": "Mask the names and roll numbers first. Read the comments too, because a comment can name a person."}, {"m": "Your own rough project notes with no names or numbers.", "a": 2, "e": "Nothing here points to a real person. Check that the rule allows AI for the task."}];
 var OPT2=["Where AI helped", "What I gave it", "What I changed", "Who is responsible"];
 var PRACT2=[{"m": "\"I used an approved tool to suggest headings. I gave it only my notes. I rewrote the text.\"", "a": 3, "e": "It does not say who is responsible. Add: I am responsible for the final work."}, {"m": "\"I used an approved tool to draft a reply. I changed the tone and checked the facts. I am responsible for it.\"", "a": 1, "e": "It does not say what you gave the tool. Add: I gave it only masked notes."}, {"m": "\"I gave the tool only masked notes. I rewrote the answer. I am responsible.\"", "a": 0, "e": "It does not say where AI helped. Add the tool and the task."}, {"m": "\"I used an approved tool to summarise my notes. I gave it only masked notes. I am responsible.\"", "a": 2, "e": "It does not say what you changed or checked yourself. Add it."}];
 var PROMPTS=[["Which fields does my task need?", "My task is: [task]. My record has these field names: [list the field names only, not the values]. Which fields does the task need, and which can I remove?"], ["Write my disclosure line", "Help me write a three-sentence disclosure. Tool: [tool]. Task: [task]. I gave it: [masked notes only]. I changed: [what]. Do not add anything I did not do."], ["Ask about the rule", "Write a short, polite question for my [instructor or supervisor] asking whether AI may be used for [task] and how to disclose it."]];
 var QZ=[{"q": "You want an AI tool to help with a job card that has a customer phone number. What does the card say?", "o": ["Type it in, because the tool only reads it", "If the rule allows AI, mask it first and type only what the task needs", "Type the number but leave out the last two digits", "Type it in and declare it afterwards"], "a": 1, "e": "Check the rule, mask the details, and share only what the task needs. Hints such as part of a number still point to a person."}, {"q": "You hid a name with a black box and exported a PDF. What is the next step on the card?", "o": ["Send it, because the name is hidden now", "Delete the original file", "Ask the AI tool if the box works", "Open the new copy, select all, copy and search for the real name"], "a": 3, "e": "A box can sit on top of text that is still in the file. Inspect the exported copy yourself."}, {"q": "Your college rule is not clear about AI for a project. What do you do?", "o": ["Ask your instructor before you use the tool", "Use the tool and declare it afterwards", "Use it only for small parts of the work", "Check what other students are doing"], "a": 0, "e": "Ask first. Declaring afterwards does not cure a banned use."}, {"q": "What is true about masking?", "o": ["It makes any document safe for any tool", "It lets you use AI where the rule bans it", "It lowers the risk, and the host rule still decides", "It means you do not need to declare"], "a": 2, "e": "Masking lowers the risk. It does not give permission, and it does not replace disclosure."}, {"q": "You pasted real customer details into a tool by mistake. What do you do?", "o": ["Delete the chat and say nothing", "Tell a responsible person at once", "Wait to see if anything happens", "Ask a friend what to do"], "a": 1, "e": "Tell a responsible person at once. You will not be blamed here, and early action helps."}];
 var S={q:0,score:0};

 function btn(cls,txt){var b=el('button',cls,txt);b.type='button';return b}
 function count(o){var n=0;for(var k in o)if(o[k])n++;return n}
 function icon(name){var s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');s.setAttribute('class','ic');s.setAttribute('aria-hidden','true');u.setAttribute('href','#i-'+name);s.appendChild(u);return s}

 /* ---------- sound (Web Audio, no files) ---------- */
 var KEY='saa-card-sound',ctx=null,started=false,muted=false;
 try{muted=localStorage.getItem(KEY)==='off'}catch(e){}
 /* each note: [frequency, start, length, wave, end frequency] */
 var SND={
  tap:[[520,0,.05,'triangle']],
  next:[[440,0,.07,'sine'],[660,.06,.09,'sine']],
  back:[[520,0,.07,'sine'],[350,.06,.09,'sine']],
  correct:[[660,0,.09,'triangle'],[990,.08,.14,'triangle']],
  wrong:[[220,0,.14,'sawtooth',180],[165,.13,.2,'sawtooth',130]],
  flip:[[300,0,.14,'sine',900]],
  reveal:[[500,0,.1,'sine'],[750,.08,.1,'sine'],[1000,.16,.18,'sine']],
  lock:[[180,0,.06,'square'],[120,.07,.09,'square']],
  copy:[[900,0,.04,'square'],[1200,.06,.05,'square']],
  stamp:[[140,0,.12,'square',60]],
  win:[[523,0,.14,'triangle'],[659,.12,.14,'triangle'],[784,.24,.14,'triangle'],[1047,.36,.4,'triangle']]
 };
 function play(name,delay){
  if(muted||!started)return;
  var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!ctx)ctx=new AC();
  if(ctx.state==='suspended')ctx.resume();
  var t0=ctx.currentTime+(delay||0);
  SND[name].forEach(function(n){
   var o=ctx.createOscillator(),g=ctx.createGain(),s=t0+n[1];
   o.type=n[3];o.frequency.setValueAtTime(n[0],s);
   if(n[4])o.frequency.exponentialRampToValueAtTime(n[4],s+n[2]);
   g.gain.setValueAtTime(n[3]==='square'||n[3]==='sawtooth'?.04:.1,s);
   g.gain.exponentialRampToValueAtTime(.001,s+n[2]);
   o.connect(g);g.connect(ctx.destination);o.start(s);o.stop(s+n[2]+.02);
  });
 }
 document.addEventListener('click',function(){started=true},true);
 function paintSound(){
  var b=$('soundBtn');
  b.setAttribute('aria-pressed',muted?'false':'true');
  b.setAttribute('aria-label',muted?'Sound effects off. Tap to turn on':'Sound effects on. Tap to mute');
  b.querySelector('use').setAttribute('href',muted?'#i-mute':'#i-sound');
 }
 $('soundBtn').addEventListener('click',function(){muted=!muted;try{localStorage.setItem(KEY,muted?'off':'on')}catch(e){}paintSound();play('tap')});
 paintSound();

 /* ---------- navigation and locking ---------- */
 var turned={},seen={},ran=0,tabsSeen={},sorted=0,solved=0;
 var gates={
  how:function(){var n=count(turned);return n>=HOW.length?'':'Turn over all the notes ('+n+' of '+HOW.length+').'},
  never:function(){var n=count(seen);return n>=NEVER.length?'':'Open every tile ('+n+' of '+NEVER.length+').'},
  sort:function(){return sorted>=PRACT1.length?'':'Sort all the cards ('+sorted+' of '+PRACT1.length+').'},
  clean:function(){return ran>=MASK.length?'':'Run all the steps ('+ran+' of '+MASK.length+').'},
  puzzle:function(){return solved>=PRACT2.length?'':'Find every missing part ('+solved+' of '+PRACT2.length+').'},
  prompts:function(){var n=count(tabsSeen);return n>=PROMPTS.length?'':'Open all the prompt tabs ('+n+' of '+PROMPTS.length+').'},
  quiz:function(){return S.q>=QZ.length?'':'Answer all the questions correctly ('+S.q+' of '+QZ.length+').'}
 };
 var slides=[].slice.call(document.querySelectorAll('.slide')),i=0,total=slides.length,ready=false,wasDone={};
 var back=$('back'),next=$('next'),pos=$('pos'),fill=$('fill');
 var gated=slides.map(function(s){return s.getAttribute('data-gate')}).filter(Boolean);
 function updateLock(){
  var g=slides[i].getAttribute('data-gate'),msg=g?gates[g]():'';
  if(g)$('g-'+g).textContent=msg;
  next.disabled=!!msg&&i!==total-1;
  pos.textContent=(i+1)+' / '+total+(next.disabled?' · Finish the task to continue':'');
  var done=0;
  gated.forEach(function(name){if(!gates[name]()){done++;if(!wasDone[name]&&ready){wasDone[name]=true;play('reveal',.3)}}});
  $('ringNum').textContent=done+'/'+gated.length;
  $('ring').style.setProperty('--p',done/gated.length*100);
  $('ring').setAttribute('aria-label',done+' of '+gated.length+' tasks done');
 }
 function show(n,p){
  i=Math.max(0,Math.min(total-1,n));
  slides.forEach(function(s,k){s.classList.toggle('on',k===i)});
  document.body.classList.toggle('intro',i===0);
  back.disabled=i===0;
  next.textContent=i===total-1?'Start over':'Next';
  fill.style.width=((i+1)/total*100)+'%';
  updateLock();window.scrollTo(0,0);
  if(p!==false){try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
 }
 $('startBtn').addEventListener('click',function(){play('next');show(1)});
 back.addEventListener('click',function(){play('back');show(i-1)});
 next.addEventListener('click',function(){
  if(i===total-1){try{history.replaceState(null,'','#1')}catch(e){}location.reload();return}
  var g=slides[i].getAttribute('data-gate');
  if(g&&gates[g]()){play('lock');updateLock();return}
  play('next');show(i+1);
 });
 document.addEventListener('keydown',function(e){
  if(!$('pocket').hidden){if(e.key==='Escape')closePocket();return}
  var t=(e.target.tagName||'').toLowerCase();
  if(['input','select','textarea','button','a','summary'].indexOf(t)>-1)return;
  if(e.key==='ArrowRight'){started=true;if(next.disabled)play('lock');else if(i===0)$('startBtn').click();else next.click()}
  if(e.key==='ArrowLeft'&&i>0){started=true;play('back');show(i-1)}
 });

 /* ---------- pinned notes ---------- */
 HOW.forEach(function(h,k){
  var b=btn('pin');b.setAttribute('aria-expanded','false');
  var t=el('b','',h[0]),s=el('span','','Tap to turn over');b.appendChild(t);b.appendChild(s);
  b.addEventListener('click',function(){
   var open=b.getAttribute('aria-expanded')!=='true';
   b.setAttribute('aria-expanded',String(open));s.textContent=open?h[1]:'Tap to turn over';
   turned[k]=true;play('flip');updateLock();
  });
  $('how').appendChild(b);
 });

 /* ---------- never-type tiles ---------- */
 NEVER.forEach(function(n,k){
  var b=btn('vt');b.setAttribute('aria-expanded','false');b.appendChild(icon('ban'));b.appendChild(el('span','',n[0]));
  b.addEventListener('click',function(){
   seen[k]=true;b.classList.add('seen');
   [].forEach.call($('never').children,function(x){x.setAttribute('aria-expanded',String(x===b))});
   var o=$('neverOut');o.textContent='';o.appendChild(el('b','',n[0]));o.appendChild(document.createTextNode(n[1]));
   play('reveal');updateLock();
  });
  $('never').appendChild(b);
 });

 /* ---------- mixed practice order, so the answers do not run 1st, 2nd, 3rd ---------- */
 function mix(list,n){
  var a=list.slice(),tries=0,same;
  do{
   for(var k=a.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=a[k];a[k]=a[j];a[j]=t}
   same=a.filter(function(x,m){return x.a===m%n}).length;
  }while(same>Math.floor(a.length/3)&&++tries<50);
  return a;
 }
 var ORDER1=mix(PRACT1,OPT1.length),ORDER2=mix(PRACT2,OPT2.length);

 /* ---------- practice 1: drop each card into a bin ---------- */
 (function(){
  var st={k:0,score:0},box=$('p1'),tally=[0,0,0];
  function r(){
   box.textContent='';
   if(st.k>=PRACT1.length){
    $('p1prog').textContent='Finished';var d=el('div','trophy');d.appendChild(el('b','',st.score+' of '+PRACT1.length));d.appendChild(el('span','','right on the first try'));box.appendChild(d);
   }else $('p1prog').textContent='Item '+(st.k+1)+' of '+PRACT1.length;
   var it=ORDER1[st.k],card=it?el('div','msg',it.m):null,bins=el('div','bins'),tried=false;
   var fb=el('div','fb');fb.setAttribute('role','status');fb.hidden=true;
   if(card)box.appendChild(card);
   OPT1.forEach(function(t,k){
    var b=btn('bin'),c=el('b','',String(tally[k]));b.appendChild(c);b.appendChild(el('span','',t));
    if(!it)b.disabled=true;
    b.addEventListener('click',function(){
     if(b.disabled)return;
     if(k===it.a){
      if(!tried)st.score++;tally[k]++;sorted++;c.textContent=tally[k];
      [].forEach.call(bins.children,function(o){o.disabled=true});b.classList.add('right');
      card.className='msg fly'+k;fb.textContent='Correct. '+it.e;fb.classList.add('ok');fb.hidden=false;play('stamp');play('correct',.15);
      var nb=btn('btn primary',st.k===PRACT1.length-1?'See result':'Next item');
      nb.addEventListener('click',function(){st.k++;r();updateLock();play(st.k>=PRACT1.length?'win':'tap')});
      box.appendChild(nb);updateLock();nb.scrollIntoView({block:'nearest'});
     }else{
      tried=true;b.disabled=true;b.classList.add('wrong');card.className='msg';void card.offsetWidth;card.className='msg shake';
      fb.textContent='Not quite. Try another bin.';fb.hidden=false;play('wrong');
     }
    });
    bins.appendChild(b);
   });
   box.appendChild(bins);box.appendChild(fb);
  }
  r();
 })();

 /* ---------- file cleaner ---------- */
 (function(){
  var run=el('div','run');run.setAttribute('aria-hidden','true');MASK.forEach(function(){run.appendChild(el('i'))});
  var box=el('div','stepbox');box.setAttribute('role','status');
  var row=el('div','row'),go=btn('btn light'),again=btn('btn light','Watch again');again.hidden=true;
  var view=0;
  function paint(){
   [].forEach.call($('doc').querySelectorAll('[data-on]'),function(x){x.classList.toggle('show',view>=+x.getAttribute('data-on'))});
   [].forEach.call($('doc').querySelectorAll('[data-off]'),function(x){x.classList.toggle('gone',view>=+x.getAttribute('data-off'))});
   [].forEach.call(run.children,function(x,k){x.className=k<view?'d':''});
   box.textContent='';
   if(view){box.appendChild(el('b','',view+'. '+MASK[view-1][0]));box.appendChild(document.createTextNode(MASK[view-1][1]))}
   else box.textContent='The file still has real-looking details. Run step 1.';
   go.textContent=view<MASK.length?'Run step '+(view+1):'All steps done';go.disabled=view>=MASK.length;
   again.hidden=view<MASK.length;
  }
  go.addEventListener('click',function(){view++;ran=Math.max(ran,view);paint();play('stamp');updateLock()});
  again.addEventListener('click',function(){view=0;paint();play('back')});
  row.appendChild(go);row.appendChild(again);
  $('mask').appendChild(run);$('mask').appendChild(box);$('mask').appendChild(row);paint();
 })();

 /* ---------- card back: tap an example or type your own ---------- */
 var EX={f1:['Drafting and grammar help','Ideas and headings only','Not for assessed work'],f2:['One line under the work','Tell my supervisor first','Use the form given'],f3:['My instructor','My supervisor','Privacy contact']};
 Object.keys(EX).forEach(function(id){
  var row=el('div','ex');row.setAttribute('role','group');row.setAttribute('aria-label','Examples');
  EX[id].forEach(function(v){var b=btn('',v);b.addEventListener('click',function(){$(id).value=v;play('tap')});row.appendChild(b)});
  $(id).parentNode.appendChild(row);$(id).placeholder='Tap an example or type';
 });

 function copy(txt,m){function ok(){play('copy');m.textContent='Copied.'}function fb(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){play('wrong');m.textContent='Copy did not work.'}document.body.removeChild(a)}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,fb);else fb()}
 $('copyDf').addEventListener('click',function(){copy($('df').textContent,$('dfMsg'))});

 /* ---------- pocket card: the same two sides, from any page ---------- */
 var side=0,tabs=[].slice.call($('pocketTabs').querySelectorAll('button[aria-pressed]'));
 function paintPocket(){
  var c=document.querySelector('#'+(side?'s7':'s3')+' .cardf').cloneNode(true);
  [].forEach.call(c.querySelectorAll('.ex'),function(x){x.remove()});
  [].forEach.call(c.querySelectorAll('input'),function(x){x.parentNode.replaceChild(el('span','val',$(x.id).value||'Not written yet'),x)});
  [].forEach.call(c.querySelectorAll('[id],[for]'),function(x){x.removeAttribute('id');x.removeAttribute('for')});
  $('pocketBody').textContent='';$('pocketBody').appendChild(c);
  tabs.forEach(function(t,k){t.setAttribute('aria-pressed',String(k===side))});
 }
 function closePocket(){$('pocket').hidden=true;document.body.style.overflow='';$('pocketBtn').focus()}
 $('pocketBtn').addEventListener('click',function(){side=0;paintPocket();$('pocket').hidden=false;document.body.style.overflow='hidden';$('pocketClose').focus();play('flip')});
 tabs.forEach(function(t,k){t.addEventListener('click',function(){side=k;paintPocket();play('flip')})});
 $('pocketClose').addEventListener('click',function(){play('back');closePocket()});
 $('pocket').addEventListener('click',function(e){if(e.target===$('pocket'))closePocket()});

 /* ---------- practice 2: tap the missing part ---------- */
 (function(){
  var st={k:0,score:0},box=$('p2');
  function r(){
   box.textContent='';
   if(st.k>=PRACT2.length){
    $('p2prog').textContent='Finished';var d=el('div','trophy');d.appendChild(el('b','',st.score+' of '+PRACT2.length));d.appendChild(el('span','','right on the first try'));box.appendChild(d);return;
   }
   var it=ORDER2[st.k],tried=false;$('p2prog').textContent='Item '+(st.k+1)+' of '+PRACT2.length;
   box.appendChild(el('p','quote',it.m));
   var pieces=el('div','slots'),fb=el('div','fb');fb.setAttribute('role','status');fb.hidden=true;
   OPT2.forEach(function(t,k){
    var b=btn('slot',t);
    b.addEventListener('click',function(){
     if(b.disabled)return;
     if(k===it.a){
      if(!tried)st.score++;solved++;
      [].forEach.call(pieces.children,function(o){o.disabled=true});
      [].forEach.call(pieces.children,function(o){o.className='slot '+(o===b?'missing':'has');o.appendChild(el('small','',o===b?'Missing':'\u2713 In the sentence'))});
      fb.textContent='Correct. '+it.e;fb.classList.add('ok');fb.hidden=false;play('correct');
      var nb=btn('btn primary',st.k===PRACT2.length-1?'See result':'Next item');
      nb.addEventListener('click',function(){st.k++;r();updateLock();play(st.k>=PRACT2.length?'win':'tap')});
      box.appendChild(nb);updateLock();nb.scrollIntoView({block:'nearest'});
     }else{tried=true;b.disabled=true;b.classList.add('wrong');fb.textContent='Not quite. Try another answer.';fb.hidden=false;play('wrong')}
    });
    pieces.appendChild(b);
   });
   box.appendChild(pieces);box.appendChild(fb);
  }
  r();
 })();

 /* ---------- prompt console and limits ---------- */
 (function(){
  var wrap=el('div','console'),row=el('div','pillrow'),pre=el('pre'),foot=el('div','foot'),b=btn('btn light'),m=el('span');
  var cur=0;row.setAttribute('role','tablist');m.setAttribute('role','status');
  b.appendChild(icon('copy'));b.appendChild(document.createTextNode('Copy'));
  function pick(k){
   cur=k;tabsSeen[k]=true;m.textContent='';pre.textContent='';
   PROMPTS[k][1].split(/(\[[^\]]*\])/).forEach(function(part){if(part)pre.appendChild(part.charAt(0)==='['?el('mark','',part):document.createTextNode(part))});
   [].forEach.call(row.children,function(x,j){x.setAttribute('aria-selected',String(j===k));x.classList.toggle('seen',!!tabsSeen[j])});
  }
  PROMPTS.forEach(function(p,k){var t=btn('',p[0]);t.setAttribute('role','tab');t.addEventListener('click',function(){pick(k);play('tap');updateLock()});row.appendChild(t)});
  b.addEventListener('click',function(){copy(PROMPTS[cur][1],m)});
  foot.appendChild(b);foot.appendChild(m);wrap.appendChild(row);wrap.appendChild(pre);wrap.appendChild(foot);$('prompts').appendChild(wrap);
  pick(0);
 })();
 LIMS.forEach(function(l){var d=el('div');d.appendChild(icon('ban'));d.appendChild(el('b','',l[0]));d.appendChild(el('span','',l[1]));$('lims').appendChild(d)});

 /* ---------- quick check ---------- */
 function dots(){var d=$('qdots');d.textContent='';QZ.forEach(function(_,k){d.appendChild(el('i',k<S.q?'d':(k===S.q?'c':'')))})}
 function confetti(){
  var cols=['#5B76FF','#FFC168','#4FE0A8','#FF8A80','#F6F4EF'];
  for(var k=0;k<50;k++){var p=el('i','confetti');p.style.left=Math.random()*100+'vw';p.style.background=cols[k%5];p.style.animationDelay=Math.random()*.8+'s';document.body.appendChild(p);setTimeout(function(x){x.remove()},3600,p)}
 }
 function renderQ(){
  var box=$('quiz');box.textContent='';dots();
  if(S.q>=QZ.length){
   $('qprog').textContent='Finished';
   var d=el('div','trophy');d.appendChild(el('b','',S.score+' of '+QZ.length));d.appendChild(el('span','','correct on the first try'));box.appendChild(d);
   box.appendChild(el('p','','This check is for practice. If you missed one, read that page again.'));return;
  }
  var q=QZ[S.q];$('qprog').textContent='Question '+(S.q+1)+' of '+QZ.length;box.appendChild(el('p','qtext',q.q));
  var fb=el('div','fb');fb.setAttribute('role','status');fb.hidden=true;var tried=false;
  q.o.forEach(function(t,k){
   var b=btn('opt'),key=el('span','key','ABCD'.charAt(k));key.setAttribute('aria-hidden','true');
   b.appendChild(key);b.appendChild(el('span','',t));
   b.addEventListener('click',function(){
    if(b.disabled)return;
    if(k===q.a){
     if(!tried)S.score++;
     [].forEach.call(box.querySelectorAll('.opt'),function(o){o.disabled=true});b.classList.add('right');
     fb.textContent='Correct. '+q.e;fb.classList.add('ok');fb.hidden=false;play('correct');
     var nb=btn('btn primary',S.q===QZ.length-1?'See result':'Next question');
     nb.addEventListener('click',function(){S.q++;renderQ();updateLock();if(S.q>=QZ.length){play('win');confetti()}else play('next')});
     box.appendChild(nb);nb.scrollIntoView({block:'nearest'});
    }else{tried=true;b.disabled=true;b.classList.add('wrong');fb.textContent='Not quite. Try another answer.';fb.hidden=false;play('wrong')}
   });
   box.appendChild(b);
  });
  box.appendChild(fb);
 }
 renderQ();
 window.__C={QZ:QZ};
 var h=parseInt((location.hash||'').replace('#',''),10);show(isNaN(h)||h<1||h>total?0:h-1,false);
 ready=true;
})();
