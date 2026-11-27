# safepass-generate

The generators behind [SafePass.pro](https://safepass.pro), as a tiny package with no dependencies.

- Uses `crypto.getRandomValues` with rejection sampling, so there is no modulo bias.
- Works in every modern browser and in Node 19+.
- Passwords, PINs, hex/base64/base64url secrets, Laravel `APP_KEY`, Django `SECRET_KEY`, WordPress salts, UUID v4 and v7.

```ts
import { generatePassword, generateSecret, generatePin } from "safepass-generate";

generatePassword({ length: 16, symbols: true, excludeAmbiguous: true });
generateSecret(32, "base64url"); // JWT / NextAuth secret
generatePin(6);                  // avoids 123456, 000000 and friends
```

Prefer a UI? Use the free generator at https://safepass.pro, or embed it on your site:
https://safepass.pro/embed-password-generator

## License

MIT
