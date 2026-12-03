'use strict';
const CSSPreview=(()=>{
 const PROPERTY_BASE='*{box-sizing:border-box}body{margin:0;padding:20px;background:#f6f9ff;color:#17243b;font:16px/1.5 system-ui,sans-serif}small{font-size:12px}button,input,select{font:inherit}';
 function propertyDocument(item,css){return frameDoc(item.html,item.base+'\n'+css,PROPERTY_BASE);}
 function fit(viewports,width='auto',scaleMode='native'){
  for(const port of viewports){const frame=port.querySelector('iframe');if(!frame)continue;const available=Math.max(1,Math.floor(port.clientWidth));const target=width==='auto'?available:Number(width);const scale=scaleMode==='fit'?Math.min(1,available/target):1;const height=Math.max(1,Math.floor(port.clientHeight/scale));frame.style.width=target+'px';frame.style.height=height+'px';frame.style.transform=scale===1?'none':'scale('+scale+')';frame.style.left='0px';port.dataset.scale=String(scale);port.dataset.width=String(target);}
 }
 return {PROPERTY_BASE,propertyDocument,fit};
})();
