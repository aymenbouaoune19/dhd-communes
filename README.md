# dhd-communes

Algeria's 58 wilayas and 1,482 communes as structured JSON data, with helper functions for building address/delivery forms — built for business websites integrating with **DHD Livraison Societe** and other Algerian shipping/e-commerce workflows.

## Data

Raw data lives in [`data/wilayas.json`](data/wilayas.json):

```json
{
  "wilayas": [
    { "code": "01", "nom": "Adrar", "communes": ["Adrar (Chef-lieu)", "Akabli", "..."] }
  ]
}
```

## Install

Copy this repo into your project, or add it as a git dependency:

```bash
npm install github:aymenbouaoune19/dhd-communes
```

## Usage

```js
const {
  getWilayas,
  getWilayaByCode,
  getCommunesByWilaya,
  getAllCommunes,
  searchWilaya,
  searchCommune,
} = require('dhd-communes');

getWilayas();
// [{ code: '01', nom: 'Adrar' }, { code: '02', nom: 'Chlef' }, ...]

getCommunesByWilaya('16');
// ['Ain Taya', 'Alger Centre', ...]

searchWilaya('tlem');
// [{ code: '13', nom: 'Tlemcen' }]

searchCommune('hassi');
// [{ wilayaCode: '03', wilayaNom: 'Laghouat', commune: "Hassi Delaa" }, ...]
```

### Cascading wilaya → commune dropdown

```js
const { getWilayas, getCommunesByWilaya } = require('dhd-communes');

// populate the wilaya <select>
const wilayaOptions = getWilayas();

// on wilaya change, populate the commune <select>
function onWilayaChange(code) {
  return getCommunesByWilaya(code) || [];
}
```

### Browser (no bundler)

```html
<script src="src/index.js"></script>
<script>
  const communes = window.DhdCommunes.getCommunesByWilaya('16');
</script>
```

TypeScript types are included ([`index.d.ts`](index.d.ts)).

## API

| Function | Description |
|---|---|
| `getWilayas()` | All 58 wilayas as `{ code, nom }` |
| `getWilayaByCode(code)` | Full wilaya object (including communes) or `null` |
| `getCommunesByWilaya(code)` | Array of commune names for a wilaya, or `null` |
| `getAllCommunes()` | Flat list of `{ wilayaCode, wilayaNom, commune }` across all wilayas |
| `searchWilaya(query)` | Wilayas whose name contains `query` (case-insensitive) |
| `searchCommune(query)` | Communes whose name contains `query` (case-insensitive) |

## License

MIT
