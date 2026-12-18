// Hide any image that fails to load so the colored placeholder shows instead
document.querySelectorAll('img').forEach(img=>{
  const hide=()=>{img.style.display='none'};
  img.addEventListener('error',hide);
  if(img.complete&&img.naturalWidth===0)hide();
});
document.getElementById('year').textContent=new Date().getFullYear();
