import glob
import os

TAG = '  <script src="../pwa-fix.js"></script>\n</body>'
atualizados = 0

for caminho in sorted(glob.glob(os.path.join('*', 'index.html'))):
    with open(caminho, 'r', encoding='utf-8') as f:
        conteudo = f.read()

    if 'pwa-fix.js' in conteudo:
        continue

    if '</body>' in conteudo:
        novo_conteudo = conteudo.replace('</body>', TAG, 1)
        with open(caminho, 'w', encoding='utf-8') as f:
            f.write(novo_conteudo)
        print(f'[OK] Atualizado: {caminho}')
        atualizados += 1
    else:
        print(f'[AVISO] Tag </body> não encontrada em: {caminho}')

print(f'\nConcluído! {atualizados} arquivo(s) atualizado(s).')