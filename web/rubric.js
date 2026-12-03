'use strict';
const CSSRubric=(()=>{
 const near=(a,b,tolerance=1)=>Math.abs(a-b)<=tolerance;
 function evaluate(doc,checks=[]){const win=doc.defaultView;const rect=s=>doc.querySelector(s)?.getBoundingClientRect();
  return checks.every(c=>{try{
   if(c.type==='style'){const nodes=[...doc.querySelectorAll(c.selector)];if(c.count!==undefined&&nodes.length!==c.count)return false;return nodes.length>0&&nodes.every(n=>{const style=win.getComputedStyle(n,c.pseudo);return Object.entries(c.styles).every(([k,v])=>(Array.isArray(v)?v.map(String).includes(k.startsWith('--')?style.getPropertyValue(k).trim():style[k]):(k.startsWith('--')?style.getPropertyValue(k).trim():style[k])===String(v)));});}
   if(c.type==='rect'){const nodes=[...doc.querySelectorAll(c.selector)];return nodes.length>0&&nodes.every(n=>{const r=n.getBoundingClientRect();return (c.width===undefined||near(r.width,c.width))&&(c.height===undefined||near(r.height,c.height))&&(c.minHeight===undefined||r.height>=c.minHeight-1);});}
   if(c.type==='relation'){const a=rect(c.first),b=rect(c.second);if(!a||!b)return false;return c.relation==='same-top'?near(a.top,b.top):c.relation==='below'?b.top>=a.bottom-1:c.relation==='left-of'?a.right<=b.left+1:c.relation==='gap-x'?near(b.left-a.right,c.value):c.relation==='gap-y'?near(b.top-a.bottom,c.value):false;}
   if(c.type==='columns'){const n=doc.querySelector(c.selector);return n&&win.getComputedStyle(n).gridTemplateColumns.split(' ').filter(Boolean).length===c.value;}
   if(c.type==='width-ratio'){const a=rect(c.first),b=rect(c.second);return a&&b&&near(a.width,b.width*c.factor+c.extra);}
   if(c.type==='inset'){const a=rect(c.parent),b=rect(c.selector);return a&&b&&(c.top===undefined||near(b.top-a.top,c.top))&&(c.right===undefined||near(a.right-b.right,c.right));}
   if(c.type==='no-overflow'||c.type==='no-overflow-y'||c.type==='has-overflow-x'){const n=doc.querySelector(c.selector);if(!n)return false;return c.type==='no-overflow-y'?n.scrollHeight<=n.clientHeight+1:c.type==='has-overflow-x'?n.scrollWidth>n.clientWidth+1:n.scrollWidth<=n.clientWidth+1;}
   if(c.type==='scroll-sticky'){const parent=doc.querySelector(c.parent),node=doc.querySelector(c.selector);if(!parent||!node)return false;const old=parent.scrollTop;parent.scrollTop=c.scroll;const passed=parent.scrollTop>0&&near(node.getBoundingClientRect().top,parent.getBoundingClientRect().top);parent.scrollTop=old;return passed;}
   if(c.type==='topmost'){const a=rect(c.selector),b=rect(c.other);if(!a||!b)return false;const left=Math.max(a.left,b.left),right=Math.min(a.right,b.right),top=Math.max(a.top,b.top),bottom=Math.min(a.bottom,b.bottom);if(left>=right||top>=bottom)return false;const hit=doc.elementFromPoint((left+right)/2,(top+bottom)/2),node=doc.querySelector(c.selector);return hit===node||node.contains(hit);}
   return false;
  }catch{return false;}});
 }
 async function verify(html,css,q,makeDoc,basePass){const cases=q.viewports?.length?q.viewports:[{width:480,checks:q.checks||[]}];const failures=[],details=[];
  for(const v of cases){const frame=document.createElement('iframe');frame.setAttribute('sandbox','allow-same-origin');frame.setAttribute('aria-hidden','true');frame.style.cssText='position:fixed;left:-10000px;top:0;width:'+v.width+'px;height:500px;border:0;pointer-events:none;';const loaded=new Promise(resolve=>frame.addEventListener('load',resolve,{once:true}));frame.srcdoc=makeDoc(html,css);document.body.append(frame);await loaded;frame.getBoundingClientRect();frame.contentDocument.documentElement.getBoundingClientRect();frame.contentDocument.body.getBoundingClientRect();try{const pass=q.checks?evaluate(frame.contentDocument,q.checks)&&evaluate(frame.contentDocument,v.checks):basePass(frame.contentDocument,q);if(!pass){failures.push(v.width);details.push({width:v.width,actualWidth:frame.contentWindow.innerWidth,styles:[...(q.checks||[]),...(v.checks||[])].filter(c=>c.type==='style').map(c=>({selector:c.selector,expected:c.styles,actual:Object.fromEntries(Object.keys(c.styles).map(k=>[k,frame.contentWindow.getComputedStyle(frame.contentDocument.querySelector(c.selector),c.pseudo)[k]]))}))});}}finally{frame.remove();}}
  return {pass:failures.length===0,failures,details};
 }
 return {evaluate,verify};
})();
