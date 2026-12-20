#!/usr/bin/env python3
"""يبني index.html من الأجزاء، وبعدين نسخة ملف واحد offline في dist/."""
import re, pathlib
root = pathlib.Path(__file__).parent
css = (root/'site.css').read_text(encoding='utf-8')
light = (root/'light.css').read_text(encoding='utf-8')
body = (root/'body.html').read_text(encoding='utf-8')
html = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مين بيكمّل؟ — HarvardX / MITx مع PySpark</title>
<style>%s
</style>
<style>%s
</style>
</head>
<body>
%s
<script src="students.js"></script>
<script src="data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
</body>
</html>
""" % (css, light, body)
(root/'index.html').write_text(html, encoding='utf-8')
def inline(m):
    return '<script>\n%s\n</script>' % (root/m.group(1)).read_text(encoding='utf-8')
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
out = root/'dist'/'bigdata-site.html'
out.write_text(html, encoding='utf-8')
(root/'dist'/'index.html').write_text(html, encoding='utf-8')
print('built', out, len(html), 'bytes')
