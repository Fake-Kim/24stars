// ============ 命运预测 ============
function fate(name,y,m,d,g){
  var s=(y*13+m*7+d*3+g.charCodeAt(0))%1000;
  var r=function(n){return((s*(n+1)*7+31)%100);};
  var love={
    M:["今年你会遇到一个让你不自觉放下手机的人——就凭这一点，你就知道这个人不一般。",
       "你的感情运势在秋天最旺。如果恰好在秋天遇到一个人，别犹豫——你的犹豫次数已经不多了。",
       "有一个一直在你身边的人，你把ta当朋友太久了。今年你可能会突然换一个角度看ta。",
       "你今年最大的感情功课不是找到对的人，是先学会跟自己好好相处。这听起来像废话，但你心里知道不是。",
       "你今年会经历一次心动——不一定走到最后，但那个瞬间会让你重新相信心动这件事。"],
    F:["今年你会清理掉一些不值得的人——不是你变冷了，是你终于把自己排在了前面。",
       "你的桃花在日常中——可能是每天都跟你打招呼的人，你只是一直没注意。试着注意一下。",
       "你今年会对一段感情有新理解：不是所有的对不起都需要回没关系，不原谅也是一种温柔——对自己的。",
       "今年你可能不会遇到惊天动地的浪漫，但你会遇到一种很安静的喜欢——那种不用说太多在就好了的。",
       "你今年的感情主题是「允许自己被爱」。你已经很努力了，现在轮到别人对你好了。"],
    A:["今年你对感情的态度会变化——不是变淡了，是变通透了。更清楚自己要什么，也更接受得不到什么。",
       "有一段缘分今年会重新出现。不一定要接，但你会比上次更平静地面对它——这就是成长。",
       "你今年的浪漫不在远方，在很近的地方。可能是走过一百遍的路上，每天都会看到的人。",
       "今年你最大的桃花其实是你自己——当你活得足够有吸引力的时候，该来的人自然会来。",
       "你今年会学到：最好的关系不是完美的关系，是你们愿意一起面对不完美的关系。"],
    N:["今年你对感情的理解会超越很多人——你看到的不是表面的匹配，是灵魂层面的共振。相信你的判断。",
       "你会遇到一个让你觉得终于不用解释自己的人。这种感觉比心动更珍贵。",
       "今年你最大的感情收获是：你不再需要符合任何人的期待才能被爱。你本来的样子就值得。",
       "你的浪漫是独一无二的——它不长成别人期待的样子，但它是真的。今年守护好它。",
       "今年你可能会重新定义什么是在一起——答案可能跟传统不太一样，但跟你的心很一致。"]
  };
  var career=["今年你在事业上最重要的一步不是做了什么大事，而是终于说了一次「不」。这会改变很多。",
    "你的才华今年会被一个意想不到的人看到——不是你老板，是一个你现在还不认识的人。保持输出。",
    "下半年有一个机会会找到你。不是天上掉馅饼，是那种回头看才发现「原来那就是转折点」的机会。",
    "今年你最大的职业进步是：终于不再因为别人的节奏而焦虑自己的速度了。你有你自己的时区。",
    "你今年会犯一个错误，但这个错误教会你的比成功教的更多。别怕错，怕的是不敢试。",
    "今年你的贵人已经在通讯录里了。你不需要找新圈子，需要把现有关系用心维护一下。"];
  var wealth=["你今年的财运关键词是「慢」——急着赚的大概率留不住，慢慢攒的才是你的。",
    "今年你会在一件觉得无所谓的事上花掉比想象多的钱。不是坏事，你花的那笔钱会带给你值得的东西。",
    "下半年财运转好——不是暴富，是你开始真正理解开源节流不是两件事是一件事。",
    "你今年最好的投资不在理财产品里，在你自己身上。学到的东西永远不会亏。",
    "你的财务状况今年会先紧后松——上半年紧一些但别慌，秋天以后会好起来。",
    "今年别借太多钱给别人——不是你不大方，是今年你需要先把自己照顾好。"];
  var health=["今年你的身体在提醒你一件事：你欠它的觉该还了。从今天开始每天多睡半小时，一个月后你会谢谢自己。",
    "你的肠胃今年需要被善待。不是说不能吃好吃的——是别总让它半夜加班了。",
    "今年你最需要的运动不是跑步是散步。慢下来走一走，你的大脑和身体都在偷偷说谢谢。",
    "你的情绪健康比身体健康更需要关注。今年找到一种情绪排毒方式——写字画画发呆什么都行。",
    "你的颈椎和眼睛在向你投诉。它们的诉求很简单：少看会儿手机。就这么简单。",
    "今年你会发现：心情好的时候身体小毛病都会好很多。所以照顾情绪就是照顾身体。"];
  var lucky=["你今年的幸运色是衣柜里穿得最少的那个颜色——试试看，换个风格可能换个运气。",
    "你的幸运数字是生日日期加起来的个位数。用它来做选择的时候运气可能会好一点。",
    "你今年最幸运的时刻会在一次你本来不想去的聚会上——所以偶尔别拒绝邀约。",
    "你的幸运方向是离开舒适区的那个方向——不需要走很远，踏出一步就够了。",
    "今年在你觉得最普通的一天会发生一件意想不到的好事。所以别对普通的一天失去期待。",
    "你今年最大的好运不是遇到什么好事，是你终于学会了从已有的事情里看到好的那一面。"];
  return {
    love:love[g][r(1)%love[g].length],
    career:career[r(2)%career.length],
    wealth:wealth[r(3)%wealth.length],
    health:health[r(4)%health.length],
    lucky:lucky[r(5)%lucky.length],
    scores:{love:30+r(10)%65,career:25+r(11)%70,wealth:20+r(12)%72,health:40+r(13)%55}
  };
}

