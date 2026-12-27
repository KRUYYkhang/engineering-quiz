"""Independent check of Chapter 4: every symbolic result is compared with a numerical solution of
Newton's second law (Runge-Kutta 4), or with a linear system solved from the free-body diagrams."""
from math import *
bad = 0
def same(name, a, b, tol=2e-3):
    global bad
    ok = abs(a - b) <= tol * max(1, abs(a), abs(b)); bad += not ok
    print(('ok   ' if ok else 'WRONG'), name, f'{a:.5g}', f'{b:.5g}')
def rk(f, y, t0, stop, h=1e-4):
    """integrate y' = f(t, y) until stop(t, y) becomes true"""
    t = t0
    while not stop(t, y):
        k1 = f(t, y); k2 = f(t+h/2, [u+h/2*k for u, k in zip(y, k1)])
        k3 = f(t+h/2, [u+h/2*k for u, k in zip(y, k2)]); k4 = f(t+h, [u+h*k for u, k in zip(y, k3)])
        y = [u+h/6*(a+2*b+2*c+d) for u, a, b, c, d in zip(y, k1, k2, k3, k4)]; t += h
        if t > 100: raise SystemExit('no end')
    return t, y
def solve(A, b):
    """linear system by elimination"""
    n = len(b); M = [r[:]+[v] for r, v in zip(A, b)]
    for i in range(n):
        p = max(range(i, n), key=lambda r: abs(M[r][i])); M[i], M[p] = M[p], M[i]
        for r in range(n):
            if r != i:
                q = M[r][i]/M[i][i]; M[r] = [x-q*y for x, y in zip(M[r], M[i])]
    return [M[i][n]/M[i][i] for i in range(n)]
g = 9.8; D = radians

TA, TB = solve([[-1, sin(D(40))], [0, cos(D(40))]], [0, 4090*g]); same('4.4 T_A', TA, 3.36e4); same('4.4 T_B', TB, 5.23e4)
a, T1, T2 = solve([[30, -1, 0], [20, 1, -1], [10, 0, 1]], [0, 0, 125]); same('4.5 a', a, 2.083); same('4.5 T_B', T1, 62.5); same('4.5 T_A', T2, 104.17)
a, T = solve([[15, -1], [28, 1]], [-15*g, 28*g]); same('4.6 a', a, 2.963); same('4.6 T', T, 191.4)
a, T = solve([[2.25, -1], [1.3, 1]], [-.45*2.25*g, 1.3*g]); same('4.8 a', a, .794); same('4.8 T', T, 11.7); same('4.8 v', sqrt(2*a*.03), .218)
w = 32*2*pi/60; T1, T2 = solve([[cos(D(40)), 0], [sin(D(40)), 1]], [1080, 1080/g*7.5*w*w]); same('4.9 T1', T1, 1410); same('4.9 T2', T2, 8370)
L = 2/3; m = L*g/(1.5*g); same('4.13 dropped', 1-m, 5/9)
_, y = rk(lambda t, y: [y[1], 16.8*t/45], [0, 0], 0, lambda t, y: t >= 5); same('4.14 x', y[0], 7.78)
f = 16/46; same('4.15 T', 45*g/sqrt(1-f*f), 470); same('4.15 N', 45*g*f/sqrt(1-f*f), 163, 4e-3)
box = lambda t, y: [y[1], 12*t-g]
t, y = rk(box, [0, 0], 0, lambda t, y: t > .1 and y[1] >= 0); same('4.16 lowest t', t, 1.633); same('4.16 lowest y', y[0], -4.36)
t, y = rk(box, [0, 0], 0, lambda t, y: t > .1 and y[0] >= 0); same('4.16 back', t, 2.45)
t, y = rk(lambda t, y: [y[1], g*(sin(D(20))-.7*cos(D(20)))], [0, 20], 0, lambda t, y: y[1] <= 0); same('4.18 stop', y[0], 64.6)
t, y = rk(lambda t, y: [y[1], 2.2, y[3], .15*g], [0, 0, 0, 0], 0, lambda t, y: y[0]-y[2] >= 1.8); same('4.19 t', t, 2.22); same('4.19 truck', y[0], 5.42, 3e-3)
t, y = rk(lambda t, y: [y[1], 3/7*g if y[0] < .6 else -g], [0, 0], 0, lambda t, y: t > .1 and y[1] <= 0); same('4.20 height', .6+y[0], 1.457)
# 4.24: unknowns a1, a2, T1, T2
s = .5; a1, a2, T1, T2 = solve([[.4, 0, -1, 0], [0, .2, 0, 1], [1, -2, 0, 0], [0, 0, -2, 1]], [-.4*g*s, .2*g, 0, 0]); same('4.24 a2', a2, -1.089); same('4.24 T2', T2, 2.178)
same('4.25 v', sqrt(10*5*cos(D(10))), 7.02)
# 4.26: tension along the way, and its largest value
l = 1.3
for th in (1.2, .6, 0):
    t, y = rk(lambda t, y: [y[1], -g/l*sin(y[0])], [pi/2, 0], 0, lambda t, y: y[0] <= th)
    same(f'4.26 T/mg at {th}', cos(y[0])+l*y[1]**2/g, 3*cos(th))
