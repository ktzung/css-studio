'use strict';
const CSSAssessment=(()=>{
 const version=4;
 const total=30,roundStarts=[0,6,14,22],roundCounts=[6,8,8,8];
 const roundOf=index=>index<6?0:index<14?1:index<22?2:3;
 const ladder=[100,150,200,250,300,400,500,650,800,1000,1200,1500,2000,2500,3000,4000,5000,6500,8000,10000,12000,15000,20000,25000,30000,40000,50000,65000,80000,100000];
 const safetyScore=index=>index>=20?ladder[19]:index>=10?ladder[9]:0;
 const shuffle=(items,rng=Math.random)=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 function createPlan(catalog,config,rng=Math.random){
  const {mode,focus='all',repairDifficulty='mixed',repairCount=30,quizStyle='prefer-code'}=config;
  if(!['olympia','millionaire','rescue'].includes(mode)||!['all','selector','properties','layout'].includes(focus))throw new Error('Phạm vi đề không hợp lệ.');
  if(mode==='rescue'){
   if(![6,9,12,18,30].includes(Number(repairCount))||!['mixed','1','2','3'].includes(String(repairDifficulty)))throw new Error('Số bài hoặc mức độ không hợp lệ.');
   const eligible=catalog.repairs.filter(q=>(focus==='all'||q.topic===focus)&&(repairDifficulty==='mixed'||q.level===Number(repairDifficulty)));
   if(eligible.length<repairCount)throw new Error('Phạm vi này có '+eligible.length+' nhiệm vụ; hãy chọn tổng hợp chủ đề hoặc trộn mức độ để đủ 30 bài.');
   const result=[],topics={},levels={},buckets={};let rest=shuffle(eligible,rng);
   while(result.length<repairCount){const score=q=>(topics[q.topic]||0)+(levels[q.level]||0)+4*(buckets[q.topic+q.level]||0);const min=Math.min(...rest.map(score));const q=shuffle(rest.filter(q=>score(q)===min),rng)[0];result.push(q);topics[q.topic]=(topics[q.topic]||0)+1;levels[q.level]=(levels[q.level]||0)+1;buckets[q.topic+q.level]=(buckets[q.topic+q.level]||0)+1;rest=rest.filter(x=>x.id!==q.id);}
   return shuffle(result,rng).map(q=>q.id);
  }
  if(!['mixed','prefer-code','code'].includes(quizStyle))throw new Error('Kiểu câu hỏi không hợp lệ.');
  const levels=Array.from({length:total},(_,i)=>mode==='olympia'?(i<6?1:i<22?2:3):(i<10?1:i<20?2:3));
  const result=[],used=new Set(),topicCounts={};
  for(const level of [1,2,3]){const n=levels.filter(x=>x===level).length;const codeCount=quizStyle==='code'?n:quizStyle==='prefer-code'?Math.ceil(n*.7):Math.round(n/2);const flags=shuffle(Array.from({length:n},(_,i)=>i<codeCount),rng);
   for(const code of flags){let candidates=catalog.questions.filter(q=>q.level===level&&(focus==='all'||q.topic===focus)&&!used.has(q.id)&&!!q.code===code);if(!candidates.length&&quizStyle!=='code')candidates=catalog.questions.filter(q=>q.level===level&&(focus==='all'||q.topic===focus)&&!used.has(q.id));if(!candidates.length)throw new Error('Không đủ câu hỏi theo cấu hình đã chọn.');const min=Math.min(...candidates.map(q=>topicCounts[q.topic]||0));const q=shuffle(candidates.filter(q=>(topicCounts[q.topic]||0)===min),rng)[0];used.add(q.id);topicCounts[q.topic]=(topicCounts[q.topic]||0)+1;result.push(q.id);}
  }
  return result;
 }
 function replacement(catalog,pool,index,quizStyle='mixed',rng=Math.random){const old=pool[index],used=new Set(pool.map(q=>q.id));let list=catalog.questions.filter(q=>q.topic===old.topic&&q.level===old.level&&!used.has(q.id)&&(quizStyle!=='code'||q.code));if(old.code&&list.some(q=>q.code))list=list.filter(q=>q.code);return shuffle(list,rng)[0]||null;}
 return {version,total,roundStarts,roundCounts,roundOf,ladder,safetyScore,shuffle,createPlan,replacement};
})();
