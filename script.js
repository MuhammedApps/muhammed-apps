const items=[['x','X','X'],['instagram','Instagram','IG'],['tiktok','TikTok','♪'],['github','GitHub','GH']];
const root=document.getElementById('socials');
items.forEach(([key,label,mark])=>{const url=SITE_CONFIG.social[key];const el=document.createElement(url?'a':'div');el.className='social';if(url){el.href=url;el.target='_blank';el.rel='noopener'}else{el.style.opacity='.55';el.title='Bağlantı config.js dosyasına eklendiğinde etkinleşir'}const icon=document.createElement('span');icon.className='symbol';icon.textContent=mark;const text=document.createElement('span');text.textContent=label;el.append(icon,text);root.append(el)});
const project=document.getElementById('privacy-project');if(SITE_CONFIG.privacyProject){project.href=SITE_CONFIG.privacyProject}else{project.removeAttribute('href');project.style.opacity='.7';project.addEventListener('click',e=>e.preventDefault())}
document.getElementById('year').textContent=new Date().getFullYear();
