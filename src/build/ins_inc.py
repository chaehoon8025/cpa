import glob
s=open('tax.jsx').read()
B="/* @@INC BEGIN */"; E="/* @@INC END */"
if B in s: s=s[:s.index(B)]+s[s.index(E)+len(E)+1:]
fs=sorted(glob.glob('inc/i_*.jsx'))
code=B+"\n"+"".join(open(f).read() for f in fs)+E+"\n"
i=s.index("export const TAX_SUBSECTIONS"); s=s[:i]+code+s[i:]
# subsections : 소득세-2 / 소득세-3 블록을 통째로 교체
def block(key):
    a=s.index(f'  "{key}": [')
    depth=0; j=s.index('[',a)
    for k in range(j,len(s)):
        if s[k]=='[': depth+=1
        elif s[k]==']':
            depth-=1
            if depth==0: return a, k+3  # "],\n"
for key,fn in [("소득세-2","inc/subs2.txt"),("소득세-3","inc/subs3.txt")]:
    try: txt=open(fn).read()
    except FileNotFoundError: continue
    a,b=block(key); assert s[b-3:b]=="],\n",repr(s[b-3:b]); s=s[:a]+txt+s[b:]
FB="  /* @@INC FRAMES */"; FE="  /* @@INC FRAMES END */\n"
if FB in s: a=s.index(FB); b=s.index(FE)+len(FE); s=s[:a]+s[b:]
i=s.index("export const TAX_FRAMES = {")+len("export const TAX_FRAMES = {\n")
s=s[:i]+FB+"\n"+open('inc/frames.txt').read()+FE+s[i:]
open('tax.jsx','w').write(s); print('ok',len(fs))
