cd "$(dirname "$0")"; python3 mkdata.py > mk.log && python3 genwb.py && python3 build.py && python3 -c "
s=open('games.html').read(); i=s.rindex('<script>'); open('j.js','w').write(s[i+8:s.index('</script>',i)])" && node --check j.js
