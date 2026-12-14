#!/usr/bin/env python3
"""AI検索・検索エンジン向けのデータを apps-data.js から作り直す。

アプリを追加・変更したら、リポジトリのルートで実行する:
    python3 .github/scripts/update_seo.py

やること（何度実行しても同じ結果になる）:
  - index.html  : <!-- seo:head --> に JSON-LD（サイト・開発者・アプリ一覧）、
                  <!-- seo:apps --> に JS なしでも読めるアプリ一覧の HTML を書く
  - detail/*.html: <!-- seo:head --> に JSON-LD（アプリ情報・パンくず・よくある質問）と、
                  ページに無い description / canonical / OGP を書く。
                  よくある質問は <section id="faq"> の details.faq-item（summary が質問、
                  div.faq-answer が答え）から読む
  - privacy.html: description と canonical
  - sitemap.xml と llms.txt を作る

価格・ジャンル・対応 iOS などは App Store の公開 API（iTunes Lookup）から取る。
ネットにつながらないときは、その項目を省いて作る。
"""
import html
import json
import re
import subprocess
import urllib.request
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
BASE = "https://harumidiv.github.io/AppleStoreDevelopprSite/"
SITE_NAME = "野生のプログラマZ"
SITE_DESC = "野生のプログラマZ（Harumi Sagawa）が個人で開発しているiPhone・iPadアプリの公式サイトです。写真で遊ぶゲームから、勉強・読書・ちょっと便利な道具まで、各アプリの紹介とサポート情報を掲載しています。"
DEVELOPER = "Harumi Sagawa"
TWITTER = "https://twitter.com/u11238123"
LANGS = ["ja", "en", "zh-Hans", "zh-Hant", "ko"]  # site-i18n/lang.js で切り替えられる言語

# App Store のジャンル → schema.org の applicationCategory
GENRE = {
    "Games": "GameApplication", "Education": "EducationalApplication", "Finance": "FinanceApplication",
    "Entertainment": "EntertainmentApplication", "Music": "MultimediaApplication",
    "Utilities": "UtilitiesApplication", "Productivity": "BusinessApplication",
    "Book": "ReferenceApplication", "Lifestyle": "LifestyleApplication",
}
# Lookup が取れないときの代わり（サイト側のカテゴリから）
CATEGORY = {
    "ゲーム": "GameApplication", "教育": "EducationalApplication", "ファイナンス": "FinanceApplication",
    "エンターテインメント": "EntertainmentApplication", "ミュージック": "MultimediaApplication",
    "ユーティリティ": "UtilitiesApplication", "仕事効率化": "BusinessApplication",
    "ブック": "ReferenceApplication", "ライフスタイル": "LifestyleApplication",
}

DEV_ID = BASE + "#developer"


# ---------- 読み込み ----------

def load_apps():
    src = (ROOT / "apps-data.js").read_text(encoding="utf-8")
    body = src.split("window.SITE_APPS", 1)[1].split("];", 1)[0]
    apps = []
    for obj in re.findall(r"\{([^{}]*)\}", body):
        fields = dict(re.findall(r"(\w+)\s*:\s*'((?:[^'\\]|\\.)*)'", obj))
        m = re.search(r"(\d{9,})", fields["url"])
        fields["id"] = m.group(1) if m else None
        apps.append(fields)
    tints = dict(re.findall(r"'([^']+)'\s*:\s*'(#[0-9a-fA-F]+)'", src.split("window.SITE_TINTS", 1)[1]))
    return apps, tints


def load_store(apps):
    ids = ",".join(a["id"] for a in apps if a["id"])
    try:
        url = f"https://itunes.apple.com/lookup?id={ids}&country=jp"
        with urllib.request.urlopen(url, timeout=20) as res:
            data = json.load(res)
        return {str(r["trackId"]): r for r in data.get("results", [])}
    except Exception as e:  # オフラインでも残りは作れるようにする
        print(f"App Store の情報が取れませんでした（{e}）。価格などを省いて作ります")
        return {}


def lastmod(path):
    try:
        out = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(path)],
                             cwd=ROOT, capture_output=True, text=True).stdout.strip()
        return out or date.today().isoformat()
    except Exception:
        return date.today().isoformat()


