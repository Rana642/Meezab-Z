import json,io,sys,urllib.request
from PIL import Image, ImageFilter, ImageDraw
slug=sys.argv[1]; FLAT=int(sys.argv[5]) if len(sys.argv)>5 else 236; EDGE=int(sys.argv[4]) if len(sys.argv)>4 else 4; T1=int(sys.argv[2]) if len(sys.argv)>2 else 28; T2=int(sys.argv[3]) if len(sys.argv)>3 else 215
d=json.load(open('src/data/products.kb.json',encoding='utf-8')); items=d if isinstance(d,list) else d.get('products',d)
p=[x for x in items if x['slug']==slug][0]
M=(255,0,255)
def fill(im,seeds,t):
    m=im.copy()
    for pt in seeds:
        if m.getpixel(pt)!=M and sum(m.getpixel(pt))>600: ImageDraw.floodfill(m,pt,M,thresh=t)
    return m
im=Image.open(io.BytesIO(urllib.request.urlopen(p['photo_url']).read())).convert('RGB'); w,h=im.size
g0=im.convert('L').filter(ImageFilter.GaussianBlur(1.2))
ed=g0.filter(ImageFilter.FIND_EDGES).point(lambda v:255 if v>EDGE else 0).filter(ImageFilter.MaxFilter(3))
blk=Image.new('RGB',im.size,(0,0,0)); t0=Image.composite(blk,im,ed)
a=fill(t0,[(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1),(0,h//2),(w-1,h//2)],T1)
HOLES={'recal-fos':[(760,180),(700,170),(820,190)],'mentofresh':[(500,190),(450,170),(560,200)],'fegatosim':[(540,170)]}
for pt in HOLES.get(slug,[]):
    if a.getpixel(pt)!=M and min(im.getpixel(pt))>=235: ImageDraw.floodfill(a,pt,M,thresh=(5 if slug=='fegatosim' else 14))
pa=a.load(); al=Image.new('L',(w,h),255); ap=al.load()
for y in range(h):
    for x in range(w):
        if pa[x,y]==M: ap[x,y]=0
g=im.convert('L').load()
lows=[None]*w
for x in range(w):
    for y in range(h-1,int(h*0.72),-1):
        if ap[x,y]!=0 and g[x,y]<T2: lows[x]=y; break
for x in range(w):
    if lows[x] is None and any(ap[x,y]!=0 for y in range(int(h*0.72),h)):
        for dx in range(1,80):
            for xx in (x-dx,x+dx):
                if 0<=xx<w and lows[xx] is not None and lows[x] is None: lows[x]=lows[xx]
for x in range(w):
    if lows[x] is not None:
        for y in range(lows[x]+3,h): ap[x,y]=0
L=[];R=[]
for y in range(int(h*0.45),int(h*0.75),4):
    xs=[x for x in range(w) if ap[x,y]!=0]
    if xs: L.append(xs[0]); R.append(xs[-1])
L.sort(); R.sort(); xl=L[len(L)//2]; xr=R[len(R)//2]
for y in range(int(h*0.75),h):
    for x in range(w):
        if x<xl-1 or x>xr+1: ap[x,y]=0
for x in range(w):
    y=h-1
    while y>int(h*0.8) and (ap[x,y]==0 or g[x,y]>=FLAT):
        ap[x,y]=0; y-=1
# remove tiny specks: keep only largest opaque blob via downscaled check skipped
al=al.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(0.7))
out=im.convert('RGBA'); out.putalpha(al)
out=out.crop(al.point(lambda v:255 if v>20 else 0).getbbox()); out.thumbnail((400,500))
out.save(f"public/assets/img/packs/{slug}.png",optimize=True)
W,H=out.size
S="C:/Users/shoai/AppData/Local/Temp/claude/26f1586707913a82/29281c48-3aa4-4606-aa75-17d07ded9a73/scratchpad/"
bg=Image.new('RGBA',(W*2+30,H+20),(205,220,226,255))
bg2=Image.new('RGBA',(W,H),(50,110,120,255))
bg.alpha_composite(out,(10,10)); bg2.alpha_composite(out); bg.alpha_composite(bg2,(W+20,10))
bg.save(S+'one.png'); print(slug,out.size)
