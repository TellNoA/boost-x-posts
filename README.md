# make.fun boost posts

An entry for the make.fun boost-posts bounty: four quote-posts on X, all from one account, each boosting a different [make.fun](https://x.com/makefunai) post.

- `POSTS.json` lists the URLs of the four posts.
- `main.ts` copies `POSTS.json` to `/output/POSTS.json` and exits (Node 22, standard library only).

To run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

- `main.ts` is the make.fun boost-posts starter (Node 22, standard library only).
- Each URL in `POSTS.json` quotes a different make.fun post on X.
- All four posts come from one X account.
- Each post includes the play code in its own words.
