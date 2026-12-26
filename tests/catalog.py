"""Exercise a larger in-memory catalog against the local Vite dev server."""
from playwright.sync_api import sync_playwright


def expand_catalog(route):
    response = route.fetch()
    # Duplicate real entries only in this test browser, leaving source files untouched.
    route.fulfill(response=response, body=response.text()+"""
const samples = projects.slice();
for (let n=samples.length+1;n<=13;n++){
  const source=samples[(n-1)%samples.length];
  projects.push({...source, image:'sample-'+n,title:'Test '+n+' '+source.title,repo:'sample-'+n});
}
""")


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width, height in [(1366, 768), (390, 844), (320, 568)]:
        p = browser.new_page(viewport={'width':width,'height':height}, reduced_motion='reduce')
        p.set_default_timeout(15000)
        p.route('**/src/data.ts*', expand_catalog)
        p.route('**/images/sample-*.webp',lambda route: route.fulfill(path='public/images/reviews.webp'))
        p.goto('http://localhost:5173/#projects')
        assert p.locator('#projects .spread .featured button').count()==3
        assert 'Test ' not in p.locator('#projects .spread .featured').inner_text()
        p.locator('#projects .bookBar button').first.click()
        toc = p.locator('#projects .spread .directory')
        capacity = 6 if width >= 960 else 3
        for offset in range(0,13,capacity):
            assert toc.locator(':scope > button').count() == min(capacity,13-offset)
            if offset + capacity < 13:
                p.get_by_role('button',name='Next contents page').click()
        if width >= 960:
            assert not p.locator('#projects .spread .continuation').inner_text().strip()
        assert toc.first.locator(':scope > button span').inner_text()=='13'
        toc.first.locator(':scope > button').first.click()
        assert 'Test 13' in p.locator('#projects .spread h2').inner_text()
        for _ in range(12):
            if p.locator('#projects .spread .closing').count():
                break
            p.locator('#projects .pager button').last.click()
        assert p.locator('#projects .closing').is_visible()
        print(width,'13 projects OK')
        p.close()
    browser.close()
