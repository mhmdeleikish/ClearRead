import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page = browser.new_page(viewport={'width': 1240, 'height': 820})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('dialog', lambda d: d.accept())
    page.goto(Path(__file__).with_name('index.html').as_uri())
    view = page.locator('#view')
    assert view.inner_text(), errors
    if os.getenv('MAKE_PREVIEW'):
        page.screenshot(path=str(Path(__file__).with_name('preview.png')), full_page=True)
    page.click('#clear')
    page.fill('#source','hello\n<script>safe</script>')
    page.click('[data-act=next]')
    page.select_option('#theme','night')
    page.reload()
    assert '<script>safe</script>' in view.inner_text()
    assert not page.locator('#view script').count()
    assert page.input_value('#theme')=='night'
    page.click('#demo')
    page.set_viewport_size({'width': 390, 'height': 844})
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors, errors
    browser.close()
    print('PASS', Path(__file__).parent.name)
