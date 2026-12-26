from playwright.sync_api import sync_playwright

products = [
    ('pathfill-ai','PathFill AI','https://pathfill-ai.onrender.com/',6),
    ('cube-lab','Cube Lab','https://rubik-lab-phi.vercel.app/',5),
]
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w,h in [(1440,920),(768,1024),(390,844),(320,568)]:
        p=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
        p.set_default_timeout(8000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        p.goto('http://localhost:4173/')
        p.locator('nav a[href="#products"]').click()
        p.wait_for_selector('#products .spread .openCover')
        assert p.locator('main#main #projects + #products + #about').count()==1
        assert p.locator('#projects .reader').is_visible()
        p.wait_for_function("Math.abs(document.querySelector('#products').getBoundingClientRect().top-document.querySelector('header').offsetHeight)<3")
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        if w in (1440,320):
            p.screenshot(path=f'docs/products{w}.png')
        p.locator('#products .spread .openCover').click()
        p.wait_for_selector('.leaf',state='detached')
        for slug,title,url,count in products:
            assert p.locator(f'#products .spread a[href="{url}"]').get_attribute('target')=='_blank'
            p.goto('http://localhost:4173/#'+slug)
            p.wait_for_selector('#products .spread h2')
            assert title in p.locator('#products .spread h2').inner_text()
            p.wait_for_function("document.querySelector('#products .reader').getBoundingClientRect().bottom<=innerHeight+1")
            assert p.locator('#products .spread .launch a').first.get_attribute('href')==url
            p.reload()
            p.wait_for_selector('#products .spread h2')
            assert title in p.locator('#products .spread h2').inner_text()
            p.wait_for_function("document.querySelector('#products .reader').getBoundingClientRect().bottom<=innerHeight+1")
            if w==1440:p.screenshot(path=f'docs/{slug}.png')
            for _ in range(5):
                if p.locator('#products .spread .enlarge').count():break
                p.locator('#products .pager button').last.click()
                p.wait_for_selector('.leaf',state='detached')
            p.locator('#products .spread .enlarge').first.click()
            modal=p.get_by_role('dialog')
            images=set()
            for _ in range(count):
                img=modal.locator('img')
                assert img.evaluate('async el=>{await el.decode();return el.naturalWidth>0}')
                images.add(img.get_attribute('src'))
                modal.get_by_role('button',name='Next image').click()
            assert len(images)==count
            p.keyboard.press('Escape')
            p.locator('nav a[href="#products"]').click()
            p.locator('#products .spread .openCover').click()
            p.wait_for_selector('.leaf',state='detached')
        p.locator('nav .resume').click()
        p.wait_for_selector('#resume .cover')
        p.locator('nav a[href="#projects"]').click()
        p.wait_for_selector('#projects .cover')
        assert not errors, errors
        print(w,'Products OK',flush=True)
        p.close()
    browser.close()