# ---------- 部品 ----------

def absolute(rel):
    return rel if rel.startswith("http") else BASE + rel


def developer():
    return {
        "@type": "Person",
        "@id": DEV_ID,
        "name": DEVELOPER,
        "alternateName": SITE_NAME,
        "url": BASE,
        "sameAs": [TWITTER, "https://apps.apple.com/jp/developer/harumi-sagawa/id1454250246"],
    }


def operating_system(s):
    """iPhone に対応していないアプリ（iPad 専用）は iPadOS と書く"""
    devices = s.get("supportedDevices") or []
    name = "iPadOS" if devices and not any(d.startswith("iPhone") for d in devices) else "iOS"
    return f"{name} {s['minimumOsVersion']} 以降" if s.get("minimumOsVersion") else name


def software(app, store, page_url, description=None, screenshots=None):
    s = store.get(app["id"] or "", {})
    item = {
        "@type": "MobileApplication",
        "name": app["name"],
        "url": page_url,
        "description": description or app["desc"],
        "image": absolute(app["image"]),
        "applicationCategory": GENRE.get(s.get("primaryGenreName"), CATEGORY.get(app["category"], "MobileApplication")),
        "operatingSystem": operating_system(s),
        "installUrl": app["url"],
        "author": {"@id": DEV_ID},
        "publisher": {"@id": DEV_ID},
    }
    if s.get("trackName") and s["trackName"] != app["name"]:
        item["alternateName"] = s["trackName"]
    if s.get("releaseDate"):
        item["datePublished"] = s["releaseDate"][:10]
    if s.get("version"):
        item["softwareVersion"] = s["version"]
    if "price" in s:
        item["offers"] = {"@type": "Offer", "price": s["price"], "priceCurrency": s.get("currency", "JPY"),
                          "availability": "https://schema.org/InStock", "url": app["url"]}
    if screenshots:
        item["screenshot"] = screenshots
    return item


def jsonld(data):
    text = json.dumps(data, ensure_ascii=False, indent=2).replace("</", "<\\/")
    return f'<script type="application/ld+json">\n{text}\n</script>'


def replace_block(doc, name, content, anchor, indent="  "):
    """<!-- seo:name --> ... <!-- /seo:name --> を content で置き換える。無ければ anchor の直前に入れる"""
    block = f"<!-- seo:{name} 自動生成（.github/scripts/update_seo.py）。手で編集しない -->\n{content}\n{indent}<!-- /seo:{name} -->"
    pattern = re.compile(rf"<!-- seo:{name}\b.*?<!-- /seo:{name} -->", re.S)
    if pattern.search(doc):
        return pattern.sub(lambda _: block, doc, count=1)
    i = doc.index(anchor)
    line = doc.rfind("\n", 0, i) + 1
    if doc[line:i].strip() == "":  # anchor が行頭にあるなら、その行の前に1行足す
        return doc[:line] + indent + block + "\n" + doc[line:]
    return doc[:i] + block + "\n" + indent + doc[i:]


def strip_blocks(doc):
    return re.sub(r"<!-- seo:\w+\b.*?<!-- /seo:\w+ -->", "", doc, flags=re.S)


def missing_meta(doc, url, title, description, image):
    """ページに無いメタタグだけを返す"""
    outside = strip_blocks(doc)
    tags = []
    if 'name="description"' not in outside:
        tags.append(f'<meta name="description" content="{html.escape(description)}" />')
    if 'rel="canonical"' not in outside:
        tags.append(f'<link rel="canonical" href="{url}" />')
    og = {"og:title": title, "og:description": description, "og:type": "website",
          "og:url": url, "og:image": image, "og:site_name": SITE_NAME, "og:locale": "ja_JP"}
    for key, value in og.items():
        if value and f'property="{key}"' not in outside:
            tags.append(f'<meta property="{key}" content="{html.escape(value)}" />')
    if 'name="twitter:card"' not in outside:
        card = "summary" if not image or "/image/icon/" in image else "summary_large_image"
        tags.append(f'<meta name="twitter:card" content="{card}" />')
    return tags


