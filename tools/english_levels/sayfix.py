# A tap that interrupts the voice: the old line must never take the sound back (it froze the game). A stalled voice also lets the game go on.
def fix(s):
    if 'me = ++SAYN' in s: return s.replace('++still > 8)', '++still > 20)')  # built from a page that is already repaired
    def r(a, b):
        nonlocal s
        assert s.count(a) == 1, (a, s.count(a)); s = s.replace(a, b)
    r('  function say(key, cb) {\n    var my = run, done = false,', '  var SAYN = 0;\n  function say(key, cb) {\n    var my = run, me = ++SAYN, done = false,')
    r('function fin() { if (done || my !== run) return; done = true;', 'function fin() { if (done || my !== run || me !== SAYN) return; done = true;')
    r('if (cb) wait(function () { if (my === run) cb(); }, 350); }', 'if (cb) wait(function () { if (my === run && me === SAYN) cb(); }, 350); }')
    r('    player.onended = fin;\n', '    player.onended = fin;\n    var at0 = -1, still = 0, dog = setInterval(function () { if (done || my !== run || me !== SAYN) return clearInterval(dog); if (paused) return; if (player.ended) return fin(); if (player.paused) return; if (player.currentTime !== at0) { at0 = player.currentTime; still = 0; } else if (++still > 20) fin(); }, 500);\n')
    return s
