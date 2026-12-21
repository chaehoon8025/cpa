import json
CH={'mi':{1:(14,22),2:(30,39),3:(48,66),4:(74,106),5:(113,116),6:(132,216),7:(220,233),8:(239,265),9:(270,280)},
    'ma':{1:(14,29),2:(34,43)}}
R={}
for d,chs in CH.items():
    o=json.load(open(f'{d}.json'))
    for c,(a,b) in chs.items():
        hs=sorted([h for h in o if a<=h[0]<=b], key=lambda h:(h[0],h[1]))
        m=[]
        for p,y,t in hs:
            if m and m[-1][0]==p and abs(m[-1][1]-y)<15: m[-1][2]+=t; continue
            m.append([p,y,t])
        bad=[(i+1,x) for i,x in enumerate(m) if x[2]!=str(i+1)]
        R[f'{d}{c}']=m
        print(d,c,len(m),'mismatch:',bad[:12])
json.dump(R,open('seq.json','w'))
