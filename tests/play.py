"""Plays every exercise and figure in a real browser.  Needs: pip install playwright, and Chrome."""
import pathlib, sys
from playwright.sync_api import sync_playwright
url = (pathlib.Path(__file__).parent.parent / "index.html").as_uri()
fail = False
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for w, h in ((1366, 700), (820, 1180), (375, 740)):
        pg = b.new_page(viewport=dict(width=w, height=h))
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(url)
        assert pg.locator(".tile").count() == 4, "the first question must be on the page at once"
        bad = pg.evaluate("""()=>{
          const out=[],$=s=>[...document.querySelectorAll(s)];let slow=0;
          const wrongMath=()=>$('.katex-error,[style*="204, 0, 0"],[style*="cc0000"]').length||$('.katex svg').some(v=>v.getBoundingClientRect().width<v.parentNode.getBoundingClientRect().width-1); // an unknown command is only shown in red; roots and long arrows fill their place
          store.paused=true;
          const lv=store.order.map(id=>ALL.find(e=>e.id===id).stars);
          if(lv.some((s,i)=>i&&s<lv[i-1]))out.push('order is not easy to hard');
          if(new Set(store.order).size!==ALL.length)out.push('order misses exercises');
          for(const e of ALL){
            start(e);const seen=new Set();if(run.fig.is3){run.fig.turn(300,-900);run.fig.turn(400,900)}
            for(const T of [0,.13,.5,.77,1,-1]){
              const t0=performance.now();T<0?run.fig.original():run.fig.draw(T);slow=Math.max(slow,performance.now()-t0);
              const f=run.fig.el.innerHTML;if(/NaN|undefined|Infinity|#\\d/.test(f.replace(/#[0-9a-f]{3,8}(?=")/gi,'')))out.push(e.id+' figure value at '+T);
              const R=run.fig.el.getBoundingClientRect();for(const b of run.fig.el.querySelectorAll('b')){const r=b.getBoundingClientRect();if(r.width&&(r.left<R.left-9||r.right>R.right+9||r.top<R.top-9||r.bottom>R.bottom+9))out.push(e.id+' label outside: '+b.textContent.slice(0,20)+' '+T)}
            }
            for(let i=0;i<e.q.length;i++){
              const tiles=$('.tile'),at=e.id+' step '+(i+1),fig=()=>{const f=run.fig.el.innerHTML;if(/NaN|undefined|Infinity/.test(f))out.push(at+' figure stage');return f};
              seen.add(fig());
              if(wrongMath())out.push(at+' math');
              if(document.documentElement.scrollWidth>innerWidth)out.push(at+' page overflow');
              tiles.forEach(t=>{const s=t.lastChild;if(s.scrollWidth>s.clientWidth+2)out.push(at+' wide option '+(s.scrollWidth-s.clientWidth))});
              if(new Set(tiles.map(t=>t.lastChild.textContent)).size<4)out.push(at+' same options');
              const wrong=run.ord[i].indexOf(1+i%3);tiles[i%2?wrong:run.ord[i].indexOf(0)].click();seen.add(fig());
              if(i%2&&e.q[i].x&&!$('.mine').length)out.push(at+' no remark on the wrong choice');
              if(e.q[i].d&&!$('.box .lines').length)out.push(at+' no written lines');
              if($('.tile.right').length!==1||wrongMath())out.push(at+' answer');
              if(i+1<e.q.length)$('.next')[0].click();
            }
            if(run.res.length!==e.q.length)out.push(e.id+' did not finish');
            if(/@/.test(e.f)&&seen.size<3)out.push(e.id+' the figure does not grow with the steps');
            // back to the first step: same choice, same figure as when it was answered
            while(run.i)$('.back1')[0].click();
            if($('.tile.right').length!==1||!$('.next').length)out.push(e.id+' previous step');
          }
          out.slow=slow;return [out,slow]}""")
        bad, slow = bad
        # Pause freezes the figure where it is, Reposition brings back the original one, also after zooming and turning
        pg.evaluate("()=>{store.paused=false;start(ALL.find(e=>e.id==='R30'))}")
        shot = lambda: pg.evaluate("run.fig.el.innerHTML")
        s1 = shot(); pg.wait_for_timeout(250); s2 = shot()
        pg.click(".pause"); s3 = shot(); pg.wait_for_timeout(250); s4 = shot()
        orig = lambda: pg.evaluate("(run.fig.original(),run.fig.el.innerHTML)")
        pg.click(".back"); s5 = shot()
        if s1 == s2 or s3 != s4 or s3 == s5: bad.append("pause button")
        if s5 != orig(): bad.append("reposition button")
        pg.evaluate("()=>{store.paused=true;start(ALL.find(e=>e.id==='R12'))}"); pg.wait_for_timeout(200)
        s1, look = shot(), lambda: pg.evaluate("document.querySelector('.pan').style.transform")
        x, y, bw, bh = pg.locator(".stage").bounding_box().values()
        pg.mouse.move(x + bw / 2, y + bh / 2); pg.mouse.down(); pg.mouse.move(x + bw / 2 + 70, y + bh / 2 + 20, steps=4); pg.mouse.up()
        if shot() == s1 or look(): bad.append("turning a 3D figure")
        pg.mouse.wheel(0, -200); pg.wait_for_timeout(100); z = look(); pg.get_by_role("button", name="Zoom in").click()
        if "scale" not in z or look() == z: bad.append("zoom")
        pg.click(".back")
        if look() or shot() != orig(): bad.append("reposition after zoom and turning")
        pg.focus(".stage"); pg.keyboard.press("ArrowLeft"); pg.keyboard.press("+")
        if not look() or shot() == orig(): bad.append("keyboard on the figure")
        pg.evaluate("(start(ALL.find(e=>e.id==='R25')),run.fig.original(),run.fig.draw(.4))")
        n = pg.evaluate("[...run.fig.el.querySelectorAll('b')].map(b=>b.textContent).filter(t=>/m$|rad/.test(t)).length")
        if n: bad.append('labels of the original figure stay while moving')
        pg.evaluate("store.done={}"); was = pg.evaluate("run.ex.id"); pg.click(".skip")
        if pg.evaluate("run.ex.id") == was: bad.append("skip")
        # another random exercise, the chooser, doing an exercise again without points
        drawn = set()
        for n in range(6): pg.click(".again"); drawn.add(pg.evaluate("run.ex.id"))
        if len(drawn) < 3: bad.append("random exercise")
        pg.get_by_role("button", name="Exercises").click(); pg.fill("dialog input", "slotted bar"); pg.locator("dialog .row").first.click()
        if pg.evaluate("run.ex.id") != "R23" or pg.locator("dialog[open]").count(): bad.append("chooser")
        pg.evaluate("()=>{store.done.R23=3;start(BY.R23)}"); pts = pg.evaluate("store.pts"); pg.locator(".tile").nth(pg.evaluate("run.ord[0].indexOf(0)")).click()
        if pg.evaluate("store.pts") != pts: bad.append("points twice for the same exercise")
        # filter, end of a selection, play again, reset
        pg.evaluate("()=>{store.done={};store.pts=0;store.order=queue();save();load()}")
        ids = lambda: pg.evaluate("[DATA[run.ex.ch].short,run.ex.stars]")
        # the smallest group of exercises that share a chapter and a level
        ch, lv, many = pg.evaluate("Object.values(Object.groupBy(ALL,e=>e.ch+' '+e.stars)).map(l=>[DATA[l[0].ch].short,l[0].stars,l.length]).sort((a,b)=>a[2]-b[2])[0]")
        pg.click(".pick"); pg.get_by_role("button", name=ch).click(); pg.locator(".chipb", has_text="(" + "*" * lv + ")").first.click()
        pg.locator("dialog .next").click(); pg.wait_for_selector("dialog", state="detached")
        for n in range(many):
            if ids() != [ch, lv]: bad.append(f"filter shows {ids()}")
            while not pg.locator(".prize").count():
                pg.locator(".tile").first.click()
                if pg.inner_text(".next") == "Next step": pg.click(".next")
            pg.click(".next")
        if "Selection finished" not in pg.inner_text("h1"): bad.append("no end of selection")
        pg.reload()
        if "Selection finished" not in pg.inner_text("h1"): bad.append("progress lost after reload")
        pg.screenshot(path=f"/tmp/end{w}.png")
        pg.get_by_role("button", name="Play this selection again").click()
        if ids() != [ch, lv] or pg.evaluate("Object.keys(store.done).length"): bad.append("play again")
        pg.click(".pick"); pg.screenshot(path=f"/tmp/filter{w}.png")
        if pg.evaluate("document.documentElement.scrollWidth>innerWidth"): bad.append("filter overflow")
        pg.get_by_role("button", name="Reset progress").click(); pg.screenshot(path=f"/tmp/reset{w}.png"); pg.get_by_role("button", name="Yes, erase").click(); pg.wait_for_selector("dialog", state="detached")
        if pg.evaluate("store.pts||Object.keys(store.done).length") or pg.locator("dialog[open]").count() or pg.locator(".tile").count() != 4: bad.append("reset")
        pg.click(".pick"); [pg.locator(".chipb", has_text="All").nth(k).click() for k in (0, 1)]; pg.keyboard.press("Escape")
        # skipping every exercise but one still brings all of them back
        pg.evaluate("()=>{ALL.forEach(e=>store.done[e.id]=1);delete store.done['2.1'];delete store.done['R44'];load()}")
        first = pg.evaluate("run.ex.id"); pg.click(".skip"); second = pg.evaluate("run.ex.id"); pg.click(".skip")
        if {first, second} != {"2.1", "R44"} or pg.evaluate("run.ex.id") != first: bad.append("skipped exercises do not come back")
        pg.evaluate("()=>{store.done['2.1']=1;store.done['R44']=1;load()}")
        if "All exercises finished" not in pg.inner_text("h1"): bad.append("no end of the quiz")
        print(w, "problems:", len(bad), f"slowest frame {slow:.0f} ms", *bad, *errs, sep="\n  ")
        fail |= bool(bad or errs)
    b.close()
sys.exit(fail)
