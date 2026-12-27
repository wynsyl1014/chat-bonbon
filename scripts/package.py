"""用 Git 跟踪的文件打包到 dist/。可指定一个 Skill，如 python3 scripts/package.py animal-poses。"""
from argparse import ArgumentParser
from pathlib import Path
from subprocess import check_output
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
out = root / "dist"
out.mkdir(exist_ok=True)


def pack(name):
    skill = root / "skills" / name
    tracked = check_output(["git", "ls-files", "-z", "--", "."], cwd=skill)
    files = [f for f in tracked.decode().split("\0") if f]
    if "SKILL.md" not in files:
        raise SystemExit("请在已跟踪素材的 Git 仓库中打包。")

    with ZipFile(out / f"{name}.zip", "w", ZIP_DEFLATED) as bundle:
        for f in files:
            bundle.write(skill / f, f"{name}/{f}")

    if name in ("cocoa-crayons", "cotton-prints"):
        # 单独的画笔包保留 SKILL.md 引用的全部素材。
        with ZipFile(out / f"{name}-skill.zip", "w", ZIP_DEFLATED) as bundle:
            for f in files:
                if not f.startswith("examples/") and f not in ("README.md", "references/stickers.png"):
                    bundle.write(skill / f, f"{name}/{f}")

    examples = sorted({f.split("/")[1] for f in files if f.startswith("examples/") and f.endswith("/index.html")})
    for example in examples:
        prefix = f"examples/{example}/"
        with ZipFile(out / f"{example}.zip", "w", ZIP_DEFLATED) as bundle:
            for f in files:
                if not f.startswith(prefix):
                    continue
                data = (skill / f).read_bytes()
                if name == "milky-doodles" and f.endswith(".mjs"):
                    data = data.replace(b"../../../assets/pen.mjs", b"./pen.mjs")
                if name == "cotton-prints" and f.endswith((".mjs", ".md")):
                    data = data.replace(b"../source/", b"./source/")
                bundle.writestr(f.removeprefix("examples/"), data)
            if name == "cotton-prints" and example in ("berry-whisk", "maple-pages"):
                # 单套解压后也能用自己的画笔、角色原画和模板重新生成。
                folder = example + "/source/"
                for f in files:
                    if f.startswith("examples/source/"):
                        data = (skill / f).read_bytes()
                        if f.endswith(".mjs"):
                            data = data.replace(b"../../assets/", b"./assets/").replace(
                                b"../../references/", b"./references/")
                        bundle.writestr(folder + f.removeprefix("examples/source/"), data)
                for f in ("assets/cotton.mjs", "references/five/friends.mjs"):
                    bundle.write(skill / f, folder + f)
            if name == "milky-doodles":
                bundle.write(skill / "assets/pen.mjs", example + "/source/pen.mjs")


skills = ("milky-doodles", "cocoa-crayons", "cotton-prints", "animal-poses")
parser = ArgumentParser(description=__doc__)
parser.add_argument("skill", nargs="?", choices=skills)
selected = parser.parse_args().skill
for name in (selected,) if selected else skills:
    pack(name)
