## Intent

<!-- Target audience, template, theme/banner, or bug fix — one clear intent per PR. -->

## Verification

```bash
node --test tests/*.test.js
node tools/validate.js
node cli/readmy.js visual-audit
node tools/build-web-catalog.js
```

Paste the test & visual-audit summary below:

```text
tests:
validation:
visual-audit max pair:
```

## Checklist

- [ ] No remote image/widget hosts added (`shields.io`, `vercel.app`, `herokuapp.com`, `skillicons.dev`, `demolab.com`, `komarev.com`).
- [ ] No fabricated facts, metrics, or real personal profiles copied into examples.
- [ ] All generated files (`README.md`, `assets/*.svg`) were built deterministically via `node tools/build.js`.
- [ ] Every text token passes WCAG >= 4.5:1 contrast and all template pairs stay strictly below **40%** similarity.
- [ ] No secrets or API tokens in the diff.

## License

The repository MIT license remains unchanged by this pull request.
