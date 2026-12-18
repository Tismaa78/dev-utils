# dev-utils

A lightweight, zero-dependency JavaScript/Node.js utility collection for everyday full-stack development (string formatting, slugification, debounce, deep clone, and safe JSON parsing).

## Usage

```js
import { slugify, safeJsonParse, chunk, debounce, deepClone } from './src/index.js';

slugify('Développeur Full-Stack & Node.js!');
// => "developpeur-full-stack-node-js"

safeJsonParse('{"ok":true}', {});
// => { ok: true }

chunk([1, 2, 3, 4, 5], 2);
// => [[1, 2], [3, 4], [5]]

deepClone({ nested: { ok: true } });
// => independent deep copy
```

## Tests

```bash
node --test
```

## License

MIT

Contributing

Pull requests are welcome.
## Contributing

Pull requests are welcome.
