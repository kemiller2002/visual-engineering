import math
studs=[]
def inside(x,y):
    if y<=420 and ((x-150)/118)**2+((y-215)/205)**2<1: return True
    if ((x-150)/82)**2+((y-545)/86)**2<1: return True
    return False
row=0; y=28
while y<640:
    off=0 if row%2==0 else 17
    x=10+off
    while x<300:
        if inside(x,y) and not (425<y<455):
            studs.append((x,y))
        x+=34
    y+=29.5; row+=1
circ="".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="9"/>' for x,y in studs)
hl="".join(f'<circle cx="{x-2.5:.1f}" cy="{y-2.5:.1f}" r="3.2"/>' for x,y in studs)
sole=f'<svg class="sole" aria-hidden="true" focusable="false" viewBox="0 0 300 640"><g class="sole-a">{circ}</g><g class="sole-b">{hl}</g></svg>'
bars="".join(f'<i style="width:{w}px"></i>' for w in [3,1,2,1,4,1,1,3,2,1,1,4,2,1,3,1,2,2,1,4,1,3,1,1,2,4,1,2,1,3])
html=open('template.html').read().replace('%%SOLE%%',sole).replace('%%BARS%%',bars)
open('../output/index.html','w').write(html)
