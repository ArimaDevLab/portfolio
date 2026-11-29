"""トップのファーストビューの「浮島の街」を作る。
実行: python3 scripts/town.py  → components/town-svg.ts を書き出す
座標は等角投影（x: 右下、y: 左下、z: 上）。描く順番は奥（x+y が小さい）から。
"""
import math, os
ROBOT_INNER = open(os.path.join(os.path.dirname(__file__), "robot-inner.svg"), encoding="utf8").read()
import math
C=math.cos(math.pi/6); S=0.5; K=38; OX=1060; OY=300
def P(x,y,z=0): return (OX+(x-y)*C*K, OY+(x+y)*S*K - z*K)
def pts(ps): return ' '.join('%.1f,%.1f'%p for p in ps)
def poly(ps,fill,extra=''): return '<polygon points="%s" fill="%s" %s/>'%(pts(ps),fill,extra)
items=[]
# 最初の表示で上から降ってくる演出：DROP に遅れ（秒）を入れている間に描いたものは、まとめて降ってくる
DROP=None; DROP_CLS='tw-drop'
def add(k,s):
    if DROP is not None:
        s='<g class="%s" style="animation-delay:%.2fs">%s</g>'%(DROP_CLS,DROP,s)
    items.append((k,s))
# 色（上面・左前面(+y)・右前面(+x)）
def shade(top,left,right): return dict(top=top,sy=left,sx=right)
def box(x,y,w,d,h,z0=0,c=None,key=None,extra=''):
    c=c or shade('#ffffff','#e3edf7','#c7d9ec')
    s=poly([P(x+w,y,z0),P(x+w,y+d,z0),P(x+w,y+d,z0+h),P(x+w,y,z0+h)],c['sx'])
    s+=poly([P(x,y+d,z0),P(x+w,y+d,z0),P(x+w,y+d,z0+h),P(x,y+d,z0+h)],c['sy'])
    s+=poly([P(x,y,z0+h),P(x+w,y,z0+h),P(x+w,y+d,z0+h),P(x,y+d,z0+h)],c['top'])
    s+=extra
    add(key if key is not None else x+y+w+d, s); return s
def stripes_y(x,y,w,d,z0,h,rows,col,gap=0.35):   # +y面の横長の窓（帯）
    s=''
    for r in range(rows):
        z=z0+0.3+r*(h-0.5)/rows
        s+=poly([P(x+0.18,y+d,z),P(x+w-0.18,y+d,z),P(x+w-0.18,y+d,z+gap),P(x+0.18,y+d,z+gap)],col)
    return s
def stripes_x(x,y,w,d,z0,h,rows,col,gap=0.35):
    s=''
    for r in range(rows):
        z=z0+0.3+r*(h-0.5)/rows
        s+=poly([P(x+w,y+0.18,z),P(x+w,y+d-0.18,z),P(x+w,y+d-0.18,z+gap),P(x+w,y+0.18,z+gap)],col)
    return s
LIT=[(1,0),(3,2),(4,1),(6,0),(2,1),(5,2)]  # 灯る窓（行, 列）
def lit(r,q,side):
    if (r,q) in LIT:
        i=LIT.index((r,q))+(0 if side=='y' else 3)
        return 'class="tw-win" style="animation-delay:-%.1fs"'%(i*1.7)
    return ''
def grid_y(x,y,w,d,z0,h,rows,cols,col,glow=False):
    s=''
    for r in range(rows):
        for q in range(cols):
            z=z0+0.35+r*(h-0.6)/rows; xx=x+0.22+q*(w-0.3)/cols
            ww=(w-0.3)/cols*0.6
            s+=poly([P(xx,y+d,z),P(xx+ww,y+d,z),P(xx+ww,y+d,z+0.42),P(xx,y+d,z+0.42)],col,lit(r,q,'y') if glow else '')
    return s
def grid_x(x,y,w,d,z0,h,rows,cols,col,glow=False):
    s=''
    for r in range(rows):
        for q in range(cols):
            z=z0+0.35+r*(h-0.6)/rows; yy=y+0.22+q*(d-0.3)/cols
            ww=(d-0.3)/cols*0.6
            s+=poly([P(x+w,yy,z),P(x+w,yy+ww,z),P(x+w,yy+ww,z+0.42),P(x+w,yy,z+0.42)],col,lit(rows-1-r,q,'x') if glow else '')
    return s
