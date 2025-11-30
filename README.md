# note_app_v2

## Project setup
```
yarn install
```

### Compiles and hot-reloads for development
```
yarn serve
```

### Compiles and minifies for production
```
yarn build
```

### Lints and fixes files
```
yarn lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

# 
pnpm run build

git add dist -f
git commit -m "deploy"
git push origin `git subtree split --prefix dist master`:gh-pages --force
