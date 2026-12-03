(function(){
  var views=[].slice.call(document.querySelectorAll('.view'));
  var links=[].slice.call(document.querySelectorAll('.bar nav a'));
  function show(){
    var h=(location.hash||'').slice(1);
    if(!views.some(function(v){return v.id===h})) h='home';
    views.forEach(function(v){v.classList.toggle('active',v.id===h)});
    links.forEach(function(a){
      if(a.getAttribute('href')==='#'+h) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',show);
  show();
})();