// ============ 加载提示 ============
var TPS=["正在校准你的星轨...","在十二宫中定位你的灵魂...","找到了你的原始星座...","正在拆解它的两副面孔...","你比预想的有意思...","正在翻译宇宙对你的评价...","措辞已经尽量温柔了...","正在推演命运走向...","最后确认中..."];

// ============ 星座匹配 ============
function match(m,d){
  var list=[
    [12,22,1,5,0],[1,6,1,19,1],
    [1,20,2,3,2],[2,4,2,18,3],
    [2,19,3,5,4],[3,6,3,20,5],
    [3,21,4,4,6],[4,5,4,19,7],
    [4,20,5,5,8],[5,6,5,20,9],
    [5,21,6,5,10],[6,6,6,21,11],
    [6,22,7,7,12],[7,8,7,22,13],
    [7,23,8,7,14],[8,8,8,22,15],
    [8,23,9,7,16],[9,8,9,22,17],
    [9,23,10,8,18],[10,9,10,23,19],
    [10,24,11,7,20],[11,8,11,22,21],
    [11,23,12,7,22],[12,8,12,21,23]
  ];
  function v(a,b){return a*100+b;}
  var md=v(m,d);
  for(var i=0;i<list.length;i++){
    var e=list[i],ms=e[0],ds=e[1],me=e[2],de=e[3],idx=e[4];
    if(ms>me){if(md>=v(ms,ds)||md<=v(me,de))return D[idx];}
    else{if(md>=v(ms,ds)&&md<=v(me,de))return D[idx];}
  }
  return D[0];
}

