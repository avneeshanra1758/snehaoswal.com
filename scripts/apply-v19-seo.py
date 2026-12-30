#!/usr/bin/env python3
"""Apply v19 SEO upgrades across HTML pages."""
import re
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = '19.0'

ASSET_HEAD_ROOT = f'''    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.min.css?v={V}">
    <link rel="stylesheet" href="css/overhaul.min.css?v={V}">'''

ASSET_HEAD_BLOG = ASSET_HEAD_ROOT.replace('href="css/', 'href="../css/')

SCRIPTS_ROOT = f'''    <script src="js/site-config.min.js?v={V}" defer></script>
    <script src="js/main.min.js?v={V}" defer></script>'''

SCRIPTS_BLOG = f'''    <script src="../js/site-config.min.js?v={V}" defer></script>
    <script src="../js/main.min.js?v={V}" defer></script>'''

BREADCRUMB = '''    <nav aria-label="Breadcrumb" class="breadcrumb-nav">
        <div class="container">
            <ol class="breadcrumb">
                <li><a href="{home}">Home</a></li>
                <li class="sep">/</li>
                {middle}
                <li class="current">{current}</li>
            </ol>
        </div>
    </nav>'''

def breadcrumb_html(home, parts):
    """parts: list of (label, url) before current; last item is current text only."""
    middle = ''
    for label, url in parts:
        middle += f'<li><a href="{url}">{label}</a></li>\n                <li class="sep">/</li>\n                '
    return BREADCRUMB.format(home=home, middle=middle, current=parts[-1][0] if not parts else '')

AREAS = {
    'koregaon-park-escorts.html': {
        'title': 'Koregaon Park Escorts | Premium Call Girls Pune — Sneha Oswal',
        'desc': 'Verified Koregaon Park escorts for hotel outcalls near KP lounges & Marriott. Premium Pune call girls — discreet booking 24/7 with Sneha Oswal.',
        'area': 'Koregaon Park',
        'geo_name': 'Koregaon Park, Pune',
        'lat': 18.5362, 'lng': 73.8958,
    },
    'baner-escorts.html': {
        'title': 'Baner Escorts | High-Profile Call Girls Pune — Sneha Oswal',
        'desc': 'Elite Baner escorts for IT executives & hotel visits. Verified independent call girls in Baner Pune — fast WhatsApp booking, transparent rates.',
        'area': 'Baner',
        'geo_name': 'Baner, Pune',
        'lat': 18.5590, 'lng': 73.7799,
    },
    'hinjewadi-escorts.html': {
        'title': 'Hinjewadi Escorts | IT Park Call Girls Pune — Sneha Oswal',
        'desc': 'Hinjewadi escorts near Phase 1–3 IT parks. Professional Pune call girls for post-work outcalls — verified profiles, 24/7 concierge.',
        'area': 'Hinjewadi',
        'geo_name': 'Hinjewadi, Pune',
        'lat': 18.5912, 'lng': 73.7389,
    },
    'wakad-escorts.html': {
        'title': 'Wakad Escorts | Independent Call Girls Pune — Sneha Oswal',
        'desc': 'Wakad escorts for residence & hotel outcalls. Popular independent call girls in Wakad Pune — discreet service since 2020.',
        'area': 'Wakad',
        'geo_name': 'Wakad, Pune',
        'lat': 18.5998, 'lng': 73.7643,
    },
    'viman-nagar-escorts.html': {
        'title': 'Viman Nagar Escorts | Airport Call Girls Pune — Sneha Oswal',
        'desc': 'Viman Nagar escorts near Pune Airport for business travellers. Verified call girls with fast layover & hotel outcall booking.',
        'area': 'Viman Nagar',
        'geo_name': 'Viman Nagar, Pune',
        'lat': 18.5679, 'lng': 73.9143,
    },
    'aundh-escorts.html': {
        'title': 'Aundh Escorts | Sophisticated Call Girls Pune — Sneha Oswal',
        'desc': 'Refined Aundh escorts for café dates & boutique hotel visits. Premium Pune call girls — elegant companions, complete discretion.',
        'area': 'Aundh',
        'geo_name': 'Aundh, Pune',
        'lat': 18.5590, 'lng': 73.8070,
    },
}

