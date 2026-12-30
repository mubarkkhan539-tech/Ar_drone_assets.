// MT ZYROX: skin kharidne ka button. index.html mein </body> ke upar load karo.
(function(){
  var COST={gold:400,silver:350,camo:300,neon:350,lava:450,ice:350}, btn=null;
  function save(){var b=window.mtzBag;b.coins=st.coins;localStorage.setItem("mtz_own",JSON.stringify(b))}

  // TESTING ke 2000 coins (release se pehle ye line hata dena)
  if(!localStorage.getItem("mtz_test")){st.coins+=2000;save();localStorage.setItem("mtz_test","1");draw()}

  function hide(){if(btn){btn.remove();btn=null}}
  window.addEventListener("click",function(e){
    if(btn&&btn.contains(e.target))return;
    hide();
    var el=e.target.closest("[data-sk]");
    if(!el)return;
    var b=window.mtzBag, id=el.dataset.sk, w=st.wpn;
    if(id=="none"||b.skOwn.indexOf(w+id)>=0)return; // apni skin: purana code laga dega
    e.stopPropagation();
    var cost=COST[id], name=el.childNodes[1].textContent, mine=b.own.indexOf(w)>=0;
    btn=document.createElement("button");
    btn.style.cssText="position:fixed;right:24px;bottom:100px;z-index:120;padding:14px 20px;border:0;border-radius:14px;font:800 16px sans-serif;background:#22c55e;color:#04210f";
    btn.textContent=!mine?"Pehle ye gun kharido":st.coins<cost?"Ⓛ "+(cost-st.coins)+" aur chahiye":name+" kharido · Ⓛ "+cost;
    btn.onclick=function(){
      if(!mine||st.coins<cost)return;
      st.coins-=cost;b.skOwn.push(w+id);b.sk[w]=id;save();
      window.mtzTry=null;hide();draw();toast(name+" lag gayi ✓");
    };
    document.body.appendChild(btn);
    window.mtzTry={i:w,id:id}; // demo preview
    try{G3D.mount($("#g3"),w,W[w].c,false)}catch(err){toast("Preview error: "+err.message)}
    app.querySelectorAll(".sk").forEach(function(s){s.classList.toggle("on",s===el)});
  },true);
})();
