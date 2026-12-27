# Charmed Icons for Orca

An unofficial port of [Charmed Icons](https://github.com/littensy/charmed-icons),
littensy's VS Code theme, to the files and folders of [Orca](https://orca.dev).

Four icon themes: **Base**, **Light** (for light app themes), **Soft** and **Warm**.
Expanded folders are outlined, as in VS Code.

Orca allows 512 associations per icon theme and Charmed Icons has more, so the
plugin keeps the most common file and folder names. Is one you use missing?
[Open an issue](https://github.com/davidabou/charmed-icons-browser-extension/issues).

## Develop

`icons/` and `themes/` are generated. Edit `scripts/orca-associations.ts` at the
root of the repository, then:

```sh
bun run generate:orca
orca plugin validate ./orca
orca plugin dev load ./orca
```

To release a new version, change `version` in `orca-plugin.json`, commit, then add
the output of `orca plugin release-entry ./orca` to `orca-catalog.json` at the root
of the repository. Orca lists it on the next `v*` tag.

## License

MIT. The icons are © Littensy, see [LICENSE.md](LICENSE.md).
