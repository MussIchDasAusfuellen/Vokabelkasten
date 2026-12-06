# Vokabelkasten

Vokabeltrainer mit Karteikasten (Englisch, Französisch, unregelmäßige Verben).
Die App liegt in `index.html` und läuft nach dem ersten Öffnen auch offline.

## Neue Listen bereitstellen

Die App schaut beim Start in `listen/index.json` nach neuen Listen und bietet sie an.

`listen/index.json`:

```json
{
  "lists": [
    {"id": "en-unit3", "name": "Englisch Unit 3", "lang": "en", "kind": "vocab",
     "file": "en-unit3.json", "version": 1, "count": 24}
  ]
}
```

- `id`: eindeutig und nie ändern (darüber erkennt die App die Liste wieder)
- `lang`: `en` oder `fr` · `kind`: `vocab` oder `verbs`
- `version`: erhöhen, wenn die Liste ergänzt wurde – die App bietet sie dann erneut an
  und fügt nur neue Wörter hinzu; der Lernstand bleibt erhalten

Listen-Datei, z. B. `listen/en-unit3.json`:

```json
{"items": [["die Schule", "school"], ["schnell", "fast / quick"]]}
```

Für Verben: `["gehen", "go", "went", "gone"]`.
Mehrere richtige Antworten mit ` / ` trennen.

## Eingebaute Verbliste

Die Liste „Unregelmäßige Verben“ steht in `index.html` (`VERBS`). Wird sie geändert,
`VERBS_V` um 1 erhöhen – die App gleicht die Liste dann beim nächsten Start ab und
behält den Lernstand der Verben, die drin bleiben.

## App aktualisieren

Neue `index.html` hochladen. Bei Änderungen an `sw.js` den Namen in `CACHE` erhöhen.
