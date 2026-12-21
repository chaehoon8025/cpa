import sys, glob, json, subprocess, numpy as np
from PIL import Image
from scipy import ndimage
d=sys.argv[1]; out=[]
for f in sorted(glob.glob(d+'/p-*.png')):
    a=np.asarray(Image.open(f).convert('RGB')).astype(int); H,W,_=a.shape
    r,g,b=a[...,0],a[...,1],a[...,2]
    blue=(b>150)&(b-r>60)&(r<160)
    m=np.zeros_like(blue); m[100:H-160, 90:260]=blue[100:H-160, 90:260]
    lab,n=ndimage.label(ndimage.binary_dilation(m, iterations=4))
    for sl in ndimage.find_objects(lab):
        h=sl[0].stop-sl[0].start; w=sl[1].stop-sl[1].start
        if not (28<=h<=42 and 12<=w<=70): continue
        y0,y1=sl[0].start,sl[0].stop
        right=(a[y0:y1, sl[1].stop+10:sl[1].stop+400].sum(2)<350).sum()
        if right<80: continue
        im=Image.open(f).convert('L').crop((sl[1].start-6,y0-6,sl[1].stop+6,y1+6)); im=im.resize((im.width*3,im.height*3)); im.save('/tmp/ec/n_%s.png'%d)
        t=subprocess.run(['tesseract','/tmp/ec/n_%s.png'%d,'-','--psm','7','-c','tessedit_char_whitelist=0123456789'],capture_output=True,text=True).stdout.strip()
        out.append([int(f.split('-')[-1][:3]), int(y0), t])
json.dump(out,open(d+'.json','w')); print(len(out))
