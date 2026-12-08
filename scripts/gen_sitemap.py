import json

base = "https://holygita.pages.dev"
urls = ["/", "/chapters", "/topics", "/languages", "/library", "/about"]
for c in range(1, 19):
    urls.append(f"/chapters/{c}")
    with open(f"public/data/chapters/{c}.json", encoding="utf-8") as f:
        verses = json.load(f)
    for v in verses:
        urls.append(f"/gita/chapter/{c}/verse/{v['verse_number']}")

lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
]
for u in urls:
    lines.append(f"  <url><loc>{base}{u}</loc></url>")
lines.append("</urlset>")

with open("public/sitemap.xml", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print(f"Generated public/sitemap.xml with {len(urls)} URLs")
