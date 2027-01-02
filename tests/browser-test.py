"""Check the production build on localhost using Playwright with Chromium."""
from pathlib import Path
import os
import subprocess
import time
import urllib.request
from datetime import date,timedelta
from playwright.sync_api import sync_playwright

host='http://127.0.0.1:4173'
server=subprocess.Popen(['node','node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4173','--strictPort'],stdout=subprocess.DEVNULL)
try:
    for _ in range(100):
        try:
            urllib.request.urlopen(host,timeout=.5).close()
            break
        except OSError:
            time.sleep(.1)
    else:
        raise RuntimeError("Preview did not start")
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),headless=True,args=['--enable-unsafe-swiftshader'])
        page=browser.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
        page.set_default_timeout(6000)
        issues=[]
        requests=[]
        page.on('pageerror',lambda e:issues.append(str(e)))
        page.on('response',lambda r:issues.append(r.url) if r.status>=400 else None)
        page.on('request',lambda r:requests.append(r.method))
        page.goto(host)
        page.locator('.nav-links a').first.wait_for()
        assert 'ASTRA' in page.locator('h1').inner_text()
        assert page.locator('main section[id]').count()==6
        assert page.locator('.nav-links a').count()==6
        for link in page.locator('a[href*="#"]').all():
            section=link.get_attribute('href').split('#')[-1]
            assert page.locator('#'+section).count()==1
        for link in page.locator('.nav-links a').all():
            link.click()
            assert page.url.endswith(link.get_attribute('href'))
        for lang,code,heading in [('EN','en','Our services'),('TJ','tg','Хидматҳои мо'),('RU','ru','Наши услуги')]:
            page.get_by_role('button',name=lang,exact=True).click()
            page.reload()
            page.wait_for_selector('html[lang='+code+']')
            assert page.locator('#services h2').inner_text()==heading
        print('PASS six anchors, all local section links, language persistence',flush=True)
        def fit(width):
            page.set_viewport_size({'width':width,'height':850})
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),f'overflow at {width} {page.url}'
        for lang in ['TJ','EN','RU']:
            page.get_by_role('button',name=lang,exact=True).click()
            for width in [320,360,390,412,768,1024,1440,1920]:
                fit(width)
                if width<1020:
                    page.locator('.menu-toggle').click()
                    assert page.locator('.nav-links').is_visible()
                    page.locator('.nav-links a').nth(2).click()
                    assert not page.locator('.nav-links').is_visible()
        print('PASS languages, responsive widths 320 to 1920, mobile menu',flush=True)
        fit(390)
        page.locator('.price-card').nth(1).get_by_role('button').click()
        assert page.locator('.contact-form select').input_value()=='Business'
        submit=page.locator('.contact-form [type=submit]')
        submit.click()
        assert 'Заполните обязательные поля.' in page.get_by_role('status').inner_text()
        page.locator('.contact-form input').nth(0).fill('Demo Test')
        page.locator('.contact-form input').nth(1).fill('bad')
        page.locator('.contact-form textarea').first.fill('Synthetic project')
        submit.click()
        assert 'Введите корректный email.' in page.get_by_role('status').inner_text()
        page.locator('.contact-form input').nth(1).fill('demo@example.test')
        submit.click()
        assert 'Заявка подготовлена. Она не отправлена.' in page.get_by_role('status').inner_text()
        assert 'Synthetic project' in page.locator('.draft textarea').input_value()
        with page.expect_download() as d:
            page.get_by_role('button',name='Скачать текст').click()
        assert 'Business' in Path(d.value.path()).read_text(encoding='utf-8')
        assert 'POST' not in requests
        print('PASS selected plan, missing values, invalid email, downloadable draft, zero POST requests',flush=True)
        links=page.locator('.portfolio-card a').evaluate_all('as=>as.map(a=>a.href)')
        assert len(set(links))==3
        for i,url in enumerate(links):
            response=page.goto(url)
            assert response.status==200
            page.locator('.demo-experience').wait_for()
            for lang in ['EN','TJ','RU']:
                page.get_by_role('button',name=lang,exact=True).click()
                for width in [320,390,768,1440]:
                    fit(width)
            fit(390)
            if i==0:
                page.get_by_role('button',name='В корзину').first.click()
                assert page.get_by_text('Демо-итог: 420 TJS').is_visible()
                page.get_by_role('button',name='Убрать Куртка Studio').click()
                assert page.get_by_text('Демо-корзина пуста.').is_visible()
            elif i==1:
                page.get_by_role('button',name='Десерты').click()
                assert page.locator('.menu-items article').count()==1
                page.locator('input[type=date]').fill((date.today()+timedelta(days=7)).isoformat())
                page.locator('.book-demo select').last.select_option('1')
                page.get_by_role('button',name='Предпросмотр столика').click()
                assert 'На террасе' in page.get_by_role('status').inner_text()
                assert 'Столик не забронирован' in page.get_by_role('status').inner_text()
            else:
                page.get_by_role('button',name='Океан').click()
                assert page.locator('.watch-finish-2').is_visible()
                slider=page.get_by_role('slider')
                slider.wait_for(timeout=15000)
                slider.focus()
                slider.press('ArrowRight')
                assert slider.input_value()=='-17'
            page.locator('.back-link').click()
            page.wait_for_url(host+'/#portfolio')
        print('PASS cart, menu, booking preview, WebGL finishes, rotation, return links',flush=True)
        page.goto(host+'/missing-page')
        page.get_by_text('Эта страница затерялась в космосе.').wait_for()
        page.get_by_role('link',name='На главную').click()
        assert 'ASTRA' in page.locator('h1').inner_text()
        assert not issues,issues
        print('PASS custom 404 and recovery, no JS errors or failed assets')
        browser.close()
finally:
    server.terminate()
