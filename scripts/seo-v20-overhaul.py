#!/usr/bin/env python3
"""SEO v20 — version bump, meta tags, schema, footers."""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = '20.0'

PAGE_META = {
    'index.html': {
        'title': 'Pune Escorts — Verified Call Girls in Pune | Sneha Oswal',
        'desc': 'Looking for trusted Pune escorts? Sneha Oswal offers 12 photo-verified independent call girls in Koregaon Park, Baner, Hinjewadi, Wakad, Viman Nagar & Aundh. Discreet 24/7 booking since 2020.',
    },
    'services.html': {
        'title': 'Pune Escort Services — Outcalls, VIP & Dinner Dates | Sneha Oswal',
        'desc': 'Pune escort services: hotel outcalls, dinner dates, travel companions & VIP call girls. Verified, discreet booking across all Pune neighbourhoods — Sneha Oswal.',
    },
    'about.html': {
        'title': 'About Sneha Oswal — Pune Escorts Agency Since 2020',
        'desc': 'Meet Sneha Oswal — Pune\'s verified escorts agency since 2020. 512+ clients, photo-checked companions, zero data sharing. Learn why we are Pune\'s trusted call girls directory.',
    },
    'contact.html': {
        'title': 'Book Pune Escorts — WhatsApp & Phone 24/7 | Sneha Oswal',
        'desc': 'Book Pune escorts now via WhatsApp or phone. 15-minute confirmation, verified call girls, transparent rates. Sneha Oswal — discreet booking 24/7.',
    },
    'blog/index.html': {
        'title': 'Pune Escorts Guides — Safety, Rates & Areas | Sneha Oswal Blog',
        'desc': 'Free guides on booking Pune escorts: safety tips, area comparisons, rates, etiquette & VIP services. Expert resources by Sneha Oswal.',
    },
}

SERVICES_SCHEMA = '''    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                "name": "Pune Escort Services",
                "url": "https://snehaoswal.com/services.html",
                "description": "Hotel outcalls, dinner dates, travel companionship and VIP escorts in Pune.",
                "provider": {"@type": "LocalBusiness", "name": "Sneha Oswal", "telephone": "+91-7507864161", "url": "https://snehaoswal.com"},
                "areaServed": {"@type": "City", "name": "Pune"}
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://snehaoswal.com/"},
                    {"@type": "ListItem", "position": 2, "name": "Services", "item": "https://snehaoswal.com/services.html"}
                ]
            }
        ]
    }
    </script>'''

ABOUT_SCHEMA = '''    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "AboutPage",
                "name": "About Sneha Oswal — Pune Escorts",
                "url": "https://snehaoswal.com/about.html"
            },
            {
                "@type": "Organization",
                "name": "Sneha Oswal",
                "url": "https://snehaoswal.com",
                "foundingDate": "2020",
                "description": "Verified Pune escorts agency serving Maharashtra since 2020.",
                "email": "contact@snehaoswal.com",
                "telephone": "+91-7507864161"
            },
            {
                "@type": "LocalBusiness",
                "name": "Sneha Oswal — Pune Escorts",
                "telephone": "+91-7507864161",
                "address": {"@type": "PostalAddress", "addressLocality": "Pune", "addressRegion": "Maharashtra", "addressCountry": "IN"},
                "aggregateRating": {"@type": "AggregateRating", "ratingValue": "4.8", "reviewCount": "512"}
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://snehaoswal.com/"},
                    {"@type": "ListItem", "position": 2, "name": "About", "item": "https://snehaoswal.com/about.html"}
                ]
            }
        ]
    }
    </script>'''


def bump_version(content):
    return content.replace('v=19.0', f'v={V}')


def set_meta(content, title, desc):
    content = re.sub(r'<title>[^<]+</title>', f'<title>{title}</title>', content)
    content = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', content)
    return content


def upgrade_schema(path, content, new_schema):
    content = re.sub(r'<script type="application/ld\+json">.*?</script>\s*', '', content, count=1, flags=re.DOTALL)
    return content.replace('</head>', new_schema + '\n</head>', 1)


def fix_duplicate_fonts(content):
    seen = False
    lines = content.split('\n')
    out = []
    for line in lines:
        if 'fonts.googleapis.com/css2?family=Poppins' in line:
            if seen:
                continue
            seen = True
        out.append(line)
    return '\n'.join(out)


def process_file(rel_path):
    path = os.path.join(ROOT, rel_path)
    if not os.path.isfile(path):
        return
    with open(path, 'r', encoding='utf-8') as f:
        c = f.read()
    c = bump_version(c)
    c = fix_duplicate_fonts(c)
    if rel_path in PAGE_META:
        m = PAGE_META[rel_path]
        c = set_meta(c, m['title'], m['desc'])
    if rel_path == 'services.html':
        c = upgrade_schema(path, c, SERVICES_SCHEMA)
    if rel_path == 'about.html':
        c = upgrade_schema(path, c, ABOUT_SCHEMA)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(c)
    print(f'v20: {rel_path}')


def walk_html():
    for dirpath, _, files in os.walk(ROOT):
        if 'partials' in dirpath or 'scripts' in dirpath:
            continue
        for fn in files:
            if fn.endswith('.html') and fn != 'google853b743e5c0991c1.html':
                rel = os.path.relpath(os.path.join(dirpath, fn), ROOT)
                process_file(rel)


def main():
    walk_html()
    sw_path = os.path.join(ROOT, 'sw.js')
    with open(sw_path, 'r') as f:
        sw = f.read()
    sw = sw.replace("snehaoswal-v19", "snehaoswal-v20")
    sw = sw.replace('v=19.0', f'v={V}')
    with open(sw_path, 'w') as f:
        f.write(sw)
    print('v20 complete.')


if __name__ == '__main__':
    main()
