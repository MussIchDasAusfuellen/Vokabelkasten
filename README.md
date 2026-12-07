# Vokabelkasten

Vokabeltrainer mit Karteikasten (Englisch, Französisch, unregelmäßige Verben).
Die App liegt in `index.html` und läuft nach dem ersten Öffnen auch offline.

## Neue Listen bereitstellen

Die App schaut beim Start in `listen/index.json` nach neuen Listen und bietet sie an.

`listen/index.json`:

```json
{
  "lists": [
    {"id": "englisch", "name": "Englisch", "lang": "en", "kind": "vocab",
     "file": "englisch.json", "version": 1, "count": 58}
  ]
}
```

- `id`: eindeutig und nie ändern (darüber erkennt die App die Liste wieder)
- `lang`: `en` oder `fr` · `kind`: `vocab` oder `verbs`
- `version`: erhöhen, wenn die Liste ergänzt wurde – die App bietet sie dann erneut an
  und fügt nur neue Wörter hinzu; der Lernstand bleibt erhalten

Listen-Datei, z. B. `listen/englisch.json`:

```json
{"items": [["die Schule", "school"], ["schnell", "fast / quick"]]}
```

Mehrere richtige Antworten mit ` / ` trennen.

## Eingebaute Verbliste

Die Liste „Unregelmäßige Verben“ steht in `listen/verben.json`
(`["deutsch", "infinitive", "simple past", "past participle"]`).
Wird sie geändert, `version` um 1 erhöhen – die App gleicht die Liste beim nächsten
Start mit Internet ab: Verben, die nicht mehr in der Datei stehen, fallen weg; der
Lernstand der übrigen bleibt erhalten. Die Kopie in `index.html` (`VERBS`) ist nur der
Startwert für neue Installationen.

## App aktualisieren

Neue `index.html` hochladen. Bei Änderungen an `sw.js` den Namen in `CACHE` erhöhen.
