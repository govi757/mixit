import * as vscode from "vscode";
import { validateDocument } from "./validate";
import { getExpressSugestions, getRNBasicSuggestions } from "./suggestions";

export function activate(context: vscode.ExtensionContext) {
    const diagnosticCollection = vscode.languages.createDiagnosticCollection("mixit");

    vscode.workspace.onDidOpenTextDocument((document) => {
        // if (document.languageId === "blend-basic") {
            validateDocument(document, diagnosticCollection);
        // }
    });

    vscode.workspace.onDidChangeTextDocument((event) => {
        // if (event.document.languageId === "blend-basic") {
            validateDocument(event.document, diagnosticCollection);
        // }
    });

    vscode.workspace.onDidCloseTextDocument((document) => {
        diagnosticCollection.delete(document.uri);
    });

    context.subscriptions.push(diagnosticCollection);
    getExpressSugestions(context);
    getRNBasicSuggestions(context);
}

export function deactivate() {}
