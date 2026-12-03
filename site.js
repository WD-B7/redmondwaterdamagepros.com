(function(){
var t=document.querySelector('.navtoggle'),n=document.getElementById('mainnav');
if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.classList.toggle('navopen',o);});}
var bs=document.querySelectorAll('.dropbtn');
for(var i=0;i<bs.length;i++){bs[i].addEventListener('click',function(e){var li=this.parentNode;var o=li.classList.toggle('dropopen');this.setAttribute('aria-expanded',o?'true':'false');});}
var f=document.querySelector('.fab'),ft=document.querySelector('footer');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){f.classList.toggle('hide',e[0].isIntersecting);}).observe(ft);}
})();
