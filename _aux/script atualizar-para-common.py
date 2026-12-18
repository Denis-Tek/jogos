import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOGO = ROOT / "jogos.json"
COMMON_TAG = '<script src="../common.js" defer></script>'


def salvar_utf8_preservando_eol(caminho: Path, texto: str) -> None:
    caminho.write_bytes(texto.encode("utf-8"))


def atualizar_jogo(html_path: Path, dry_run: bool = False) -> str:
    conteudo = html_path.read_bytes().decode("utf-8")

    # 1. Já usa ../common.js
    if re.search(
        r'<script[^>]+src=["\']\.\./common\.js["\'][^>]*>\s*</script>',
        conteudo,
        re.IGNORECASE,
    ):
        return "já atualizado"

    quebra = "\r\n" if "\r\n" in conteudo else "\n"

    # 2. Substitui referência existente a ../pwa-fix.js por ../common.js
    novo_conteudo, substituicoes = re.subn(
        r'^([ \t]*)<script[^>]+src=["\']\.\./pwa-fix\.js["\'][^>]*>\s*</script>',
        lambda m: f"{m.group(1)}{COMMON_TAG}",
        conteudo,
        count=1,
        flags=re.IGNORECASE | re.MULTILINE,
    )
    if substituicoes > 0:
        if not dry_run:
            salvar_utf8_preservando_eol(html_path, novo_conteudo)
        return "substituído"

    # 3. Fallback: insere antes de </head>
    match_head_end = re.search(r'^([ \t]*)</head>', conteudo, flags=re.IGNORECASE | re.MULTILINE)
    if match_head_end:
        indent = match_head_end.group(1) + "  "
        bloco = f"{indent}{COMMON_TAG}{quebra}{match_head_end.group(0)}"
        novo_conteudo = conteudo[:match_head_end.start()] + bloco + conteudo[match_head_end.end():]
        if not dry_run:
            salvar_utf8_preservando_eol(html_path, novo_conteudo)
        return "inserido antes de </head>"

    return "sem <head> encontrado"


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Substitui ../pwa-fix.js por ../common.js nos jogos listados em jogos.json"
    )
    parser.add_argument("--dry-run", action="store_true", help="Simula a execução sem alterar arquivos")
    args = parser.parse_args()

    if not CATALOGO.exists():
        print(f"Erro: {CATALOGO} não encontrado.")
        return

    dados = json.loads(CATALOGO.read_bytes().decode("utf-8"))
    jogos = dados if isinstance(dados, list) else dados.get("jogos", [])

    resumo = {
        "substituído": 0,
        "inserido antes de </head>": 0,
        "já atualizado": 0,
        "ausente": 0,
    }

    for jogo in jogos:
        url = jogo.get("url", "").strip()
        if not url:
            continue
        rel = url.lstrip("./")
        alvo = (ROOT / rel / "index.html") if url.endswith("/") else (ROOT / rel)

        if not alvo.exists():
            print(f"[AVISO] Arquivo não encontrado: {alvo}")
            resumo["ausente"] += 1
            continue

        status = atualizar_jogo(alvo, dry_run=args.dry_run)
        resumo[status] = resumo.get(status, 0) + 1
        prefixo = "[SIMULAÇÃO] " if args.dry_run else ""
        print(f"{prefixo}[{status.upper()}] {alvo.relative_to(ROOT)}")

    print("\nResumo:", resumo)


if __name__ == "__main__":
    main()
