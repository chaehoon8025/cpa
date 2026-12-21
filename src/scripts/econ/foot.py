import sys, glob, json, re, subprocess
from PIL import Image
d=sys.argv[1]; out={}
for f in sorted(glob.glob(d+'/p-*.png')):
    p=int(re.search(r'p-(\d+)',f).group(1))
    im=Image.open(f).convert('L'); W,H=im.size
    im.crop((0,H-140,W,H-30)).save(f'/tmp/ec/ft_{d}.png')
    t=subprocess.run(['tesseract',f'/tmp/ec/ft_{d}.png','-','-l','eng+kor','--psm','6'],capture_output=True,text=True).stdout
    m=re.search(r'CHAPTER\s*(\d+)',t); n=re.findall(r'\b(\d{1,3})\b',t)
    out[p]=[int(m.group(1)) if m else None, n]
json.dump(out,open(f'foot_{d}.json','w')); print(d,len(out))
