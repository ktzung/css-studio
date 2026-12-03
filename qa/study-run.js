document.addEventListener('DOMContentLoaded',()=>{(async()=>{
 main.innerHTML='<section style="padding:24px"><h1>Kiểm chứng thư viện HỌC</h1><p id="study-qa-progress" role="status">Đang kiểm tra…</p><div id="study-qa-issues"></div></section>';setWorkbenchMode('');
 const issues=[];let supported=0;
 for(const p of STUDY_PROPERTIES)for(const value of p.values){if(CSS.supports(p.name,value))supported++;else issues.push(p.name+': '+value+' chưa được hỗ trợ');}
 const tasks=[...STUDY_PROJECTS.flatMap(p=>p.steps),...STUDY_CHALLENGES];let passed=0;
 for(const q of tasks){const good=await CSSRubric.verify(q.html,CSSIDE.displayCSS(q.solution),q,frameDoc,repairPass),bad=await CSSRubric.verify(q.html,CSSIDE.displayCSS(q.css),q,frameDoc,repairPass);if(good.pass&&!bad.pass)passed++;else issues.push(q.id+' '+q.title+': solution='+good.pass+', starter='+bad.pass+' '+JSON.stringify(good.details));$('#study-qa-progress').textContent='Đã kiểm tra '+passed+'/'+tasks.length+' bài · '+supported+' giá trị thuộc tính hợp lệ';}
 $('#study-qa-progress').textContent='Hoàn tất: '+passed+'/'+tasks.length+' bài đạt cả hai kiểm tra; '+supported+'/'+STUDY_PROPERTIES.reduce((n,p)=>n+p.values.length,0)+' giá trị hợp lệ.';
 $('#study-qa-issues').textContent=issues.length?issues.join('\n'):'Không có lỗi.';$('#study-qa-issues').dataset.failures=String(issues.length);
})().catch(e=>{$('#study-qa-progress').textContent='Lỗi: '+e.message;});
},{once:true});
