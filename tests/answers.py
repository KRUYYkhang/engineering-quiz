"""Independent recomputation of the numerical results used in the quiz (numpy only)."""
import numpy as np
from numpy import sin,cos,pi,sqrt,radians as rad,array as V,exp,log,degrees as deg
X=lambda w,r:V([-w*r[1],w*r[0]])
def slot(name,rP,vP,aP):
    """bar pivoted at origin, pin at rP: returns omega, v_rel(out), alpha, a_rel"""
    L=np.hypot(*rP);u=rP/L;n=V([-u[1],u[0]])
    w=vP@n/L;vr=vP@u;al=(aP@n-2*w*vr)/L;ar=aP@u+w*w*L
    print(name,'w=%.4g vrel=%.4g alpha=%.4g arel=%.4g'%(w,vr,al,ar)); return w,al
def pt(r,w,al): return X(w,r),X(al,r)-w*w*r
P=lambda L,d:L*V([cos(rad(d)),sin(rad(d))])
print('--RM')
for n,(vA,aA,vB,aB) in {
 '6':(7*V([sin(rad(40)),-cos(rad(40))]),.5*V([sin(rad(40)),-cos(rad(40))])-49/50*P(1,40),V([8.5,0]),V([.7,0])),
 '8':(V([0,15.]),V([-225/50,-3]),V([0,-10.]),V([100/50,-2])),
 '9A':(25*P(1,225),1.5*P(1,225),V([0,-30.]),V([0,3.])),
 '9B':(15*P(1,-60),-2*P(1,-60)+2.25*P(1,30),V([0,-30.]),V([0,3.]))}.items():
    v,a=vA-vB,aA-aB;print(n,v.round(3),np.hypot(*v).round(3),deg(np.arctan2(v[1],v[0])).round(1),a.round(3),np.hypot(*a).round(3),deg(np.arctan2(a[1],a[0])).round(1))
T=2*20*sin(rad(60))/9.81;R=20*cos(rad(60))*T;print('10 T',T,R,(R-15)/T, 'vrel',10-(R-15)/T,-17.32,np.hypot(10-(R-15)/T,17.32))
B=P(.3,30);C=P(.125,15);v1,a1=pt(B,5,2);v2,a2=pt(C,11,4);print('21',v1,v2,v1+v2,a1,a2,a1+a2)
C=.06*V([-.5,sqrt(3)/2]);v,a=pt(C,4,0);slot('23',P(.18,60),v,a)
v,a=pt(V([.1,0]),-3,0);slot('24',P(.2,60),v,a)
# 25 collar C pinned to CD, slides on AB: unknown wCD
def link(name,rAC,wA,aA,rDC):
    u=rAC/np.hypot(*rAC);n=V([-u[1],u[0]]);L=np.hypot(*rAC)
    M=np.c_[X(1,rDC),-u];w,vr=np.linalg.solve(M,X(wA,rAC))
    a,ar=np.linalg.solve(M,X(aA,rAC)-wA**2*rAC+2*wA*vr*n+w*w*rDC)
    print(name,'wCD=%.4g vrel=%.4g aCD=%.4g arel=%.4g'%(w,vr,a,ar))
