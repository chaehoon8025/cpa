import json, numpy as np
from PIL import Image
R=json.load(open('seq2.json'))
drop={'mi2':[4],'mi3':[4],'mi4':[39],'mi6':list(range(8))+[96],'ma2':[2,3,4]}
SEL={'mi1':[1,2,4,5,6,8,10],'mi2':[1,2,3,7,8,10],'mi3':[1,2,4,5,6,7,9,11,12,13,15,16,18,19,21,22,24,26,27],
'mi4':[2,3,4,5,6,8,9,10,11,12,15,16,18,19,20,23,24,28,30,32,34,35,36,38,39],'mi5':[1,3],
'mi6':[3,4,5,12,13,15,16,18,21,22,25,26,28,30,32,33,34,36,38,39,40,41,43,44,45,47,48,50,51,53,54,55,56,57,58,60,61,63,64,65,67,69,70,71,72,73,74,75,76,80,81,83,85,86,87,88,91],
'mi7':[2,3,4,5,7,8,9,11,12],'mi8':[2,3,5,6,8,9,10,11,13,14,17,18,20,21,22,23,24,25,26],'mi9':[2,3,4,5,7,8,9,10,12,13],
'ma1':[1,3,6,8,9,11,12,13,14,16,17,18,20,21,23],'ma2':[1,3,5,7,8,9,10,12,13]}
LAST={'mi1':22,'mi2':39,'mi3':66,'mi4':106,'mi5':116,'mi6':216,'mi7':233,'mi8':265,'mi9':280,'ma1':29,'ma2':43}
END={}
def end(d,p):
    if (d,p) not in END:
        a=np.asarray(Image.open(f'{d}/p-{p:03d}.png').convert('L')).astype(int); H=a.shape[0]
        rows=np.where((a[:H-170, 100:-100]<140).sum(1)>2)[0]
        END[(d,p)]=int(rows[-1])+12
    return END[(d,p)]
OUT={}
for k,L in R.items():
    d=k[:2]; L=[h for i,h in enumerate(L) if i not in drop.get(k,[])]
    starts=[(h[0],h[1]-75) for h in L]
    items=[]
    for n in SEL[k]:
        assert n<=len(L),(k,n,len(L))
        p,y=starts[n-1]
        p2,y2=starts[n] if n<len(L) else (LAST[k]+1,0)
        segs=[]
        if p2==p: segs=[(p,y,y2-5)]
        else:
            segs=[(p,y,end(d,p))]
            for q in range(p+1,p2): segs.append((q,110,end(d,q)))
            if p2<=LAST[k] and y2-5-110>40: segs.append((p2,110,y2-5))
        items.append((n,segs))
    OUT[k]=dict(total=len(L),items=items)
    print(k,len(L),len(items))
json.dump(OUT,open('segs.json','w'))
