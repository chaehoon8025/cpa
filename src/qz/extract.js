// html 퀴즈 파일에서 S, Q 를 뽑아 JSON 으로
const fs=require('fs');const [src,out]=process.argv.slice(2);
const h=fs.readFileSync(src,'utf8');
const a=h.indexOf('const S={'); const b=h.indexOf('const KEY=');
const code=h.slice(a,b)+';module.exports={S,Q};';
const m={exports:{}}; new Function('module',code)(m);
fs.writeFileSync(out,JSON.stringify(m.exports));
console.log(out, m.exports.Q.length, Object.keys(m.exports.S).length);