RX=1.2247; RY=0.7071
def cyl(cx,cy,r,h,z0=0,cols=('#2f86d6','#1f6fb8','#14548f'),top='#9cc4e8',bands=None,key=None,cap=None):
    x0,y0=P(cx,cy,z0); x1,y1=P(cx,cy,z0+h); rx=RX*K*r; ry=RY*K*r
    gid='tw-g%d'%len(items)
    s='<defs><linearGradient id="%s" x1="0" x2="1"><stop offset="0" stop-color="%s"/><stop offset=".55" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient></defs>'%(gid,*cols)
    s+='<path d="M%.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f Z" fill="url(#%s)"/>'%(x1-rx,y1,x0-rx,y0,rx,ry,x0+rx,y0,x1+rx,y1,rx,ry,x1-rx,y1,gid)
    if bands:
        for (bz,bh,bc) in bands:
            a0=y0-bz*K; a1=a0-bh*K
            s+='<path d="M%.1f %.1f A%.1f %.1f 0 0 0 %.1f %.1f L%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f Z" fill="%s"/>'%(x0-rx,a0,rx,ry,x0+rx,a0,x0+rx,a1,rx,ry,x0-rx,a1,bc)
    s+='<ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="%s"/>'%(x1,y1,rx,ry,top)
    if cap: s+=cap(x1,y1,rx,ry)
    add(key if key is not None else cx+cy, s)
def tree(x,y,big=False):
    bx,by=P(x,y,0); h=1.25 if big else 0.95
    tx,ty=P(x,y,h)
    s='<ellipse cx="%.1f" cy="%.1f" rx="13" ry="6" fill="#000" opacity=".08"/>'%(bx,by)
    s+='<rect x="%.1f" y="%.1f" width="5" height="%.1f" rx="2" fill="#c0703b"/>'%(bx-2.5,ty+8,by-ty-8)
    r=15 if big else 12
    s+='<path d="M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f Z" fill="#6cc36f"/>'%(tx,ty-2*r,tx-r*1.3,ty-r*0.6,tx-r,ty+r*0.9,tx,ty+r*0.9,tx+r,ty+r*0.9,tx+r*1.3,ty-r*0.6,tx,ty-2*r)
    s+='<path d="M%.1f %.1f C%.1f %.1f %.1f %.1f %.1f %.1f L%.1f %.1f Z" fill="#4fae5b"/>'%(tx,ty-2*r,tx+r*1.3,ty-r*0.6,tx+r,ty+r*0.9,tx,ty+r*0.9,tx,ty-2*r)
    add(x+y+0.2,s)
def car(x,y,col,dark,along='x'):
    w,d=(1.0,0.55) if along=='x' else (0.55,1.0)
    s=''
    s+=box(x,y,w,d,0.3,0.12,shade(col,col,dark),key=-999)
    if along=='x': s+=box(x+0.22,y+0.06,0.5,0.43,0.22,0.42,shade('#ffffff','#bfe6ff','#8fcdf5'),key=-999)
    else: s+=box(x+0.06,y+0.22,0.43,0.5,0.22,0.42,shade('#ffffff','#bfe6ff','#8fcdf5'),key=-999)
    items[:]=[t for t in items if t[0]!=-999]
    add(x+y+w+d+0.5,s)
def cloud(cx,cy,sc,op=1):
    return '<g class="tw-cloud"><g transform="translate(%d %d) scale(%.2f)" opacity="%.2f"><path d="M0 40 C-6 22 10 10 26 16 C32 -4 66 -6 74 14 C92 8 108 22 102 40 Z" fill="#ffffff"/></g></g>'%(cx,cy,sc,op)