link('25',P(.75,-30),4,2,V([-.5,0]))
v,a=pt(P(2,45),-4,-2);slot('26',V([-3.,0]),v,a)
D=P(.3,-60);B=D+P(.3,30);w=X(10,V([0,.3]))@P(1,120)/(X(1,B)@P(1,120));print('27 w',w,B,X(1,B)@P(1,120),X(1,B)@P(1,30))
link('28',P(2,-30),-5,-12,P(2,30))
A=V([-.72,.3]);v,a=pt(V([0,.3]),-8,-4);slot('30',A,v,a)
v,a=pt(P(.2,135),-2.5,-3);slot('31',P(.15,150),v,a)
v,a=pt(P(2,30),6,3);slot('32',P(4,60),v,a)
v,a=pt(P(4*np.tan(rad(30)),-30),-4,0);slot('33',P(4,60),v,a)
def roll(R,r,w,al): return V([-w*R,0])+X(w,r),V([-al*R,0])+X(al,r)-w*w*r
v,a=roll(.7,V([0,.5]),2,4);print(v,a);slot('34',2*V([.8,.6]),v,a)
v,a=roll(.4,V([.3,0]),4,6);print(v,a);slot('35',1.25*V([sqrt(1-.32**2),.32]),v,a)
v,a=roll(.15,V([0,.15]),-20,-10);print(v,a);slot('36',P(.6,150),v,a)
print('12',2*pi*18, sqrt(.3))
print('--CH2')
g=9.8
q=lambda *c:np.roots(c).round(4)
print('9',18*45,18*6,360,810+108-360,(810+108-360)/105,(810+108+360)/105)
print('10',1.6*98,22.4*70,22.4**2/7,1.6*98+22.4*70+22.4**2/7)
print('11',625/12,95-18.75,95-18.75-625/12,625/2/76.25)
print('12',18/g,32+324/2/g,q(-4.9,18,32),sqrt(324+2*g*32),36/g)
print('13',q(1,-12,-30))
print('14 v0',q(-.75,4,-2),'x4',6-8+32-.25*64)
vs=100/3.6;vt=50/3.6;t=(-(vs-vt)+sqrt((vs-vt)**2+4*5*500))/10;print('15',60/3.6/1e-3,t,vt*t,vs-vt)
print('16 v6',4+.75*36-12,-3+24+.25*216-36,'min',4+.75*16/9-8/3)
r=q(.6,-6,12);f=lambda t:2+12*t-3*t*t+.2*t**3;print('17',r,[round(float(f(t)),3) for t in (0,r[1],r[0],10)])
print('18',27*.85,729/12.4,27*.85+729/12.4,sqrt(729-2*6.2*(95-22.95)),(95-729/12.4)/27)
print('19',62+361/2/g,38/g,q(-4.9,19,62),sqrt(361+2*g*62),q(-4.9,19,-8))
t=80/24;print('20',t,80-4.9*t*t,-g*t,24-g*t)
t=(-1+sqrt(1+4*4.9/330*10))/(2*4.9/330);print('21',t,4.9*t*t,490)
f=lambda t:2+12*t-4.5*t*t+.5*t**3;print('22',q(1.5,-9,12),[f(t) for t in(0,2,4,8)])
print('23 stop',7+11/3,'x',12+16,28+33,61+121/6,61+55-37.5)
v=lambda t:2+3*t-1.8*t*t+.2*t**3;x=lambda t:2*t+1.5*t*t-.6*t**3+.05*t**4;print('24',q(.6,-3.6,3),q(.2,-1.8,3,2),x(6),v(6))
r=4/(sqrt(5)-2)*0+1/(sqrt(5/4)-1);print('25 tB',r,r+1,2*(r+1)**2,4*(r+1),5*r)
print('26',5+10,-120+120,'x cyc 15',8*15, 'catch',q(1.2,-8,-160),'after15: t=',15+120/16,8*(15+7.5))
t=(78.4+4.9*2.25+22*1.5)/(9.8*1.5+22);print('27',sqrt(78.4/4.9),t,78.4-4.9*t*t,-g*t,22-g*(t-1.5))
print('30',q(.05,-10,200))
print('31',q(.085,-5,40),.17*V(q(.085,-5,40)),3.5**2-4*.085*40,sqrt(4*.085*40),sqrt(4*.085*40)/.17,40*2)
# 32
k=q(110-32,0,0) if 0 else None
F=lambda k:32-4/3*k+(16-2*k)**2/(4*k)-110;ks=np.linspace(.1,7,700001);kk=ks[np.where(F(ks)<=0)[0][0]];print('32',kk,16-2*kk,2+(16-2*kk)/(2*kk))
print('33',1/(40*32),log(2)*1280)
print('34',30*.6,900/15,9+15,900/12+18-60)
print('35 ratio',1-log(2))
print('--CH3 checks')
print('30',4*.25,sqrt(16+36),sqrt(4+36),sqrt(1+9))
print('27 avg',100/ (pi*50/6/2)/2, 'tq',50*pi/2/6,12/(50*pi/2/6)/2)
print('47',400/99.45 , sqrt(1e4),)
print('--3D: composition with frame W1 (angular acc A1), relative rotation W2 (A2), r from the axis point, hinge offset h')
def d3(name,W1,A1,W2,A2,h,r,vs=0,as_=0,V0=0,a0=0):
    W1,A1,W2,A2,h,r=[V(x,float) for x in (W1,A1,W2,A2,h,r)];x=np.cross;vs,as_,V0,a0=[V(q,float)*np.ones(3) for q in (vs,as_,V0,a0)]
    vr=vs+x(W2,r);ar=as_+x(A2,r)+x(W2,x(W2,r))+2*x(W2,vs);R=h+r
    print(name,(V0+vr+x(W1,R)).round(3),(a0+ar+x(A1,R)+x(W1,x(W1,R))+2*x(W1,vr)).round(3))
z=[0,0,0]
d3('R38',[0,0,6],[0,0,3],[12,0,0],[6,0,0],[0,.75,0],[0,0,.15])
d3('R39',[0,0,3],z,[0,6,0],z,[0,.3,0],[0,0,-.3],[0,0,-6],[0,0,-3])
u=V([0,cos(pi/6),.5])
d3('R40.1',[0,0,2],z,[5,0,0],z,z,3*u,7*u,2*u);d3('R40.2',[0,0,2],z,[5,0,0],z,z,3*u,7*u)
c=V([0,2.5+4*cos(pi/6),5*sin(pi/3)-2])
d3('R41.1',[0,0,.3],z,[.6,0,0],[.2,0,0],z,c);d3('R41.2',[0,0,.3],[0,0,.4],[.6,0,0],[.2,0,0],z,c,V0=[0,2,0],a0=[0,1,0])
d3('R42.1',[0,0,.6],z,[-.2,0,0],z,[0,1.5,0],[0,8,6]);d3('R42.2',[0,0,.6],[0,0,.6],[-.2,0,0],[-.3,0,0],[0,1.5,0],[0,8,6])
d3('R43',[0,0,.9],z,[-180,0,0],z,[0,20,0],[0,0,2.5],V0=[0,0,4],a0=[0,0,2])
d3('R44.1',[0,0,4],[0,0,3],[0,8,0],z,[0,0,.5],[.7,0,0]);d3('R44.2',[0,0,4],[0,0,3],[0,8,0],[0,2,0],[0,0,.5],[.7,0,0])
d3('R16',[0,0,8],[0,0,5],[0,0,-10],[0,0,-5],z,[0,.3,0]);s=V([-1,-1,0])/sqrt(2)
d3('R17',[0,0,6],[0,0,-1.5],z,z,z,[-1,1,0],3*s,1.5*s)
w=V([-cos(pi/6),.5,0]);d3('R19',[0,0,-15],z,z,z,z,[0,.3,0],25*w,30*w)
b=V([10*cos(pi/6),5,0]);d3('R20.1',[0,0,2],z,[0,0,-.5],z,b,[0,-2,0]);d3('R20.2',[0,0,2],[0,0,1],[0,0,-.5],[0,0,-.6],b,[0,-2,0])
