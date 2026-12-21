import json
R=json.load(open('seq_all.json'))
def val(h):
    for t in (h[4],h[3]):
        t=t.lstrip('0') if len(t)>1 else t
        if t.isdigit(): return int(t)
    return None
def cands(h):
    out=set()
    for t in (h[4],h[3]):
        if not t.isdigit(): continue
        out.add(int(t))
        if len(t)==2 and t[0] in '09': out.add(50+int(t[1]))
        if len(t)==2 and t[1]=='9': out.add(int(t[0]+'5'))
        if t in ('9','0','2','3'): out.add(5)
        if len(t)==1: out.add(int(t)+10*0)
    return out
def score(v,n,h=None):
    c=cands(h)
    if not c: return 0
    return 1 if n in c else -1.2
OUT={}
for k,L in R.items():
    N=len(L); M=N+1; NEG=-1e9
    dp=[[NEG]*(M+1) for _ in range(N+1)]; bk=[[None]*(M+1) for _ in range(N+1)]
    dp[0][0]=0
    for i in range(N):
        v=val(L[i])
        for n in range(M):
            if dp[i][n]==NEG: continue
            if dp[i][n]-0.01>dp[i+1][n]: dp[i+1][n]=dp[i][n]-0.01; bk[i+1][n]=(n,0)   # drop (tiny cost)
            s=dp[i][n]+score(v,n+1,L[i])
            if s>dp[i+1][n+1]: dp[i+1][n+1]=s; bk[i+1][n+1]=(n,1)
    best=max(range(M+1),key=lambda n:(dp[N][n],n))
    seq=[]; n=best; i=N
    while i>0:
        pn,acc=bk[i][n]
        if acc: seq.append(L[i-1])
        n=pn; i-=1
    seq.reverse(); OUT[k]=seq
    bad=[(j+1,h[4] or h[3]) for j,h in enumerate(seq) if cands(h) and (j+1) not in cands(h)]
    blanks=[j+1 for j,h in enumerate(seq) if not cands(h)]
    print(k,len(seq),'bad',bad[:6],'blank',blanks)
json.dump(OUT,open('seq_al.json','w'))