# ---------- 浮島 ----------
ISL=[(-1,1),(1,1),(1,-1),(11,-1),(11,1),(13,1),(13,11),(11,11),(11,13),(1,13),(1,11),(-1,11)]
TH=1.6
def island():
    s='<defs><linearGradient id="tw-cliffA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b8fdc"/><stop offset="1" stop-color="#1c5fae"/></linearGradient><linearGradient id="tw-cliffB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7cc8"/><stop offset="1" stop-color="#144d8f"/></linearGradient></defs>'
    n=len(ISL)
    for i in range(n):
        (ax,ay),(bx,by)=ISL[i],ISL[(i+1)%n]
        # 外向きの法線が +x か +y の辺だけ見える（時計回り）
        if ax==bx and by>ay: s+=poly([P(ax,ay,0),P(bx,by,0),P(bx,by,-TH),P(ax,ay,-TH)],'url(#tw-cliffB)')
        if ay==by and bx<ax: s+=poly([P(ax,ay,0),P(bx,by,0),P(bx,by,-TH),P(ax,ay,-TH)],'url(#tw-cliffA)')
    s+=poly([P(x,y,0) for x,y in ISL],'#8fd694')
    add(-200,s)
DROP_CLS='tw-rise'; DROP=0.0
island()
# 歩道と道路（x方向とy方向、島の外は橋）
def road_x(y,x0,x1,z=0.02,key=-150):
    s=poly([P(x0,y-0.25,z),P(x1,y-0.25,z),P(x1,y+1.25,z),P(x0,y+1.25,z)],'#f6ead2')
    s+=poly([P(x0,y,z+0.005),P(x1,y,z+0.005),P(x1,y+1,z+0.005),P(x0,y+1,z+0.005)],'#46505c')
    i=x0+0.3
    while i<x1-0.3:
        s+=poly([P(i,y+0.47,z+0.01),P(i+0.45,y+0.47,z+0.01),P(i+0.45,y+0.53,z+0.01),P(i,y+0.53,z+0.01)],'#ffffff'); i+=0.9
    add(key,s)
def road_y(x,y0,y1,z=0.02,key=-150):
    s=poly([P(x-0.25,y0,z),P(x+1.25,y0,z),P(x+1.25,y1,z),P(x-0.25,y1,z)],'#f6ead2')
    s+=poly([P(x,y0,z+0.005),P(x+1,y0,z+0.005),P(x+1,y1,z+0.005),P(x,y1,z+0.005)],'#46505c')
    i=y0+0.3
    while i<y1-0.3:
        s+=poly([P(x+0.47,i,z+0.01),P(x+0.53,i,z+0.01),P(x+0.53,i+0.45,z+0.01),P(x+0.47,i+0.45,z+0.01)],'#ffffff'); i+=0.9
    add(key,s)
def bridge_x(y,x0,x1,key):
    s=''
    for px in range(int(x0)+1,int(x1),3):
        s+=box(px,y,0.5,1,TH+1.6,-TH-1.6,shade('#f3e2bf','#ecd5a6','#d9bd86'),key=-999)
    s+=box(x0,y-0.25,x1-x0,1.5,0.3,-0.3,shade('#f6ead2','#f0dcb4','#dcc293'),key=-999)
    items[:]=[t for t in items if t[0]!=-999]
    add(key,s); road_x(y,x0,x1,0.02,key+0.01)
def bridge_y(x,y0,y1,key):
    s=''
    for py in range(int(y0)+1,int(y1),3):
        s+=box(x,py,1,0.5,TH+1.6,-TH-1.6,shade('#f3e2bf','#ecd5a6','#d9bd86'),key=-999)
    s+=box(x-0.25,y0,1.5,y1-y0,0.3,-0.3,shade('#f6ead2','#f0dcb4','#dcc293'),key=-999)
    items[:]=[t for t in items if t[0]!=-999]
    add(key,s); road_y(x,y0,y1,0.02,key+0.01)
