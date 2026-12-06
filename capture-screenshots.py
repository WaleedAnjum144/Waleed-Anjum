"""Save full-page screenshots of every project into assets/projects/.
Windows: double-click RUN-SCREENSHOTS.bat
Mac/Linux: pip install playwright && python -m playwright install chromium && python capture-screenshots.py
"""
import json, pathlib, sys
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent
text = (root / "js/projects-data.js").read_text(encoding="utf-8")
projects = json.loads(text[text.index("["):text.rindex("]") + 1])
out = root / "assets/projects"
out.mkdir(parents=True, exist_ok=True)
only = sys.argv[1:]   # optional: slugs to re-capture

# Make scroll-triggered content visible before the screenshot
FIX = """.elementor-invisible{visibility:visible!important}
*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}
[data-aos],.wow,.et-waypoint,.wpb_animate_when_almost_visible{opacity:1!important;visibility:visible!important;transform:none!important}"""

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1366, "height": 800}, device_scale_factor=0.65)
    for item in projects:
        if only and item["slug"] not in only:
            continue
        try:
            page.goto(item["url"], wait_until="domcontentloaded", timeout=60000)
            page.wait_for_timeout(4000)
            page.add_style_tag(content=FIX)
            for _ in range(60):            # scroll down so lazy images load
                page.mouse.wheel(0, 500)
                page.wait_for_timeout(200)
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(2000)
            page.screenshot(path=str(out / f"{item['slug']}.jpg"), full_page=True, type="jpeg", quality=72)
            print("saved", item["slug"])
        except Exception as error:
            print("failed", item["slug"], error)
    browser.close()

done = [i["slug"] for i in projects if (out / f"{i['slug']}.jpg").exists()]
(root / "js/shots.js").write_text("window.LOCAL_SHOTS = " + json.dumps(done) + ";\n", encoding="utf-8")
print(len(done), "of", len(projects), "screenshots ready")
