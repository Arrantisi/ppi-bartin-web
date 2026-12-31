"""Tekstur aspal sampul pemilihan dan topeng cat jalan yang aus.
Derau acak, jadi hasilnya sedikit berbeda tiap dijalankan.
python3 scripts/aspal-pemilihan.py"""
from PIL import Image, ImageFilter, ImageMath
B=ImageFilter.GaussianBlur
def n(w,h,k,s=60):  # derau berbutir k piksel, tengah 128
    return Image.effect_noise((max(2,w//k),max(2,h//k)),s).resize((w,h),3)
def f(e,**k):
    return ImageMath.lambda_eval(e,**k).convert("L")
W,H=1200,1800
c=lambda a,v,lo,hi:a["min"](a["max"](v,lo),hi)
g=f(lambda a:c(a, (a["float"](a["g"])-128)*.62+44
  +c(a,(a["float"](a["s"])-160)*.9,0,66)
  -c(a,(a["float"](a["p"])-178)*1.1,0,26)
  +(a["float"](a["b"])-128)*.16+(a["float"](a["m"])-128)*.09,4,150),
  g=n(W,H,1,58).filter(B(.9)),s=n(W,H,5),p=n(W,H,7),b=n(W,H,240),m=n(W,H,36))
g.convert("RGB").save("public/pemilihan/aspal.webp",quality=60,method=6)
w=900
al=f(lambda a:c(a,((a["float"](a["x"])-128)*.8+172+(a["float"](a["y"])-128)*.7+(a["float"](a["z"])-128)*.5-48)*3.4,0,255),x=n(w,w,4),y=n(w,w,12),z=n(w,w,90)).filter(B(.6))
i=Image.new("RGBA",(w,w),(0,0,0,0));i.putalpha(al)
i.save("public/pemilihan/cat-aus.webp",quality=40,alpha_quality=60,method=6)
