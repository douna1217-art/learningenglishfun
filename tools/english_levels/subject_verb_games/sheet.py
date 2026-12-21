import sys
from PIL import Image
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
im = [Image.open(f).convert('RGB') for f in fs]; im = [i.resize((w, i.height * w // i.width)) for i in im]; h = max(i.height for i in im)
S = Image.new('RGB', (cols * w, -(-len(im) // cols) * h), '#888')
for k, i in enumerate(im): S.paste(i, (k % cols * w, k // cols * h))
S.save(out)
