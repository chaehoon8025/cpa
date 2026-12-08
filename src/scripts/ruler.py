import sys
from PIL import Image, ImageDraw, ImageFont
font=ImageFont.load_default(size=28)
outs=[]
out=sys.argv[1]
for src in sys.argv[2:]:
    im=Image.open(src).convert('RGB')
    W,H=im.size
    d=ImageDraw.Draw(im)
    for y in range(0,H,50):
        big=y%100==0
        d.line([(0,y),(W if big else 60,y)],fill=(255,0,0) if big else (255,120,120),width=2 if big else 1)
        if big: d.text((4,y+2),str(y),fill=(220,0,0),font=font)
    outs.append(im)
W=sum(i.size[0] for i in outs);H=max(i.size[1] for i in outs)
sheet=Image.new('RGB',(W,H),'white');x=0
for i in outs: sheet.paste(i,(x,0)); x+=i.size[0]
s=1500/H
sheet.resize((int(W*s),1500)).save(out)
