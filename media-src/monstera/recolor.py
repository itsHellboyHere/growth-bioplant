# Monstera ke gamle ka atlas → Growth Bioplant rang (terracotta gamla, akhrot stand)
# python3 recolor.py <scene folder>/textures/material_baseColor.png → material_baseColor_terra.png
import sys
import numpy as np
from PIL import Image
src = sys.argv[1] if len(sys.argv) > 1 else 'material_baseColor.png'
im = np.asarray(Image.open(src).convert('RGB').resize((2048, 2048), Image.LANCZOS)).astype(np.float32) / 255
mx = im.max(2); mn = im.min(2); sat = (mx - mn) / (mx + 1e-5); L = im.mean(2)
ceramic = np.clip((0.32 - sat) / 0.12, 0, 1) * np.clip((L - 0.3) / 0.15, 0, 1)   # safed ceramic
terra = np.array([0.66, 0.33, 0.21])                                                # mitti/terracotta
ref = np.median(L[ceramic > 0.9])
shade = np.clip(0.75 + 0.5 * (L / ref - 1), 0.5, 1.12)[..., None]
wood = np.clip((sat - 0.3) / 0.15, 0, 1) * (1 - ceramic)                            # laal lakdi
out = im * (1 - ceramic[..., None]) + terra * shade * ceramic[..., None]
out = out * (1 - wood[..., None]) + im * np.array([0.6, 0.52, 0.48]) * wood[..., None]
Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8)).save('material_baseColor_terra.png')