def meta_content(doc, attr, key):
    m = re.search(rf'<meta\s+{attr}="{re.escape(key)}"\s+content="([^"]*)"', strip_blocks(doc))
    return html.unescape(m.group(1)) if m else None


def text_of(fragment):
    """HTML 片からタグを外した文字列（改行・空白はまとめる）"""
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", fragment))).strip()


def read_faq(doc):
    """<section id="faq"> の details.faq-item から (質問, 答え) を取り出す"""
    m = re.search(r'<section[^>]*\bid="faq"[^>]*>(.*?)</section>', strip_blocks(doc), re.S)
    if not m:
        return []
    pairs = []
    for item in re.findall(r'<details[^>]*class="[^"]*\bfaq-item\b[^"]*"[^>]*>(.*?)</details>', m.group(1), re.S):
        q = re.search(r"<summary[^>]*>(.*?)</summary>", item, re.S)
        a = re.search(r'<div[^>]*class="[^"]*\bfaq-answer\b[^"]*"[^>]*>(.*?)</div>', item, re.S)
        if q and a:
            pairs.append((text_of(q.group(1)), text_of(a.group(1))))
    return pairs


# ---------- ページごと ----------

def update_detail(app, store, all_pages):
    path = ROOT / app["page"]
    doc = path.read_text(encoding="utf-8")
    url = BASE + app["page"]
    title = html.unescape(re.search(r"<title>(.*?)</title>", doc, re.S).group(1).strip())
    description = meta_content(doc, "name", "description") or app["desc"]
    image = meta_content(doc, "property", "og:image") or absolute(app["image"])

    shots = []
    for src in re.findall(r'src="\.\./(image/[^"]+\.(?:png|jpe?g|webp))"', doc):
        if not src.startswith("image/icon/") and "/art/" not in src and src not in shots:
            shots.append(src)
    shots = [BASE + s for s in shots[:8]]

    graph = {
        "@context": "https://schema.org",
        "@graph": [
            dict(software(app, store, url, description, shots), **{"@id": url + "#app"}),
            {
                "@type": "WebPage",
                "@id": url,
                "url": url,
                "name": title,
                "description": description,
                "inLanguage": "ja",
                "isPartOf": {"@id": BASE + "#website"},
                "about": {"@id": url + "#app"},
                "dateModified": lastmod(path),
                "breadcrumb": {"@id": url + "#breadcrumb"},
            },
            {
                "@type": "BreadcrumbList",
                "@id": url + "#breadcrumb",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": SITE_NAME, "item": BASE},
                    {"@type": "ListItem", "position": 2, "name": app["name"], "item": url},
                ],
            },
            developer(),
        ],
    }
    faq = read_faq(doc)
    if faq:
        graph["@graph"].insert(2, {
            "@type": "FAQPage",
            "@id": url + "#faq",
            "url": url,
            "inLanguage": "ja",
            "about": {"@id": url + "#app"},
            "mainEntity": [
                {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                for q, a in faq
            ],
        })
    tags = missing_meta(doc, url, title, description, image) + [jsonld(graph)]
    content = "\n".join("  " + line if line else line for t in tags for line in t.split("\n"))
    doc = replace_block(doc, "head", content, "</head>")
    path.write_text(doc, encoding="utf-8")
    all_pages.append(app["page"])


def app_card(app, tints):
    tint = tints.get(app["category"], "#e2e8f0")
    e = html.escape
    store_link = f'<a class="btn store" href="{e(app["url"])}" target="_blank" rel="noopener">App Store</a>'
    return (
        '      <article class="card">'
        f'<img src="{e(app["image"])}" alt="" width="76" height="76" loading="lazy">'
        f'<div><span class="category" style="--tint: {tint}">{e(app["category"])}</span>'
        f'<h3>{e(app["name"])}</h3><p>{e(app["desc"])}</p></div>'
        f'<div class="buttons"><a class="btn" href="{e(app["page"])}">詳細を見る</a>{store_link}</div>'
        "</article>"
    )


def update_index(apps, tints, store):
    path = ROOT / "index.html"
    doc = path.read_text(encoding="utf-8")
    graph = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": BASE + "#website",
                "url": BASE,
                "name": SITE_NAME,
                "description": SITE_DESC,
                "inLanguage": LANGS,
                "publisher": {"@id": DEV_ID},
            },
            developer(),
            {
                "@type": "CollectionPage",
                "@id": BASE + "#apps",
                "url": BASE,
                "name": f"{SITE_NAME}のアプリ一覧",
                "isPartOf": {"@id": BASE + "#website"},
                "mainEntity": {
                    "@type": "ItemList",
                    "numberOfItems": len(apps),
                    "itemListOrder": "https://schema.org/ItemListOrderDescending",
                    "itemListElement": [
                        {"@type": "ListItem", "position": i + 1,
                         "item": software(app, store, absolute(app["page"]))}
                        for i, app in enumerate(apps)
                    ],
                },
            },
        ],
    }
    tags = missing_meta(doc, BASE, SITE_NAME, SITE_DESC, None)
    tags = [t for t in tags if 'name="description"' not in t]  # 既存の description を使う
    tags += ['<link rel="sitemap" type="application/xml" href="sitemap.xml">', jsonld(graph)]
    doc = replace_block(doc, "head", "\n".join(tags), "</head>", indent="")

    cards = "\n".join(app_card(a, tints) for a in apps)
    doc = replace_block(doc, "apps", cards, '</div>\n  </section>\n</main>', indent="    ")
    path.write_text(doc, encoding="utf-8")


