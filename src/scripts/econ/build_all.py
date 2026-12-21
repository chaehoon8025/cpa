import json, numpy as np
from PIL import Image
from scipy import ndimage
from sel_all import MI, MA
ORD={'mi':[('mi',p) for p in range(9,317)]+[('mi2',p) for p in range(1,377)],
     'ma':[('ma',p) for p in range(7,391)]+[('mb',p) for p in range(1,266)]}
IDX={b:{k:i for i,k in enumerate(v)} for b,v in ORD.items()}
STARTS={'mi':{1:('mi',9),2:('mi',23),3:('mi',41),4:('mi',67),5:('mi',109),6:('mi',117),7:('mi',217),8:('mi',235),9:('mi',267),10:('mi',281),11:('mi2',1),12:('mi2',33),13:('mi2',63),14:('mi2',115),15:('mi2',125),16:('mi2',153),17:('mi2',177),18:('mi2',219),19:('mi2',225),20:('mi2',241),21:('mi2',277),22:('mi2',297),23:('mi2',349),24:('mi2',355),25:None},
 'ma':{1:('ma',9),2:('ma',30),3:('ma',46),4:('ma',68),5:('ma',94),6:('ma',106),7:('ma',114),8:('ma',140),9:('ma',172),10:('ma',188),11:('ma',226),12:('ma',276),13:('ma',302),14:('ma',338),15:('ma',372),16:('ma',384),17:('mb',2),18:('mb',26),19:('mb',32),20:('mb',54),21:('mb',110),22:('mb',176),23:('mb',218),24:None}}
OLD={'mi1':[1,2,4,5,6,8,10],'mi2':[1,2,3,7,8,10],'mi3':[1,2,4,5,6,7,9,11,12,13,15,16,18,19,21,22,24,26,27],
'mi4':[2,3,4,5,6,8,9,10,11,12,15,16,18,19,20,23,24,28,30,32,34,35,36,38,39],'mi5':[1,3],
'mi6':[3,4,5,12,13,15,16,18,21,22,25,26,28,30,32,33,34,36,38,39,40,41,43,44,45,47,48,50,51,53,54,55,56,57,58,60,61,63,64,65,67,69,70,71,72,73,74,75,76,80,81,83,85,86,87,88,91],
'mi7':[2,3,4,5,7,8,9,11,12],'mi8':[2,3,5,6,8,9,10,11,13,14,17,18,20,21,22,23,24,25,26],'mi9':[2,3,4,5,7,8,9,10,12,13],
'ma1':[1,3,6,8,9,11,12,13,14,16,17,18,20,21,23],'ma2':[1,3,5,7,8,9,10,12,13]}
S2=json.load(open('seq2.json')); drop={'mi2':[4],'mi3':[4],'mi4':[39],'mi6':list(range(8))+[96],'ma2':[2,3,4]}
SQ=json.load(open('seq_al.json'))
SEQ={}
for k,L in S2.items(): SEQ[k]=[(h[0] if False else k[:2],h[0],h[1]) for i,h in enumerate(L) if i not in drop.get(k,[])]
for k,L in SQ.items(): SEQ[k]=[(h[0],h[1],h[2]) for h in L]
SEL={**OLD}
for c,v in MI.items():
    if v: SEL[f'mi{c}']=v
for c,v in MA.items(): SEL[f'ma{c}']=v
CACHE={}
def img(d,p):
    if (d,p) not in CACHE: CACHE.clear(); CACHE[(d,p)]=np.asarray(Image.open(f'{d}/p-{p:03d}.png').convert('RGB')).astype(int)
    return CACHE[(d,p)]
END={}
def end(d,p):
    if (d,p) not in END:
        a=img(d,p).sum(2)//3; H=a.shape[0]
        rows=np.where((a[:H-170,100:-100]<140).sum(1)>2)[0]; END[(d,p)]=int(rows[-1])+12 if len(rows) else 120
    return END[(d,p)]
ICON={}
def icons(d,p):
    if (d,p) not in ICON:
        a=img(d,p); H=a.shape[0]; r,g,b=a[...,0],a[...,1],a[...,2]
        blue=(b>150)&(b-r>60)&(r<160); m=np.zeros_like(blue); m[100:H-120,80:270]=blue[100:H-120,80:270]
        lab,_=ndimage.label(ndimage.binary_dilation(m,iterations=4))
        ICON[(d,p)]=sorted(int(sl[0].start) for sl in ndimage.find_objects(lab) if 40<=sl[0].stop-sl[0].start<=60 and 38<=sl[1].stop-sl[1].start<=62)
    return ICON[(d,p)]
OUT={}; warn=[]
for k,sel in SEL.items():
    b=k[:2]; c=int(k[2:]); order=ORD[b]; idx=IDX[b]
    nxt=STARTS[b][c+1]; lastI=idx[nxt]-1 if nxt else len(order)-1
    seq=SEQ[k]; items=[]
    for n in sel:
        d,p,y=seq[n-1]; y0=y-75; i0=idx[(d,p)]
        if n<len(seq): d2,p2,y2=seq[n]; i1=idx[(d2,p2)]; y1=y2-80
        else: i1=lastI+1; y1=0
        # pages spanned
        segs=[]
        for i in range(i0,min(i1,lastI)+1):
            dd,pp=order[i]
            a=y0 if i==i0 else 110
            bb=y1 if i==i1 else end(dd,pp)
            if bb-a>40: segs.append([dd,pp,a,bb])
        # split at first icon after problem number
        split=None
        for si,(dd,pp,a,bb) in enumerate(segs):
            ys=[t for t in icons(dd,pp) if a+80<t<bb] if si==0 else [t for t in icons(dd,pp) if a<=t<bb]
            if ys: split=(si,ys[0]-22); break
        if split is None: warn.append((k,n)); prob=segs; sol=[]
        else:
            si,ys=split
            prob=segs[:si]+([[*segs[si][:3],ys]] if ys-segs[si][2]>30 else [])
            sol=[[*segs[si][:2],ys,segs[si][3]]]+segs[si+1:]
        items.append((n,prob,sol))
    OUT[k]=dict(total=len(seq),items=items)
json.dump(OUT,open('segs2.json','w')); print(len(OUT),'warn',warn)
