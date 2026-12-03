// Display formatting adds whitespace only around CSS block delimiters.
// Strings, comments, URLs and tokens inside parentheses remain intact.
export function displayCSS(source) {
  let out='',buffer='',depth=0,paren=0,bracket=0,quote='',comment=false,escaped=false;
  const flush=()=>{const value=buffer.trim();if(value)out+='  '.repeat(Math.max(0,depth))+value+'\n';buffer='';};
  for(let i=0;i<source.length;i++){
    const c=source[i],next=source[i+1];
    if(comment){buffer+=c;if(c==='*'&&next==='/'){buffer+='/';i++;comment=false;}continue;}
    if(quote){buffer+=c;if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c===quote)quote='';continue;}
    if(c==='\\'&&next){buffer+=c+next;i++;continue;}
    if(c==='/'&&next==='*'){buffer+='/*';i++;comment=true;continue;}
    if(c==='"'||c==="'"){quote=c;buffer+=c;continue;}
    if(c==='(')paren++;if(c===')')paren=Math.max(0,paren-1);if(c==='[')bracket++;if(c===']')bracket=Math.max(0,bracket-1);
    if(!paren&&!bracket&&c==='{'){buffer=buffer.trimEnd()+' {';flush();depth++;}
    else if(!paren&&!bracket&&c==='}'){flush();depth--;buffer='}';flush();}
    else if(!paren&&!bracket&&c===';'){buffer+=';';flush();}
    else buffer+=c;
  }
  flush();return out.trimEnd();
}
export function detectLanguage(source,hint='') {if(hint)return hint;return /^\s*</.test(source)?'html':'css';}
export function splitLanguages(source,language=detectLanguage(source)) {
  if(language!=='html')return [{from:0,to:source.length,language}];
  const lines=source.split('\n');let offset=0;
  for(const line of lines){const t=line.trim();if(t&&!t.startsWith('<')&&/^[.#@:\[*a-zA-Z-][^<>]*\{/.test(t))return [{from:0,to:offset,language:'html'},{from:offset,to:source.length,language:'css'}];offset+=line.length+1;}
  return [{from:0,to:source.length,language:'html'}];
}
