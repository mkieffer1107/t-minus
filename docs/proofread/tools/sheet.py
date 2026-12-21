# contact sheet: sheet.py out.svg cols cellw a.png b.png …
import sys,base64,struct
out,cols,cw=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]); files=sys.argv[4:]
x=y=0; row=0; parts=[]; H=0
for i,f in enumerate(files):
    b=open(f,'rb').read(); w,h=struct.unpack('>II',b[16:24]); ch=cw*h/w
    if i%cols==0 and i: y+=row+8; row=0
    x=(i%cols)*(cw+8); row=max(row,ch); H=y+row
    parts.append(f'<image x="{x}" y="{y}" width="{cw}" height="{ch:.1f}" href="data:image/png;base64,{base64.b64encode(b).decode()}"/>')
W=cols*(cw+8)
open(out,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H:.0f}">'+''.join(parts)+'</svg>')
