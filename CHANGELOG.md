# 1.0.0-alpha.3 (not released)

* `viva.toSVG(options)`: the drawing as SVG text, with the colors, sizes, labels and camera
  angle of the screen. `area: 'all'` (the default) fits the whole graph to the picture, and
  `area: 'screen'` gives what the canvas shows.
* `toSVG(graph, layout, options)`, `createPicture()` and `pictureToSVG()` are exported: the same
  picture without a canvas or a browser, so Node can write a graph to an SVG file.
* The real graphs example has an SVG button that saves the drawing.
* A scroll zooms again, on a trackpad too, as it did in 0.x and as maps do. Since the first alpha
  a trackpad's two-finger scroll panned the drawing instead.
* New option `wheel`: `'zoom'` (the default), `'pan'` (every scroll pans, as in a drawing tool; a
  pinch or Cmd/Ctrl + wheel zooms) or `'auto'` (what the alphas did: a mouse wheel zooms, a
  trackpad's scroll pans). `viva.view.setCameraOptions({wheel: 'pan'})` changes it while the graph
  is on screen, and the help card (`?`) names the one in use.

# 1.0.0-alpha.2 (2026-11-28)

* A light look. Give `background` a light color and the rest follows: dark links, names and
  rings, data colors darkened where they would be too pale, and a light tooltip, search box and
  help card. Before, a white background left links invisible and names light on light.
* `viva.setBackground(color)` changes the canvas color while the graph is on screen, and switches
  between the dark and the light look.
* `background` takes any CSS color (`'white'`, `'rgb(250, 250, 250)'`), and applies with
  `style: false` too.
* The real graphs example is light or dark as the visitor's system is, with a button that
  switches; `?theme=light` or `?theme=dark` in its address fixes the look.

# 1.0.0-alpha.1 (2026-11-22)

* `render(graph)` from a script in `<head>`, before the page has a `<body>`, now says so instead
  of failing with `Cannot read properties of null`.
* `vivagraphjs/dist/*` and `vivagraphjs/package.json` can be imported: the `exports` map hid them.

# 1.0.0-alpha.0 (2026-11-22)

On npm as `vivagraphjs@next`.

A rewrite. VivaGraph is now a small front door to
[ngraph.forcelayout](https://github.com/anvaka/ngraph.forcelayout) and its add-on modules:

* `Viva.render(graph)` draws a graph in one call: pivot start, force layout (on WebGPU for big
  graphs when the device has a real GPU), WebGL drawing, labels, hover, drag, select, tooltips,
  search and keyboard navigation. The layout stops when it has settled.
* The parts are exported for pages that put them together themselves.
* Builds: `dist/vivagraph.js` and `dist/vivagraph.min.js` (script tag, global `Viva`) and
  `dist/vivagraph.module.js` (ES module; the WebGPU runner is a second file, loaded on demand).

Breaking: nothing of the 0.x API is kept. `Viva.Graph.*`, the SVG renderer, custom node and link
elements, custom WebGL shaders and the constant layout are gone. The README has a table of what
maps to what. 0.x stays on the `0.x` branch and on npm as `vivagraphjs@0`.

# 0.12 and earlier

See [CHANGELOG on the 0.x branch](https://github.com/anvaka/VivaGraphJS/blob/0.x/CHANGELOG).
