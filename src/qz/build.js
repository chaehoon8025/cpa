// qz/*.json → ../quiz_tax.js
const fs=require('fs');const files=fs.readdirSync(__dirname).filter(f=>f.endsWith('.json')).sort();
const o={};let n=0;for(const f of files){const d=JSON.parse(fs.readFileSync(__dirname+'/'+f,'utf8'));
 for(const q of d.Q){if(!d.S[q[0]]||q[3]>=q[2].length) throw new Error(f+' bad '+q[1]);} o[f.replace('.json','')]=d;n+=d.Q.length;}
fs.writeFileSync(__dirname+'/../quiz_tax.js','/* 챕터 퀴즈 데이터(세무회계 · 상법 등 전 과목, 키 = <카테고리>-<번호>) — qz/*.json 을 build.js 로 조립 (직접 고치지 말 것) */\nexport const TAX_QUIZ = '+JSON.stringify(o,null,0)+';\n');
console.log('quiz_tax.js',Object.keys(o).length,'chapters',n,'questions');
