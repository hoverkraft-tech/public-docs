// css-select and cheerio-select still expect isTag on their DOM adapter.
// Remove this package when both use domhandler directly.
export { isTag } from "domhandler";
export * from "domutils";
