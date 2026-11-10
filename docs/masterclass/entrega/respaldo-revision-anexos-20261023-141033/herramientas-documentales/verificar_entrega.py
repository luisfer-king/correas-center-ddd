from pathlib import Path
import json,hashlib,subprocess,re,xml.etree.ElementTree as ET
from datetime import datetime
from zoneinfo import ZoneInfo
from pypdf import PdfReader
P=Path(__file__).resolve().parent.parent
C=json.loads((P/'_tmp/corte-inicial.json').read_text(encoding='utf-8'))
changed=[]
for name,old in C['hashes_externos'].items():
 f=Path(name)
 if not f.is_file() or hashlib.sha256(f.read_bytes()).hexdigest()!=old:changed.append(name)
status=subprocess.check_output(['git','-c','core.quotepath=false','status','--porcelain=v1','--untracked-files=all']).decode('utf-8')
initial_lines=C['git'].splitlines()
# Git inicial tiene rutas Unicode escapadas: comparar también en su formato inicial.
raw=subprocess.check_output(['git','status','--porcelain=v1','--untracked-files=all']).decode('utf-8')
outside=[x for x in raw.splitlines() if 'docs/masterclass/entrega/' not in x]
initial_outside=[x for x in initial_lines if 'docs/masterclass/entrega/' not in x]
expected=['diagnostico-arquitectura.md','trabajo-masterclass.md','arquitectura.mmd','despliegue-propuesto.mmd','arquitectura.svg','arquitectura.png','despliegue-propuesto.svg','despliegue-propuesto.png','guion-exposicion.md','pendientes-cierre.md','Trabajo-Masterclass-Correas-Center.pdf','Trabajo-Masterclass-Correas-Center.html']
missing=[n for n in expected if not(P/n).is_file()]
reader=PdfReader(P/'Trabajo-Masterclass-Correas-Center.pdf')
text='\n'.join(page.extract_text() or '' for page in reader.pages)
html=(P/'Trabajo-Masterclass-Correas-Center.html').read_text(encoding='utf-8')
for n in ['arquitectura','despliegue-propuesto']:ET.fromstring((P/(n+'.svg')).read_text(encoding='utf-8'))
layout=json.loads((P/'_tmp/revision-layout.json').read_text())
result={'fecha':datetime.now(ZoneInfo('America/La_Paz')).isoformat(),'rama_sin_cambio':subprocess.check_output(['git','branch','--show-current']).decode().strip()==C['rama'],'commit_sin_cambio':subprocess.check_output(['git','rev-parse','HEAD']).decode().strip()==C['commit'],'archivos_externos_con_huella':len(C['hashes_externos']),'huellas_externas_modificadas':changed,'estado_git_externo_igual':outside==initial_outside,'archivos_faltantes':missing,'paginas_pdf':len(reader.pages),'paginas_A4':all(abs(float(x.mediabox.width)-595.28)<1 and abs(float(x.mediabox.height)-841.89)<1 for x in reader.pages),'solapamientos_layout':[x['page'] for x in layout if x['overlap']],'imagenes_incorporadas':html.count('data:image/svg+xml;base64,')==2,'html_sin_scripts_externos':not re.search(r'<script\b|<(?:img|link)\b[^>]*(?:src|href)=["\']https?://',html),'titulos_decisiones_pdf':all(f'D{i}.' in text for i in range(1,6)),'archivos_entrega':{n:(P/n).stat().st_size for n in expected if(P/n).exists()}}
result['revision_visual']={'paginas_inspeccionadas':list(range(1,9)),'renders':'_tmp/lectura-final-1.png a lectura-final-8.png','resultado':'Texto y diagramas legibles, sin cortes ni solapamientos detectados'}
(P/'_tmp/verificacion-final.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(result,ensure_ascii=False,indent=2))
