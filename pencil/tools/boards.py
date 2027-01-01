# Makes the pictures in screens/pencil (needs pillow).
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
R=Path(__file__).resolve().parents[2]; f=ImageFont.load_default(13); ns=sorted(p.stem for p in (R/'pencil/pictures').glob('*.webp'))
for g in range(5):
    L=ns[g*200:g*200+200]; C=20; W,H=92,98; S=Image.new('RGB',(C*W,10*H),'#f8f5ee'); D=ImageDraw.Draw(S)
    for i,n in enumerate(L):
        im=Image.open(R/f'pencil/pictures/{n}.webp').convert('RGBA'); im.thumbnail((78,76)); x,y=i%C*W,i//C*H
        S.paste(im,(x+(W-im.width)//2,y+2+(76-im.height)//2),im); t=n if len(n)<15 else n[:14]+'…'; D.text((x+W/2,y+80),t,fill='#4b4742',font=f,anchor='ma')
    S.save(R/f'screens/pencil/pictures-{g+1}.jpg',quality=80); print(g+1,L[0],L[-1])
def board(names,out,C,sz,suf=('',)):
    W,H=sz*len(suf)+14,sz+24; S=Image.new('RGB',(C*W,-(-len(names)//C)*H),'#f8f5ee'); D=ImageDraw.Draw(S)
    for i,n in enumerate(names):
        for j,s in enumerate(suf):
            p=R/f'pencil/drawn/{n}{s}.webp'
            if p.exists(): im=Image.open(p).convert('RGBA').resize((sz,sz)); S.paste(im,(i%C*W+7+j*sz,i//C*H+2),im)
        D.text((i%C*W+W/2,i//C*H+sz+5),n,fill='#4b4742',font=f,anchor='ma')
    S.save(R/f'screens/pencil/{out}.jpg',quality=84)
import re
t=(R/'pencil/components/drawn.ts').read_text(); a=re.findall(r'^  "([^"]+)": \{.*?t: "([^"]*)"',t,re.M)
board([n for n,g in a if 'exercise, workout' not in g],'app-icons',8,64,('.line','','.felt'))
board([n for n,g in a if 'exercise, workout' in g],'exercises',5,100,('','.move','.felt'))