def area_schema(slug, data):
    url = f'https://snehaoswal.com/{slug}'
    return f'''    <script type="application/ld+json">
    {{
        "@context": "https://schema.org",
        "@graph": [
            {{
                "@type": "LocalBusiness",
                "@id": "{url}#business",
                "name": "Sneha Oswal — {data['area']} Escorts",
                "url": "{url}",
                "telephone": "+91-7507864161",
                "email": "contact@snehaoswal.com",
                "image": "https://snehaoswal.com/images/banner-1.avif",
                "priceRange": "₹₹",
                "address": {{
                    "@type": "PostalAddress",
                    "addressLocality": "{data['area']}",
                    "addressRegion": "Maharashtra",
                    "addressCountry": "IN"
                }},
                "geo": {{ "@type": "GeoCoordinates", "latitude": {data['lat']}, "longitude": {data['lng']} }},
                "areaServed": {{ "@type": "Place", "name": "{data['geo_name']}" }},
                "openingHoursSpecification": {{
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
                    "opens": "00:00",
                    "closes": "23:59"
                }},
                "parentOrganization": {{ "@type": "Organization", "name": "Sneha Oswal", "url": "https://snehaoswal.com" }}
            }},
            {{
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {{ "@type": "ListItem", "position": 1, "name": "Home", "item": "https://snehaoswal.com/" }},
                    {{ "@type": "ListItem", "position": 2, "name": "Pune Escorts", "item": "https://snehaoswal.com/#gallery" }},
                    {{ "@type": "ListItem", "position": 3, "name": "{data['area']} Escorts", "item": "{url}" }}
                ]
            }}
        ]
    }}
    </script>'''

def replace_styles_scripts(content, is_blog=False, extra_css=None):
    prefix = '../' if is_blog else ''
    head_block = (ASSET_HEAD_BLOG if is_blog else ASSET_HEAD_ROOT)
    if extra_css:
        head_block += f'\n    <link rel="stylesheet" href="{prefix}css/{extra_css}?v={V}">'

    content = re.sub(
        r'(?:<link rel="icon"[^>]+>\s*)?'
        r'(?:<link rel="preconnect"[^>]+>\s*){0,2}'
        r'(?:<link href="https://fonts\.googleapis\.com/css2\?family=Poppins[^>]+>\s*)?'
        r'<link rel="stylesheet" href="[^"]*styles(?:\.min)?\.css[^"]*">\s*'
        r'<link rel="stylesheet" href="[^"]*overhaul(?:\.min)?\.css[^"]*">'
        r'(?:\s*<link rel="stylesheet" href="[^"]*area-pages(?:\.min)?\.css[^"]*">)?'
        r'(?:\s*<link rel="stylesheet" href="[^"]*legal-pages(?:\.min)?\.css[^"]*">)?',
        head_block,
        content, count=1
    )
    content = re.sub(
        r'<script src="[^"]*site-config(?:\.min)?\.js[^"]*"></script>\s*'
        r'(?:<script src="[^"]*site-config(?:\.min)?\.js[^"]*"></script>\s*)?'
        r'<script src="[^"]*main(?:\.min)?\.js[^"]*"></script>\s*'
        r'(?:<script src="[^"]*main(?:\.min)?\.js[^"]*"></script>\s*)?',
        SCRIPTS_BLOG if is_blog else SCRIPTS_ROOT,
        content
    )
    return content


def upgrade_generic(path, is_blog=False, extra_css=None):
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    c = replace_styles_scripts(c, is_blog=is_blog, extra_css=extra_css)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f'Assets: {os.path.relpath(path, ROOT)}')


def inject_after_header(content, snippet):
    if snippet.strip() in content:
        return content
    return re.sub(r'(</header>\s*)', r'\1\n' + snippet + '\n', content, count=1)

