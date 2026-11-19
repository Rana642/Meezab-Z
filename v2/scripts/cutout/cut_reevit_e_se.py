import json,io,urllib.request,sys
from PIL import Image, ImageFilter, ImageDraw
T=int(sys.argv[1])
d=json.load(open('src/data/products.kb.json',encoding='utf-8')); items=d if isinstance(d,list) else d['products']
p=[x for x in items if x['slug']=='reevit-e-se-150'][0]
im=Image.open(io.BytesIO(urllib.request.urlopen(p['photo_url']).read())).convert('RGB'); w,h=im.size
M=(255,0,255); m=im.copy()
seeds=[(3,3),(w-4,3),(3,h-4),(w-4,h-4),(w-4,h//2),(3,h//2),(w//2,3),(w//2,h-4),(int(w*.74),int(h*.17)),(int(w*.02),int(h*.55)),(int(w*.2),int(h*.4)),(int(w*.45),int(h*.9)),(int(w*.97),int(h*.95)),(int(w*.15),int(h*.99))]
g=[(x,y) for x in range(2,w,max(1,w//40)) for y in range(2,h,max(1,h//40))]
for pt in seeds+g:
    r,gg,b=im.getpixel(pt)
    if m.getpixel(pt)!=M and b-r>70 and b>150: ImageDraw.floodfill(m,pt,M,thresh=T)
for pt in [(x,y) for x in range(int(w*.5),w,6) for y in range(0,int(h*.45),6)]:
    if m.getpixel(pt)!=M and min(im.getpixel(pt))>=252: ImageDraw.floodfill(m,pt,M,thresh=9)
for pt in [(x,y) for x in range(0,int(w*.36),4) for y in range(int(h*.3),int(h*.7),4)]:
    if m.getpixel(pt)!=M and min(im.getpixel(pt))>=250: ImageDraw.floodfill(m,pt,M,thresh=9)
al=Image.new('L',(w,h),255); ap=al.load(); pm=m.load()
for y in range(h):
    for x in range(w):
        r,g2,b2=im.getpixel((x,y))
        if pm[x,y]==M or (b2-r>70 and b2>150 and y<h*0.3 and x>w*0.55): ap[x,y]=0
# fill small interior holes (label areas wrongly keyed), keep big ones such as the handle opening
sm=al.load(); seen=bytearray(w*h)
from collections import deque
def comp(x0,y0):
    q=deque([(x0,y0)]); seen[y0*w+x0]=1; pts=[]; edge=False
    while q:
        x,y=q.popleft(); pts.append((x,y))
        if x==0 or y==0 or x==w-1 or y==h-1: edge=True
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            nx,ny=x+dx,y+dy
            if 0<=nx<w and 0<=ny<h and not seen[ny*w+nx] and sm[nx,ny]==0:
                seen[ny*w+nx]=1; q.append((nx,ny))
    return pts,edge
for y in range(0,h,1):
    for x in range(0,w,1):
        if sm[x,y]==0 and not seen[y*w+x]:
            pts,edge=comp(x,y)
            if not edge and len(pts)<8000:
                for (px_,py_) in pts: sm[px_,py_]=255
al=al.filter(ImageFilter.MinFilter(13)).filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
out=im.convert('RGBA'); out.putalpha(al); out=out.crop(al.point(lambda v:255 if v>20 else 0).getbbox()); out.thumbnail((500,500))
out.save('public/assets/img/packs/reevit-e-se-150.png',optimize=True)
bg=Image.new('RGBA',out.size,(60,120,130,255)); bg.alpha_composite(out); bg.save(sys.argv[2]); print(out.size)
