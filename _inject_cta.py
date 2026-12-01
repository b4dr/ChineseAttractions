import os

GYG_BJ = 'https://www.getyourguide.com/beijing-l189/?partner_id=UENNPLZ'
GYG_SH = 'https://www.getyourguide.com/shanghai-l194/?partner_id=UENNPLZ'
GYG_XA = 'https://www.getyourguide.com/xian-l303/?partner_id=UENNPLZ'
GYG_GW = 'https://www.getyourguide.com/great-wall-of-china-l2787/?partner_id=UENNPLZ'

# rel_dir -> (partner, url, heading, sub, cta)
MAP = {
 'attractions/great-wall-china': ('gyg', GYG_GW, "Walk the Great Wall — book your spot", "Skip-the-line tickets · Expert guides · Free cancellation", 'Book Great Wall tours'),
 'attractions/great-wall-mutianyu': ('gyg', GYG_GW, "Walk Mutianyu — the wall at its best", "Cable car up · Toboggan down · Free cancellation", 'Book Mutianyu tours'),
 'attractions/forbidden-city': ('gyg', GYG_BJ, "Enter the Forbidden City", "Timed-entry tickets · Expert guides · Free cancellation", 'Book Beijing tours'),
 'attractions/temple-of-heaven': ('gyg', GYG_BJ, "Visit the Temple of Heaven", "Morning tai chi · Expert guides · Free cancellation", 'Book Beijing tours'),
 'attractions/summer-palace': ('gyg', GYG_BJ, "Cruise the Summer Palace", "Lake boat ride · Expert guides · Free cancellation", 'Book Beijing tours'),
 'attractions/terracotta-army': ('gyg', GYG_XA, "Meet the 8,000 warriors", "Skip-the-line entry · Archaeologist guides · Free cancellation", "Book Xi'an tours"),
 'attractions/zhangjiajie-national-park': ('gyg', None, "See the Avatar mountains", "Glass bridge · Cable cars · Free cancellation", 'Book Zhangjiajie tours'),
 'attractions/li-river-cruise': ('gyg', None, "Cruise the Li River", "Karst scenery · Guilin to Yangshuo · Free cancellation", 'Book Li River cruises'),
 'attractions/giant-panda-base': ('gyg', None, "Meet the pandas up close", "Morning feeding time · Expert guides · Free cancellation", 'Book Chengdu tours'),
 'attractions/category/historical': ('gyg', None, "Book the experiences behind the history", "Expert-guided visits · Free cancellation", 'Browse China tours'),
 'cities/beijing': ('gyg', GYG_BJ, "Ready for Beijing?", "Forbidden City · Great Wall · Free cancellation", 'Book Beijing tours'),
 'cities/shanghai': ('gyg', GYG_SH, "Ready for Shanghai?", "The Bund · Yu Garden · Free cancellation", 'Book Shanghai tours'),
 'cities/xian': ('gyg', GYG_XA, "Ready for Xi'an?", "Terracotta Army · City wall · Free cancellation", "Book Xi'an tours"),
 'cities/chengdu': ('gyg', None, "Ready for Chengdu?", "Pandas · Hotpot · Free cancellation", 'Book Chengdu tours'),
 'cities/guilin': ('gyg', None, "Ready for Guilin?", "Li River · Rice terraces · Free cancellation", 'Book Guilin tours'),
 'cities/hangzhou': ('gyg', None, "Ready for Hangzhou?", "West Lake · Tea fields · Free cancellation", 'Book Hangzhou tours'),
 'cities/nanjing': ('gyg', None, "Ready for Nanjing?", "City wall · Purple Mountain · Free cancellation", 'Book Nanjing tours'),
 'cities/suzhou': ('gyg', None, "Ready for Suzhou?", "Classical gardens · Water towns · Free cancellation", 'Book Suzhou tours'),
 'blog/china-esim-vpn-guide-2026': ('saily', None, "Get connected before you fly", "Instant eSIM data · Works alongside your VPN · 5-minute setup", 'Get Saily eSIM'),
 'blog/china-travel-insurance-guide-2025': ('axa', None, "Insure the trip before you pack", "Medical cover · Cancellation protection · 24/7 assistance", 'Get AXA cover'),
 'blog/cheap-flights-china-2025': ('tripcom', None, "Find your flight to China", "Best fares · Hotels · Train tickets — all in one place", 'Search on Trip.com'),
 'blog/china-travel-cost-2026': ('tripcom', None, "Lock in your China bookings", "Flights · Hotels · Train tickets · Best prices", 'Compare on Trip.com'),
 'blog/china-high-speed-rail-guide-2026': ('tripcom', None, "Book China train tickets easily", "English interface · Seat selection · Instant confirmation", 'Book on Trip.com'),
 'blog/china-itinerary-2-weeks-2026': ('gyg', None, "Turn this itinerary into bookings", "Skip-the-line tickets · Expert guides · Free cancellation", 'Browse China tours'),
 'blog/china-visa-requirements-2025': ('gyg', None, "Visa sorted? Book the fun part", "Top-rated tours · Free cancellation", 'Browse China tours'),
 'blog/chinese-new-year-2025-travel-guide': ('gyg', None, "Experience CNY with locals", "Temple fairs · Family dinners · Free cancellation", 'Browse China tours'),
 'blog/china-safety-tips-2026': ('axa', None, "Travel smart — and insured", "Medical cover · 24/7 assistance · Trip protection", 'Get AXA cover'),
 'blog/china-payment-apps-guide-2026': ('saily', None, "Get connected first — apps follow", "Instant eSIM data · Set up before you land", 'Get Saily eSIM'),
 'blog/best-time-to-visit': ('gyg', None, "Picked your season? Book ahead", "Top-rated tours · Free cancellation", 'Browse China tours'),
 'blog/cultural-guide': ('gyg', None, "Go deeper with a local guide", "Cultural tours · Free cancellation", 'Browse China tours'),
 'blog/food-dining': ('gyg', None, "Eat your way through China", "Food tours · Cooking classes · Free cancellation", 'Browse food tours'),
 'blog/travel-tips': ('gyg', None, "Tips saved? Now book smart", "Top-rated tours · Free cancellation", 'Browse China tours'),
}

IMPORT = "import InlineBookCTA from '@/components/InlineBookCTA'\n"
done, miss = [], []
for root, _, files in os.walk('app'):
    for f in files:
        if f != 'page.tsx':
            continue
        p = os.path.join(root, f)
        rel = os.path.dirname(os.path.relpath(p, 'app')).replace(os.sep, '/')
        if rel not in MAP:
            miss.append(rel)
            continue
        partner, url, heading, sub, cta = MAP[rel]
        s = open(p, encoding='utf-8').read()
        if 'InlineBookCTA' in s:
            continue
        i = s.find('</section>')
        if i < 0:
            miss.append(rel + ' NOSECTION')
            continue
        u = '' if url is None else ' url="' + url + '"'
        jsx = ('<InlineBookCTA partner="' + partner + '"' + u + ' heading="' + heading +
               '" sub="' + sub + '" cta="' + cta + '" />\n\n      ')
        s = s[:i + 10] + '\n      ' + jsx + s[i + 10:]
        idx = s.rfind('import ')
        eol = s.find('\n', idx)
        s = s[:eol + 1] + IMPORT + s[eol + 1:]
        open(p, 'w', encoding='utf-8').write(s)
        done.append(rel)

print('injected:', len(done))
print('skipped/missed:', miss)
