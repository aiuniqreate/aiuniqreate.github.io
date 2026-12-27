# AIUNIQreate X Resources (/get/)

Share-to-unlock page: visitors paste the X post link (Share → Copy link) or type a keyword such as `stack`, `3d`, `neon`, `gift-rush`.
Everything lives in `resources.json`. No server, no paid tools. Static GitHub Pages only.

## Add a new X post in 30 seconds (on github.com)
1. Copy the post ID: the number after `/status/` in the post link (ignore `?s=20`).
2. Open `get/resources.json` on GitHub, click the pencil (Edit).
3. In the `"posts"` section add a line: `"POST_ID": "stack",` (slug can be `stack`, `3d`, `neon` or `gift-rush`). Mind the commas.
4. Click **Commit changes**. The live page updates in about a minute.

To add a brand-new resource, copy one block inside `"resources"`, change its `slug`, `title`, `copy` and `links`, then map post IDs to that slug.
Any @aiuniqreate post link that is not mapped yet still unlocks the featured resource plus the "All Unlocked Resources" picker, so nobody hits a dead end.
