"""Draw assets/logo.svg: Taiwan, from rounded coastline points, with an H cut out along its axis.

Run from the repository root: python3 src/logo.py
"""
import math
pts=[(121.54,25.30),(121.62,25.22),(121.74,25.14),(121.86,25.10),(122.00,25.01),(121.86,24.82),(121.83,24.62),(121.86,24.56),(121.75,24.35),(121.62,24.00),(121.55,23.70),(121.45,23.35),(121.35,23.08),(121.15,22.75),(120.98,22.52),(120.90,22.32),(120.87,21.97),(120.71,21.97),(120.63,22.22),(120.59,22.36),(120.42,22.50),(120.27,22.62),(120.18,22.85),(120.10,23.00),(120.12,23.30),(120.15,23.55),(120.25,23.85),(120.36,24.10),(120.53,24.30),(120.70,24.55),(120.92,24.82),(121.02,24.98),(121.15,25.08),(121.30,25.15),(121.42,25.22)]
k=58;c=math.cos(math.radians(23.6))
xy=[((lo-120)*k*c,(25.40-la)*k) for lo,la in pts]
minx=min(p[0] for p in xy);miny=min(p[1] for p in xy);pad=6
xy=[(x-minx+pad,y-miny+pad) for x,y in xy]
W=max(p[0] for p in xy)+pad;H=max(p[1] for p in xy)+pad
n=len(xy);d=f"M{xy[0][0]:.1f} {xy[0][1]:.1f}"
for i in range(n):
    p0,p1,p2,p3=xy[i-1],xy[i],xy[(i+1)%n],xy[(i+2)%n];t=.5/3
    c1=(p1[0]+(p2[0]-p0[0])*t,p1[1]+(p2[1]-p0[1])*t);c2=(p2[0]-(p3[0]-p1[0])*t,p2[1]-(p3[1]-p1[1])*t)
    d+=f"C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
d+="Z"
cx,cy,hw,hh,st,bar=49,98,16,36,9,9  # H centre, half width, half height, stem, crossbar
ang=math.degrees(math.atan2(xy[0][0]-xy[16][0],xy[16][1]-xy[0][1]))
h=[(-hw,-hh),(-hw+st,-hh),(-hw+st,-bar/2),(hw-st,-bar/2),(hw-st,-hh),(hw,-hh),(hw,hh),(hw-st,hh),(hw-st,bar/2),(-hw+st,bar/2),(-hw+st,hh),(-hw,hh)]
a=math.radians(ang)
hp=[(cx+x*math.cos(a)-y*math.sin(a),cy+x*math.sin(a)+y*math.cos(a)) for x,y in h]
d+="M"+"L".join(f"{x:.1f} {y:.1f}" for x,y in hp)+"Z"
open('assets/logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W:.0f} {H:.0f}" width="{W:.0f}" height="{H:.0f}"><title>Henry Tsai</title><path fill="#ec7a3c" fill-rule="evenodd" d="{d}"/></svg>\n')
