# Acervo bibliográfico Marvel — dados de terceiros (CC BY-SA 4.0)

Origem: [Grand Comics Database™](https://www.comics.org/publisher/78/) através de [Grand Comics Data Analytics](https://gcdata.org/explore/), snapshot 2026-12-15. Dados de GCD e GCData sob [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). Estes JSONs são adaptações (consulta, filtragem, deduplicação por issue_id, formatação, separação de períodos). Distribuídos sob a mesma licença CC BY-SA 4.0; ela se aplica aos dados, não às capas nem às páginas dos quadrinhos, que não são incluídas.

Campos: `index.json` armazena contagem, snapshot, períodos e séries no formato [series_id, título, ano inicial, total, períodos, primeiro ano, último ano]. Os JSONs de período armazenam por ano arrays [issue_id, series_id, número impresso, data de publicação YYYYMMDD, data de venda YYYYMMDD]. 0 indica data ausente. Cada ficha liga à fonte por ID. A consulta usa publisher_id=78, series_country_code='us', series_language_code='en', variant_of_issue_id=0. Itens com data a partir de 2027 foram excluídos. Inclui coletâneas/reedições e registros sem data precisa. Não equivale a uma lista de histórias inéditas ou universo ficcional, nem promete exaustividade de outras editoras ou idiomas. Registro sem data não comprova circulação.

Consulta reproduzível (por período, substitua os limites para evitar renderizar dezenas de milhares de linhas no navegador):
```sql
SELECT floor(publication_date/10000)::INT AS yr,
       COUNT(*) AS n,
       to_json(list([issue_id::VARCHAR, series_id::VARCHAR, series_name,
                     series_year_began::VARCHAR, issue_number_raw,
                     publication_date::VARCHAR, on_sale_date::VARCHAR])) AS editions
FROM (
 SELECT DISTINCT issue_id, series_id, series_name, series_year_began,
        issue_number_raw, publication_date, on_sale_date
 FROM gcdissuesnapshot
 WHERE snapshot = 20261215 AND publisher_id = 78
   AND series_country_code = 'us' AND series_language_code = 'en'
   AND variant_of_issue_id = 0
   AND publication_date >= 19390000 AND publication_date < 19500000
) GROUP BY yr ORDER BY yr
```
Para registros sem data também consulte `publication_date < 19390000 OR publication_date >= 20270000 OR publication_date IS NULL`. Descompacte cada campo JSON de edições em uma lista, então execute `python tools/pack-gcd.py arquivos.json` na raiz do projeto. A versão atual importou os períodos 1939–1949, 1950–1989, 1990–2009, 2010–2026 e exceções. O progresso usa IDs GCD estáveis.
