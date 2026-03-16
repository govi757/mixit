import * as vscode from "vscode";
import { CharStreams, CommonTokenStream } from "antlr4ts";

import { ParseTreeWalker } from "antlr4ts/tree";
import { BlendApiLexer } from "../../parser/blendApi/src/grammar/BlendApiLexer";
import { BlendApiParser } from "../../parser/blendApi/src/grammar/BlendApiParser";
import { ContextDetectingListener } from "./ContextDetectingListener";

export function getContextFromDocument(document: vscode.TextDocument, position: vscode.Position): string {
  const text = document.getText();
  const inputStream = CharStreams.fromString(text);
  const lexer = new BlendApiLexer(inputStream);
  const tokenStream = new CommonTokenStream(lexer);
  const parser = new BlendApiParser(tokenStream);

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
