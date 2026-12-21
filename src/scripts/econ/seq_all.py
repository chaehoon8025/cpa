import json, re, subprocess, numpy as np
from PIL import Image
from sel_all import MI, MA
H={d:json.load(open(f'{d}.json')) for d in ['mi','mi2','ma','mb']}
# global page order
ORD={'mi':[(('mi',p)) for p in range(9,317)]+[('mi2',p) for p in range(1,377)],
     'ma':[('ma',p) for p in range(7,391)]+[('mb',p) for p in range(1,266)]}
STARTS={'mi':{10:('mi',283),11:('mi2',1),12:('mi2',33),13:('mi2',63),14:('mi2',115),15:('mi2',125),16:('mi2',153),17:('mi2',177),18:('mi2',219),19:('mi2',225),20:('mi2',241),21:('mi2',277),22:('mi2',297),23:('mi2',349),24:('mi2',355),25:('mi2',377)},
 'ma':{3:('ma',46),4:('ma',68),5:('ma',94),6:('ma',106),7:('ma',114),8:('ma',140),9:('ma',172),10:('ma',188),11:('ma',226),12:('ma',276),13:('ma',302),14:('ma',338),15:('ma',372),16:('ma',384),17:('mb',2),18:('mb',26),19:('mb',32),20:('mb',54),21:('mb',110),22:('mb',176),23:('mb',218),24:('mb',266)}}
def ocr2(d,p,y):
    a=np.asarray(Image.open(f'{d}/p-{p:03d}.png').convert('RGB')).astype(int)
    r,g,b=a[...,0],a[...,1],a[...,2]; blue=(b>150)&(b-r>60)&(r<160)
    reg=blue[y-5:y+45, 90:260]; xs=np.where(reg.any(0))[0]
    if not len(xs): return ''
    sub=reg[:, xs[0]:xs[-1]+1]; im=Image.fromarray(np.where(sub,0,255).astype('uint8'))
    c=Image.new('L',(sub.shape[1]+40,sub.shape[0]+40),255); c.paste(im,(20,20)); c=c.resize((c.width*3,c.height*3)); c.save('/tmp/ec/o2.png')
    for psm in ('7','8'):
        t=subprocess.run(['tesseract','/tmp/ec/o2.png','-','--psm',psm,'-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
        if t: return t
    return ''
RES={}
for book,SEL in (('mi',MI),('ma',MA)):
    order=ORD[book]; idx={k:i for i,k in enumerate(order)}
    hits={}
    for d in (['mi','mi2'] if book=='mi' else ['ma','mb']):
        for p,y,t in H[d]: hits.setdefault((d,p),[]).append((y,t))
    for c,sel in SEL.items():
        if not sel: continue
        a=idx[STARTS[book][c]]; b=idx[STARTS[book][c+1]] if STARTS[book][c+1] in idx else len(order)
        pages=order[a:b]
        L=[]
        for (d,p) in pages:
            for y,t in sorted(hits.get((d,p),[])):
                if L and L[-1][0]==d and L[-1][1]==p and abs(L[-1][2]-y)<15: L[-1][3]+=t; continue
                L.append([d,p,y,t])
        # problems start after last OX-list page (>=5 two-digit zero-padded)
        cnt={}
        for d,p,y,t in L:
            if re.fullmatch(r'0\d',t) or (len(t)==2 and t[0]=='0'): cnt[(d,p)]=cnt.get((d,p),0)+1
        oxp=[k for k,v in cnt.items() if v>=4]
        if oxp:
            last=max(idx[k] for k in oxp); L=[h for h in L if idx[(h[0],h[1])]>last]
        for h in L: h.append(ocr2(h[0],h[1],h[2]))
        # assign
        seq=[]; n=1; i=0
        def val(h):
            for t in (h[4],h[3]):
                if t.isdigit(): return int(t)
            return None
        while i<len(L):
            v=val(L[i]); nv=val(L[i+1]) if i+1<len(L) else None
            if v==n: seq.append(L[i]); n+=1
            elif nv==n: pass                      # this one is a false positive
            elif nv==n+1 or v is None or nv is None: seq.append(L[i]); n+=1
            else: seq.append(L[i]); n+=1
            i+=1
        bad=[(j+1,h[4] or h[3]) for j,h in enumerate(seq) if (val(h) or -1)!=j+1]
        RES[f'{book}{c}']=seq
        print(book,c,'n=',len(seq),'max sel',max(sel),'mismatch',len(bad),bad[:8])
json.dump(RES,open('seq_all.json','w'))
