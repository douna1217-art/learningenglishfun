#!/usr/bin/env python3
# Puts the kit's current start-screen style (hero.css) and backgrounds (themes.js) into pages that already have the start screen.
# Usage: python3 tools/english_level_kit/refresh_hero.py site/english/g3-plurals.html ...
import os, re, sys
H = os.path.dirname(os.path.abspath(__file__))
CSS = open(os.path.join(H, 'hero.css')).read()
TH = open(os.path.join(H, 'themes.js')).read()
def refresh(s):
    a = s.index('/* start screen: '); b = s.index('.wrap .stage.hero{width:min(', a); b = s.index('\n', s.rindex('.wrap .stage.hero{width:min(', a, s.index('</style>', a))) + 1
    s = s[:a] + CSS + s[b:]
    a = s.index("  // the start screen's background"); b = s.index('    return h;\n  }\n', s.index('function heroStars', a)) + len('    return h;\n  }\n')
    return s[:a] + TH + s[b:]
if __name__ == '__main__':
    for f in sys.argv[1:]:
        s = open(f).read(); open(f, 'w').write(refresh(s)); print('refreshed', f)
