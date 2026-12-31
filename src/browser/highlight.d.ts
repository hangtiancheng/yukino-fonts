declare module "*.txt?highlight" {
  const snippet: import("./snippet.js").CodeSnippet;
  export default snippet;
}
