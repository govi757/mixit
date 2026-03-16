import * as vscode from "vscode";
import { CharStreams, CommonTokenStream } from "antlr4ts";

import { ParseTreeWalker } from "antlr4ts/tree";
import { BlendRNLexer } from "../../parser/blendRN/src/grammar/BlendRNLexer";
import { BlendRNParser } from "../../parser/blendRN/src/grammar/BlendRNParser";
import { ContextDetectingListener } from "./ContextDetectingListener";

export function getContextFromDocument(document: vscode.TextDocument, position: vscode.Position): string {
  const text = document.getText();
  const inputStream = CharStreams.fromString(text);
  const lexer = new BlendRNLexer(inputStream);
  const tokenStream = new CommonTokenStream(lexer);
  const parser = new BlendRNParser(tokenStream);

  const tree = parser.program(); // top-level rule

  // Default context if nothing matched
  let inferredContext = "root";

  // Walk the tree and update inferredContext based on position
  const walker = new ParseTreeWalker();
  const listener = new ContextDetectingListener(document, position, (context) => {
    inferredContext = context;
  });

  walker.walk(listener as any, tree);

  return inferredContext;
}