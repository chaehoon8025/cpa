import json, sys, subprocess, re
from PIL import Image
S=json.load(open('segs.json'))
k=sys.argv[1]; d=k[:2]
for n,segs in S[k]['items']:
    txt=''
    for p,a,b in segs:
        Image.open(f'{d}/p-{p:03d}.png').crop((60,a,1380,b)).save('/tmp/ec/oc.png')
        txt+=subprocess.run(['tesseract','/tmp/ec/oc.png','-','-l','kor+eng','--psm','4'],capture_output=True,text=True).stdout
    txt=re.sub(r'\n\s*\n+','\n',txt).strip()
    print(f'###### {k} {n}\n{txt}\n')
