import {format} from 'prettier/standalone';
import postcss from 'prettier/plugins/postcss';
import html from 'prettier/plugins/html';
export async function formatCode(source,language='css') {
  return format(source,{parser:language==='html'?'html':'css',plugins:[postcss,html],tabWidth:2,useTabs:false,printWidth:84,htmlWhitespaceSensitivity:'css'});
}
