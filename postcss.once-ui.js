// Sass scopes Once UI's resets correctly but leaves its layer order statement
// inside .portfolio-site, where CSS only allows layer blocks. Keep all rules scoped.
module.exports = () => ({
  postcssPlugin: 'once-ui-layer-order',
  Once(root) {
    root.walkAtRules('layer', (layer) => {
      const scope = layer.parent;
      if (layer.nodes || !scope.selector?.includes('.portfolio-site')) return;
      scope.before(layer.remove());
      if (!scope.nodes.length) scope.remove();
    });
  },
});
module.exports.postcss = true;
