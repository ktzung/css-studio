document.addEventListener('DOMContentLoaded',()=>{(async()=>{
 main.innerHTML='<section style="padding:24px"><h1>Kiểm chứng ví dụ thuộc tính</h1><p id="property-qa-progress" role="status">Đang kiểm tra…</p><pre id="property-qa-issues"></pre></section>';setWorkbenchMode('');CSSPropertyIndex.stop();
 const issues=[],unsupported=[];let tested=0;
 const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-same-origin');frame.style.cssText='position:fixed;left:-10000px;width:480px;height:360px;border:0;';document.body.append(frame);
 for(const lab of PROPERTY_LABS){for(const value of lab.values){
  if(!CSS.supports(lab.name,value)){unsupported.push(lab.name+': '+value);continue;}
  const loaded=new Promise(resolve=>frame.addEventListener('load',resolve,{once:true}));frame.srcdoc=CSSPreview.propertyDocument(lab,lab.selector+' { '+lab.name+': '+value+'; }');await loaded;
  const target=frame.contentDocument.querySelector(lab.selector),rules=[...frame.contentDocument.styleSheets].flatMap(s=>[...s.cssRules]),last=rules.at(-1);
  if(!target||!last.style?.getPropertyValue(lab.name))issues.push(lab.name+'='+value+': target/rule missing');
  else{const computed=frame.contentWindow.getComputedStyle(target);if(!computed.getPropertyValue(lab.name))issues.push(lab.name+'='+value+': no computed value');}
  tested++;
 }$('#property-qa-progress').textContent='Đã kiểm tra '+tested+' giá trị';}
 frame.remove();$('#property-qa-progress').textContent='Hoàn tất '+PROPERTY_LABS.length+' ví dụ · '+tested+' giá trị hỗ trợ · '+issues.length+' lỗi · '+unsupported.length+' giá trị chưa được trình duyệt hỗ trợ';$('#property-qa-issues').textContent=issues.join('\n')+'\nUnsupported:\n'+unsupported.join('\n');$('#property-qa-issues').dataset.failures=String(issues.length);
})().catch(e=>{$('#property-qa-progress').textContent='Lỗi: '+e.message;});},{once:true});
