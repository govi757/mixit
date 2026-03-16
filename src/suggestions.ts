import * as vscode from "vscode";
import { getContextFromDocument } from "./suggestions/rn-basic/getContextFromDocument";
export function getExpressSugestions(context:vscode.ExtensionContext) {
    const expressSuggestions: vscode.CompletionItem[] = [
        new vscode.CompletionItem('module', vscode.CompletionItemKind.Keyword),
        new vscode.CompletionItem('route', vscode.CompletionItemKind.Keyword),
        new vscode.CompletionItem('middleware', vscode.CompletionItemKind.Keyword),
        new vscode.CompletionItem('controller', vscode.CompletionItemKind.Keyword),
    ];

    const provider = vscode.languages.registerCompletionItemProvider('blend-express', {
        provideCompletionItems() {
            return expressSuggestions;
        }
    });

    context.subscriptions.push(provider);
}

export function getRNBasicSuggestions(context: vscode.ExtensionContext) {
    const provider = vscode.languages.registerCompletionItemProvider('blend-rn-basic', {
        provideCompletionItems(document, position) {
            const inferredContext = getContextFromDocument(document, position);
            const text = document.getText();

            let suggestions: vscode.CompletionItem[] = [];

            if (inferredContext === "root") {
                // At root, suggest top-level keywords
                if (!text.includes('module')) {
                    suggestions.push(new vscode.CompletionItem('module', vscode.CompletionItemKind.Keyword));
                }
                suggestions.push(new vscode.CompletionItem('screen', vscode.CompletionItemKind.Keyword));
                suggestions.push(new vscode.CompletionItem('layout', vscode.CompletionItemKind.Keyword));
                if (!text.includes('api-module')) {
                    suggestions.push(new vscode.CompletionItem('api-module', vscode.CompletionItemKind.Keyword));
                }
                if (!text.includes('data-module')) {
                    suggestions.push(new vscode.CompletionItem('data-module', vscode.CompletionItemKind.Keyword));
                }
            } else if (inferredContext === "layout") {
                // Inside layout, suggest page or nested layout
                suggestions.push(new vscode.CompletionItem('page', vscode.CompletionItemKind.Keyword));
                suggestions.push(new vscode.CompletionItem('layout', vscode.CompletionItemKind.Keyword));
            } else if (inferredContext === "screen") {
                // Inside screen, perhaps suggest identifiers or nothing
            } else if (inferredContext === "page") {
                // Inside page, perhaps suggest view or something
                suggestions.push(new vscode.CompletionItem('view', vscode.CompletionItemKind.Keyword));
            }

            return suggestions;
        }
    });

    context.subscriptions.push(provider);
}