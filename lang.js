(function(){
  var h=document.documentElement,s=null;
  try{s=localStorage.getItem("lang")}catch(e){}
  var l=s||((navigator.language||"en").slice(0,2)==="de"?"de":"en");
  function set(x,save){
    h.dataset.lang=x;h.lang=x;
    document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.l===x)});
    if(save){try{localStorage.setItem("lang",x)}catch(e){}}
  }
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.l,true)})});
    set(l,false);
  });
})();
