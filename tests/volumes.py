from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    failures = []
    for width,height in [(1440,920),(1366,768),(1024,768),(768,1024),(390,844),(320,568)]:
        p = browser.new_page(viewport={'width':width,'height':height},reduced_motion='reduce')
        for name in ['projects','resume','products']:
            p.goto('http://localhost:4173/#'+name)
            p.wait_for_selector('#'+name+' .spread .cover')
            p.wait_for_timeout(150)
            checks = p.evaluate("""async name => {
              const root=document.getElementById(name),find = s=>root.querySelector(s), pages=[]
              for(let n=0;n<100;n++){
                let spread=find('.spread'),book=find('.reader')
                let clipped=[...spread.querySelectorAll('.typeset,.contents,.cover,.closing,.openCover')].some(e=>e.scrollHeight>e.clientHeight+1 || e.scrollWidth>e.clientWidth+1)
                pages.push([book.offsetHeight,book.getBoundingClientRect().bottom,clipped||spread.scrollWidth>spread.clientWidth+1||spread.scrollHeight>spread.clientHeight+1,spread.getAttribute('aria-label')])
                if(find('.spread .closing'))break
                find('.pager button:last-child').click()
                await new Promise(r=>requestAnimationFrame(r))
                document.getAnimations().forEach(a=>a.finish())
                await new Promise(r=>requestAnimationFrame(r))
              }
              return pages
            }""",name)
            errors = [(i+1,item) for i,item in enumerate(checks) if item[2] or abs(item[0]-checks[0][0])>1 or item[1]>height+1]
            print(width,height,name,len(checks),errors,flush=True)
            if errors or checks[1][3]!='Contents' or checks[-1][3]!='The end':
                failures.append((width,name))
        p.close()
    browser.close()
    assert not failures, failures
