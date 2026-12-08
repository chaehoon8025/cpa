import glob,re,os
os.chdir('/home/claude/w/fin')
parts=['f0.jsx']+sorted([f for f in glob.glob('f*.jsx') if f!='f0.jsx' and f!='ftail.jsx'],key=lambda f:int(re.findall(r'\d+',f)[0]))
src=''.join(open(p).read() for p in parts)+open('ftail.jsx').read()
open('../fin.jsx','w').write(src)
print(parts)