def update_area_page(filename):
    path = os.path.join(ROOT, filename)
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    data = AREAS[filename]
    c = re.sub(r'<title>[^<]+</title>', f'<title>{data["title"]}</title>', c)
    c = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{data["desc"]}">', c)
    c = re.sub(r'<meta name="keywords"[^>]+>\s*', '', c)
    c = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{data["title"]}">', c)
    c = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{data["desc"]}">', c)
    if 'application/ld+json' not in c:
        c = c.replace('</head>', area_schema(filename, data) + '\n</head>')
    c = replace_styles_scripts(c, extra_css='area-pages.min.css')
    bc = '''    <nav aria-label="Breadcrumb" class="breadcrumb-nav">
        <div class="container">
            <ol class="breadcrumb">
                <li><a href="/">Home</a></li>
                <li class="sep">/</li>
                <li><a href="/#gallery">Pune Escorts</a></li>
                <li class="sep">/</li>
                <li class="current">''' + data['area'] + ''' Escorts</li>
            </ol>
        </div>
    </nav>'''
    c = inject_after_header(c, bc)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f'Updated {filename}')


def main():
    for fn in AREAS:
        update_area_page(fn)

    inner = ['contact.html', 'about.html', 'services.html',
             'privacy-policy.html', 'terms-of-service.html', 'disclaimer.html',
             'refund-policy.html', 'contact-policy.html']
    for fn in inner:
        extra = 'legal-pages.min.css' if 'policy' in fn or fn in ('disclaimer.html', 'terms-of-service.html') else None
        upgrade_generic(os.path.join(ROOT, fn), extra_css=extra)

    blog_dir = os.path.join(ROOT, 'blog')
    for fn in os.listdir(blog_dir):
        if fn.endswith('.html'):
            upgrade_generic(os.path.join(blog_dir, fn), is_blog=True)

    print('All pages upgraded to v19 assets.')


