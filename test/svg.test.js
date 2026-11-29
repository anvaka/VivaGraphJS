import test from 'node:test';
import assert from 'node:assert/strict';
import {createGraph, createLayout, toSVG, createPicture, pictureToSVG} from '../src/index.js';

// The README's recipe: a graph written as SVG in Node, with no browser
test('toSVG() draws a graph and its layout without a browser', () => {
  let graph = createGraph();
  ['Research', 'Design'].forEach(team => {
    for (let i = 0; i < 6; i++) graph.addNode(team + i, {team});
    for (let i = 0; i < 6; i++) graph.addLink(team + i, team + ((i + 1) % 6));
  });
  graph.addLink('Research0', 'Design0');
  let layout = createLayout(graph);
  for (let i = 0; i < 300; ++i) layout.step();

  let svg = toSVG(graph, layout, {width: 1200, height: 800, labels: true, style: {colorBy: 'team', background: '#ffffff'}});
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="1200" height="800" viewBox="0 0 1200 800">/);
  assert.equal(svg.match(/<circle /g).length, 12);
  assert.equal(svg.match(/<path /g).length, 13);
  assert.equal(svg.match(/<text /g).length, 12);
  assert.match(svg, /<rect width="100%" height="100%" fill="#ffffff"\/>/);
  assert.match(svg, /fill="#3987e5"/, 'the palette colors the teams');
  assert.match(svg, />Research0<\/text>/);
  assert.doesNotMatch(svg, /NaN|undefined/);

  let picture = createPicture(graph, layout, {style: {colorBy: 'team'}});
  assert.equal(picture.nodes.length, 12);
  assert.equal(picture.theme, 'dark');
  assert.match(pictureToSVG(picture, {title: 'Teams'}), /<title>Teams<\/title>/);
  layout.dispose();
});
