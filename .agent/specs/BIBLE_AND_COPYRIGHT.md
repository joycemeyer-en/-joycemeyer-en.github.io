# Bible Licensing & Copyright Governance — `joycemeyer-en.github.io`

## Supported English Bible Translations (`config/bible-permissions.json`)
| Code | Translation | Publisher | YouVersion ID | Default |
| :--- | :--- | :--- | :--- | :--- |
| `NIV` | New International Version | Biblica, Inc. | `111` | Yes |
| `AMPC` | Amplified Bible, Classic Edition | The Lockman Foundation | `8` | No |
| `ESV` | English Standard Version | Crossway | `59` | No |
| `NLT` | New Living Translation | Tyndale House Foundation | `116` | No |

## Strict License Gate
- `allowFullTextDisplay`, `allowSqliteStorage`, and `allowSearchIndexing` are set to `false` for all translations without written publisher permission.
- `bible_references.licensed_text_local` must remain `NULL` (verified by automated tests in `tests/pipeline.test.mjs`).
- Scripture references extracted by `scripts/sync/bibleParser.mjs` (e.g., `John 3:16`, `Philippians 4:6`) link directly to `https://www.bible.com/bible/{versionId}/{USFM.chapter.verse}`.

## Content Attribution
- Devotionals & study articles are attributed to **Joyce Meyer Ministries** (`joycemeyer.org`) with direct links to the original pages.
- Videos are embedded exclusively via `youtube-nocookie.com` referencing `@joycemeyer`.
