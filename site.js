const $=s=>document.querySelector(s)
const qr=$('#code')
$('#scan').onclick=()=>qr.showModal()
$('#close').onclick=()=>qr.close()
qr.addEventListener('click',e=>{
  if(e.target!==qr)return
  const {left,top,right,bottom}=qr.getBoundingClientRect()
  if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)qr.close()
})
const shots=document.querySelectorAll('[data-shot]')
for(const button of shots)button.onclick=()=>{
  for(const b of shots)b.setAttribute('aria-pressed',String(b===button))
  $('#shot').src='./'+button.dataset.shot+'.webp'
  $('#shot').alt='渐知'+button.querySelector('b').textContent+'界面'
}
for (const button of document.querySelectorAll('[data-copy]')) {
 const label=button.textContent
 button.onclick=async()=>{
  const value=button.dataset.copy==='url'?new URL('./',location.href).href:$('#hash').textContent
  try {await navigator.clipboard.writeText(value);button.textContent='已复制';setTimeout(()=>button.textContent=label,1900)}
  catch{window.prompt('请长按复制',value)}
 }
}
const apple=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
const embedded=/micromessenger|xhsdiscover|xiaohongshu|bytedancewebview|aweme/i.test(navigator.userAgent)
function notice(text){$('#help').textContent=text;$('#notice').hidden=false}
if(apple)notice('当前仅提供安卓安装包。可复制本页地址，在安卓手机上下载。')
else if(embedded)notice('请在系统浏览器中打开本页下载。也可以复制下方网页地址。')
$('.cta').onclick=e=>{
 if(apple||embedded){e.preventDefault();$('#notice').scrollIntoView({block:'nearest'});return}
 notice('请查看浏览器的下载列表。如果没有开始下载，可以复制网页地址，换用系统浏览器打开。')
}