AREA_UNIQUE = {
    'koregaon-park-escorts.html': '''<h2>Premium Koregaon Park Escort Service</h2>
                <p>Koregaon Park is Pune's upscale nightlife corridor — and our KP companions match that energy. From JW Marriott dinner dates to private lounge evenings, <a href="/" class="pune-escorts-link">Pune escorts</a> listed here are VIP-tier, English-fluent and hotel-outcall ready.</p>
                <p>We dispatch fastest to KP, Kalyani Nagar and Mundhwa hotels. Typical clients include business travellers, expats and locals who want polished companionship without classified-ad risk. Every Koregaon Park escort is photo-verified weekly.</p>
                <h3>Why Book KP Escorts Through Sneha Oswal?</h3>
                <ul>
                    <li>15-minute average confirmation via WhatsApp</li>
                    <li>Companions experienced with five-star hotel protocols</li>
                    <li>Complete discretion — no client data stored beyond booking</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Koregaon Park escorts now →</a></p>''',
    'baner-escorts.html': '''<h2>High-Profile Baner Escort Service</h2>
                <p>Baner's IT corridor demands companions who understand corporate culture. Our Baner escorts are articulate, punctual and comfortable at startup dinners, terrace bars and executive residences across Balewadi High Street.</p>
                <p>Post-work bookings from Hinjewadi commuters are our busiest Baner slot (7–10 PM). We match you with <a href="/" class="pune-escorts-link">call girls in Pune</a> who speak fluent English and respect strict confidentiality — ideal for visiting consultants and founders.</p>
                <h3>Baner Booking Advantages</h3>
                <ul>
                    <li>Fastest response in Baner–Aundh belt</li>
                    <li>Corporate-friendly companions for client dinners</li>
                    <li>Transparent rates quoted before dispatch</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Baner escorts now →</a></p>''',
    'hinjewadi-escorts.html': '''<h2>Hinjewadi IT Park Escort Service</h2>
                <p>Hinjewadi Phase 1–3 generates Pune's highest volume of post-shift bookings. Our Hinjewadi escorts understand IT schedules — late evenings, overnight stays near Blue Ridge and quick sessions before early flights.</p>
                <p>Whether you're in a service apartment near Rajiv Gandhi Infotech Park or a hotel off the expressway, verified <a href="/" class="pune-escorts-link">Pune call girls</a> reach you discreetly. No stock photos, no bait-and-switch.</p>
                <h3>Popular Hinjewadi Services</h3>
                <ul>
                    <li>After-work outcalls (7 PM – midnight)</li>
                    <li>Overnight companions for weekend stays</li>
                    <li>Residence visits in Hinjewadi–Wakad belt</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Hinjewadi escorts now →</a></p>''',
    'wakad-escorts.html': '''<h2>Independent Wakad Escort Service</h2>
                <p>Wakad blends residential comfort with active nightlife along the Mumbai Highway. Our Wakad escorts specialise in relaxed, genuine GFE-style bookings — popular with locals who prefer home outcalls over hotels.</p>
                <p>Rates in Wakad are competitive without compromising verification standards. Each <a href="/" class="pune-escorts-link">independent escort in Pune</a> on this page is individually screened, with recent photos and clear duration pricing.</p>
                <h3>Why Clients Choose Wakad</h3>
                <ul>
                    <li>Lower travel time for Wakad–Hinjewadi residents</li>
                    <li>Flexible 1-hour to overnight durations</li>
                    <li>Repeat-client discounts available</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Wakad escorts now →</a></p>''',
    'viman-nagar-escorts.html': '''<h2>Viman Nagar &amp; Airport Escort Service</h2>
                <p>Business travellers landing at Pune Airport need fast, reliable companionship. Viman Nagar escorts from Sneha Oswal average 20-minute arrival times to airport hotels — ideal for tight layovers and delayed-flight downtime.</p>
                <p>Our Viman Nagar team includes multilingual companions suited to international guests. Book via WhatsApp before landing; we'll confirm while you're in transit. All <a href="/" class="pune-escorts-link">Pune escorts</a> in this zone are verified with live photos.</p>
                <h3>Airport-Area Highlights</h3>
                <ul>
                    <li>Fastest dispatch near Lohegaon Airport</li>
                    <li>Layover-friendly 2-hour minimum bookings</li>
                    <li>English-first communication for travellers</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Viman Nagar escorts now →</a></p>''',
    'aundh-escorts.html': '''<h2>Sophisticated Aundh Escort Service</h2>
                <p>Aundh's café culture and boutique hotels attract clients who want refined, conversation-first companionship. Our Aundh escorts excel at cultural outings, Diner's Club evenings and low-key private dates.</p>
                <p>Unlike rushed classified listings, Sneha Oswal Aundh companions are selected for elegance and emotional intelligence. Perfect for gentlemen who value discretion over flash — with the same <a href="/" class="pune-escorts-link">verified Pune escort</a> standards as our KP division.</p>
                <h3>Aundh Service Notes</h3>
                <ul>
                    <li>Ideal for dinner-and-date packages</li>
                    <li>Covers Aundh, Pashan and University Road</li>
                    <li>Advance booking recommended on weekends</li>
                </ul>
                <p><a href="contact.html" class="area-link">Book Aundh escorts now →</a></p>''',
}


def trim_area_content():
    for fn, body in AREA_UNIQUE.items():
        path = os.path.join(ROOT, fn)
        with open(path, 'r', encoding='utf-8') as f:
            c = f.read()
        c = re.sub(
            r'<div class="area-description">.*?</div>\s*\n\s*<!-- Featured',
            f'<div class="area-description">\n                {body}\n            </div>\n\n            <!-- Featured',
            c, count=1, flags=re.DOTALL
        )
        with open(path, 'w', encoding='utf-8') as f:
            f.write(c)
        print(f'Trimmed content: {fn}')


if __name__ == '__main__':
    main()
    trim_area_content()

