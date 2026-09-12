"""Rebuild browser core using clang's wasm32 target. No downloads."""
from pathlib import Path
import shutil,subprocess,sys
p=Path(__file__).resolve().parents[1];cc=shutil.which('clang')
if not cc:sys.exit('clang with wasm32 target is required; prebuilt public/core.wasm is included')
cmd=[cc,'--target=wasm32','-O2','-nostdlib',str(p/'native/core.c'),'-Wl,--no-entry']
cmd += ['-Wl,--export='+n for n in ['lab_reset','lab_touch','lab_x','lab_y','lab_down','lab_presses']]
cmd += ['-o',str(p/'public/core.wasm')];subprocess.run(cmd,check=True);print('Rebuilt public/core.wasm from native/core.c')
