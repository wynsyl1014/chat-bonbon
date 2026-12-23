"""从 Git 跟踪的素材打包。运行 python3 scripts/package.py，成品写入 dist/。"""
from pathlib import Path
from subprocess import check_output
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
skill = root / "skills/milky-doodles"
out = root / "dist"
out.mkdir(exist_ok=True)
files = check_output(["git", "ls-files", "-z", "--", "."], cwd=skill).decode().split("\0")
if "SKILL.md" not in files:
    raise SystemExit("请在已跟踪素材的 Git 仓库中打包。")

with ZipFile(out / "milky-doodles.zip", "w", ZIP_DEFLATED) as bundle:
    for name in filter(None, files):
        bundle.write(skill / name, "milky-doodles/" + name)

# 单套也附带同一支笔，解压后可以独立运行原稿。
for example in ("bobo-sea", "duck-class", "guazi-post"):
    prefix = "examples/" + example + "/"
    with ZipFile(out / (example + ".zip"), "w", ZIP_DEFLATED) as bundle:
        for name in files:
            if name.startswith(prefix):
                data = (skill / name).read_bytes()
                if name.endswith(".mjs"):
                    data = data.replace(b"../../../assets/pen.mjs", b"./pen.mjs")
                bundle.writestr(name[len("examples/"):], data)
        bundle.write(skill / "assets/pen.mjs", example + "/source/pen.mjs")
