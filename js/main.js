(function(){
  /* avatars */
  var uid=0;
  document.querySelectorAll('[data-av]').forEach(function(el){
    uid++;
    el.innerHTML = el.getAttribute('data-av')==='boy' ? makeBoy('u'+uid) : makeGirl('u'+uid);
  });

  /* floating hearts */
  var HC=['#ff3b55','#ff6f9c','#ff8fb3','#f0457f','#ff5a6e'];
  function heartSVG(c){return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 29 C6 21 2 15.5 2 10.5 C2 6 5.5 3 9.5 3 C12.3 3 14.8 4.5 16 7 C17.2 4.5 19.7 3 22.5 3 C26.5 3 30 6 30 10.5 C30 15.5 26 21 16 29Z" fill="'+c+'"/><path d="M16 29 C6 21 2 15.5 2 10.5 C2 9 2.3 7.8 2.8 6.6 C4 14 9 20 16 24 C23 20 28 14 29.2 6.6 C29.7 7.8 30 9 30 10.5 C30 15.5 26 21 16 29Z" fill="#000" opacity=".14"/><ellipse cx="9.5" cy="9" rx="4.2" ry="2.6" transform="rotate(-35 9.5 9)" fill="#fff" opacity=".55"/></svg>';}
  var STAR='M16 2 C17 11 21 15 30 16 C21 17 17 21 16 30 C15 21 11 17 2 16 C11 15 15 11 16 2Z';
  function sparkSVG(){return '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="#ffcf33" stroke="#f0a800" stroke-width=".7" stroke-linejoin="round"><path transform="translate(1 5) scale(.64)" d="'+STAR+'"/><path transform="translate(19.5 0) scale(.3)" d="'+STAR+'"/><path transform="translate(20 17.5) scale(.38)" d="'+STAR+'"/></g></svg>';}
  function snowSVG(){var s='<svg viewBox="0 0 32 32" aria-hidden="true"><g stroke="#e3f1ff" stroke-width="2.2" stroke-linecap="round" fill="none">';for(var k=0;k<6;k++)s+='<path transform="rotate('+(k*60)+' 16 16)" d="M16 16 V3 M16 8.5 L12.5 5.5 M16 8.5 L19.5 5.5"/>';return s+'</g></svg>';}
  function winkSVG(){return '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ffd23f" stroke="#e8a300" stroke-width=".8"/><path d="M6 11 Q10 3 20 4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".4"/><ellipse cx="10.8" cy="13" rx="1.9" ry="2.7" fill="#4a2d00"/><path d="M18 13.6 Q21.4 10 24.8 13.6" fill="none" stroke="#4a2d00" stroke-width="2" stroke-linecap="round"/><path d="M9.2 19.2 Q16 27 22.8 19.2" fill="none" stroke="#4a2d00" stroke-width="2" stroke-linecap="round"/></svg>';}
  function I(n,c){return '<span class="ic">'+(n==='spark'?sparkSVG():heartSVG(c||'#ff3b55'))+'</span>';}
  document.querySelectorAll('[data-ic]').forEach(function(el){
    var n=el.getAttribute('data-ic'),c=el.getAttribute('data-c');
    el.innerHTML = n==='spark'?sparkSVG():n==='wink'?winkSVG():heartSVG(c||'#ff3b55');
  });
  var layer=document.getElementById('hearts');
  function spawn(){
    var h=document.createElement('div');
    h.className='fh';
    var sz=14+Math.random()*22;h.innerHTML=heartSVG(HC[Math.floor(Math.random()*HC.length)]);
    h.style.left=Math.random()*100+'vw';
    h.style.width=h.style.height=sz+'px';
    var d=7+Math.random()*7;
    h.style.animationDuration=d+'s';
    layer.appendChild(h);
    setTimeout(function(){h.remove()},d*1000+200);
  }
  setInterval(spawn,700);
  for(var i=0;i<6;i++) setTimeout(spawn,i*250);

  /* clock face */
  var NS='http://www.w3.org/2000/svg', ticks=document.getElementById('ticks'), nums=document.getElementById('nums');
  for(var k=0;k<60;k++){
    var a=k*6*Math.PI/180, major=k%5===0, r1=major?78:83, r2=88;
    var l=document.createElementNS(NS,'line');
    l.setAttribute('x1',110+Math.sin(a)*r1);l.setAttribute('y1',110-Math.cos(a)*r1);
    l.setAttribute('x2',110+Math.sin(a)*r2);l.setAttribute('y2',110-Math.cos(a)*r2);
    l.setAttribute('stroke',major?'#8c1d40':'#d9a0b3');l.setAttribute('stroke-width',major?2.4:1);l.setAttribute('stroke-linecap','round');
    ticks.appendChild(l);
  }
  for(var h=1;h<=12;h++){
    var b=h*30*Math.PI/180, t=document.createElementNS(NS,'text');
    t.setAttribute('x',110+Math.sin(b)*64);t.setAttribute('y',110-Math.cos(b)*64+6);
    t.setAttribute('font-size',h%3===0?20:15);t.textContent=h;nums.appendChild(t);
  }

  /* calendar: December 2026 starts on Tuesday (Mon-first grid) */
  var grid=document.getElementById('grid');
  ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].forEach(function(n){
    var d=document.createElement('div');d.className='dow';d.textContent=n;grid.appendChild(d);
  });
  var offset=1, days=31, cells=[], target;
  for(var i=0;i<offset;i++){grid.appendChild(document.createElement('div'));}
  for(var n=1;n<=days;n++){
    var c=document.createElement('div');
    c.className='day';
    if((offset+n-1)%7>=5) c.classList.add('we');
    var s=document.createElement('span');s.textContent=n;
    c.appendChild(s);
    if(n===6){
      c.classList.add('target');target=c;
      c.insertAdjacentHTML('afterbegin',
        '<svg class="heart-svg" viewBox="0 0 100 100"><path pathLength="1" d="M50 90 C22 68 6 50 6 32 C6 17 18 8 31 8 C40 8 47 13 50 21 C53 13 60 8 69 8 C82 8 94 17 94 32 C94 50 78 68 50 90 Z"/></svg>');
    }
    grid.appendChild(c);cells.push(c);
  }

  function burst(x,y,count,spread){
    for(var i=0;i<count;i++){
      var b=document.createElement('div');
      b.className='burst';b.innerHTML=(i%4===3)?sparkSVG():heartSVG(HC[i%HC.length]);
      b.style.left=x+'px';b.style.top=y+'px';
      var a=Math.random()*Math.PI*2, r=60+Math.random()*(spread||120);
      b.style.setProperty('--dx',Math.cos(a)*r+'px');
      b.style.setProperty('--dy',Math.sin(a)*r-40+'px');
      b.style.width=b.style.height=(16+Math.random()*18)+'px';
      document.body.appendChild(b);
      setTimeout(function(el){return function(){el.remove()}}(b),1500);
    }
  }
  function $(id){return document.getElementById(id)}
  function later(ms,fn){setTimeout(fn,ms)}

  /* A small original, gentle melody. It begins only after a tap. */
  var musicBtn=$('musicBtn'), audioCtx=null, musicTimer=null, musicOn=false, musicStep=0;
  var melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46];
  function playTone(freq,when,duration,volume){
    var osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
    osc.type='sine';osc.frequency.value=freq;
    gain.gain.setValueAtTime(0.0001,when);
    gain.gain.exponentialRampToValueAtTime(volume,when+.04);
    gain.gain.exponentialRampToValueAtTime(0.0001,when+duration);
    osc.connect(gain);gain.connect(audioCtx.destination);
    osc.start(when);osc.stop(when+duration+.03);
  }
  function playMusicStep(){
    var now=audioCtx.currentTime, note=melody[musicStep%melody.length];
    playTone(note,now,.62,.045);
    playTone(note/2,now,.72,.018);
    musicStep++;
  }
  musicBtn.addEventListener('click',function(){
    if(!musicOn){
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      audioCtx.resume();musicOn=true;musicStep=0;playMusicStep();
      musicTimer=setInterval(playMusicStep,720);
      musicBtn.classList.add('on');musicBtn.setAttribute('aria-pressed','true');musicBtn.textContent='♫ Музыка играет';
    }else{
      clearInterval(musicTimer);musicTimer=null;musicOn=false;
      musicBtn.classList.remove('on');musicBtn.setAttribute('aria-pressed','false');musicBtn.textContent='♪ Включить музыку';
    }
  });

  /* screen 1 -> 2 */
  var opened=false;
  function open(){
    if(opened) return; opened=true;
    var cover=$('cover'), cal=$('calStage');
    burst(window.innerWidth/2,window.innerHeight/2,14);
    cover.style.opacity=0;cover.style.transform='translateY(-16px)';
    later(700,function(){
      cover.style.display='none';
      cal.classList.remove('hidden');cal.style.position='relative';
      window.scrollTo(0,0);
      cells.forEach(function(c,i){later(60+i*30,function(){c.classList.add('in')})});
      var t=60+cells.length*30+300;
      later(t,function(){
        var svg=cal.querySelector('.heart-svg');
        svg.classList.add('draw');
        later(2200,function(){svg.classList.add('pulse');target.classList.add('pulse')});
      });
      later(t+2300,function(){
        $('r1').classList.add('in');
        target.classList.add('ready');
        target.addEventListener('click',explode);
      });
    });
  }
  $('openBtn').addEventListener('click',open);
  $('env').addEventListener('click',open);

  /* screen 2 -> 3: heart explodes */
  var exploded=false;
  function explode(){
    if(exploded) return; exploded=true;
    var r=target.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
    target.classList.add('boom');
    burst(x,y,36,230);
    var f=document.createElement('div');f.className='flash';f.style.left=x+'px';f.style.top=y+'px';
    document.body.appendChild(f);
    later(280,function(){f.classList.add('grow')});
    later(1000,function(){
      var cal=$('calStage'), ts=$('timeStage');
      cal.style.display='none';
      ts.classList.remove('hidden');ts.style.position='relative';
      window.scrollTo(0,0);
      f.classList.add('fade');
      later(800,function(){f.remove()});
      showTime();
    });
  }

  function showTime(){
    later(200,function(){$('t1').classList.add('in')});
    later(600,function(){$('t2').classList.add('in')});
    later(1300,function(){$('hH').classList.add('go-h');$('hM').classList.add('go-m')});
    later(4700,function(){$('t3').classList.add('in');var r=$('t3').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,10,90)});
    later(5400,function(){$('t4').classList.add('in')});
    later(6100,function(){$('t5').classList.add('in')});
    later(7100,function(){
      var a=$('t6');a.classList.add('in');
      later(500,function(){try{a.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}});
    });
  }

  /* the "No" button that can't be pressed */
  var yes=$('yesBtn'), no=$('noBtn'), bubble=$('bubble'), duo=$('duo'),
      boyAv=document.querySelector('#boy svg'), girlAv=document.querySelector('#girl svg'),
      tries=0, done=false, moved=false;
  var phrases=['Ну Алисочка...','Ну киса...','Ну любимая...','Ну булочка...','Ну солнышко...','Ну красавица...','Ну заинька...','Ну пожалуйста, Алисочка...'];
  var noTexts=['Нет','Нет?','Точно нет?','Нет...','Ну нет','Неа','Нет','Нет'];
  // Адрес Cloudflare Worker для Telegram-уведомлений.
  // Токен бота здесь хранить нельзя: этот файл виден всем посетителям сайта.
  var notifyEndpoint='https://special-day-notifier.ndevv100.workers.dev';
  var seenPhrases=[];
  function say(t){bubble.innerHTML=t;bubble.classList.remove('pop');void bubble.offsetWidth;bubble.classList.add('pop');}

  function notifyAboutYes(){
    if(!notifyEndpoint) return;
    var payload={
      event:'yes',
      noAttempts:tries,
      seenPhrases:seenPhrases,
      acceptedAt:new Date().toISOString()
    };
    fetch(notifyEndpoint,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload),
      keepalive:true
    }).catch(function(){});
  }

  function dodge(e){
    if(done) return;
    if(e && e.preventDefault) e.preventDefault();
    tries++;
    if(!moved){moved=true;document.body.appendChild(no);no.classList.add('fly');}
    no.textContent=noTexts[Math.min(tries,noTexts.length-1)];
    no.style.fontSize=Math.max(11,16-tries*0.6)+'px';
    no.style.padding=Math.max(6,12-tries*.6)+'px '+Math.max(12,26-tries*1.4)+'px';
    var w=no.offsetWidth, h=no.offsetHeight, m=12, vw=window.innerWidth, vh=window.innerHeight;
    var yr=yes.getBoundingClientRect(), x,y,ok=false,k=0;
    while(!ok && k<40){
      x=m+Math.random()*Math.max(1,vw-w-2*m);
      y=m+Math.random()*Math.max(1,vh-h-2*m);
      ok = x+w<yr.left-14 || x>yr.right+14 || y+h<yr.top-14 || y>yr.bottom+14;
      k++;
    }
    no.style.left=x+'px'; no.style.top=y+'px';
    yes.style.fontSize=Math.min(30,19+tries*1.6)+'px';
    yes.style.padding=(14+tries)+'px '+(30+tries*3)+'px';
    var phrase=phrases[Math.min(tries-1,phrases.length-1)];
    seenPhrases.push(phrase);
    say(phrase);
    boyAv.classList.add('sad');
    if(tries>=4) girlAv.classList.add('sad');
  }
  ['mouseenter','touchstart','pointerdown','click','focus'].forEach(function(ev){
    no.addEventListener(ev,dodge,{passive:false});
  });

  yes.addEventListener('click',function(){
    if(done) return; done=true;
    boyAv.classList.remove('sad');girlAv.classList.remove('sad');
    boyAv.classList.add('love');girlAv.classList.add('love');
    duo.classList.add('close');
    say('Ура!! До встречи в 14:30');
    yes.textContent='Люблю тебя';
    yes.style.fontSize='20px';yes.style.padding='14px 30px';
    no.style.display='none';$('slot').style.display='none';
    notifyAboutYes();
    var r=yes.getBoundingClientRect();
    burst(r.left+r.width/2,r.top+r.height/2,22);
    later(1100,function(){
      var f=$('final');f.classList.add('show');
      later(30,function(){f.classList.add('in');try{f.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}});
      later(900,function(){var p=$('ps');p.classList.add('show');later(30,function(){p.classList.add('in');try{p.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}});});
      for(var i=0;i<26;i++){(function(i){later(i*140,function(){
        var s=document.createElement('div');s.className='snow';s.innerHTML=snowSVG();
        s.style.left=Math.random()*100+'vw';s.style.width=s.style.height=(14+Math.random()*16)+'px';
        s.style.setProperty('--sx',(Math.random()*80-40)+'px');
        var d=5+Math.random()*4;s.style.animationDuration=d+'s';
        document.body.appendChild(s);later(d*1000+100,function(){s.remove()});
      })})(i);}
    });
    var n=0, iv=setInterval(function(){
      burst(Math.random()*window.innerWidth,window.innerHeight*(.3+Math.random()*.5),6);
      if(++n>5) clearInterval(iv);
    },380);
  });
})();
