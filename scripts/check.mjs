import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
const files=readdirSync('.').filter(x=>x.endsWith('.md'));
let count=0;
for(const file of files){const text=readFileSync(file,'utf8');for(const [,target] of text.matchAll(/\]\(([^)\s]+)\)/g)){if(/^(?:https?:|mailto:|#)/i.test(target))continue;const path=target.split('#')[0];if(path&&!existsSync(resolve(dirname(file),path)))throw Error(file+': missing '+path);count++;}}
const banner=readFileSync('assets/banner.svg','utf8');if(!banner.includes('<svg')||!banner.includes('data:image/png;base64,'))throw Error('Invalid banner source');
console.log('Checked '+files.length+' Markdown files and '+count+' local references.');