# 4.27: igloo, started at 1e-4 rad; angle where R = 0, then free flight
A = 2
t, y = rk(lambda t, y: [y[1], g/A*sin(y[0])], [1e-4, 0], 0, lambda t, y: g*cos(y[0])-A*y[1]**2 <= 0)
same('4.27 angle', degrees(y[0]), 48.19); v = A*y[1]; same('4.27 v0', v, 3.615)
t, z = rk(lambda t, u: [u[2], u[3], 0, -g], [A*sin(y[0]), A*cos(y[0]), v*cos(y[0]), -v*sin(y[0])], 0, lambda t, u: u[1] <= 0)
same('4.27 v ground', hypot(z[2], z[3]), 6.26); same('4.27 time of flight', t, .315)
# 4.28: lambda = m/2k = 5, g = 10
air = lambda t, y: [y[1], -10-y[1]*abs(y[1])/10]
t, y = rk(air, [0, 100], 0, lambda t, y: y[1] <= 0, 1e-5); same('4.28 zmax', y[0], 5*log(101)); t, y = rk(air, y, t, lambda t, y: y[0] <= 0, 1e-5); same('4.28 v1', -y[1], 100/sqrt(101))
# 4.29: k/m = 9, L0 = .5, slope 20 deg
W = 3; xe = .5+g*sin(D(20))/W**2; v0 = 1.4*W*xe
t, y = rk(lambda t, y: [y[1], -W*W*(y[0]-.5)+g*sin(D(20))], [xe, -v0], 0, lambda t, y: y[0] <= 0); same('4.29 t1', t, asin(W*xe/v0)/W); same('4.29 speed', -y[1], sqrt(v0*v0-(W*xe)**2))
# 4.30: potential energy per unit mass on the circle, its extrema and curvatures (k/m = 7, R = 1.5)
K, R = 7, 1.5
F = lambda h: (-g*cos(h)+K*R*sin(h))/R
h1 = atan(g/K/R)
for h, sg in ((h1, 1), (h1+pi, -1)):
    same('4.30 equilibrium', F(h), 0); same('4.30 curvature', (F(h+1e-5)-F(h-1e-5))/2e-5, sg*sqrt(K*K+g*g/R/R))
# 4.31: particle held by the thread: tension from theta, position integrated in cartesian coordinates
R, l0, v0, m = .2, .5, .1, .04
def thread(t, y):
    X, Y, U, V = y
    r2 = X*X+Y*Y; free = sqrt(max(r2-R*R, 1e-12)); b = atan2(Y, X)-atan2(free, R)   # contact point I
    n = (-sin(b), cos(b)); T = m*v0*v0/free
    return [U, V, -T/m*n[0], -T/m*n[1]]
for tt in (2, 4, 5.5):
    t, y = rk(thread, [R, l0, -v0, 0], 0, lambda t, y: t >= tt, 1e-3)
    th = l0/R*(1-sqrt(1-2*R*v0*t/l0**2)); same(f'4.31 distance at {tt} s', hypot(y[0], y[1]), hypot(R, l0-R*th)); same('4.31 speed', hypot(y[2], y[3]), v0)
same('4.31 end', l0**2/2/R/v0, 6.25)
# 4.32: for many targets, does an angle exist? compare with the safety parabola
v0 = 20; n = 0
for x in (3, 10, 20, 30, 39):
    top = max(x*tan(D(q/20))-g*x*x/2/v0**2/cos(D(q/20))**2 for q in range(1, 1799)); same(f'4.32 highest point above x = {x}', top, v0**2/2/g-g*x*x/2/v0**2)
# 4.33: tau = 1.3, V0 = 12 at 50 deg
tau, V0, th = 1.3, 12, D(50)
t, y = rk(lambda t, y: [y[2], y[3], -y[2]/tau, -g-y[3]/tau], [0, 0, V0*cos(th), V0*sin(th)], 0, lambda t, y: t >= 2.1)
E = 1-exp(-t/tau); same('4.33 x', y[0], tau*V0*cos(th)*E); same('4.33 z', y[1], -g*tau*t+tau*(V0*sin(th)+g*tau)*E); same('4.33 Vz', y[3], -g*tau+(V0*sin(th)+g*tau)*exp(-t/tau))
# 4.34: the pendulum turns by al, then free flight up to the highest point
for al in (100, 135, 160):
    t, y = rk(lambda t, y: [y[1], g/l*cos(y[0])], [0, 0], 0, lambda t, y: y[0] >= D(al))
    vx, vz = l*y[1]*sin(y[0]), -l*y[1]*cos(y[0]); same(f'4.34 h at {al} deg', l*sin(y[0])-vz*vz/2/g, l*sin(D(al))**3)
print('wrong:', bad)
