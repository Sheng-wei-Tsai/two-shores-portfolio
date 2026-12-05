"""Paint the 1990s Dexing East Road signs and wall tiles with Pillow (run with system python3).

    python3 src/blender/dexing_textures.py OUT_DIR

Writes signs.png (one atlas for every sign), signs.json (UV rectangles), road.png (painted road
text with alpha) and three tile textures. dexing.py calls this before it builds the block.
All shop names are made up; none are real brands.
"""
import glob, json, os, random, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get('TMPDIR', '/tmp'), 'dexing')
os.makedirs(OUT, exist_ok=True)
PX = 200  # pixels per metre on the atlas


def asset(name):
    hits = glob.glob(f'/System/Library/AssetsV2/*/*/AssetData/{name}')
    return hits[0] if hits else None


FONTS = {
    'hei': ('/System/Library/Fonts/STHeiti Medium.ttc', 0),
    'song': ('/System/Library/Fonts/Supplemental/Songti.ttc', 2),
    'wei': (asset('WeibeiTC-Bold.otf'), 0),
    'yuan': (asset('Yuanti.ttc'), 3),
    'kai': (asset('Kaiti.ttc'), 0),
}


def font(kind, size):
    path, index = FONTS[kind]
    if not path:
        path, index = FONTS['hei']
    return ImageFont.truetype(path, size, index=index)


def fit(draw, text, kind, box, max_size=400):
    """Largest font size that fits text inside box (w, h)."""
    size = max_size
    while size > 8:
        f = font(kind, size)
        l, t, r, b = draw.textbbox((0, 0), text, font=f)
        if r - l <= box[0] and b - t <= box[1]:
            return f, (l, t, r, b)
        size -= 2
    return font(kind, 8), draw.textbbox((0, 0), text, font=font(kind, 8))


def centred(draw, text, kind, x, y, w, h, fill, stroke=0, stroke_fill=None):
    f, (l, t, r, b) = fit(draw, text, kind, (w - 2 * stroke, h - 2 * stroke))
    draw.text((x + (w - (r - l)) / 2 - l, y + (h - (b - t)) / 2 - t), text, font=f, fill=fill,
              stroke_width=stroke, stroke_fill=stroke_fill)


def column(draw, chars, kind, x, y, w, h, fill, stroke=0, stroke_fill=None):
    """Stack characters top to bottom, as on a vertical Taipei shop sign."""
    step = h / len(chars)
    for i, ch in enumerate(chars):
        centred(draw, ch, kind, x, y + i * step, w, step * .96, fill, stroke, stroke_fill)


def weather(img, amount=10, seed=0):
    """Light grime so the signs look lived in rather than freshly printed."""
    rnd = random.Random(seed)
    noise = Image.new('L', img.size)
    noise.putdata([128 + rnd.randint(-amount, amount) for _ in range(img.size[0] * img.size[1])])
    noise = noise.filter(ImageFilter.GaussianBlur(1.2))
    grey = Image.merge('RGB', (noise, noise, noise))
    return Image.blend(img, Image.composite(img, grey, Image.new('L', img.size, 235)), .5)


# ---- sign artwork: name -> (width m, height m, painter) -------------------------------------
def shop(bg, main, sub, fg, sub_fg, kind='hei', border=None, sub_kind='hei'):
    def paint(img, d):
        w, h = img.size
        d.rectangle((0, 0, w, h), fill=bg)
        if border:
            d.rectangle((6, 6, w - 7, h - 7), outline=border, width=8)
        split = int(w * .68)
        centred(d, main, kind, 20, 10, split - 30, h - 20, fg, stroke=2, stroke_fill=bg)
        centred(d, sub, sub_kind, split, h * .18, w - split - 22, h * .64, sub_fg)
    return paint


def vertical(bg, text, fg, kind='hei', border=None, stroke=0):
    def paint(img, d):
        w, h = img.size
        d.rectangle((0, 0, w, h), fill=bg)
        if border:
            d.rectangle((5, 5, w - 6, h - 6), outline=border, width=7)
        column(d, list(text) if isinstance(text, str) else text, kind, 10, 14, w - 20, h - 28, fg,
               stroke, border)
    return paint