def update_privacy():
    path = ROOT / "privacy.html"
    doc = path.read_text(encoding="utf-8")
    url = BASE + "privacy.html"
    desc = f"{SITE_NAME}（{DEVELOPER}）が配信するiPhone・iPadアプリ共通のプライバシーポリシーです。"
    tags = missing_meta(doc, url, None, desc, None)
    tags = [t for t in tags if 'property="og:' not in t and "twitter:" not in t]
    if tags:
        doc = replace_block(doc, "head", "\n".join("  " + t for t in tags), "</head>")
        path.write_text(doc, encoding="utf-8")


def write_sitemap(pages):
    rows = []
    for rel, priority in [("index.html", "1.0")] + [(p, "0.8") for p in pages] + [("privacy.html", "0.3")]:
        loc = BASE if rel == "index.html" else BASE + rel
        rows.append(f"  <url><loc>{loc}</loc><lastmod>{lastmod(ROOT / rel)}</lastmod><priority>{priority}</priority></url>")
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(rows) + "\n</urlset>\n"
    (ROOT / "sitemap.xml").write_text(xml, encoding="utf-8")


def write_llms(apps, store):
    lines = [
        f"# {SITE_NAME}",
        "",
        f"> {SITE_DESC}",
        "",
        f"- 開発者: {DEVELOPER}（{SITE_NAME}）",
        "- 対応端末: iPhone・iPad（App Store で配信）",
        "- サイトの表示言語: 日本語・English・简体中文・繁體中文・한국어",
        f"- お問い合わせ: Twitter（X）の DM {TWITTER}",
        "",
        "## アプリ",
        "",
    ]
    for app in apps:
        s = store.get(app["id"] or "", {})
        price = s.get("formattedPrice")
        facts = [app["category"]] + ([price] if price else [])
        lines.append(f"- [{app['name']}]({absolute(app['page'])}): {app['desc']}（{' / '.join(facts)}・App Store: {app['url']}）")
    lines += [
        "",
        "## サポート",
        "",
        f"- [プライバシーポリシー]({BASE}privacy.html): すべてのアプリ共通",
        f"- [お問い合わせ]({TWITTER}): ご意見・ご要望・不具合のご報告は Twitter の DM で受け付けています",
        "",
    ]
    (ROOT / "llms.txt").write_text("\n".join(lines), encoding="utf-8")


def main():
    apps, tints = load_apps()
    store = load_store(apps)
    pages = []
    for app in apps:
        if not app["page"].startswith("http"):
            update_detail(app, store, pages)
    update_index(apps, tints, store)
    update_privacy()
    write_sitemap(pages)
    write_llms(apps, store)
    print(f"{len(pages)} 件の詳細ページ、index.html、privacy.html、sitemap.xml、llms.txt を更新しました")


if __name__ == "__main__":
    main()
