(() => {
  'use strict';
  const W=1254,H=1254;
  // Calibrated to the original LSG blank Esther flyer.
  const portrait={x:387,y:804,r:312};
  const banner={cx:943,cy:713,maxWidth:455};
  const canvas=document.getElementById('preview');
  const ctx=canvas.getContext('2d',{alpha:false});
  const select=document.getElementById('book');
  const photoInput=document.getElementById('photo');
  const zoomInput=document.getElementById('zoom');
  const zoomLabel=document.getElementById('zoomLabel');
  const download=document.getElementById('download');
  const reset=document.getElementById('reset');
  const error=document.getElementById('error');
  const hint=document.getElementById('hint');
  const cfg=window.LSG_CONFIG || {};
  const books=[...new Set((Array.isArray(cfg.enabledBooks)?cfg.enabledBooks:['Esther','Ruth']).filter(v=>typeof v==='string'&&v.trim()).map(v=>v.trim()))];
  if(!books.length){books.push('Esther');}
  books.forEach(name=>{const option=document.createElement('option');option.value=name;option.textContent=name;select.appendChild(option);});
  select.value=books.includes(cfg.defaultBook)?cfg.defaultBook:books[0];
  const template=new Image();
  let ready=false,photo=null,photoURL=null,dx=0,dy=0,pointerId=null,dragOrigin=null;
  function setError(message=''){error.textContent=message;}
  function render(){
    ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
    if(!ready)return;
    ctx.drawImage(template,0,0,W,H);
    // The original frame is blank. Insert the photo entirely inside its purple outline.
    if(photo){
      const d=portrait.r*2;
      const scale=Math.max(d/photo.naturalWidth,d/photo.naturalHeight)*Number(zoomInput.value)/100;
      const w=photo.naturalWidth*scale,h=photo.naturalHeight*scale;
      ctx.save();ctx.beginPath();ctx.arc(portrait.x,portrait.y,portrait.r,0,Math.PI*2);ctx.clip();
      ctx.drawImage(photo,portrait.x-w/2+dx,portrait.y-h/2+dy,w,h);ctx.restore();
    }
    // The supplied template has a cleared book-title strip. Render just the chosen title.
    const name=select.value.toLocaleUpperCase('en');
    ctx.save();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='800 64px Arial, Helvetica, sans-serif';
    let size=64;while(ctx.measureText(name).width>banner.maxWidth&&size>26){size-=1;ctx.font=`800 ${size}px Arial, Helvetica, sans-serif`;}
    ctx.fillText(name,banner.cx,banner.cy+1);ctx.restore();
  }
  function resetPhoto(){dx=0;dy=0;zoomInput.value='100';zoomLabel.textContent='100%';render();}
  function point(e){const rect=canvas.getBoundingClientRect();return{x:(e.clientX-rect.left)*W/rect.width,y:(e.clientY-rect.top)*H/rect.height};}
  function inside(p){return Math.hypot(p.x-portrait.x,p.y-portrait.y)<=portrait.r;}
  template.onload=()=>{ready=true;render();};
  template.onerror=()=>{setError('The flyer design did not load. Check that flyer-template.png is present beside the other files.');};
  template.src='./flyer-template.png';
  select.addEventListener('change',render);
  photoInput.addEventListener('change',()=>{
    const file=photoInput.files&&photoInput.files[0];if(!file)return;
    setError();
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){setError('Please choose a JPG, PNG or WebP image.');return;}
    if(file.size>15*1024*1024){setError('Please choose a photo smaller than 15 MB.');return;}
    const url=URL.createObjectURL(file);const image=new Image();
    image.onload=()=>{
      if(photoURL)URL.revokeObjectURL(photoURL);
      photoURL=url;photo=image;zoomInput.disabled=false;reset.disabled=false;download.disabled=!ready;
      canvas.classList.add('drag');hint.textContent='Drag the picture within the circle to adjust its position.';resetPhoto();
    };
    image.onerror=()=>{URL.revokeObjectURL(url);setError('Could not open this photo. Please choose another.');};
    image.src=url;
  });
  zoomInput.addEventListener('input',()=>{zoomLabel.textContent=zoomInput.value+'%';render();});
  reset.addEventListener('click',resetPhoto);
  canvas.addEventListener('pointerdown',e=>{
    if(!photo||!inside(point(e)))return;
    e.preventDefault();pointerId=e.pointerId;dragOrigin={p:point(e),dx,dy};
    canvas.setPointerCapture(pointerId);canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(pointerId!==e.pointerId||!dragOrigin)return;
    const p=point(e);dx=dragOrigin.dx+(p.x-dragOrigin.p.x);dy=dragOrigin.dy+(p.y-dragOrigin.p.y);render();
  });
  function endDrag(e){if(e.pointerId!==pointerId)return;pointerId=null;dragOrigin=null;canvas.classList.remove('dragging');}
  canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
  download.addEventListener('click',()=>{
    if(!ready||!photo){setError('Please upload a photo before downloading.');return;}
    setError();render();
    canvas.toBlob(blob=>{
      if(!blob){setError('Could not create the PNG. Try another browser.');return;}
      const url=URL.createObjectURL(blob);const link=document.createElement('a');
      link.href=url;link.download=`LSG-I-Just-Completed-${select.value.replace(/[^a-z0-9-]/gi,'-')}.png`;
      document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    },'image/png');
  });
  render();
})();
