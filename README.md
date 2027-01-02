# Marvel Atlas — Atlas de Universos

Projeto independente de fã para organizar maratonas e leituras. Não afiliado à Marvel ou à Disney. Não distribui filmes, páginas de HQs, pôsteres, logotipos oficiais ou arquivos de vídeo. Nomes de obras e franquias são usados para identificação. O autor ainda deve definir a licença do código próprio e revisar atribuições e direitos antes da publicação pública.

## Edição 15 — interface editorial (02/01/2027)
- Navegação em três espaços: visão geral, checklist e coleção; acervo por formato e continuidades disponíveis sem privilegiar o MCU.
- Interface sem ilustrações, com tipografia editorial, contraste, tabelas de catálogo e navegação responsiva. Recompensas usam cartões tipográficos originais, sem retratos ou capas.
- Estilo do acervo bibliográfico harmonizado com a maratona. Mantidos os 387 registros audiovisuais, 159 guias, 62.213 edições e 4.413 recompensas.
- Nenhum ID, chave de armazenamento ou cálculo de progresso alterado. Backups continuam compatíveis.

## Edição 14 — auditoria transversal (01/01/2027)
- 387 registros audiovisuais elegíveis e 159 guias de HQs, com 4.413 recompensas derivadas de progresso.
- 16 registros inéditos: temporadas de curtas animados, paródias oficiais, documentários e experiências 4D. Onze registros preexistentes ganharam contagem de episódios/segmentos documentada.
- 36 guias adicionais, incluindo origens da Terra-616, eventos centrais modernos e a ordem intercalada de House of X/Powers of X. A numeração de edições #0 agora é exibida corretamente.
- Nenhum ID antigo ou chave local alterado. As novas unidades passam a ter progresso e recompensas; conclusões anteriores são preservadas.
- Confira [a auditoria de cobertura e as fontes](catalog-audit.md). O acervo bibliográfico permanece com 62.213 registros; não é uma garantia de exaustividade.

## Edição 13 — todo o acervo Marvel
- Página inicial por formato: filmes, séries, animações, curtas e especiais, extras e versões, guias de HQs e acervo bibliográfico.
- A rota geral inclui as produções audiovisuais e os guias de leitura, em ordem editorial/de lançamento. As continuidades, inclusive a cronologia ampliada do MCU, permanecem selecionáveis separadamente.
- 48 novas imagens temáticas originais, em linguagem de fotografia cinematográfica; não são capas, pôsteres ou símbolos oficiais. IDs dos títulos, emblemas, recompensas e dados persistidos não mudaram.
- O contador geral soma apenas produções e guias; o acervo de edições exibe seu progresso independente, para não contabilizar a mesma história duas vezes.

## Edição 12 — visual cinematográfico
- Estilo editorial, iluminação e composições originais em CSS, sem incorporar novas imagens de franquias.
- Interface da maratona e acervo com tipografia mais sóbria; mapa interativo, vista de coleção, XP, temas, rotas e salvamento original preservados.
- As ilustrações autorais já existentes são reutilizadas no álbum com tratamento de cartões colecionáveis. Nenhuma mudança de IDs ou de chaves de armazenamento.

## Edição 11: catálogo expandido
- 371 produções audiovisuais elegíveis e 123 guias de HQs (recortes e arcos).
- 62.213 edições bibliográficas individuais em 13.715 registros de séries/revistas, incluindo coletâneas. Acervo em `hq.html`, desde 1939; metadados GCD/GCData sob CC BY-SA 4.0. Consulte [a metodologia e licença](hq-data/README.md).
- Guias separam Terra-616, Ultimate original e moderno, realidades alternativas, quadrinhos ligados a animações e MCU. Conexões distinguem inspiração de continuação e prelúdio; não constituem uma cronologia interna exaustiva.
- Filtros de animações por continuidade/ciclo; paginação; progresso do acervo local por ID bibliográfico, separado dos guias. O backup da página principal inclui ambos. Nenhuma alteração nos identificadores antigos.

## Publicação gratuita no GitHub Pages

1. Crie um repositório público, por exemplo `marvel-atlas`, em sua conta GitHub Free.
2. Extraia este ZIP e envie o **conteúdo** para a raiz da branch `main` (incluindo `.nojekyll`). O `index.html` deve ficar diretamente na raiz.
3. No repositório, abra Settings → Pages → Build and deployment.
4. Em Source, escolha Deploy from a branch, selecione `main` e `/(root)`, depois Save.
5. Quando a publicação terminar, abra o endereço informado pelo GitHub Pages. Não é necessário contratar hospedagem, banco de dados ou domínio próprio. A hospedagem está sujeita aos limites e termos do GitHub Pages.
6. Para testar, marque um filme e alguns episódios, feche a página, reabra a mesma URL no mesmo perfil de navegador. Confirme que voltaram, então abra em outro navegador ou perfil: ele deve ter progresso independente.

Documentação: https://docs.github.com/pt/pages/getting-started-with-github-pages

## Salvamento e privacidade