// ============ UI ============
var gdr='';
function init(){
  mkStars();
  var sy=document.getElementById('sy'),sm=document.getElementById('sm'),sd=document.getElementById('sd');
  sy.innerHTML='<option value="" disabled selected>年</option>';
  for(var y=2012;y>=1950;y--)sy.innerHTML+='<option value="'+y+'">'+y+'</option>';
  sm.innerHTML='<option value="" disabled selected>月</option>';
  for(var m=1;m<=12;m++)sm.innerHTML+='<option value="'+m+'">'+m+'月</option>';
  sd.innerHTML='<option value="" disabled selected>日</option>';
  for(var d=1;d<=31;d++)sd.innerHTML+='<option value="'+d+'">'+d+'日</option>';
  sm.onchange=function(){
    var m2=+sm.value,yr=+sy.value||2000,days=new Date(yr,m2,0).getDate(),cur=+sd.value;
    sd.innerHTML='<option value="" disabled>日</option>';
    for(var d2=1;d2<=days;d2++)sd.innerHTML+='<option value="'+d2+'"'+(d2===cur?' selected':'')+'>'+d2+'日</option>';
  };
}
function mkStars(){
  var f=document.getElementById('sf'),n=Math.min(window.innerWidth/4,130);
  for(var i=0;i<n;i++){var s=document.createElement('div');s.className='s';var z=Math.random()*2.5+.5;s.style.cssText='width:'+z+'px;height:'+z+'px;left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;--d:'+(Math.random()*3+2)+'s;--o:'+(Math.random()*.6+.2);f.appendChild(s);}
}
function pg(b){
  var bs=document.querySelectorAll('.gb');
  for(var i=0;i<bs.length;i++)bs[i].classList.remove('on');
  b.classList.add('on');gdr=b.dataset.g;
}
function go(){
  var y=+document.getElementById('sy').value,m=+document.getElementById('sm').value,d=+document.getElementById('sd').value;
  if(!y)return toast('选个出生年份呗');
  if(!m||!d)return toast('月和日也得选');
  if(!gdr)return toast('性别也选一个～都行和都不是也算');
  sw('p0','p1');
  var ti=0,tEl=document.getElementById('lp'),lEl=document.getElementById('lt');
  tEl.textContent=TPS[0];tEl.style.opacity=1;lEl.textContent='正在校准星轨...';
  var tm=setInterval(function(){
    ti++;
    if(ti<TPS.length){tEl.style.opacity=0;setTimeout(function(){tEl.textContent=TPS[ti];tEl.style.opacity=1;},220);}
    if(ti===4)lEl.textContent='正在生成灵魂画像...';
    if(ti===7)lEl.textContent='正在推演命运...';
  },520);
  setTimeout(function(){clearInterval(tm);show(match(m,d),y,m,d,gdr);},TPS.length*520+400);
}
function show(c,yr,mo,dy,g){
  burst();
  var box=document.getElementById('rc');
  var desc=c.desc[g];
  var ft=fate(c.name,yr,mo,dy,g);
  var age=2026-yr;
  var gl={M:'\u2642 男',F:'\u2640 女',A:'\u26A4 都行',N:'\u2726 都不是'}[g];
  var dk=Object.keys(c.dims),dc=['#a855f7','#ec4899','#fbbf24','#22c55e','#06b6d4','#f97316'];
  var dh='';
  for(var i=0;i<dk.length;i++){
    var k=dk[i];
    dh+='<div class="dr"><div class="dl">'+k+'</div><div class="dbg"><div class="db" style="background:'+dc[i%6]+'" data-w="'+c.dims[k]+'%"></div></div><div class="dv">'+c.dims[k]+'%</div></div>';
  }
  var fl={love:'\u{1F495} 桃花',career:'\u{1F4BC} 事业',wealth:'\u{1F4B0} 财运',health:'\u{1F4AA} 健康'};
  var fc2={love:'#ec4899',career:'#a855f7',wealth:'#fbbf24',health:'#22c55e'};
  var fh='';
  var fk=['love','career','wealth','health'];
  for(var j=0;j<fk.length;j++){
    var k2=fk[j];
    fh+='<div class="dr"><div class="dl">'+fl[k2]+'</div><div class="dbg"><div class="db" style="background:'+fc2[k2]+'" data-w="'+ft.scores[k2]+'%"></div></div><div class="dv">'+ft.scores[k2]+'</div></div>';
  }
  box.innerHTML=
    '<div class="ci">'+c.icon+'</div>'+
    '<div class="cn" style="--c1:'+c.c1+';--c2:'+c.c2+'">'+c.name+'</div>'+
    '<div class="cs">'+c.sub+'</div>'+
    '<div class="cm">'+yr+'年'+mo+'月'+dy+'日 \u00B7 '+gl+' \u00B7 '+age+'岁</div>'+
    '<div class="co">'+c.range+'</div>'+
    '<div class="cd"><div class="ct">\u7075\u9B42\u626B\u63CF\u62A5\u544A</div><div class="cb">'+desc+'</div></div>'+
    '<div class="qu">'+c.quote+'</div>'+
    '<div class="cd"><div class="ct g">\u4E13\u5C5E\u4EBA\u683C\u5149\u8C31</div><div class="ds">'+dh+'</div></div>'+
    '<div class="cd"><div class="ct p">\u2726 '+yr+'\u5E74\u751F\u4EBA \u00B7 2026\u5E74\u547D\u8FD0\u9884\u6D4B</div><div class="ds" style="margin-bottom:18px">'+fh+'</div>'+
    '<div style="margin-top:4px">'+
    '<div class="fi"><div class="fic">\u{1F495}</div><div class="ft"><span class="ftl">\u611F\u60C5\u8FD0\u52BF</span>'+ft.love+'</div></div>'+
    '<div class="fi"><div class="fic">\u{1F4BC}</div><div class="ft"><span class="ftl">\u4E8B\u4E1A\u8FD0\u52BF</span>'+ft.career+'</div></div>'+
    '<div class="fi"><div class="fic">\u{1F4B0}</div><div class="ft"><span class="ftl">\u8D22\u5BCC\u8FD0\u52BF</span>'+ft.wealth+'</div></div>'+
    '<div class="fi"><div class="fic">\u{1F4AA}</div><div class="ft"><span class="ftl">\u5065\u5EB7\u8FD0\u52BF</span>'+ft.health+'</div></div>'+
    '<div class="fi"><div class="fic">\u{1F340}</div><div class="ft"><span class="ftl">\u5E78\u8FD0\u63D0\u793A</span>'+ft.lucky+'</div></div>'+
    '</div></div>'+
    '<div class="ac2"><button class="bs" onclick="restart()">\u{1F504} \u91CD\u6D4B</button><button class="bsh" onclick="shareIt()">\u{1F4E4} \u5206\u4EAB</button></div>'+
    '<div class="ft2">\u300C\u4E8C\u5341\u56DB\u65B0\u5EA7\u300D\u00B7 \u5341\u4E8C\u661F\u5EA7\u7684\u4E24\u526F\u9762\u5B54<br>\u7EAF\u5C5E\u6574\u6D3B \u00B7 \u4E0D\u6784\u6210\u4EFB\u4F55\u5FC3\u7406\u8BC4\u4F30\u6216\u547D\u7406\u5EFA\u8BAE<br>\u5982\u89C9\u5F97\u51C6\u90A3\u662F\u5DE7\u5408 \u00B7 \u00A9 2026</div>';

  sw('p1','p2');
  setTimeout(function(){
    var bars=document.querySelectorAll('.db');
    for(var b=0;b<bars.length;b++){bars[b].style.width=bars[b].dataset.w;}
  },300);
}
function burst(){
  var c=document.createElement('div');c.className='pb';document.body.appendChild(c);
  var colors=['#a855f7','#ec4899','#fbbf24','#22c55e','#06b6d4','#f43f5e'];
  for(var i=0;i<45;i++){
    var p=document.createElement('div');p.className='pp';
    var sz=Math.random()*8+4,a=Math.random()*Math.PI*2,dd=Math.random()*220+80;
    p.style.cssText='width:'+sz+'px;height:'+sz+'px;left:50%;top:38%;background:'+colors[i%6]+';--tx2:'+Math.cos(a)*dd+'px;--ty2:'+Math.sin(a)*dd+'px';
    c.appendChild(p);
  }
  setTimeout(function(){c.remove();},1500);
}
function sw(from,to){
  var f=document.getElementById(from),t=document.getElementById(to);
  f.classList.add('fo');
  setTimeout(function(){
    f.classList.add('hid');f.classList.remove('fo');
    t.classList.remove('hid');t.style.opacity=0;t.style.transform='translateY(30px)';
    requestAnimationFrame(function(){
      t.style.transition='opacity .6s,transform .6s';t.style.opacity=1;t.style.transform='translateY(0)';
    });
  },400);
}
function restart(){
  document.getElementById('p2').classList.add('hid');
  var h=document.getElementById('p0');
  h.classList.remove('hid');h.style.opacity=1;h.style.transform='none';
  window.scrollTo(0,0);
}
function shareIt(){
  var nm=document.querySelector('.cn'),sb=document.querySelector('.cs'),co=document.querySelector('.co');
  var txt='\u6211\u5728\u300C\u4E8C\u5341\u56DB\u65B0\u5EA7\u300D\u6D4B\u51FA\u4E86\u3010'+(nm?nm.textContent:'')+'\u3011('+(co?co.textContent:'')+') \uD83D\uDC49';
  if(navigator.share){navigator.share({title:'\u4E8C\u5341\u56DB\u65B0\u5EA7',text:txt}).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){toast('\u5DF2\u590D\u5236\uFF0C\u5FEB\u5206\u4EAB\uFF01');}).catch(function(){toast('\u622A\u56FE\u5206\u4EAB\u5427 \uD83D\uDCF8');});}
  else toast('\u622A\u56FE\u5206\u4EAB\u5427 \uD83D\uDCF8');
}
function toast(msg){
  var t=document.getElementById('to');t.textContent=msg;t.classList.add('sh');
  setTimeout(function(){t.classList.remove('sh');},2500);
}
init();