def gable(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#e9dcc0')
    d.rectangle((14, 14, w - 15, h - 15), outline='#b6392e', width=10)
    centred(d, '家庭計畫', 'song', 40, 34, w - 80, h * .26, '#b6392e')
    centred(d, '兩個孩子', 'wei', 40, h * .34, w - 80, h * .28, '#1f4f8f')
    centred(d, '恰恰好', 'wei', 40, h * .62, w - 80, h * .3, '#1f4f8f')


def stickers(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#8f8b80')
    rnd = random.Random(4)
    notes = [('通水管', '#f6f0d8', '#b22a22'), ('搬家', '#f7e04a', '#1d1d1d'), ('套房出租', '#ffffff', '#c22a28'),
             ('專業抓漏', '#d9eef7', '#123f7a'), ('家教', '#ffd2dc', '#7a1236'), ('收購舊貨', '#f6f0d8', '#1d1d1d')]
    y = 6
    for i, (text, paper, ink) in enumerate(notes):
        ph = int(h / len(notes)) - 6
        x0 = rnd.randint(2, 16)
        d.rectangle((x0, y, w - rnd.randint(2, 16), y + ph), fill=paper)
        centred(d, text, 'hei', x0 + 6, y + 4, w - x0 - 30, ph * .62, ink)
        centred(d, '電話 28XX-XXXX', 'hei', x0 + 6, y + ph * .66, w - x0 - 30, ph * .3, ink)
        y += ph + 6


def booth(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#1b1714')
    centred(d, '檳榔 香菸 飲料', 'hei', 16, 8, w - 32, h - 16, '#ff4d6d', stroke=3, stroke_fill='#ffd1dc')


def menu(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#fbf6e8')
    items = ['火腿蛋餅 20', '豬排漢堡 25', '蘿蔔糕 20', '鮮奶茶 15', '紅茶 10']
    centred(d, '價目表', 'hei', 10, 6, w - 20, h * .17, '#b02a24')
    for i, it in enumerate(items):
        centred(d, it, 'hei', 16, h * .2 + i * h * .155, w - 32, h * .13, '#2a2622')


def arcade_screen(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#0d1030')
    rnd = random.Random(9)
    for _ in range(40):
        x, y = rnd.randint(0, w), rnd.randint(0, h)
        d.rectangle((x, y, x + 6, y + 6), fill=rnd.choice(['#ff5a5a', '#ffe14d', '#59ff8a', '#59c8ff']))
    centred(d, 'PRESS START', 'hei', 10, h * .4, w - 20, h * .2, '#ffffff')


def poster(img, d):
    w, h = img.size
    d.rectangle((0, 0, w, h), fill='#1e2a4a')
    d.polygon([(0, h), (w * .5, h * .35), (w, h)], fill='#c8452c')
    centred(d, '新片到貨', 'hei', 10, 10, w - 20, h * .28, '#ffe14d', stroke=2, stroke_fill='#1e2a4a')
    centred(d, '武俠 港片', 'hei', 10, h * .7, w - 20, h * .2, '#ffffff')


SIGNS = {
    'shop_breakfast': (4.0, .62, shop('#c8282d', '晨光早餐', '漢堡 蛋餅 奶茶', '#ffe14d', '#ffffff', border='#ffe14d')),
    'shop_video': (3.8, .62, shop('#f4f1e6', '金像錄影帶', '出租 漫畫', '#1d4f9c', '#c8282d', border='#1d4f9c')),
    'shop_arcade': (4.0, .62, shop('#141414', '超級玩家', '電視遊樂器', '#ffd23f', '#5ce1ff', border='#ff4d4d')),
    'shop_tea': (4.2, .62, shop('#1f6b47', '老街泡沫紅茶', '珍珠奶茶', '#ffffff', '#ffe14d', kind='wei', border='#e8d6a0')),
    'shop_phone': (4.0, .62, shop('#1b3f8f', '環宇通訊', 'BB.Call 大哥大', '#ffffff', '#ffe14d', border='#ffffff')),
    'v_cram': (.55, 2.6, vertical('#ffffff', '文昌補習班', '#c8282d', border='#1d4f9c')),
    'v_dentist': (.5, 2.2, vertical('#e9f4ec', '林牙醫診所', '#1f6b47', border='#1f6b47')),
    'v_karaoke': (.5, 1.9, vertical('#3a1d5c', ['卡', '拉', 'O', 'K'], '#ffe14d', border='#ff5fa2')),
    'v_rent': (.45, 1.7, vertical('#c8282d', '套房出租', '#ffffff')),
    'v_arcade': (.5, 2.0, vertical('#ffd23f', '電動玩具', '#c8282d', border='#c8282d')),
    'v_comics': (.5, 2.0, vertical('#f08a24', '漫畫租書', '#ffffff', border='#ffffff')),
    'v_pharmacy': (.5, 2.0, vertical('#ffffff', '大眾西藥房', '#1f6b47', border='#c8282d')),
    'gable': (3.0, 2.0, gable),
    'stickers': (.32, 1.2, stickers),
    'booth': (1.3, .32, booth),
    'menu': (.5, .7, menu),
    'arcade_screen': (.42, .32, arcade_screen),
    'poster': (.5, .7, poster),
}


def build_atlas():
    W, H = 2048, 2048
    atlas = Image.new('RGB', (W, H), '#202020')
    rects, x, y, row = {}, 0, 0, 0
    # Shelf-pack tallest first so rows stay tight.
    order = sorted(SIGNS, key=lambda k: -SIGNS[k][1])
    for name in order:
        wm, hm, paint = SIGNS[name]
        w, h = int(wm * PX), int(hm * PX)
        if x + w > W:
            x, y, row = 0, y + row + 4, 0
        img = Image.new('RGB', (w, h))
        paint(img, ImageDraw.Draw(img))
        atlas.paste(weather(img, seed=len(rects)), (x, y))
        # Inset half a pixel so mipmaps don't bleed the neighbour in.
        rects[name] = [(x + .5) / W, 1 - (y + h - .5) / H, (x + w - .5) / W, 1 - (y + .5) / H]
        x += w + 4
        row = max(row, h)
    assert y + row <= H, 'atlas overflow'
    used = y + row + 4
    # Trim unused rows to keep the texture small; rescale the v coordinates to match.
    side = 1024 if used <= 1024 else 2048
    if side < H:
        atlas = atlas.crop((0, 0, W, side))
        for k, (u0, v0, u1, v1) in rects.items():
            rects[k] = [u0, 1 - (1 - v0) * H / side, u1, 1 - (1 - v1) * H / side]
    atlas.save(os.path.join(OUT, 'signs.png'))
    json.dump(rects, open(os.path.join(OUT, 'signs.json'), 'w'), indent=1)


def build_road():
    """Painted 機車待轉 (scooter waiting box) lettering, white on transparent."""
    img = Image.new('RGBA', (512, 256), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    centred(d, '機車待轉', 'hei', 8, 8, 496, 240, (240, 236, 222, 255))
    img.save(os.path.join(OUT, 'road.png'))


def build_tiles():
    """1990s 二丁掛 facade tiles: small brick-shaped glazed tiles with pale grout."""
    for name, base, grout in [('tile_ochre', (178, 128, 82), (214, 200, 176)),
                              ('tile_rose', (196, 150, 140), (226, 214, 204)),
                              ('tile_grey', (150, 160, 150), (210, 212, 204))]:
        rnd = random.Random(name)
        size, rows, cols = 256, 12, 4
        img = Image.new('RGB', (size, size), grout)
        d = ImageDraw.Draw(img)
        th, tw = size / rows, size / cols
        for r in range(rows):
            off = tw / 2 if r % 2 else 0
            for c in range(-1, cols + 1):
                x0 = c * tw + off
                j = rnd.randint(-14, 14)
                col = tuple(max(0, min(255, v + j)) for v in base)
                d.rectangle((x0 + 2, r * th + 2, x0 + tw - 2, r * th + th - 2), fill=col)
        img.save(os.path.join(OUT, name + '.png'))


build_atlas()
build_road()
build_tiles()
print('textures in', OUT)