# 道：y=5.5付近を x 方向、x=5.5付近を y 方向
road_x(5.5,-1,13); road_y(5.5,-1,13)
bridge_x(5.5,-14,-1,-300); bridge_x(5.5,13,26,-190); bridge_y(5.5,-14,-1,-300); bridge_y(5.5,13,26,-190)
# ---------- 建物 ----------
BL=shade('#7fb4e8','#3d8bd8','#2a6fbb'); NV=shade('#5a86c9','#2b5ea8','#1d4686'); LT=shade('#c9dcf3','#a9c5ea','#8aaedd')
DROP_CLS='tw-drop'; DROP=0.55
# kintone 工房：段々のタワー
x,y=2,1.2
box(x,y,2.6,2.6,1.2,0,NV)
box(x+0.3,y+0.3,2.0,2.0,5.2,0,BL,extra=grid_y(x+0.3,y+0.3,2.0,2.0,0,5.2,7,3,'#cfe6ff',True)+grid_x(x+0.3,y+0.3,2.0,2.0,0,5.2,7,3,'#a8d0f7',True))
box(x+0.7,y+0.7,1.2,1.2,0.8,5.2,NV,key=9.0)
box(x+0.95,y+0.95,0.7,0.7,0.6,6.0,BL,key=9.1)
ax_,ay_=P(x+1.3,y+1.3,6.6); add(9.2,'<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#2b5ea8" stroke-width="4" stroke-linecap="round"/><circle cx="%.1f" cy="%.1f" r="7" fill="#f5a524"/>'%(ax_,ay_,ax_,ay_-38,ax_,ay_-42))
DROP=1.25
# サブのビル
box(0,3.4,1.6,1.4,2.6,0,LT,extra=grid_y(0,3.4,1.6,1.4,0,2.6,3,2,'#ffffff')+grid_x(0,3.4,1.6,1.4,0,2.6,3,2,'#e8f2ff'))
DROP=0.75
# 診断ラボ：ドーム付きの円柱
cyl(9.2,2.6,1.35,3.0,0,bands=[(0.6,0.35,'#cfe6ff'),(1.4,0.35,'#cfe6ff'),(2.2,0.35,'#cfe6ff')],
    cap=lambda x,y,rx,ry:'<ellipse class="tw-halo" cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="url(#tw-glow)"/>'%(x,y-rx*0.3,rx*1.5,rx*1.2)+'<path class="tw-dome" d="M%.1f %.1f A%.1f %.1f 0 0 1 %.1f %.1f Z" fill="#f5a524"/><ellipse cx="%.1f" cy="%.1f" rx="%.1f" ry="%.1f" fill="#f8c46b"/><line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" stroke="#1d4686" stroke-width="4" stroke-linecap="round"/><circle class="tw-beacon" cx="%.1f" cy="%.1f" r="6" fill="#ff7a6b"/>'%(x-rx*0.75,y,rx*0.75,rx*0.6,x+rx*0.75,y,x,y,rx*0.75,ry*0.75,x,y-rx*0.6,x,y-rx*0.6-34,x,y-rx*0.6-38))
