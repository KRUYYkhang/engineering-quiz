"""Independent check of the exercises 2.36, 2.37 and 3.61 to 3.73: the results of the quiz are compared with
numerical derivatives of the position, with numerical integration, or with a numerical search of a minimum."""
from math import *
bad = 0
def same(name, a, b, tol=2e-3):
    global bad
    ok = abs(a - b) <= tol * max(1, abs(a), abs(b)); bad += not ok
    print('ok   ' if ok else 'WRONG', name, f'{a:.6g}', f'{b:.6g}')
def d(f, t, h=1e-5): return [(x-y)/2/h for x, y in zip(f(t+h), f(t-h))]
def dd(f, t, h=1e-4): return [(x-2*y+z)/h/h for x, y, z in zip(f(t+h), f(t), f(t-h))]
norm = lambda v: sqrt(sum(x*x for x in v))
def least(f, a, b):
    for _ in range(200):
        p, q = a+(b-a)/3, b-(b-a)/3
        if f(p) < f(q): b = q
        else: a = p
    return a
# 1D
a = 2*180/26.6**2; same('2.36', a*26.6, 13.5, 4e-3); same('2.36 stop', (a*26.6)**2/14, 13, 1e-2)
v = 110/3.6; t = next(k/1000 for k in range(1000, 10**6) if 1.25*(k/1000)**2 >= v*k/1000); same('2.37 t', t, 24.4); same('2.37 d', v*t, 747)
# 3.61
r = (9.8*6.4e6**2/(2*pi/86400)**2)**(1/3); same('3.61 r (km)', r/1e3, 42300)
# 3.62
same('3.62', (100/(3+1)+100/(3-1))/(200/3), 1/(1-1/9))
# 3.63
s = 2*(62+pi*20); same('3.63 a1', 2*s/18.155**2, 1.515); same('3.63 v', 2*s/18.155, 27.5)
# 3.64
f = lambda t: (5*cos(2*t), 3*sin(2*t)); same('3.64', dd(f, .7)[0], -4*f(.7)[0]); same('3.64 y', dd(f, .7)[1], -4*f(.7)[1])
# 3.65: dtheta/dt = v / (a sqrt(1+theta^2)), a = .5, v = 2: speed and direction by numerical derivative
def th(t, n=4000):
    x, h = 0, t/n
    for _ in range(n):
        k = 4/sqrt(1+x*x); x += h*4/sqrt(1+(x+h/2*k)**2)
    return x
f = lambda t: (.5*th(t)*cos(th(t)), .5*th(t)*sin(th(t))); q = th(1.3); u = d(f, 1.3, 1e-3)
same('3.65 speed', norm(u), 2); same('3.65 radial', u[0]*cos(q)+u[1]*sin(q), 2/sqrt(1+q*q))
# 3.66
R, q0, v = 3, .7, 2; w = v/R/sin(q0); f = lambda t: (R*sin(q0)*cos(w*t), R*sin(q0)*sin(w*t), R*cos(q0))
same('3.66 v', norm(d(f, .4)), v); same('3.66 a', norm(dd(f, .4)), v*v/R/sin(q0)); same('3.66 a along the axis', dd(f, .4)[2], 0)
# 3.67
v0, al, a = 3, -.8, 2; t = 1.7; x, y, vy = v0*cos(al)*t, a*t*t/2+v0*sin(al)*t, a*t+v0*sin(al)
same('3.67 path', y, a*x*x/2/(v0*cos(al))**2+x*tan(al)); same('3.67 phase', y, (vy**2-(v0*sin(al))**2)/2/a)
# 3.68: M at (7, 4), O2 at height 3
t1, t2 = atan2(7, 4), atan2(7, 1); same('3.68 r1', 3*sin(t2)/sin(t2-t1), hypot(7, 4)); same('3.68 r2', 3*sin(t1)/sin(t2-t1), hypot(7, 1))
# 3.69 and 3.70
f = lambda x: (100-x)+hypot(x, 50)/.5; x = least(f, 0, 100); same('3.69 x', x, 28.9); same('3.69 t', f(x), 187, 3e-3); same('3.69 by H', f(0), 200); same('3.69 straight', f(100), 224)
f = lambda x: hypot(x, 4)/2+hypot(10-x, 3); x = least(f, 0, 10); same('3.70', x/hypot(x, 4)/2, (10-x)/hypot(10-x, 3)); same('3.70 point of the figure', x, 8.479)
# 3.71
same('3.71 v', 3e8/2*2e4/3e9, 1000); same('3.71 exact two ways', 3e9/(1-1000/3e8)**2-3e9, 2e4)
# 3.72: integrate dM/dt = v0 (ux + utheta), v0 = 1, start at theta = 0, r = rho = 2
x, y, h = 2, 0, 1e-4
for _ in range(30000):
    r = hypot(x, y); mx, my = x+h/2*(1-y/r), y+h/2*x/r; r = hypot(mx, my); x += h*(1-my/r); y += h*mx/r
same('3.72 path', y, (x*x-4)/4); r = hypot(x, y); same('3.72 angle of v', atan2(x/r, 1-y/r), atan2(y, x)/2+pi/4)
# 3.73: b = 1.5, omega = 2; A and B from the constraints, J their midpoint
b, w = 1.5, 2
def J(t):
    B = (b*sin(w*t), b-b*cos(w*t)); A = sqrt(4*b*b-B[0]**2-B[1]**2); return (B[0]/2, B[1]/2, A/2)
t = .9; s2 = sin(w*t/2)**2; same('3.73 X', J(t)[0], b/2*sin(w*t)); same('3.73 Y', J(t)[1], b*s2); same('3.73 Z', J(t)[2], b*cos(w*t/2))
same('3.73 v', norm(d(J, t)), b*w/2*sqrt(1+s2)); same('3.73 a', norm(dd(J, t)), b*w*w/2*sqrt(1+(1-s2)/4))
print('wrong:', bad)
