# V2.0 — Browser acceptance evidence
Date: 2026-12-16, 22:49 Asia/Bangkok (15:49 UTC).

## Verified execution
- PR #18 merged: 4d83501e48ba99ae9403e80677c4aa1b1b8482ae.
- GitHub Actions run 49837353305, run #2, job 153561473397: completed / success. Run #1 was cancelled by concurrency; not a test failure.
- Exact CI checkout 5709060f3c8db4d9ecc71d6d6e4d5f0860c962af. Git tree c3041ef1d9b69fac7fb5e1e2e0856d5d4c4dddee; the merged release commit 4d83501e48ba99ae9403e80677c4aa1b1b8482ae has the identical root tree and Academy subtree 8da16de25f48c274e2fc18779467466c183db7b6. Evidence therefore applies to the merged baseline, not just the development branch.
- Job log output: browser 143.0.7499.4; base http://127.0.0.1:8000; checkout 5709060f3c8db4d9ecc71d6d6e4d5f0860c962af; scope full site browser acceptance; passed 1036; total 1036.
- Runner includes 26 active pages, Vietnamese/English and 360/768/1440 CSS px (156 combinations); six labs; keyboard skip link, locale/title/visibility/URL/persistence/navigation, width overflow, asset and JS errors, blocked storage, input/edge cases. Scope does not include every legacy page, all external links or every browser/assistive technology.
- First server startup probe failed before HTTP server ready; subsequent probe and test step succeeded. No change needed for transient readiness probe. Node 20 action deprecation warnings observed; maintenance item, not failed assertion.
- Uploaded 25 files (JSON report and expected 24 screenshots); artifact ID 17016844592, size 18,271,153 bytes, expiry 2026-12-30T15:49:14Z, SHA256 427d8709e1e6fa685c75fccc7bcc39922ca025ff5cd5000a615c922a1d02295c. Log and metadata inspected; screenshot pixels and individual report records not independently inspected here.

## Links
- https://github.com/Diavn/diavn.github.io/actions/runs/49837353305
- https://github.com/Diavn/diavn.github.io/actions/runs/49837353305/artifacts/17016844592
- https://github.com/Diavn/diavn.github.io/pull/18

## Decision and limits
PASS for the defined full-site automated browser suite on V2.0 merged baseline. Independent academic and accessibility review, external asset delivery, actual GitHub Pages delivery, contact backend, secure assessment forms, safeguarding and educational effectiveness remain unverified. Direct public Pages retrieval was unavailable; that is not evidence of an outage. No enrolment or classroom-readiness claim. Keep noindex for development preview until discoverability policy explicitly agreed. This follow-up commit changes root/release status text and evidence documentation only; it is not itself the tested tree. Re-run CI on any subsequent functional release. Proceed to targeted C02 book drafting, not further unbounded feature expansion.
