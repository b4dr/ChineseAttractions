# -*- coding: utf-8 -*-
import re, os, glob

IMG = {
 'great-wall-china':'great-wall','great-wall-mutianyu':'mutianyu','forbidden-city':'forbidden-city',
 'terracotta-army':'terracotta','temple-of-heaven':'temple-heaven','summer-palace':'summer-palace',
 'li-river-cruise':'guilin2','zhangjiajie-national-park':'zhangjiajie','giant-panda-base':'panda',
 'attractions':'great-wall','historical':'forbidden-city','natural-wonders':'zhangjiajie',
 'cultural':'suzhou','modern':'shanghai',
 'beijing':'beijing','shanghai':'shanghai','xian':'xian','guilin':'guilin2','chengdu':'chengdu',
 'hangzhou':'west-lake','suzhou':'suzhou','nanjing':'nanjing','cities':'neon',
 'best-time-to-visit':'terraces','cheap-flights-china-2025':'flights','china-esim-vpn-guide-2026':'esim',
 'china-high-speed-rail-guide-2026':'hsr','china-itinerary-2-weeks-2026':'zhangjiajie',
 'china-payment-apps-guide-2026':'neon','china-safety-tips-2026':'safety','china-travel-cost-2026':'bund',
 'china-travel-insurance-guide-2025':'insurance','china-visa-requirements-2025':'flatlay',
 'chinese-new-year-2025-travel-guide':'cny','cultural-guide':'tea','food-dining':'dumplings',
 'travel-tips':'neon','blog':'neon','about':'summer-palace','contact':'neon',
 'privacy':'beijing','terms':'beijing',
}
GRAD = "linear-gradient(to top, rgba(12,10,9,0.78) 0%, rgba(12,10,9,0.38) 55%, rgba(12,10,9,0.30) 100%)"

def slug_of(path):
    return os.path.basename(os.path.dirname(path))

changed=0
for f in glob.glob('app/**/page.tsx', recursive=True):
    s = open(f, encoding='utf8').read()
    o = s
    slug = slug_of(f)

    # 1) light pastel gradient surfaces -> paper (50/100 tints only, strict boundary)
    s = re.sub(r'bg-gradient-to-br from-\w+-(?:50|100)\b[^"]*?\bto-\w+-(?:50|100)\b', 'bg-paper-100', s)

    # 2) hero: first <section> carrying a strong gradient + text-white -> photo hero
    def hero(m):
        tag, cls = m.group(0), m.group(1)
        cls2 = re.sub(r'\s*bg-gradient-to-\w+|\s*from-\S+|\s*via-\S+|\s*to-\S+', '', cls)
        cls2 += ' bg-cover bg-center'
        key = IMG.get(slug)
        if not key: return tag
        style = " style={{ backgroundImage: `%s, url(${IMAGES['%s']})` }}" % (GRAD, key)
        return tag.replace('className="%s"' % cls, 'className="%s"%s' % (cls2, style), 1)
    s = re.sub(r'<section className="([^"]*(?:bg-gradient|from-)[^"]*text-white[^"]*)"', hero, s, count=1)

    if 'IMAGES[' in s and "from '@/lib/images'" not in s:
        s = re.sub(r"(import .+ from 'lucide-react')", r"\1\nimport { IMAGES } from '@/lib/images'", s, count=1)

    # 3) decorative overlays on photo heros -> remove WHOLE element (both forms)
    s = re.sub(r'\n\s*<div className="absolute inset-0 bg-hero-pattern[^"]*"(?:/>|></div>|>[^<]*</div>)', '', s)
    s = re.sub(r'\n\s*<div className="absolute inset-0 bg-\[url[^\n]*?(?:/>|></div>|>[^<]*</div>)', '', s)

    # 4) legacy gradient text on dark -> jade tint
    s = re.sub(r'bg-gradient-to-r from-gold-\d+ to-yellow-\d+ bg-clip-text text-transparent', 'text-jade-300', s)
    s = re.sub(r'bg-gradient-to-br from-(?:chinese|primary)-50 to-gold-50', 'bg-jade-50', s)

    # 5) invented stats -> honest
    for a,b in [(r'1M\+','10+'),(r'Happy Travelers','Attractions Covered'),
                (r'500K\+','8'),(r'Monthly Readers','Cities Covered'),
                (r'150\+','13'),(r'Expert Articles','Travel Guides'),
                (r'500\+','10'),(r'50\+','8'),
                (r'4\.9/5','2026'),(r'Expert Rating','Up to date'),
                (r'👁\s*1[0-9]\.[0-9]K','Guide'),(r'15\.2K',''),(r'12\.8K',''),(r'2\.5K',''),
                (r'\(2\.3K reviews\)','Verified guide')]:
        s = re.sub(a,b,s)

    # 6) visible 2025 -> 2026 (skip slugs/hrefs)
    s = re.sub(r'>[^<]{0,120}?2025[^<]{0,120}?<',
               lambda m: m.group(0) if ('slug' in m.group(0) or 'href' in m.group(0)) else m.group(0).replace('2025','2026'), s)
    s = re.sub(r"(title|description):\s*'([^']*)'",
               lambda m: m.group(0).replace('2025','2026'), s)

    if s != o:
        open(f,'w',encoding='utf8').write(s); changed+=1
print('pages changed:', changed)
