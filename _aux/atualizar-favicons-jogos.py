import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CATALOGO = ROOT / "jogos.json"
FAVICON_TAG = '<link rel="icon" href="../favicon.ico" sizes="16x16 32x32 48x48" type="image/x-icon" />'


def salvar_utf8_preservando_eol(caminho: Path, texto: str) -> None:
    caminho.write_bytes(texto.encode("utf-8"))


def atualizar_jogo(html_path: Path, dry_run: bool = False) -> str:
    conteudo = html_path.read_bytes().decode("utf-8")

    # 1. Já aponta para ../favicon.ico
    if re.search(
        r'<link[^>]+rel=["\'](?:shortcut )?icon["\'][^>]+href=["\']\.\./favicon\.ico["\']',
        conteudo,
        re.IGNORECASE,
    ):
        return "já atualizado"

    quebra = "\r\n" if "\r\n" in conteudo else "\n"

    # 2. Substitui eventual <link rel="icon" ...> existente no jogo interno
    novo_conteudo, substituicoes = re.subn(
        r'^([ \t]*)<link[^>]+rel=["\'](?:shortcut )?icon["\'][^>]*>\r?\n?',
        lambda m: f"{m.group(1)}{FAVICON_TAG}{quebra}",
        conteudo,
        count=1,
        flags=re.IGNORECASE | re.MULTILINE,
    )
    if substituicoes > 0:
        if not dry_run:
            salvar_utf8_preservando_eol(html_path, novo_conteudo)
        return "substituído"

    # 3. Insere logo após <title>...</title> preservando indentação e quebra de linha
    match_title = re.search(
        r'^([ \t]*)<title>.*?</title>\r?\n?',
        conteudo,
        flags=re.IGNORECASE | re.MULTILINE | re.DOTALL,
    )
    if match_title:
        indent = match_title.group(1) or "  "
        linha_title = match_title.group(0).rstrip("\r\n")
        bloco = f"{linha_title}{quebra}{indent}{FAVICON_TAG}{quebra}"
        novo_conteudo = conteudo[:match_title.start()] + bloco + conteudo[match_title.end():]
        if not dry_run:
            salvar_utf8_preservando_eol(html_path, novo_conteudo)
        return "inserido após <title>"

    # 4. Fallback: insere antes de </head>
    match_head_end = re.search(r'^([ \t]*)</head>', conteudo, flags=re.IGNORECASE | re.MULTILINE)
    if match_head_end:
        indent = match_head_end.group(1) + "  "
        bloco = f"{indent}{FAVICON_TAG}{quebra}{match_head_end.group(0)}"
        novo_conteudo = conteudo[:match_head_end.start()] + bloco + conteudo[match_head_end.end():]
        if not dry_run:
            salvar_utf8_preservando_eol(html_path, novo_conteudo)
        return "inserido antes de </head>"

    return "sem <head> encontrado"


def main() -> None:
    parser = argparse.ArgumentParser(description="Vincula ../favicon.ico nos jogos listados em jogos.json")
    parser.add_argument("--dry-run", action="store_true", help="Simula a execução sem alterar arquivos")
    args = parser.parse_args()

    if not CATALOGO.exists():
        print(f"Erro: {CATALOGO} não encontrado.")
        return

    dados = json.loads(CATALOGO.read_bytes().decode("utf-8"))
    jogos = dados if isinstance(dados, list) else dados.get("jogos", [])

    resumo = {
        "inserido após <title>": 0,
        "inserido antes de </head>": 0,
        "substituído": 0,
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