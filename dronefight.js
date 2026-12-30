// MT ZYROX: Drone Fight mode. index.html mein </body> ke upar load karo.
(function(){
  var lv=+localStorage.getItem("mtz_df")||1, LANES=[-20,0,20], mv=0, stars=[];
  for(var s=0;s<60;s++)stars.push([Math.random()*6.28,Math.random()]);
  function need(){return 10+((lv-1)%6)*2} // 10,12,14,16,18,20 phir dobara

  // Drone Fight mein camera aur gyro band
  var md=navigator.mediaDevices;
  if(md&&md.getUserMedia){var gum=md.getUserMedia.bind(md);md.getUserMedia=function(c){return st.df&&st.scr=="game"?new Promise(function(){}):gum(c)}}
  var orient=window.onOrient;window.onOrient=function(e){if(!st.df)orient(e)};
  var goOld=window.go;window.go=function(x){st.df=false;goOld(x)};

  function screenUI(){
    var gm=$("#gm"),b=$("#gyb");
    b.dataset.a=1;b.style.display="none";
    $("#cam").style.display="none";$("#wv").style.display="none";$("#dirHint").style.visibility="hidden";
    var c=document.createElement("canvas");c.id="dfbg";c.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:1";
    gm.insertBefore(c,$("#cv"));
    var h=document.createElement("div");h.id="dfh";h.className="hud pill";h.style.cssText="top:12px;left:50%;transform:translateX(-50%);font-weight:800";
    gm.appendChild(h);
  }
  function fill(){
    if(!G||G.over)return;
    if(G.sp==null){G.sp=0;G.wave=lv;screenUI()}
    while(G.d.length<3&&G.sp<need()){
      var used=G.d.map(function(d){return d.lane});
      var lane=LANES.filter(function(l){return used.indexOf(l)<0})[0];
      var hp=35+Math.min(lv,12)*5;
      G.d.push({lane:lane,y:lane,p:4,ph:Math.random()*6,hp:hp,maxHp:hp,kind:"normal",label:"DRONE",dmgMul:.5,radMul:1.3,vy:0,vp:0,t:3+Math.random()*3,set:1});
      G.sp++;
    }
  }
  var wave=window.nextWave;
  window.nextWave=function(){
    if(!st.df)return wave();
    fill();
    if(!G.d.length){ // level poora
      lv++;localStorage.setItem("mtz_df",lv);
      endMatch(true);
      var r=$("#ra");if(r)r.textContent="AGLA LEVEL";
    }
  };

  function background(c){
    var w=c.clientWidth,h=c.clientHeight;
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}
    var x=c.getContext("2d"),cx=w/2-G.yaw*w/100,hy=h*.52+G.pit*h/60;
    x.fillStyle="#0b0720";x.fillRect(0,0,w,h);
    x.fillStyle="#1a0d33";x.fillRect(0,hy,w,h-hy);
    x.fillStyle="#fff";
    stars.forEach(function(s){var r=(s[1]+mv*.2)%1,d=r*r*w*.7;x.fillRect(cx+Math.cos(s[0])*d,hy-Math.abs(Math.sin(s[0]))*d*.6,1+r*2,1+r*2)});
    x.strokeStyle="#8b5cf6";x.beginPath();
    for(var i=-12;i<=12;i++){x.moveTo(cx,hy);x.lineTo(cx+i*w*.18,h)}
    for(var k=1;k<=14;k++){var y=hy+(h-hy)/(k-mv%1);x.moveTo(0,y);x.lineTo(w,y)}
    x.stroke();
  }
  function tick(t){
    requestAnimationFrame(tick);
    var c=$("#dfbg");
    if(!st.df||!G||!c)return;
    if(!G.pause&&!G.over){
      mv+=.025;fill();
      G.yaw=Math.max(-22,Math.min(22,G.yaw));G.pit=Math.max(-8,Math.min(14,G.pit)); // sirf saamne
      G.d.forEach(function(d){d.y=d.lane+Math.sin(t/900+d.ph)*4;d.p=4+Math.sin(t/600+d.ph)*4});
      var tx="LEVEL "+lv+" · "+(G.sp-G.d.length)+"/"+need(),h=$("#dfh");
      if(h.textContent!==tx)h.textContent=tx;
    }
    background(c);
  }
  requestAnimationFrame(tick);

  // Solo dabane par do option
  window.addEventListener("click",function(e){
    if(!e.target.closest('[data-a="open"][data-v="solo"]'))return;
    e.stopPropagation();au();SFX.click();if(st.o.mus&&!musT)startMus();
    var m=document.createElement("div");m.className="modal";
    m.innerHTML='<div class="panel"><h2>Solo</h2><div class="btn p" data-df="0" style="margin-top:10px">Solo mode</div><div class="btn b" data-df="1" style="margin-top:10px">Drone fight</div><div class="btn" data-df="x" style="margin-top:10px">Wapas</div></div>';
    m.onclick=function(ev){
      var b=ev.target.closest("[data-df]");if(!b)return;
      m.remove();if(b.dataset.df=="x")return;
      st.df=b.dataset.df=="1";st.mode="solo";startGame();
    };
    app.appendChild(m);
  },true);
})();
