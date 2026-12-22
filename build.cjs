require("esbuild").buildSync({
  entryPoints: ["app.jsx"],
  bundle: true,
  minify: true,
  outfile: "public/main.js",
  define: { "process.env.NODE_ENV": '"production"' },
});
