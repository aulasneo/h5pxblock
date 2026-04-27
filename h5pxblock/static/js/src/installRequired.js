try {
  (function (require) {
    require.config({
      paths: {
        h5p: window.H5PStandaloneConfig.mainBundleUrl.replace(/\.js$/, ""),
      },
    });
  }).call(this, require || RequireJS.require);
} catch (e) {
  console.error("Unable to configure h5p-standalone via requirejs:", e);
}
