"""Gera o quadro-chave 16:9 a partir de uma foto de referencia (OpenRouter chat + imagem).
Uso: python gerar_quadro.py <referencia.jpg> <saida.png> <prompt.txt> [modelo]
A chave vem de ~/.config/labrego/openrouter.key e nunca e impressa.
"""
import base64, json, mimetypes, sys, urllib.request, urllib.error
from pathlib import Path

ref, saida, prompt_arq = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
modelo = sys.argv[4] if len(sys.argv) > 4 else "google/gemini-nano-banana-2.1"
chave = (Path.home() / ".config" / "labrego" / "openrouter.key").read_text().strip()
prompt = Path(prompt_arq).read_text(encoding="utf-8")
tipo = mimetypes.guess_type(ref)[0] or "image/jpeg"
img = f"data:{tipo};base64," + base64.b64encode(Path(ref).read_bytes()).decode()

corpo = {
    "model": modelo,
    "modalities": ["image", "text"],
    "image_config": {"aspect_ratio": "16:9"},
    "usage": {"include": True},
    "messages": [{"role": "user", "content": [
        {"type": "image_url", "image_url": {"url": img}},
        {"type": "text", "text": prompt},
    ]}],
}
req = urllib.request.Request(
    "https://openrouter.ai/api/v1/chat/completions",
    data=json.dumps(corpo).encode(), method="POST",
    headers={"Content-Type": "application/json", "Authorization": f"Bearer {chave}", "X-Title": "site"},
)
try:
    with urllib.request.urlopen(req, timeout=300) as r:
        resp = json.loads(r.read())
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read().decode(errors='replace')[:600]}")

msg = resp["choices"][0]["message"]
imgs = msg.get("images") or []
if not imgs:
    sys.exit(f"Sem imagem na resposta. Texto: {str(msg.get('content'))[:400]}")
url = imgs[0]["image_url"]["url"]
cab, b64 = url.split(",", 1)
ext = ".jpg" if "jpeg" in cab else ".webp" if "webp" in cab else ".png"
saida = saida.with_suffix(ext)
saida.parent.mkdir(parents=True, exist_ok=True)
saida.write_bytes(base64.b64decode(b64))
custo = (resp.get("usage") or {}).get("cost")
print(f"OK: {saida} custo: US$ {custo}")