DROP=1.15
cyl(11.6,0.4,0.8,2.0,0,cols=('#c9dcf3','#a9c5ea','#7fa3d6'),top='#e6f0f9',bands=[(0.5,0.3,'#ffffff'),(1.2,0.3,'#ffffff')])
DROP=1.35
box(7.2,0,1.4,1.2,1.8,0,LT,extra=grid_y(7.2,0,1.4,1.2,0,1.8,2,2,'#ffffff'))
DROP=0.95
# ローカル倉庫：低い建物と鍵の扉
x,y=1.3,7.4
door=poly([P(x+0.8,y+2.2,0),P(x+2.2,y+2.2,0),P(x+2.2,y+2.2,1.1),P(x+0.8,y+2.2,1.1)],'#f5a524')
for i in range(1,5): door+=poly([P(x+0.8,y+2.2,i*0.22),P(x+2.2,y+2.2,i*0.22),P(x+2.2,y+2.2,i*0.22+0.04),P(x+0.8,y+2.2,i*0.22+0.04)],'#e08f12')
lk=P(x+2.6,y+2.2,0.9)
door+='<g transform="translate(%.1f %.1f) matrix(%.3f,%.3f,0,1,0,0)"><rect x="-8" y="-4" width="16" height="13" rx="3" fill="#ffffff"/><path d="M-4.5 -4 v-4 a4.5 4.5 0 0 1 9 0 v4" fill="none" stroke="#ffffff" stroke-width="2.4"/></g>'%(lk[0],lk[1],C,S)
box(x,y,3.4,2.2,1.6,0,NV,extra=door)
box(x+0.4,y+0.4,0.8,0.6,0.35,1.6,LT); box(x+2.0,y+0.5,0.9,0.7,0.35,1.6,LT)
DROP=1.05
# 作品の公園：観覧車と木
fx,fy=P(9.2,9.0,0)
spokes=''.join('<line x1="0" y1="0" x2="%.1f" y2="%.1f" stroke="#ffffff" stroke-width="2.2"/>'%(46*math.cos(a),46*math.sin(a)) for a in [i*math.pi/4 for i in range(8)])
gond=''.join('<rect x="%.1f" y="%.1f" width="12" height="11" rx="3" fill="%s"/>'%(46*math.cos(a)-6,46*math.sin(a)-2,c) for a,c in zip([i*math.pi/4 for i in range(8)],['#f5a524','#ff7a6b','#5fa3df','#f5a524','#6cc36f','#ff7a6b','#5fa3df','#6cc36f']))
add(9.2+9.0+0.3,'<g transform="translate(%.1f %.1f)"><path d="M-30 0 L0 -62 L30 0" fill="none" stroke="#1d4686" stroke-width="5" stroke-linecap="round"/><g transform="translate(0 -62)"><g class="tw-wheel"><circle r="46" fill="none" stroke="#ffffff" stroke-width="5"/>%s%s</g><circle r="7" fill="#1d4686"/></g></g>'%(fx,fy,spokes,gond))
DROP=1.45
box(10.8,7.6,1.2,1.0,0.5,0,shade('#f5a524','#f0b14c','#d98a00'))
DROP=1.2
# 右下：公開センター
x,y=7.4,10.6
box(x,y,2.6,1.6,1.9,0,LT,extra=poly([P(x,y+1.6,1.05),P(x+2.6,y+1.6,1.05),P(x+2.6,y+1.95,0.85),P(x,y+1.95,0.85)],'#f5a524')+grid_y(x,y,2.6,1.6,0.9,1.0,1,3,'#ffffff')+poly([P(x+0.2,y+1.6,0.05),P(x+2.4,y+1.6,0.05),P(x+2.4,y+1.6,0.7),P(x+0.2,y+1.6,0.7)],'#cfe6ff'))
DROP=1.4
box(0.2,11.2,1.4,1.4,2.2,0,BL,extra=stripes_y(0.2,11.2,1.4,1.4,0,2.2,3,'#cfe6ff')+stripes_x(0.2,11.2,1.4,1.4,0,2.2,3,'#a8d0f7'))
DROP=1.5
box(3.2,11.4,1.6,1.2,1.4,0,LT,extra=grid_y(3.2,11.4,1.6,1.2,0,1.4,2,2,'#ffffff'))
# 木
for i_,(tx,ty,b) in enumerate([(0.0,0.6,1),(4.9,0.4,0),(4.9,3.8,1),(6.9,3.6,0),(10.9,4.4,1),(12.3,3.2,0),(0.2,6.9,1),(4.9,7.0,0),(6.9,7.2,1),(7.4,9.3,0),(12.2,9.8,1),(11.8,11.8,0),(6.9,12.0,1),(4.9,10.3,1),(-0.4,9.6,0),(2.3,12.4,0),(8.3,4.6,0),(3.8,4.6,0)]):
    DROP=1.6+(i_*7%18)*0.05
    tree(tx,ty,bool(b))
DROP=None
# 車（動く）：島の道と橋を通り抜ける。道路の直後（建物より前）に描くので、手前の建物に隠れる
DIST=40  # 走る距離（マス）
def moving_car(lane, col, dark, dur, delay, rev=False):
    # lane: ('x', y) なら x 方向、('y', x) なら y 方向に走る
    axis, v = lane
    start = 26 if rev else -14
    if axis == 'x':
        x, y, w, d = start, v, 1.0, 0.42
    else:
        x, y, w, d = v, start, 0.42, 1.0
    s_ = box(x, y, w, d, 0.28, 0.1, shade(col, col, dark), key=-999)
    if axis == 'x': s_ += box(x+0.25, y+0.04, 0.45, 0.34, 0.2, 0.38, shade('#ffffff', '#bfe6ff', '#8fcdf5'), key=-999)
    else: s_ += box(x+0.04, y+0.25, 0.34, 0.45, 0.2, 0.38, shade('#ffffff', '#bfe6ff', '#8fcdf5'), key=-999)
    items[:] = [t for t in items if t[0] != -999]
    cls = 'tw-car tw-car-%s%s' % (axis, '-rev' if rev else '')
    return '<g class="%s" style="animation-duration:%ss;animation-delay:-%ss">%s</g>' % (cls, dur, delay, s_)
