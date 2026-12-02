// 文章頁共用：中文顯示切換、上一篇／下一篇
(function(){
  var hideZh=false; try{hideZh=localStorage.getItem('hideZh')==='1'}catch(e){}
  var btns=[].slice.call(document.querySelectorAll('.toggle'));
  function apply(){
    document.querySelectorAll('[data-ex]').forEach(function(b){b.classList.toggle('hide-zh',hideZh)});
    btns.forEach(function(b){b.textContent=hideZh?'顯示中文':'隱藏中文';b.setAttribute('aria-pressed',hideZh)});
  }
  btns.forEach(function(b){b.addEventListener('click',function(){hideZh=!hideZh;try{localStorage.setItem('hideZh',hideZh?'1':'0')}catch(e){}apply()})});
  apply();

  var list=window.ARTICLES||[], slug=document.body.getAttribute('data-slug'), pager=document.getElementById('pager');
  var i=list.map(function(a){return a.slug}).indexOf(slug);
  if(!pager||i<0) return;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function link(a,cls,label){return '<a class="'+cls+'" href="../'+a.slug+'/"><small>'+label+'</small>'+esc(a.zh)+'</a>'}
  var h='';
  if(i>0) h+=link(list[i-1],'prev','← 較新一篇');
  if(i<list.length-1) h+=link(list[i+1],'next','較舊一篇 →');
  pager.innerHTML=h;
})();
