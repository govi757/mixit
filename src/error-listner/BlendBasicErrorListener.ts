import * as vscode from "vscode";
import { ANTLRErrorListener, RecognitionException, Recognizer } from "antlr4ts";
import { Token } from "antlr4ts/Token";

export class BlendBasicErrorListener implements ANTLRErrorListener<Token> {
    private document: vscode.TextDocument;
    private diagnostics: vscode.Diagnostic[];

    constructor(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]) {
        this.document = document;
        this.diagnostics = diagnostics;
    }

    syntaxError<T extends Token>(
        recognizer: Recognizer<T, any>,
        offendingSymbol: T | undefined,
        line: number,
        charPositionInLine: number,
        msg: string,
        e: RecognitionException | undefined
    ): void {
        let range: vscode.Range;

        if (offendingSymbol) {
            range = new vscode.Range(
                new vscode.Position(line - 1, charPositionInLine),
                new vscode.Position(line - 1, charPositionInLine + (offendingSymbol.text?.length || 1))
            );
        } else {
            range = new vscode.Range(
                new vscode.Position(line - 1, charPositionInLine),
                new vscode.Position(line - 1, charPositionInLine + 1)
            );
        }

        const diagnostic = new vscode.Diagnostic(
            range,
            `Syntax Error: ${msg}`,
            vscode.DiagnosticSeverity.Error
        );

        this.diagnostics.push(diagnostic);
    }
}
