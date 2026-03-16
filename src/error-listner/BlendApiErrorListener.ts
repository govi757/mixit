import { CommonTokenStream } from "antlr4ts";
import { BlendApiParser, ProgramContext } from "../parser/blendApi/src/grammar/BlendApiParser";
import * as vscode from "vscode";

export class BlendApiErrorListener {
  static checkForDuplicates(
    document: vscode.TextDocument,
    tree: ProgramContext,
    diagnostics: vscode.Diagnostic[]
  ) {
    const sectionNameList = new Set<string>();
    let hasSectionError = false;

    const sections = tree.sectionDefinition();

    for (const section of sections) {
      const apiNameList = new Set<string>();
      const sectionName = section.CAPITAL_IDENTIFIER().text;

      // Check for duplicate section names
      if (sectionNameList.has(sectionName)) {
        hasSectionError = true;
        diagnostics.push({
          message: `Duplicate section '${sectionName}'`,
          range: new vscode.Range(
            document.positionAt(section.start.startIndex),
            document.positionAt((section?.stop?.stopIndex || 0) + 1)
          ),
          severity: vscode.DiagnosticSeverity.Error,
          source: "blend",
        });
        continue;
      } else {
        sectionNameList.add(sectionName);
      }

      // Check for duplicate API names within this section
      for (const api of section.apiDefinition()) {
        const apiName = api.IDENTIFIER().text;

        if (apiNameList.has(apiName)) {
          diagnostics.push({
            message: `Duplicate API '${apiName}' in section '${sectionName}'`,
            range: new vscode.Range(
              document.positionAt(api.start.startIndex),
              document.positionAt((api.stop?.stopIndex||0) + 1)
            ),
            severity: vscode.DiagnosticSeverity.Error,
            source: "blend",
          });
        } else {
          apiNameList.add(apiName);
        }
      }
    }
  }

  static checkForValidData(document: vscode.TextDocument,
    tree: ProgramContext,
    diagnostics: vscode.Diagnostic[],
    
    tokenStream: CommonTokenStream
  ) {
    
    const cursorPosition = this.getCursorOffset(document);

        const tokens = tokenStream.getTokens(); // all tokens

    // const sectionList = tree.sectionDefinition();
    for(const section of tree.sectionDefinition()) {
      const start = section.start.startIndex;
      const stop = section.stop?.stopIndex|| start;

    }

  }

  static getCursorOffset(document: vscode.TextDocument): number {
  // Example: get offset from active editor's selection
  const activeEditor = vscode.window.activeTextEditor;
  if (!activeEditor || activeEditor.document !== document) return -1;

  const position = activeEditor.selection.active;
  return document.offsetAt(position);
}

}