- A versão estática opera sem login, API ou banco de dados. A aplicação salva marcações, episódios e preferências em `localStorage`, no dispositivo de cada visitante. XP, conquistas, missões e recompensas são derivados das marcações, inclusive retroativamente. O emblema do perfil é uma preferência do navegador. Desmarcar um conteúdo bloqueia os prêmios correspondentes, sem duplicação.
- O progresso não entra no código do repositório e não é enviado ao servidor pelo aplicativo. O servidor de hospedagem pode registrar acessos conforme sua política.
- Outros navegadores, aparelhos, perfis ou endereços do site terão progresso independente. Se duas pessoas compartilharem o mesmo perfil de navegador e endereço, compartilharão as marcações.
- Não confunda os dados armazenados com o cache de arquivos. Ao apagar os dados do site, usar navegação privada ou restringir o armazenamento, as marcações podem desaparecer ou não ser gravadas.
- Use o menu de progresso para **Exportar progresso** (JSON) e **Importar backup**. Importação mescla o progresso, inclusive o exportado da versão pessoal existente.
- Se o armazenamento falhar, o site avisa; exporte o backup antes de fechar.
- O aplicativo não contém rastreadores próprios. Links para Disney+, JustWatch e fontes levam a sites externos, sujeitos às suas políticas.

## Desenvolvimento

Arquivos separados: `data.js` (audiovisual), `franchises.js` (HQs e missões), `game.js` (gamificação), `rewards.js` (recompensas colecionáveis), `app.js` (interface e persistência local), `runtime.js` (modo local), `style.css` e `index.html`. Preserve os IDs dos títulos ao corrigir ou adicionar obras, para não perder marcações em atualizações. Mantenha URLs de assets relativas.

Para rodar no computador, abra um terminal na pasta do projeto, execute `python -m http.server 8000` e acesse `http://localhost:8000`. Evite abrir diretamente pelo endereço file://, cujo comportamento de armazenamento pode variar.

## Escopo do catálogo

A rota MCU completo integra 83 entradas do núcleo Studios/Defensores, 16 de TV associada e 5 complementos ou animações de ramos relacionados = 104 entradas. Inclui Agente Carter T1/T2 antes do One-Shot na ordem narrativa sugerida; as datas e continuidades do curta e de algumas séries são discutidas. A ordem é por produção/temporada, com notas de cortes de episódios quando disponíveis. Helstrom permanece no catálogo geral como independente. O catálogo audiovisual tem 387 entradas marcáveis; os 159 guias de HQs são seleções por história, não o acervo integral. Não é uma garantia de exaustividade nem de disponibilidade no streaming brasileiro.

Para futuras atualizações, publique os novos arquivos sem alterar a URL nem a chave de armazenamento existente.

## Sala de troféus

Mais de 3.200 recompensas na versão atual: uma por produção concluída e por episódio/edição com contagem registrada, além de troféus por missão e por universo completo. Os emblemas são arte geométrica original em CSS e ficam disponíveis de acordo com o progresso já salvo. Use a busca e os filtros, e escolha qualquer recompensa desbloqueada para equipar no perfil.

## Edição 8 — Identidade e evolução

- O painel de campanha ganhou novas camadas visuais, uma trilha de sete estilos de perfil e fichas de troféus que podem ser inspecionadas antes ou depois do desbloqueio.
- As molduras e os títulos de perfil são concedidos nos níveis 1, 2, 3, 5, 8, 15 e 25. A regra de XP continua a mesma: desfazer uma marcação pode bloquear novamente a recompensa e o estilo volta ao padrão se o nível não for suficiente.
- Sete missões temáticas opcionais adicionam troféus e o bônus de 75 XP por missão concluída. Missões novas são calculadas retroativamente, sem alterar a ordem cronológica do catálogo.
- O codinome, o estilo equipado e a lista de troféus recentes são preferências locais; não são enviados a servidores. O backup JSON continua protegendo a maratona, não as preferências de aparência.
- As chaves e IDs anteriores foram preservados; não é necessário redefinir o progresso existente. O catálogo audiovisual e as HQs não foram alterados nesta edição.

## Edição 9 — Direção de arte cinematográfica

- Cenário original de uma ruptura dimensional e 12 famílias de relíquias ilustradas, gerados para este projeto (não são pôsteres, logos ou ilustrações oficiais da Marvel). As artes são reutilizadas por tema/franquia, com numeração de episódio ou edição para distinguir unidades; ainda não há 3.246 ilustrações exclusivas.
- As imagens WebP são locais, sem APIs ou dependências externas. O cenário e o atlas de relíquias somam aproximadamente 386 KiB. O movimento de fundo respeita a preferência do sistema por movimento reduzido.
- A interface da coleção permite inspecionar diretamente a arte e equipar o emblema. Missões recebem uma composição visual própria, e as personalizações de nível passam a usar as novas relíquias.
- Nenhum identificador, valor de XP, regra de desbloqueio, rota ou chave de armazenamento foi alterado. Progressos da edição anterior são preservados.
- Para rodar os testes de regressão, execute `node tests/progression.test.cjs`.

## Edição 10 — Páginas do multiverso

Direção editorial de histórias em quadrinhos, em vez de fantasia/RPG: arte narrativa original, novo índice visual de universos, sagas como arcos de histórias, capas colecionáveis de cinema, TV e HQ. As ilustrações usam três folhas de 16 motivos cada (48 imagens) com uma identidade de capa derivada do título, ano, edição, paleta, combinação de dois motivos e layout; não são pôsteres, capas oficiais nem 3.246 desenhos independentes. A arte é gerada especialmente para este projeto. As recompensas, missões e níveis mantêm IDs/condições/XP e dados locais existentes; o botão principal retoma a próxima produção da rota. Teste: `node tests/progression.test.cjs`.


