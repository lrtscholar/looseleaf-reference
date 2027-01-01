# Makes the pictures in screens/pencil (needs pillow).
from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
R=Path(__file__).resolve().parents[2]; f=ImageFont.load_default(13); rows=[l.split('\t') for l in (R/'pencil/pictures.tsv').read_text().strip().split('\n')[1:]]
# one board per theme, from the first purpose word
THEMES={'animals':'animal bird sea insect','food':'food drink kitchen','nature':'plant garden nature weather','life':'home clothes body health toy holiday sport game music','work':'office school science tech tool money symbol','places-stories':'travel vehicle building story'}
where={k:t for t,ks in THEMES.items() for k in ks.split()}; groups={t:[] for t in THEMES}
for n,tags,*_ in rows: k=tags.split(',')[0].strip(); groups[where[k]].append((THEMES[where[k]].split().index(k),n))
for t,L in groups.items():
    L=[n for _,n in sorted(L)]; C=16; W,H=100,104; S=Image.new('RGB',(C*W,-(-len(L)//C)*H),'#f8f5ee'); D=ImageDraw.Draw(S)
    for i,n in enumerate(L):
        im=Image.open(R/f'pencil/pictures/{n}.webp').convert('RGBA'); im.thumbnail((84,80)); x,y=i%C*W,i//C*H
        S.paste(im,(x+(W-im.width)//2,y+2+(80-im.height)//2),im); D.text((x+W/2,y+85),n if len(n)<16 else n[:15]+'…',fill='#4b4742',font=f,anchor='ma')
    S.save(R/f'screens/pencil/pictures-{t}.jpg',quality=80); print(t,len(L))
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
kind=lambda g:'x' if 'exercise, workout' in g else 't' if g.startswith('topic') else 'a'
board([n for n,g in a if kind(g)=='a'],'app-icons',7,64,('.line','','.felt'))
board([n for n,g in a if kind(g)=='t'],'topics',6,80,('.line','','.felt'))
board([n for n,g in a if kind(g)=='x'],'exercises',4,112,('.felt-move','.felt','.line',''))
pick='snail hourglass umbrella backpack teapot strawberry sneaker lighthouse robot watering-can guitar octopus'.split(); pick=[n for n in pick if (R/f'pencil/pictures/{n}.webp').exists()]
S=Image.new('RGB',(4*330,-(-len(pick)//4)*130),'#f8f5ee'); D=ImageDraw.Draw(S)
for i,n in enumerate(pick):
    for j,s in enumerate(('.line','','.felt')):
        im=Image.open(R/f'pencil/pictures/{n}{s}.webp').convert('RGBA'); im.thumbnail((98,104)); S.paste(im,(i%4*330+12+j*104+(98-im.width)//2,i//4*130+4+(104-im.height)//2),im)
    D.text((i%4*330+165,i//4*130+112),n,fill='#4b4742',font=f,anchor='ma')
S.save(R/'screens/pencil/three-ways.jpg',quality=86)
