/* Mobile menu, built from the page's own top links so it follows the language */
(function(){
  var nav=document.getElementById('nav'),r=nav&&nav.querySelector('.nav-r'),links=nav&&nav.querySelector('.nav-links'),cta=nav&&nav.querySelector('.nav-cta');
  if(!r||!links)return;
  var root=document.documentElement,b=document.createElement('button'),m=document.createElement('div');
  b.type='button';b.className='nav-burger';b.innerHTML='<i></i><i></i>';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mMenu');
  m.className='m-menu';m.id='mMenu';r.appendChild(b);nav.parentNode.insertBefore(m,nav.nextSibling);
  function tr(){return root.lang==='tr';}
  function label(){b.setAttribute('aria-label',root.classList.contains('menu-open')?(tr()?'Menüyü kapat':'Close menu'):(tr()?'Menüyü aç':'Open menu'));}
  function fill(){
    m.innerHTML='';var ul=links.cloneNode(true);ul.removeAttribute('id');ul.className='';m.appendChild(ul);
    if(cta){var c=cta.cloneNode(true);c.removeAttribute('id');c.className='m-cta';m.appendChild(c);}
    var e=document.createElement('a');e.className='m-mail';e.href='mailto:zoacollectioncompany@gmail.com';e.textContent='zoacollectioncompany@gmail.com';m.appendChild(e);
  }
  function set(o){if(o)fill();root.classList.toggle('menu-open',o);document.body.style.overflow=o?'hidden':'';b.setAttribute('aria-expanded',String(o));label();}
  b.addEventListener('click',function(){set(!root.classList.contains('menu-open'));});
  m.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('menu-open')){set(false);b.focus();}});
  matchMedia('(min-width:901px)').addEventListener('change',function(q){if(q.matches)set(false);});
  new MutationObserver(function(){label();if(root.classList.contains('menu-open'))fill();}).observe(root,{attributes:true,attributeFilter:['lang']});
  label();
})();
