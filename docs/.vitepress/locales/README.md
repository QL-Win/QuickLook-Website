# Locales

One folder per language. The list of languages is `index.ts`.

```
locales/
  index.ts      the list of languages (add a new language here)
  types.ts      what every language must provide
  shared.ts     builds the nav and footer of translated languages
  en/           English, the root language (/) and the fallback
  <code>/       one folder per translated language (served at /<code>/)
    index.ts        language name, page title, description, nav words
    messages.json   all home page and 404 page text
```

## Fix a translation

Edit `<language>/messages.json`. Change the text after the colon, never the key on the left.
Keep `{curly}` words (for example `{tag}`): the site fills them in.
A missing key falls back to English. An empty string (`""`) shows nothing on purpose.

## Add a language

1. Copy a translated language's folder (any except `en/`) to a new one, for example `fr/`, and translate `index.ts` and `messages.json`.
2. Copy a `docs/home/<code>/` folder to `docs/home/fr/` (it holds a two-line `index.md`).
3. In `index.ts`, add `import fr from './fr'` and put `fr` in the list.

Full steps and checks are in [CONTRIBUTING.md](../../../CONTRIBUTING.md#-translating-the-site).
