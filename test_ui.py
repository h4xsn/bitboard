from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as runtime:
    browser = runtime.chromium.launch()
    page = browser.new_page(viewport={"width": 360, "height": 760})
    page.goto(Path("index.html").resolve().as_uri())
    assert page.locator("output").all_text_contents() == ["157", "10011101", "235", "9D"]
    page.click("#clear")
    page.click("#bits button")
    assert page.inner_text("#sum") == "128 = 128"
    page.select_option("select", "16")
    for raw in ["100", "fg", "-1", "1.5"]:
        page.fill("input", raw)
        page.press("input", "Enter")
        assert page.inner_text("[role=alert]")
    page.fill("input", "ff")
    page.press("input", "Enter")
    assert page.locator("output").first.inner_text() == "255"
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    browser.close()
