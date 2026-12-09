#!/usr/bin/env python3
"""把源文件打包成单文件原型（dist/panda-sleep-prototype.html）。"""
from pathlib import Path
import base64, json, sys

root = Path(__file__).resolve().parent

ids = [2, 4, 5, 6, 7, 8, 10, 11, 13]
assets = {str(i): "data:image/jpeg;base64," + base64.b64encode((root / f"assets/ref{i}.jpg").read_bytes()).decode()
          for i in ids}

js = (root / "app.js").read_text().replace('href="assets/ref${ref}.jpg"', 'href="${ASSETS[ref]}"')
js = "const ASSETS=" + json.dumps(assets) + ";\n" + js
js = js.replace("assets/brain-intro.png", "data:image/png;base64," + base64.b64encode((root / "assets/brain-intro.png").read_bytes()).decode())

scene = (root / "player-scene.js").read_text()
for name in ("player-intro.jpg", "player-intro.mp4", "player-winter.jpg", "player-library.jpg"):
    p = root / "assets" / name
    mime = "video/mp4" if name.endswith(".mp4") else "image/jpeg"
    scene = scene.replace("assets/" + name, f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode())

html = ((root / "index.html").read_text()
        .replace('<script src="player-scene.js"></script>', "<script>" + scene + "</script>")
        .replace('<link rel="stylesheet" href="style.css">', "<style>" + (root / "style.css").read_text() + "</style>")
        .replace('<script src="app.js"></script>', "<script>" + js + "</script>"))
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "dist" / "panda-sleep-prototype.html"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print("built", out, round(out.stat().st_size / 1024 / 1024, 1), "MB")
