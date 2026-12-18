export type CodeStyle = Readonly<Record<string, string>>;
export type CodeToken = readonly [text: string, styleIndex: number];

export interface CodeSnippet {
  readonly rootStyle: CodeStyle;
  readonly styles: readonly CodeStyle[];
  readonly lines: readonly (readonly CodeToken[])[];
}