cars = ''.join([
    moving_car(('x', 5.55), '#f5a524', '#d98a00', 26, 0),
    moving_car(('x', 5.55), '#5fa3df', '#2a6fbb', 26, 13),
    moving_car(('x', 6.03), '#ff7a6b', '#d65a4c', 30, 6, rev=True),
    moving_car(('x', 6.03), '#ffffff', '#c7d9ec', 30, 21, rev=True),
    moving_car(('y', 5.55), '#5fa3df', '#2a6fbb', 28, 4),
    moving_car(('y', 5.55), '#f5a524', '#d98a00', 28, 18),
    moving_car(('y', 6.03), '#ffffff', '#c7d9ec', 24, 9, rev=True),
])
add(-149, '<g class="tw-cars">%s</g>' % cars)
DROP=None
# ピン
PIN_I=[0]
def pin(x,y,z,label,sub,href,col='#f5a524'):
    px,py=P(x,y,z); lw=max(len(label)*17,len(sub)*12)+30
    s='<a href="%s" class="tw-pin" aria-label="%s：%s"><g transform="translate(%.1f %.1f)"><g class="tw-pin-in"><path d="M0 0 C-14 -16 -18 -24 -18 -32 A18 18 0 1 1 18 -32 C18 -24 14 -16 0 0Z" fill="%s" stroke="#fff" stroke-width="3"/><circle cy="-32" r="6.5" fill="#fff"/>'%(href,label,sub,px,py,col)
    s+='<g transform="translate(24 -80)" filter="url(#tw-sh)"><rect width="%d" height="52" rx="14" fill="#fff"/><text x="14" y="22" font-size="16" font-weight="900" fill="#0b3f68">%s</text><text x="14" y="40" font-size="11.5" font-weight="700" fill="#586776">%s</text></g></g></g></a>'%(lw,label,sub)
    add(1000+x+y,'<g class="tw-pop" style="animation-delay:%.2fs">%s</g>'%(2.3+0.15*PIN_I[0],s)); PIN_I[0]+=1
pin(3.3,2.5,7.5,'kintone 工房','プラグイン・カスタマイズ','/#works')
pin(9.2,2.6,4.6,'診断ラボ','kintone 健康診断','/pricing',col='#ff7a6b')
pin(3.0,8.5,2.3,'ローカル倉庫','外に出さないツール','/local',col='#1f6fb8')
pin(9.4,9.2,3.4,'作品の公園','ゲーム・拡張機能','/lab',col='#4fae5b')
DROP=2.1
# ロボット
rx,ry=P(4.8,6.9,0)
add(4.8+6.9+0.4,'<ellipse cx="%.1f" cy="%.1f" rx="14" ry="6" fill="#000" opacity=".1"/><g class="tw-bot"><svg x="%.1f" y="%.1f" width="58" height="58" viewBox="262 165 276 236">%s</svg></g>'%(rx,ry,rx-29,ry-56,ROBOT_INNER))
DROP=None
items.sort(key=lambda t:t[0])
defs='<defs><radialGradient id="tw-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".45" stop-color="#ffc24d" stop-opacity=".45"/><stop offset="1" stop-color="#ffc24d" stop-opacity="0"/></radialGradient><filter id="tw-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0b3f68" flood-opacity=".18"/></filter></defs>'
back=cloud(700,640,1.4,.9)+cloud(1440,700,1.1,.9)+cloud(560,300,0.9,.8)
front=cloud(1380,150,1.0)+cloud(820,120,0.8)+cloud(1250,800,1.3)+cloud(640,780,0.9)
inner=defs+back+''.join(s_ for _,s_ in items)+front
out=os.path.join(os.path.dirname(__file__),'..','components','town-svg.ts')
with open(out,'w',encoding='utf8') as f:
    f.write('// scripts/town.py で生成。手で直さず、スクリプトを直して作り直す\n')
    f.write('export const TOWN_SVG = %s;\n' % __import__('json').dumps(inner, ensure_ascii=False))
print('wrote', out, len(inner))
