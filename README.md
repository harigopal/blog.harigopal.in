## What is this?

This is the source of [blog.harigopal.in](https://blog.harigopal.in). The blog, hosted by Github, is built and pushed to [another repository](https://github.com/harigopal/harigopal.github.io) here.

### Setup

Ruby and Node.js versions are managed with [mise](https://mise.jdx.dev).

```
mise install
bundle install
npm ci
```

### Serve

```
bundle exec jekyll serve
```

### Build

```
NODE_ENV=production JEKYLL_ENV=production bundle exec jekyll build
```
