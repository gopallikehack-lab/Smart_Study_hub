function createLearning({go, user, escape, toast}) {
  const root = document.querySelector('#view-learn');
  const key = () => 'learning-v1:' + (user()?.email || 'guest');
  let data, selected, mode, currentKey;
  const link = (route,title,style='') => '<a class="'+style+'" href="#'+route+'">'+title+'</a>';
  const button = (action,title,style='btn btn-primary') => '<button type="button" class="'+style+'" data-do="'+action+'">'+title+'</button>';
  const unpack = id => data[id] ||= {tries:[],views:0};
  const total = answers => answers.reduce((n,a,i)=>n+Number(a===selected.questions[i][2]),0);
  const items = list => list.map(l=>{
    const s=unpack(l.id);
    const status=s.tries.length ? 'Completed · '+Math.max(...s.tries.map(a=>a.reduce((n,v,i)=>n+(v===l.questions[i][2]),0)))+'/3' : s.watched?'Test ready':s.views?'Resume':'Start lesson';
    return link('learn/'+l.id,'<span>'+l.unit+'</span><strong>'+l.title+'</strong><b>'+status+' →</b>','topic');
  }).join('');
  function save(){
    try{localStorage.setItem(currentKey,JSON.stringify(data))}
    catch{toast('Storage unavailable. Progress is temporary.')}
  }
  function open(route){
    if(currentKey!==key()){
      currentKey=key();
      try{data=JSON.parse(localStorage.getItem(currentKey))||{}}catch{data={}}
    }
    mode=route;
    selected=lessons.find(l=>route==='learn/'+l.id);
    if(selected){
      const s=unpack(selected.id);
      s.views++;
      s.when=Date.now();
      save();
    }
    draw();
  }
  function draw(){
    const sem=mode==='semester2'?2:1;
    const enrolled=lessons.filter(l=>l.sem===sem);
    const nav='<div class="learnnav">'+[['semester1','Semester 1'],['semester2','Semester 2'],['dashboard','My dashboard']].map(([id,name])=>link(id,name,mode===id?'chosen':'')).join('')+'</div>';
    let html='';
    if(mode==='dashboard'){
      const recent=lessons.filter(l=>unpack(l.id).views).sort((a,b)=>data[b.id].when-data[a.id].when);
      const saved=lessons.filter(l=>unpack(l.id).saved);
      const done=lessons.filter(l=>unpack(l.id).tries.length);
      const scores=done.map(l=>Math.max(...data[l.id].tries.map(a=>a.reduce((n,v,i)=>n+(v===l.questions[i][2]),0))));
      html='<h1>My dashboard</h1><p>Progress for '+escape(user()?.username||'Guest')+' on this browser</p>'+
      '<div class="metrics"><article><strong>'+done.length+' / '+lessons.length+'</strong>Lessons complete</article><article><strong>'+(done.length?Math.round(100*scores.reduce((a,b)=>a+b,0)/(3*done.length))+'%':'—')+'</strong>Average best score</article><article><strong>'+saved.length+'</strong>Bookmarks</article></div>'+
      '<h2>Recently opened</h2><div class="topics">'+(items(recent.slice(0,4))||'Choose a semester to start learning.')+'</div>'+
      '<h2>Saved lessons</h2><div class="topics">'+(items(saved)||'Use Save lesson to keep a topic here.')+'</div>'+
      '<h2>My study activity</h2>'+[...new Set(lessons.map(l=>l.subject))].map(subject=>{
        const list=lessons.filter(l=>l.subject===subject);
        const n=list.filter(l=>data[l.id].tries.length).length;
        return '<div class="stat"><b>'+subject+'</b><progress value="'+n+'" max="'+list.length+'"></progress><span>'+n+'/'+list.length+' complete · '+list.reduce((v,l)=>v+data[l.id].views,0)+' visits</span></div>';
      }).join('');
    }else if(!selected){
      html='<h1>Semester '+sem+'</h1><p>Selected first-year topics · Suggested order based on the <a class="source" href="https://www.vit.edu/DESH/wp-content/uploads/2025/09/FY-B-Tech-Syllabus-A.Y2025-26.pdf#page=4" target="_blank" rel="noopener">VIT Pune 2025–26 syllabus ↗</a>. Check your timetable for module order.</p>'+
      [...new Set(enrolled.map(l=>l.subject))].map(subject=>'<h2>'+subject+'</h2><div class="topics">'+items(enrolled.filter(l=>l.subject===subject))+'</div>').join('');
    }else{
      const l=selected,s=unpack(l.id),locked=s.tries.length===2;
      const rating=n=>button('rate'+n,(s.rating===n?'✓ ':'')+(n===1?'Helpful':'Needs work'),'btn btn-outline');
      html='<div class="crumb">'+link('semester'+l.sem,'← '+l.subject)+' / '+l.unit+'</div><h1>'+l.title+'</h1>'+
      '<section class="sheet"><div class="controls"><a class="btn btn-primary" target="_blank" rel="noopener" href="'+l.url+'" data-video>'+ (s.watched?'Review lesson':'Watch lecture')+' ↗</a>'+
      button('save',s.saved?'★ Saved':'☆ Save lesson','btn btn-outline')+button('print','Print / Save PDF','btn btn-outline')+'</div>'+
      '<p class="provider">'+(l.url.includes('harvard')?'Harvard CS50':'3Blue1Brown')+' · Opens in a new tab. Return here after the video.</p>'+
      '<h2>Study notes</h2><p>'+l.note+'</p><div class="controls">Rate this lesson '+rating(1)+rating(2)+'</div></section>'+
      '<section class="sheet" id="testArea"><h2>Learn &amp; Test</h2><p>Three questions · Two attempts · Answers unlock after attempt two.</p>'+
      (s.tries.length?'<h3>🎓 You’ve learned it!</h3><p>'+s.tries.map((a,i)=>'Attempt '+(i+1)+' · '+total(a)+'/3').join(' &nbsp; | &nbsp; ')+'</p>':'')+
      (!s.watched?button('watch','I finished the lecture · Start test','btn btn-primary'+(s.opened?'':' hidden'))+(s.opened?'':'<p id="watchHint">Open the lecture above to begin.</p>'):
      locked?'<p>Quiz locked. Review the lesson and your answers below.</p>'+l.questions.map(([q,options,correct,why],i)=>'<article><strong>'+q+'</strong><p>Your second answer · '+escape(options[s.tries[1][i]])+'</p><b>Correct answer · '+escape(options[correct])+'</b><p>'+why+'</p></article>').join(''):
      s.tries.length&&!s.retry?button('retry','Try again · Last attempt'):
      '<form id="lessonQuiz">'+l.questions.map(([q,options],i)=>'<fieldset><legend><small>'+['Easy','Medium','Hard'][i]+'</small> '+escape(q)+'</legend>'+options.map((opt,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'" required '+(s.draft?.[i]===j?'checked':'')+'> '+escape(opt)+'</label>').join('')+'</fieldset>').join('')+'<button class="btn btn-primary">Submit attempt '+(s.tries.length+1)+'</button></form>')+'</section>'+
      '<section class="sheet" id="ask"><h2>Ask without fear</h2><p>Keep names and personal details out of your question. Approved posts appear without a name.</p><div id="forum">Checking the question board…</div></section>';
    }
    root.innerHTML='<div class="container learning">'+nav+html+'</div>';
    if(selected) board(selected);
  }
  let connected;
  async function board(l){
    const panel=root.querySelector('#forum');
    let thread=[];
    try{
      if(location.protocol==='file:'||connected===false) throw Error();
      const res=await fetch('/api/questions?lesson='+l.id);
      if(!res.ok) throw Error();
      thread=await res.json();
      connected=true;
    }catch{connected=false}
    if(!panel.isConnected)return;
    const s=unpack(l.id);
    panel.innerHTML='<form id="askForm"><textarea aria-label="Question" required maxlength="500" placeholder="What part is confusing?">'+escape(s.question||'')+'</textarea><button class="btn btn-primary">'+(connected?'Submit anonymously for review':'Save private draft')+'</button></form>'+
    (connected?'': '<p>The shared board is offline. Drafts stay in this browser.</p>')+
    thread.map(t=>'<article><strong>'+escape(t.question)+'</strong><p>'+escape(t.answer)+'</p></article>').join('');
    const form=panel.querySelector('form');
    form.querySelector('textarea').oninput=e=>{s.question=e.target.value;save()};
    form.onsubmit=async e=>{
      e.preventDefault();
      const question=form.querySelector('textarea').value.trim();
      if(!question)return toast('Enter a question first.');
      if(!connected)return toast('Draft saved on this browser.');
      form.querySelector('button').disabled=true;
      try{
        const r=await fetch('/api/questions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({lesson:l.id,question})});
        if(r.status!==201)throw Error();
        delete s.question;save();form.reset();form.querySelector('textarea').value='';
        toast('Question submitted for review.');
      }catch{toast('Could not submit. Your draft is saved.')}
      finally{form.querySelector('button').disabled=false}
    };
  }
  root.addEventListener('click',e=>{
    if(!selected)return;
    const s=unpack(selected.id);
    if(e.target.closest('[data-video]')){
      s.opened=true;save();
      root.querySelector('[data-do="watch"]')?.classList.remove('hidden');
      root.querySelector('#watchHint')?.remove();
      return;
    }
    const action=e.target.closest('[data-do]')?.dataset.do;
    if(!action)return;
    if(action==='print')return window.print();
    if(action==='watch'&&s.opened)s.watched=true;
    if(action==='retry')s.retry=true;
    if(action==='save')s.saved=!s.saved;
    if(action.startsWith('rate'))s.rating=Number(action.slice(-1));
    save();draw();
    if(['watch','retry'].includes(action))root.querySelector('#testArea').scrollIntoView();
    else root.querySelector('[data-do="'+action+'"]')?.focus({preventScroll:true});
  });
  root.addEventListener('change',e=>{
    if(!e.target.closest('#lessonQuiz'))return;
    const s=unpack(selected.id);
    (s.draft||=[])[Number(e.target.name.slice(1))]=Number(e.target.value);save();
  });
  root.addEventListener('submit',e=>{
    if(e.target.id!=='lessonQuiz')return;
    e.preventDefault();
    const s=unpack(selected.id);
    if(s.tries.length>=2||!s.watched||currentKey!==key())return;
    const form=new FormData(e.target);
    s.tries.push([0,1,2].map(i=>Number(form.get('q'+i))));
    delete s.retry;delete s.draft;
    save();draw();root.querySelector('#testArea').scrollIntoView();
  });
  return {open,refresh:()=>{if(mode&&root.classList.contains('active'))open(mode)}};
}
