import sys, os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
R='/home/claude/betaguard-onizleme'; OUT=sys.argv[1]; PATS=sys.argv[2:] or None
a=np.asarray(Image.open('/home/claude/rf200800_src.png').convert('RGB')).astype(np.float32)
a=cv2.resize(a,None,fx=1.6,fy=1.6,interpolation=cv2.INTER_CUBIC).clip(0,255); K=1.6
H,W=a.shape[:2]; L=a.mean(2)
fg=ndi.binary_closing(L<226,iterations=3); sil=ndi.binary_fill_holes(fg)
lab,n=ndi.label(sil); sil=lab==(1+np.argmax(ndi.sum(sil,lab,range(1,n+1))))
sil=cv2.GaussianBlur((sil*255).astype(np.uint8),(0,0),1.6)>127
yy,xx=np.mgrid[0:H,0:W]; X=xx/K; Y=yy/K
def zone(x0,x1,y0=0,y1=999): return sil&(X>=x0)&(X<x1)&(Y>=y0)&(Y<y1)
Z=zone(114,322)|zone(328,349)|zone(610,710)|zone(752,815)|zone(817.5,892.5,116,438)|zone(895,1009)
Z&=~((X-658)**2+(Y-277)**2<27**2)
Z&=~(((X-837)/18)**2+((Y-144)/11)**2<1)
Z&=~((X>634)&(X<690)&(Y>433))
ring=zone(570,608)|zone(711,750)
def soft(m,s=.9): return cv2.GaussianBlur((m*255).astype(np.uint8),(0,0),s).astype(np.float32)[...,None]/255
Zi=ndi.binary_erosion(Z,iterations=1)|(Z&ndi.binary_erosion(sil,iterations=2)&False); Zf=soft(Zi); Rf=soft(ring&ndi.binary_erosion(sil,iterations=1))
# yazilar: beyaz + ince koyu kontur
tb=((X>770)&(X<800)&(Y>232)&(Y<320))|((X>834)&(X<864)&(Y>236)&(Y<318))
tx=np.where(tb,np.clip((205-L)/70,0,1),0).astype(np.float32)
clean=L.copy(); wide=ndi.binary_dilation(tx>.05,iterations=4)
clean=cv2.inpaint(L.astype(np.uint8),(wide*255).astype(np.uint8),5,cv2.INPAINT_TELEA).astype(np.float32)
base=cv2.GaussianBlur(clean,(0,0),2)
# silindir golgesi: ust %28 parlak
t=np.zeros((H,W),np.float32)
for x in range(W):
    ys=np.where(sil[:,x])[0]
    if len(ys)>10: t[ys,x]=(ys-ys.min())/(ys.max()-ys.min())
cyl=.80+.36*np.exp(-((t-.28)**2)/.035)-.26*np.clip((t-.68)/.32,0,1)**1.4-.16*np.clip((.06-t)/.06,0,1)
shade=(cyl*np.clip(base/232,.55,1.06))[...,None]
hexr=(clean/235.)[...,None]
xx2=np.cos(2*np.pi*xx/9.)
TX=R+'/img/aksiyon-kamera-dji-action-2'
def tex(n):
    t=cv2.imread(f'{TX}/{n}.webp')[522:902,306:694,::-1]; k=1.40
    t=cv2.resize(t,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC); t=cv2.addWeighted(t,1.35,cv2.GaussianBlur(t,(0,0),1.2),-.35,0).astype(np.float32)
    big=np.vstack([t,t[::-1]]); o=np.zeros((H,W,3),np.float32); y0=int(108*K); iy=(np.arange(H)-y0)%big.shape[0]
    for xa,xb,off in ((110,360,60),(600,730,20),(740,1015,90)):
        A,B=int(xa*K),int(xb*K); m=np.concatenate([np.arange(t.shape[1]),np.arange(t.shape[1])[::-1]]); ix=m[(np.arange(B-A)+off)%len(m)]
        o[:,A:B]=big[np.ix_(iy,ix)]
    return o
dark=np.clip((clean-150)/85,0,1.1)[...,None]*34+22; dark=dark*(cyl[...,None]*1.05)
x=np.where(sil.any(0))[0]; y=np.where(sil.any(1))[0]; x0,x1,y0,y1=x[0],x[-1]+1,y[0],y[-1]+1
al=cv2.GaussianBlur((ndi.binary_erosion(sil,iterations=1)*255).astype(np.uint8),(0,0),.9)[y0:y1,x0:x1]
TW=880; TH=round((y1-y0)*TW/(x1-x0)); al=cv2.resize(al,(TW,TH),interpolation=cv2.INTER_AREA)
def place(r,rgba=False):
    c=cv2.resize(r.clip(0,255).astype(np.uint8)[y0:y1,x0:x1],(TW,TH),interpolation=cv2.INTER_AREA); px,py=(1000-TW)//2,(1000-TH)//2
    if rgba:
        o=np.zeros((1000,1000,4),np.uint8); o[py:py+TH,px:px+TW,:3]=c; o[py:py+TH,px:px+TW,3]=al; return Image.fromarray(o)
    o=np.full((1000,1000,3),255,np.uint8); A=al[...,None]/255.; o[py:py+TH,px:px+TW]=(c*A+255*(1-A)).round(); return Image.fromarray(o)
os.makedirs(OUT+'/t',exist_ok=True)
pats=PATS or sorted(f[:-5] for f in os.listdir(f'{R}/img/site/desen'))
kont=np.clip(cv2.GaussianBlur(tx,(0,0),2.4)*1.7,0,.8)[...,None]; txx=tx[...,None]
for n in pats:
    r=a*(1-Rf)+dark*Rf
    r=r*(1-Zf)+tex(n)*shade*Zf
    T=tex(n)[Z].mean()
    if T>135 and not n.startswith('tactical'): r=r*(1-txx)+38*txx
    else: r=r*(1-kont*Zf)+15*kont*Zf; r=r*(1-txx)+248*txx
    m=place(r); m.save(f'{OUT}/{n}.webp',quality=88,method=5); m.resize((400,400),Image.LANCZOS).save(f'{OUT}/t/{n}.webp',quality=82,method=5)
b=place(a,True); b.save(f'{OUT}/bare.webp',quality=88,method=5)
print('ok',len(pats))
