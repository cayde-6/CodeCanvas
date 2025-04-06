declare module 'dom-to-image' {
  interface Options {
    bgcolor?: string;
    style?: Record<string, string>;
    filter?: (node: Node) => boolean;
  }

  interface DomToImage {
    toPng(node: Node, options?: Options): Promise<string>;
  }

  const domtoimage: DomToImage;
  export = domtoimage;
} 