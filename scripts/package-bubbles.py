"""将气泡实验室、各套单品和装饰盒分别打包到 dist/。"""
import json
from html import escape
from pathlib import Path
from subprocess import check_output
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
lab = root / "bubbles"
dest = root / "dist"
dest.mkdir(exist_ok=True)
catalog = json.loads((lab / "decorations/catalog.js").read_text().split("=", 1)[1])
themes = json.loads((lab / "src/themes.json").read_text())
example = (lab / "example.html").read_text()


def pack(name):
    return ZipFile(dest / f"{name}.zip", "w", ZIP_DEFLATED)


with pack("bubble-lab") as box, pack("bonbon-decorations") as stickers:
    # 保持源码相对位置，浏览器离线可读，也可重新生成组件。
    files = check_output(["git", "ls-files", "-z", "--", "bubbles"], cwd=root).decode().split("\0")
    if "bubbles/index.html" not in files:
        raise SystemExit("请在已跟踪气泡素材的 Git 仓库中打包。")
    for f in filter(None, files + ["scripts/bubbles.mjs", "skills/milky-doodles/assets/pen.mjs"]):
        box.write(root / f, "bubble-lab/" + f)
    box.writestr("bubble-lab/index.html", '<!doctype html><meta charset="utf-8">'
                 '<meta http-equiv="refresh" content="0;url=bubbles/index.html">'
                 '<a href="bubbles/index.html">打开气泡实验室</a>')
    for group in catalog:
        for name, file in zip(group["labels"], group["files"]):
            rel = Path("skills") / group["root"] / file
            box.write(root / rel, "bubble-lab/" + str(rel))
            stickers.write(root / rel, f"bonbon-decorations/{group['name']}/{name}.svg")

# 小动物散步的目录和三只猫各自都可离线打开。
stroll = lab / "stroll"
with pack("bonbon-stroll") as collection:
    for name in ["README.md", "index.html"]:
        collection.write(stroll / name, "bonbon-stroll/" + name)
    for key in ["knit-cat", "pout-cat", "black-cat"]:
        folder = stroll / key
        with pack("bonbon-" + key) as single:
            for path in sorted(folder.iterdir()):
                if path.suffix in {".md", ".html", ".gif", ".js"}:
                    collection.write(path, f"bonbon-stroll/{key}/{path.name}")
                    single.write(path, f"bonbon-{key}/{path.name}")

for theme in themes:
    key = theme["id"]
    material = "奶霜" if theme.get("material") == "cream" else "奶色铅笔"
    folder = f"bonbon-{key}"
    page = example.replace('theme="bunny"', f'theme="{key}"').replace("兔兔糖纸", theme["name"])
    for old, new in zip(next(t["chat"] for t in themes if t["id"] == "bunny"), theme["chat"]):
        page = page.replace(escape(old), escape(new))
    with pack(folder) as bundle:
        bundle.writestr(folder + "/index.html", page)
        bundle.write(lab / "bonbon.js", folder + "/bonbon.js")
        for side in ["left.svg", "right.svg"]:
            bundle.write(lab / "pairs" / key / side, folder + "/" + side)
        bundle.writestr(folder + "/使用说明.txt", f"""{theme['name']} · {material}

打开 index.html 看四句对白。把 bonbon.js 放在自己的网页旁，照着示例改正文即可。
页面只需引入一次脚本。加 side="right" 换到右侧，quiet 减少重复装饰。
色卡  {'  '.join(theme['colors'])}
left.svg 和 right.svg 是无字透明图。正文框 166 × 36，周围为角饰留了空白。
更多尺寸和绘制源码见 https://github.com/wynsyl1014/chat-bonbon/tree/main/bubbles
""")
