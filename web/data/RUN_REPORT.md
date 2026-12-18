# Ingestion report

Generated 2026-12-18T22:27:40+00:00.
openFDA extract last updated 2026-10-28.
FAERS reports in the extract: 21054159.

## Sources

- **openFDA drug/event** — ok. openFDA drug/event last_updated=2026-10-28; database_n=21054159
- **openFDA drug/enforcement** — ok. 159 recalls across 50 product searches
- **FDA MedWatch, Drugs RSS, and Drug Safety Communications** — ok. FDA MedWatch RSS 20 items; FDA Drugs RSS 20 items; DSC RSS unavailable (HTTP 404); DSC HTML index 44 links
- **ClinicalTrials.gov API v2** — ok. 135 trial counts, 40 recent studies, 0 failed queries
- **PubMed E-utilities** — ok. 190 publication counts, 30 recent citations, 0 failed queries
- **CDC Chronic Disease Indicators hksd-2xuw** — ok. 7 US overall arthritis indicator rows. A data.cdc.gov catalog search for inflammatory bowel disease did not return a surveillance table comparable to Chronic Disease Indicators. IBD trends on this dashboard use ClinicalTrials.gov and PubMed.

## Known-signal sanity check

A known signal is recovered when the prespecified 2×2 table has at least 3 reports in cell a and either an Evans signal (PRR ≥ 2 and χ² ≥ 4) or a ROR whose 95% lower bound is above 1. JAK thrombosis and MACE are compared with TNF inhibitors. TNF–tuberculosis and NSAID–gastrointestinal bleeding are compared with the rest of the openFDA FAERS extract.

- Pulmonary embolism, JAK inhibitors versus TNF inhibitors: recovered. a=1906, PRR=2.436748 (2.309621–2.570872), ROR=2.446699 (2.318346–2.582158).
- Deep vein thrombosis, JAK inhibitors versus TNF inhibitors: recovered. a=1261, PRR=2.632346 (2.462411–2.814008), ROR=2.639808 (2.468787–2.822676).
- Thrombosis, JAK inhibitors versus TNF inhibitors: recovered. a=2023, PRR=2.2606 (2.147287–2.379893), ROR=2.269871 (2.155409–2.390413).
- Myocardial infarction, JAK inhibitors versus TNF inhibitors: recovered. a=1785, PRR=1.256341 (1.193702–1.322267), ROR=1.258003 (1.1949–1.324439).
- Cerebrovascular accident, JAK inhibitors versus TNF inhibitors: recovered. a=2043, PRR=1.580696 (1.505254–1.65992), ROR=1.58501 (1.508857–1.665005).
- Tuberculosis, TNF inhibitors versus all other FAERS reports: recovered. a=5094, PRR=8.192289 (7.908124–8.486664), ROR=8.215834 (7.930255–8.511697).
- Pulmonary tuberculosis, TNF inhibitors versus all other FAERS reports: recovered. a=1588, PRR=7.38754 (6.94321–7.860304), ROR=7.394044 (6.949025–7.867561).
- Gastrointestinal haemorrhage, NSAIDs versus all other FAERS reports: recovered. a=5561, PRR=2.539337 (2.471504–2.609031), ROR=2.55439 (2.485524–2.625165).
- Gastric ulcer, NSAIDs versus all other FAERS reports: recovered. a=2863, PRR=6.317276 (6.071661–6.572827), ROR=6.343921 (6.096212–6.601695).
- Melaena, NSAIDs versus all other FAERS reports: recovered. a=2344, PRR=4.246542 (4.068847–4.431997), ROR=4.259849 (4.08094–4.446601).

Recovered 10 of 10 prespecified checks.

Counts are ingredient mentions in the openFDA FAERS extract. They are not primary-suspect-only counts and they are not incidence.
