(()=>{
const languages=['pt','en','es','fr','de','zh-CN','ja','ar'];
const picker=document.getElementById('language');
const match=location.pathname.match(/(?:\.)(en|es|fr|de|zh-CN|ja|ar)\.html$/);
const current=match?match[1]:'pt';
const inHtmlDoc=/\/htmldoc\//.test(location.pathname);
const isRootIndex=!inHtmlDoc && /(?:\/|\/index\.html)$/.test(location.pathname);

if(!match && isRootIndex && !new URLSearchParams(location.search).has('lang')){
  try{
    const saved=localStorage.getItem('bio-language');
    if(languages.includes(saved)&&saved!=='pt'){
      location.replace(target(saved));
      return;
    }
  }catch{}
}

function target(lang){
  let u=new URL(location.href);
  let name=u.pathname.split('/').pop()||'index.html';
  name=name.replace(/\.(en|es|fr|de|zh-CN|ja|ar)\.html$/,'.html');
  if(lang==='pt') u.searchParams.set('lang','pt');
  else u.searchParams.delete('lang');
  if(lang!=='pt') name=name.replace(/\.html$/,'.'+lang+'.html');

  if(isRootIndex){
    // from root index.html -> htmldoc/index.XX.html (or stay root for pt)
    if(lang==='pt'){
      u.pathname=u.pathname.replace(/[^/]*$/,'index.html');
    }else{
      u.pathname=u.pathname.replace(/[^/]*$/,'htmldoc/'+name);
    }
  }else if(inHtmlDoc){
    // stay inside htmldoc/, except PT index which lives at root
    if(name==='index.html' && lang==='pt'){
      u.pathname=u.pathname.replace(/htmldoc\/[^/]*$/,'index.html');
    }else{
      u.pathname=u.pathname.replace(/[^/]*$/,name);
    }
  }else{
    u.pathname=u.pathname.replace(/[^/]*$/,name);
  }
  return u.href;
}

if(picker){
  picker.value=current;
  picker.addEventListener('change',()=>{
    try{localStorage.setItem('bio-language',picker.value)}catch{}
    location.assign(target(picker.value));
  });
}
try{localStorage.setItem('bio-language',current)}catch{}

if(current!=='pt'){
  document.querySelectorAll('a[href]').forEach(a=>{
    let h=a.getAttribute('href');
    if(/^(index|institucional|projetos|projeto|governanca|esg|certificacoes|noticias|produtos|onde-comprar|contato|acervo|transparencia|lgpd|etica)\.html(?:[?#]|$)/.test(h)){
      a.setAttribute('href',h.replace('.html','.'+current+'.html'));
    }
  });
  const root=document.getElementById('project-root');
  if(root) new MutationObserver(()=>{
    root.querySelectorAll('a[href]').forEach(a=>{
      let h=a.getAttribute('href');
      if(/^(projetos|acervo|transparencia)\.html(?:[?#]|$)/.test(h)){
        a.setAttribute('href',h.replace('.html','.'+current+'.html'));
      }
    });
  }).observe(root,{childList:true,subtree:true});
}
})();
