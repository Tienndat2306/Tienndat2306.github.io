from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--enable-unsafe-swiftshader'])
 errors=[]
 for w in [1440,1024,768,390,320,1200,1150]:
  p=b.new_page(viewport={'width':w,'height':920}, reduced_motion='reduce' if w==1200 else 'no-preference')
  p.set_default_timeout(6500)
  if w==1150:p.add_init_script("window.WebGL2RenderingContext=undefined;")
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  p.goto('http://localhost:4173/')
  p.wait_for_selector('h1')
  if w<960 or w in (1200,1150):
   assert not p.locator('canvas').count()
   p.wait_for_selector('.preview')
   if w==390:p.screenshot(path='docs/mobile.png')
   if w==390:p.get_by_text('Show 3D').click()
  if w in [1440,1024,390]:
   c=p.locator('canvas')
   c.wait_for()
   p.wait_for_timeout(1100)
   if w==1440:p.screenshot(path='docs/home.png',full_page=True)
   for i in [1,2,3,0]:
    r=c.bounding_box()
    c.click(position={'x':r['width']*(.143+.238*i),'y':r['height']*(.32 if i%2 else .56)})
    p.wait_for_timeout(250)
    assert p.locator('.stages button').nth(i).get_attribute('aria-pressed')=='true',(w,i)
   p.get_by_text('Hide 3D').click()
  p.locator('.stages button').nth(3).press('Enter')
  assert 'API responses' in p.locator('.info p').inner_text()
  p.locator('.stages button').nth(2).press('Space')
  assert 'measurements' in p.locator('.info p').inner_text()
  assert p.locator('nav .resume').is_visible()
  assert p.locator('.secondary').get_attribute('href')=='#resume'
  assert p.locator('.toolGrid svg').count()==12
  assert not p.locator('#projects article, dialog').count()
  p.locator('.primary').click()
  p.wait_for_timeout(850)
  book=p.locator('#projects .reader, #resume .reader')
  spread=book.locator('.spread')
  assert spread.locator('.cover').is_visible()
  if w in (390,1440):p.screenshot(path=f'docs/cover{w}.png')
  def turned(direction):
   leaf=book.locator('.leaf')
   if w==1200:
    leaf.wait_for(state='detached')
    return
   assert book.locator('.turn.'+direction).count()==1
   assert leaf.evaluate('''e=>{
    const animation=e.getAnimations()[0]
    animation.pause()
    animation.currentTime=320
    const rotated=Math.abs(new DOMMatrix(getComputedStyle(e).transform).m13)>.1
    animation.finish()
    return rotated
   }''')
   leaf.wait_for(state='detached')
  assert spread.locator('.featured button').count()==3
  assert book.locator('.bookBar span').inner_text()=='Animation on'
  spread.locator('.openCover').click()
  turned('forward')
  toc=spread.locator('.directory:not(.continuation)')
  assert toc.locator(':scope > button').count()==3
  if w>=960:assert spread.locator('.continuation>button').count()==2
  assert 'Tools by chapter' not in spread.inner_text()
  if w in (390,1440):p.screenshot(path=f'docs/contents{w}.png')
  toc.locator(':scope > button').first.click()
  turned('forward')
  assert 'Sentiment' in spread.locator('h2').inner_text()
  if w in (390,1440):p.screenshot(path=f'docs/book{w}.png')
  p.keyboard.press('ArrowLeft')
  turned('reverse')
  if w==390:
   paper=book.locator('.paper')
   paper.dispatch_event('touchstart',{'touches':[{'identifier':1,'clientX':250,'clientY':160}]})
   paper.dispatch_event('touchend',{'changedTouches':[{'identifier':1,'clientX':50,'clientY':160}]})
  else:p.keyboard.press('ArrowRight')
  turned('forward')
  for number,title in enumerate(['Sentiment','CineMatch','Fraud','Deepfake','ScoutMetric'],1):
   assert spread.locator('h2').inner_text().startswith(f'Chapter {number}')
   assert spread.locator('.metric').count()==1
   assert spread.locator('.stack li').count()>=3
   assert spread.get_by_text('View on GitHub').get_attribute('href').startswith('https://github.com/Tienndat2306/')
   diagrams=0
   images=[]
   captions=[]
   assert title in spread.locator('h2').inner_text()
   sections=[]
   tools=0
   for _ in range(24):
    assert spread.evaluate('el=>el.scrollWidth<=el.clientWidth+1 && el.scrollHeight<=el.clientHeight+1'),w
    assert book.evaluate('el=>el.getBoundingClientRect().bottom<=innerHeight+1'),w
    for img in spread.locator('figure img').all():
     assert img.evaluate('async el=>{await el.decode();return el.naturalWidth>0}')
     images.append(img.get_attribute('src'))
    diagrams+=spread.locator("figure svg[role=img]").count()
    captions.extend(spread.locator('figcaption').all_inner_texts())
    tools+=spread.locator('.stack li').count()
    sections.extend(spread.locator('section h3').all_inner_texts())
    book.locator('.pager button').last.click()
    turned('forward')
    if spread.locator('h2,.closing').count():break
   assert diagrams==1
   assert len(images)==len(set(images))==[6,4,2,5,3][number-1],images
   assert len(set(captions))==len(images)+1 and all(len(c)>80 for c in captions)
   assert len(sections)==(7 if number>3 else 5) and sections[-2:]==['Results','Limitations'],(title,sections)
   assert tools>=3
  assert spread.locator('.closing').is_visible()
  assert spread.locator('a[href="#resume"]').is_visible()
  if w in (390,1440):p.screenshot(path=f'docs/end{w}.png')
  book.locator('.pager button').last.click()
  turned('reverse')
  assert spread.locator('.cover').is_visible()
  book.locator('.bookBar button').first.click()
  turned('forward')
  if w<960:toc.get_by_role('button',name='Next contents page').click()
  spread.locator('.directory>button').last.click()
  turned('forward')
  assert 'ScoutMetric' in spread.locator('h2').inner_text()

  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
  if w in (390,1440):
   p.locator('nav .resume').click()
   p.wait_for_selector('#resume')
   assert p.url.endswith('#resume')
   p.reload()
   p.wait_for_selector('#resume .cover')
   assert not p.locator('.cvPaper').count()
   p.locator('.openCover').click()
   turned('forward')
   assert toc.locator(':scope > button').count()==3
   toc.locator(':scope > button').first.click()
   turned('forward')
   assert 'Nguyen Tien Dat' in spread.inner_text()
   p.screenshot(path=f'docs/resume{w}.png')
   assert not p.locator('[download]').count()
   assert p.request.get('http://localhost:4173'+p.get_by_text('Open PDF').get_attribute('href')).body()==Path('public/resume/Nguyen-Tien-Dat-Resume.pdf').read_bytes()
   p.locator('nav a[href="#projects"]').click()
   p.wait_for_selector('#projects')
   p.wait_for_function("Math.abs(document.getElementById('projects').getBoundingClientRect().top-document.querySelector('header').offsetHeight)<3")
   p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
   p.reload()
   p.wait_for_selector('#projects')
   p.wait_for_timeout(500)
   assert abs(p.locator('#projects').bounding_box()['y']-p.locator('header').bounding_box()['height'])<3,(w,p.url,p.locator('#projects').bounding_box())
  print(w,'OK',flush=True)
  p.close()
 b.close()
 assert not errors, errors