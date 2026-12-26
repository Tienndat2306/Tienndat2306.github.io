"""Check navigation, page motion, history, image controls and keyboard access."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w,h in [(1440,920),(390,844),(320,568)]:
        p = browser.new_page(viewport={'width':w,'height':h}, reduced_motion='reduce')
        p.set_default_timeout(7000)
        for section in ['projects','resume']:
            p.goto('http://localhost:4173/#'+section)
            reader=p.locator('#'+section+' .reader')
            reader.wait_for()
            p.add_style_tag(content='.leaf{animation-play-state:paused!important}')
            def turn():
                leaf=p.locator('.leaf')
                leaf.wait_for()
                assert leaf.evaluate("""e=>{
                  const a=e.getAnimations()[0]
                  a.pause()
                  a.currentTime=a.effect.getTiming().duration*.35
                  const tilt=new DOMMatrix(getComputedStyle(e).transform).m13
                  a.finish()
                  return Math.abs(tilt)>.1
                }""")
                leaf.wait_for(state='detached')
            reader.get_by_role('button',name='Last page').click()
            turn()
            assert reader.locator('.spread .closing').is_visible()
            reader.get_by_role('button',name='First page').click()
            turn()
            reader.press('End')
            turn()
            reader.press('Home')
            turn()
            reader.locator('.spread .openCover').click()
            turn()
            reader.locator('.spread .directory button').first.click()
            turn()
            if section=='projects':
                for _ in range(6):
                    if reader.locator('.spread .enlarge').count():break
                    reader.press('ArrowRight')
                    turn()
                reader.locator('.spread .enlarge').first.click()
                modal=p.get_by_role('dialog')
                assert modal.locator('.magnifier svg[role=img]').is_visible()
                p.keyboard.press('ArrowRight')
                assert modal.locator('img').evaluate('async el=>{await el.decode();return el.naturalWidth>0}')
                modal.get_by_role('button',name='Zoom in').click()
                assert modal.locator('.magnifier').evaluate('e=>e.scrollWidth>e.clientWidth')
                assert modal.evaluate('e=>e.scrollWidth<=e.clientWidth')
                p.keyboard.press('Escape')
                modal.wait_for(state='detached')
                assert not p.locator('.turn').count()
            before=reader.locator('.pager span').first.inner_text()
            p.reload()
            reader.locator('.spread .typeset').first.wait_for()
            assert reader.locator('.pager span').first.inner_text()==before
            print(w,section,'OK',flush=True)
        p.close()
    browser.close()