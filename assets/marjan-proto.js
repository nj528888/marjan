/* MARJAN · prototype helpers (step 11)
   - links that are not built yet answer with a short note instead of doing nothing
   - the bag count is the same on every page */
(function(){try{
  var css=document.createElement('style');
  css.textContent='.ptoast{position:fixed;left:50%;bottom:28px;z-index:90;transform:translate(-50%,16px);opacity:0;pointer-events:none;width:max-content;max-width:min(88vw,460px);padding:14px 20px;border-radius:18px;background:#0b1b33;color:#ece8e2;font:400 13px/1.5 -apple-system,"SF Pro Text",sans-serif;box-shadow:0 18px 40px rgba(0,0,0,.35),inset 0 0 0 1px rgba(236,232,226,.12);transition:opacity .35s,transform .35s cubic-bezier(.2,.7,.1,1);text-align:center}.ptoast.on{opacity:1;transform:translate(-50%,0)}.ptoast b{color:#5fd3e0;font-weight:500}';
  document.head.appendChild(css);
  var t=document.createElement('div');t.className='ptoast';t.setAttribute('role','status');document.body.appendChild(t);var tm;
  window.marjanNote=function(html){t.innerHTML=html;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},3400)};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');
    if(!a||e.defaultPrevented)return;
    var h=a.getAttribute('href');
    if(h==='#'||h===''){e.preventDefault();marjanNote('<b>Coming soon.</b> This prototype follows one path: Saba ring, from the shop to checkout.')}
  });
  var bag=[];try{bag=JSON.parse(localStorage.getItem('marjanBag')||'[]')}catch(e){}
  document.querySelectorAll('[data-bagn]').forEach(function(b){b.textContent=bag.length});
}catch(e){console.error(e)}})();
