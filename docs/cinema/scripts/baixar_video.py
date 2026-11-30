"""Baixa um video ja gerado no OpenRouter pelo ID do job (sem custo). Uso: python baixar_video.py <job> <saida.mp4>"""
import json, sys, urllib.request
from pathlib import Path
jid, saida = sys.argv[1], Path(sys.argv[2])
chave = (Path.home() / ".config" / "labrego" / "openrouter.key").read_text().strip()
def get(url, bruto=False):
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {chave}"})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = r.read()
    return d if bruto else json.loads(d)
base = "https://openrouter.ai/api/v1"
st = get(f"{base}/videos/{jid}")
print("status:", st.get("status"), "| uso:", json.dumps(st.get("usage")))
urls = st.get("unsigned_urls") or [f"/videos/{jid}/content?index=0"]
u = urls[0] if urls[0].startswith("http") else base + urls[0]
dados = get(u, bruto=True)
saida.write_bytes(dados)
print(f"OK: {saida} ({len(dados)/1e6:.1f} MB)")
