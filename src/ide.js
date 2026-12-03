import {basicSetup} from 'codemirror';
import {EditorState,Compartment} from '@codemirror/state';
import {EditorView,keymap} from '@codemirror/view';
import {indentWithTab,isolateHistory} from '@codemirror/commands';
import {syntaxHighlighting,indentUnit} from '@codemirror/language';
import {css,cssLanguage} from '@codemirror/lang-css';
import {html,htmlLanguage} from '@codemirror/lang-html';
import {highlightTree,tagHighlighter,tags} from '@lezer/highlight';
import {displayCSS,detectLanguage,splitLanguages} from './code-utils.js';
const tokenStyles=[
 {tag:[tags.keyword,tags.modifier,tags.meta,tags.controlKeyword],class:'syn-keyword'},
 {tag:[tags.tagName,tags.className,tags.labelName],class:'syn-selector'},
 {tag:[tags.propertyName,tags.attributeName],class:'syn-property'},
 {tag:[tags.variableName,tags.definition(tags.variableName)],class:'syn-variable'},
 {tag:[tags.string,tags.attributeValue,tags.url],class:'syn-string'},
 {tag:[tags.number,tags.unit,tags.color],class:'syn-number'},
 {tag:[tags.atom,tags.bool],class:'syn-value'},
 {tag:[tags.operator,tags.punctuation,tags.bracket],class:'syn-punctuation'},
 {tag:tags.comment,class:'syn-comment'},
 {tag:tags.invalid,class:'syn-invalid'}
];
const highlighter=tagHighlighter(tokenStyles);
const managed=new Map(),viewers=new WeakMap();let observer,scheduled=false,formatterPromise=null,activePanel=null,lastMainMode='';
let preferences={font:14,wrap:true,split:50,repairSplit:34,focus:false};
try{const saved=JSON.parse(localStorage.getItem('css-studio-ide')||'{}');preferences={...preferences,...saved,font:Math.min(20,Math.max(12,Number(saved.font)||14)),split:Math.min(75,Math.max(25,Number(saved.split)||50)),repairSplit:Math.min(75,Math.max(25,Number(saved.repairSplit)||34))};}catch{}
const theme=EditorView.theme({
 '&':{backgroundColor:'#182334',color:'#e1e9f5',height:'100%',fontSize:'var(--ide-font-size,14px)'},
 '.cm-content':{fontFamily:'var(--mono)',padding:'14px 0',caretColor:'#fff'},
 '.cm-scroller':{fontFamily:'var(--mono)',lineHeight:'1.75',overflow:'auto'},
 '.cm-gutters':{backgroundColor:'#152031',color:'#7f91aa',border:'none',borderRight:'1px solid #2b3a50'},
 '.cm-lineNumbers .cm-gutterElement':{padding:'0 12px 0 14px',minWidth:'38px'},
 '.cm-activeLine,.cm-activeLineGutter':{backgroundColor:'#233249'},
 '&.cm-focused .cm-selectionBackground, ::selection':{backgroundColor:'#355778'},
 '.cm-cursor,.cm-dropCursor':{borderLeftColor:'#fff'},
 '.cm-tooltip':{backgroundColor:'#22324a',border:'1px solid #42536e',color:'#e1e9f5'},
 '.cm-tooltip-autocomplete > ul > li[aria-selected]':{backgroundColor:'#365378',color:'#fff'},
 '.cm-panels':{backgroundColor:'#22324a',color:'#e1e9f5',border:'none'},
 '.cm-search input,.cm-search button':{backgroundColor:'#182334',color:'#e1e9f5',border:'1px solid #526782'},
 '.cm-foldPlaceholder':{backgroundColor:'#304159',color:'#d1e1f6',border:'none'},
 '.cm-matchingBracket':{backgroundColor:'#4c573b',outline:'1px solid #d4c185'},
 '.cm-line':{padding:'0 14px'}
},{dark:true});
const icon='<svg width="15" height="15" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 3H3v4m10-4h4v4M3 13v4h4m10-4v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
function button(label,action,title=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.ideAction=action;if(title)b.title=title;return b;}
function notify(message){if(typeof window.CSSStudioToast==='function')window.CSSStudioToast(message);else{const node=document.querySelector('#toast');if(node){node.textContent=message;node.classList.add('visible');setTimeout(()=>node.classList.remove('visible'),3000);}}}
function persist(){try{localStorage.setItem('css-studio-ide',JSON.stringify(preferences));}catch{}}
function applyPreferences(){document.documentElement.style.setProperty('--ide-font-size',preferences.font+'px');document.body.classList.toggle('ide-focus',!!preferences.focus);document.querySelectorAll('.ide-focus-toggle').forEach(b=>{b.textContent=preferences.focus?'Thoát tập trung':'Tập trung';b.setAttribute('aria-pressed',String(!!preferences.focus));});document.querySelectorAll('.lab-two,.rescue-split').forEach(p=>p.style.setProperty('--code-pane-width',preferences[p.classList.contains('rescue-workbench')?'repairSplit':'split']+'%'));}
function setMaxButton(b,expanded){if(!b)return;b.setAttribute('aria-expanded',String(expanded));const label=expanded?'Thu gọn':'Mở rộng';const span=b.querySelector('span');if(span)span.textContent=label;else b.textContent=label;b.title=expanded?'Thu gọn khung mã (Esc)':'Mở rộng khung mã';}
function exitMax(){if(!activePanel)return;activePanel.classList.remove('ide-panel-max');setMaxButton(activePanel.querySelector('[data-ide-action="maximize"]'),false);activePanel=null;document.body.classList.remove('ide-has-max');}
function maximize(panel,b){if(activePanel===panel){exitMax();return;}exitMax();activePanel=panel;panel.classList.add('ide-panel-max');document.body.classList.add('ide-has-max');setMaxButton(b,true);panel.querySelector('.cm-content')?.focus();}
function toggleFocus(){preferences.focus=!preferences.focus;applyPreferences();persist();requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));}
async function loadFormatter(){if(window.CSSFormatter)return window.CSSFormatter;if(!formatterPromise)formatterPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=new URL('formatter.js?v=9',document.baseURI).href;script.onload=()=>resolve(window.CSSFormatter);script.onerror=()=>{formatterPromise=null;script.remove();reject(new Error('Không tải được bộ định dạng.'));};document.head.append(script);});return formatterPromise;}
async function formatEditor(entry){
 if(entry.activeFile!=='css'||entry.textarea.readOnly)return;
 const source=entry.view.state.doc.toString(),revision=entry.view.state.doc;
 try{
  entry.formatButton.disabled=true;const formatter=await loadFormatter();const formatted=await formatter.formatCode(source,'css');
  if(!document.contains(entry.textarea)||entry.textarea.readOnly||entry.activeFile!=='css')return;
  if(entry.view.state.doc!==revision){notify('Mã đã thay đổi trong lúc định dạng. Hãy bấm lại.');return;}
  if(formatted.length>(entry.textarea.maxLength>0?entry.textarea.maxLength:1000000)){notify('Mã sau định dạng vượt giới hạn của bài.');return;}
  entry.view.dispatch({changes:{from:0,to:source.length,insert:formatted.trimEnd()},annotations:isolateHistory.of('full')});entry.view.focus();notify('Đã định dạng CSS. Có thể hoàn tác bằng Ctrl/Cmd+Z.');
 }catch{notify('Chưa định dạng được. Kiểm tra cú pháp CSS trước khi thử lại.');}finally{refreshEditorChrome(entry);}
}
function refreshEditorChrome(entry){
 const language=entry.activeFile,position=entry.view.state.selection.main.head,line=entry.view.state.doc.lineAt(position);
 entry.shell.classList.toggle('ide-language-html',language==='html');
 entry.status.firstElementChild.textContent='Ln '+line.number+', Col '+(position-line.from+1);
 entry.status.lastElementChild.textContent=language==='html'?'HTML · Chỉ đọc':'CSS · '+(entry.textarea.readOnly?'Chỉ đọc':'Tab: 2');
 entry.formatButton.hidden=language==='html';entry.formatButton.disabled=language==='html'||entry.textarea.readOnly;
 for(const tab of entry.tabs||[]){const active=tab.dataset.file===language;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(tab.dataset.file==='css')tab.title='style.css · '+(entry.textarea.readOnly?'Chỉ đọc':'Có thể chỉnh sửa');}
 entry.host.setAttribute('aria-labelledby',entry.textarea.id+'-tab-'+language);
}
function makeEditorState(entry,language,source){
 const readOnly=language==='html'||entry.textarea.readOnly;
 const update=EditorView.updateListener.of(u=>{
  entry.states[language]=u.state;
  if(language==='css'&&u.docChanged&&!entry.syncing){entry.textarea.value=u.state.doc.toString();entry.textarea.dispatchEvent(new Event('input',{bubbles:true}));}
  if(entry.view&&entry.activeFile===language&&(u.docChanged||u.selectionSet))refreshEditorChrome(entry);
 });
 const escape={key:'Escape',run:view=>{if(activePanel===entry.shell){exitMax();return true;}view.contentDOM.blur();(entry.tabs?.find(t=>t.dataset.file==='css')||document.querySelector(entry.textarea.id==='css-editor'?'[data-action="reset-css"]':'[data-action="check-repair"]'))?.focus();return true;}};
 return EditorState.create({doc:source,extensions:[basicSetup,language==='html'?html():css(),theme,syntaxHighlighting(highlighter),indentUnit.of('  '),
  ...(language==='css'?[entry.readOnly.of([EditorState.readOnly.of(readOnly),EditorView.editable.of(!readOnly)])]:[EditorState.readOnly.of(true),EditorView.editable.of(false)]),
  entry.wrapping.of(preferences.wrap?EditorView.lineWrapping:[]),
  EditorView.contentAttributes.of({'aria-label':language==='html'?'HTML đề bài, chỉ đọc':entry.textarea.getAttribute('aria-label')||'Mã CSS','data-editor-for':entry.textarea.id,tabindex:'0',spellcheck:'false',autocapitalize:'off'}),
  keymap.of([indentWithTab,escape,{key:'Alt-Shift-f',run:()=>{formatEditor(entry);return true;}}]),update,
  ...(language==='css'?[EditorState.transactionFilter.of(tr=>entry.textarea.maxLength>0&&tr.newDoc.length>entry.textarea.maxLength?[]:tr)]:[])
 ]});
}
function selectFile(textarea,language,moveFocus=false){
 const entry=managed.get(textarea);if(!entry||!entry.states[language])return;
 entry.states[entry.activeFile]=entry.view.state;entry.activeFile=language;entry.view.setState(entry.states[language]);refreshEditorChrome(entry);entry.view.requestMeasure();
 if(moveFocus)entry.tabs?.find(t=>t.dataset.file===language)?.focus();
}
function mountEditor(textarea){
 if(managed.has(textarea))return;const shell=textarea.closest('.editor-shell');if(!shell)return;
 shell.classList.add('ide-editor-shell');const sourceHTML=shell.querySelector('textarea[data-source-html]');
 const toolbar=document.createElement('div');toolbar.className='ide-toolbar';
 const controls=document.createElement('div');controls.className='ide-tools';
 const formatButton=button('Định dạng','format','Alt+Shift+F'),wrapButton=button('Ngắt dòng','wrap','Bật/tắt ngắt dòng dài'),maxButton=button('Mở rộng','maximize','Mở rộng khung mã');
 wrapButton.setAttribute('aria-pressed',String(preferences.wrap));maxButton.innerHTML=icon+'<span>Mở rộng</span>';maxButton.setAttribute('aria-expanded','false');controls.append(formatButton,wrapButton,maxButton);
 const host=document.createElement('div');host.className='ide-editor-host';host.id=textarea.id+'-viewport';host.setAttribute('role','tabpanel');
 const status=document.createElement('div');status.className='ide-statusbar';status.innerHTML='<span></span><span></span>';
 const entry={textarea,shell,host,status,formatButton,wrapButton,readOnly:new Compartment(),wrapping:new Compartment(),readOnlyValue:textarea.readOnly,wrapValue:preferences.wrap,view:null,states:{},activeFile:'css',tabs:[],syncing:false};
 if(sourceHTML){
  const tabs=document.createElement('div');tabs.className='ide-file-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Tệp mã nguồn');
  for(const [file,label] of [['css','CSS'],['html','HTML']]){const tab=button(label,'file',file==='css'?'style.css · Có thể chỉnh sửa':'index.html · Chỉ đọc');tab.dataset.file=file;tab.id=textarea.id+'-tab-'+file;tab.setAttribute('role','tab');tab.setAttribute('aria-controls',host.id);entry.tabs.push(tab);tabs.append(tab);}
  toolbar.append(tabs);
  tabs.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();selectFile(textarea,e.key==='Home'?'css':e.key==='End'?'html':entry.activeFile==='css'?'html':'css',true);});
 }else{const filename=document.createElement('span');filename.className='ide-filename';filename.textContent='style.css';toolbar.append(filename);}
 toolbar.append(controls);shell.insertBefore(toolbar,textarea);shell.insertBefore(host,textarea);shell.append(status);
 entry.states.css=makeEditorState(entry,'css',textarea.value);
 if(sourceHTML)entry.states.html=makeEditorState(entry,'html',sourceHTML.value);
 entry.view=new EditorView({parent:host,state:entry.states.css});textarea.hidden=true;textarea.setAttribute('aria-hidden','true');textarea.tabIndex=-1;
 if(sourceHTML){sourceHTML.hidden=true;sourceHTML.setAttribute('aria-hidden','true');sourceHTML.tabIndex=-1;}
 managed.set(textarea,entry);refreshEditorChrome(entry);
 toolbar.addEventListener('click',e=>{const b=e.target.closest('[data-ide-action]');if(!b)return;const action=b.dataset.ideAction;if(action==='file')selectFile(textarea,b.dataset.file);if(action==='format')formatEditor(entry);if(action==='maximize')maximize(shell,b);if(action==='wrap'){preferences.wrap=!preferences.wrap;syncPreferences();persist();}});
}
function syncPreferences(){
 for(const e of managed.values()){
  if(e.wrapValue!==preferences.wrap){e.wrapValue=preferences.wrap;for(const language of Object.keys(e.states))e.states[language]=e.states[language].update({effects:e.wrapping.reconfigure(preferences.wrap?EditorView.lineWrapping:[])}).state;e.view.setState(e.states[e.activeFile]);}
  e.wrapButton.setAttribute('aria-pressed',String(preferences.wrap));
 }
 document.querySelectorAll('.ide-code-viewer').forEach(n=>n.classList.toggle('ide-no-wrap',!preferences.wrap));
}
function syncNativeEditor(e){
 let changed=false;const value=e.textarea.value;
 if(e.states.css.doc.toString()!==value){e.states.css=e.states.css.update({changes:{from:0,to:e.states.css.doc.length,insert:value}}).state;changed=true;}
 if(e.textarea.readOnly!==e.readOnlyValue){e.readOnlyValue=e.textarea.readOnly;e.states.css=e.states.css.update({effects:e.readOnly.reconfigure([EditorState.readOnly.of(e.readOnlyValue),EditorView.editable.of(!e.readOnlyValue)])}).state;changed=true;}
 if(changed&&e.activeFile==='css'){e.syncing=true;e.view.setState(e.states.css);e.syncing=false;}
 refreshEditorChrome(e);
}
function appendHighlighted(target,source,language){let position=0;const append=(text,classes)=>{const pieces=text.split('\n');pieces.forEach((piece,i)=>{if(i){const line=document.createElement('span');line.className='ide-code-line';line.setAttribute('data-line',String(target.childElementCount+1));target.append(line);}const line=target.lastElementChild;if(piece){if(classes){const token=document.createElement('span');token.className=classes;token.textContent=piece;line.append(token);}else line.append(document.createTextNode(piece));}});};const first=document.createElement('span');first.className='ide-code-line';first.setAttribute('data-line','1');target.append(first);
 for(const part of splitLanguages(source,language)){const section=source.slice(part.from,part.to),parser=part.language==='html'?htmlLanguage.parser:cssLanguage.parser;highlightTree(parser.parse(section),highlighter,(from,to,classes)=>{if(from>position)append(section.slice(position,from),'');append(section.slice(from,to),classes);position=to;});if(position<section.length)append(section.slice(position),'');position=0;}
}
function mountCode(node){if(viewers.has(node)||node.closest('.cm-editor,.ide-code-viewer'))return;const source=node.textContent;if(!source.trim())return;const language=detectLanguage(source,node.dataset.language||'');const display=language==='css'&&source.includes('{')?displayCSS(source):language==='html'?(window.CSSHTML?.[source]||source):source;const wrapper=document.createElement('div');wrapper.className='ide-code-viewer'+(!preferences.wrap?' ide-no-wrap':'');const toolbar=document.createElement('div');toolbar.className='ide-toolbar';const label=document.createElement('span');label.className='ide-filename';label.textContent=splitLanguages(source,language).length>1?'HTML + CSS':language.toUpperCase();const tools=document.createElement('div');tools.className='ide-tools';const copy=button('Chép mã','copy'),expand=button('Mở rộng','maximize');expand.setAttribute('aria-expanded','false');tools.append(copy,expand);toolbar.append(label,tools);const pre=document.createElement('pre');pre.className='ide-highlight';const code=document.createElement('code');appendHighlighted(code,display,language);pre.append(code);node.replaceWith(wrapper);wrapper.append(toolbar,pre);viewers.set(node,{wrapper,source});toolbar.addEventListener('click',async e=>{const b=e.target.closest('[data-ide-action]');if(!b)return;if(b.dataset.ideAction==='maximize')maximize(wrapper,b);else if(b.dataset.ideAction==='copy'){try{await navigator.clipboard.writeText(source);notify('Đã sao chép mã.');}catch{notify('Trình duyệt chưa cho phép sao chép. Bạn có thể chọn và chép mã trực tiếp.');}}});}
function mountSplit(panel){if(panel.querySelector(':scope > .ide-divider')||panel.children.length!==2)return;const splitKey=panel.classList.contains('rescue-workbench')?'repairSplit':'split';const divider=document.createElement('div');divider.className='ide-divider';divider.tabIndex=0;divider.setAttribute('role','separator');divider.setAttribute('aria-label','Điều chỉnh độ rộng khung mã và xem trước');divider.setAttribute('aria-orientation','vertical');divider.setAttribute('aria-valuemin','25');divider.setAttribute('aria-valuemax','75');divider.setAttribute('aria-valuenow',String(preferences[splitKey]));panel.insertBefore(divider,panel.children[1]);panel.style.setProperty('--code-pane-width',preferences[splitKey]+'%');const set=value=>{preferences[splitKey]=Math.max(25,Math.min(75,value));document.querySelectorAll(splitKey==='repairSplit'?'.rescue-workbench':'.lab-two,.rescue-split:not(.rescue-workbench)').forEach(p=>{p.style.setProperty('--code-pane-width',preferences[p.classList.contains('rescue-workbench')?'repairSplit':'split']+'%');p.querySelector(':scope > .ide-divider')?.setAttribute('aria-valuenow',String(Math.round(preferences[splitKey])));});window.dispatchEvent(new Event('resize'));};divider.addEventListener('pointerdown',e=>{if(e.button!==0)return;e.preventDefault();divider.setPointerCapture(e.pointerId);divider.classList.add('dragging');});divider.addEventListener('pointermove',e=>{if(!divider.hasPointerCapture(e.pointerId))return;const r=panel.getBoundingClientRect();set((e.clientX-r.left)/r.width*100);});divider.addEventListener('pointerup',e=>{if(divider.hasPointerCapture(e.pointerId))divider.releasePointerCapture(e.pointerId);divider.classList.remove('dragging');persist();});divider.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();set(preferences[splitKey]+(e.key==='ArrowLeft'?-2:2));persist();}if(e.key==='Home'){e.preventDefault();set(50);persist();}});}
function mountFocus(){const header=document.querySelector('.header-tools');if(!header||header.querySelector('.ide-focus-toggle'))return;const b=button('Tập trung','focus','Alt+Shift+Enter');b.className='quiet ide-focus-toggle';b.addEventListener('click',toggleFocus);header.prepend(b);}
function synchronize(){
 scheduled=false;
 for(const [textarea,e] of managed){if(!document.contains(textarea)){if(activePanel===e.shell)exitMax();e.view.destroy();managed.delete(textarea);}else syncNativeEditor(e);}
 document.querySelectorAll('textarea.code-editor').forEach(mountEditor);
 document.querySelectorAll('pre:not(.ide-highlight),.review-item > code').forEach(mountCode);
 document.querySelectorAll('.lab-two,.rescue-split').forEach(mountSplit);mountFocus();
 if(activePanel&&!document.contains(activePanel))exitMax();
 const learn=!!document.querySelector('#css-editor'),repair=!!document.querySelector('.rescue-workspace'),study=!!document.querySelector('.study-workspace');
 document.body.classList.toggle('studio-workbench-active',learn||repair||study);document.body.dataset.workbench=study?'study':repair?'repair':learn?'learn':'';
 syncPreferences();
}
function disposeEditors(root){
 for(const [textarea,entry] of managed){if(root.contains(textarea)){if(activePanel===entry.shell)exitMax();entry.view.destroy();managed.delete(textarea);}}
}
function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(synchronize);}
function bootstrap(){applyPreferences();observer=new MutationObserver(mutations=>{if(mutations.every(m=>m.target instanceof Element&&m.target.closest('.cm-editor,.ide-code-viewer,.ide-toolbar,.ide-statusbar')))return;schedule();});observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['readonly']});document.addEventListener('input',e=>{if(e.target.matches('textarea.code-editor'))schedule();});document.addEventListener('change',schedule);document.addEventListener('click',schedule);document.addEventListener('keydown',e=>{if(e.altKey&&e.shiftKey&&e.key==='Enter'){e.preventDefault();toggleFocus();}else if(e.key==='Escape'&&activePanel&&!e.target.closest('.cm-editor')){e.preventDefault();exitMax();}});synchronize();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bootstrap,{once:true});else bootstrap();
export {displayCSS,detectLanguage,synchronize,selectFile,disposeEditors};
