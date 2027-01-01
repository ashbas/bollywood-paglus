// GitHub Pages serves static files from /<repo-name>; the workflow passes that path in.
export default { output: "export", basePath: process.env.BASE_PATH || "" };
