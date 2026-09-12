from pathlib import Path
import shutil,subprocess,tempfile,sys
p=Path(__file__).resolve().parents[1];cc=shutil.which('cc') or shutil.which('gcc') or shutil.which('clang')
if not cc:sys.exit('C compiler not installed; native host test NOT RUN')
with tempfile.TemporaryDirectory() as tmp:
 binary=Path(tmp)/'core_test'
 subprocess.run([cc,'-std=c11','-Wall','-Wextra','-Werror','-pedantic','-fsanitize=undefined','-fno-sanitize-recover=all',str(p/'native/core.c'),str(p/'native/host_test.c'),'-o',str(binary)],check=True)
 subprocess.run([str(binary)],check=True)
