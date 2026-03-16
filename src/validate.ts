import * as vscode from "vscode";
import { CharStreams, CommonTokenStream } from "antlr4ts";

import { BlendBasicLexer } from "./parser/blendbasic/src/grammar/BlendBasicLexer";
import { BlendBasicParser } from "./parser/blendbasic/src/grammar/BlendBasicParser";


import { BlendBasicErrorListener } from "./error-listner/BlendBasicErrorListener";
import { BlendDataLexer } from "./parser/blendData/src/grammar/BlendDataLexer";
import { BlendDataParser } from "./parser/blendData/src/grammar/BlendDataParser";
import { BlendApiLexer } from "./parser/blendApi/src/grammar/BlendApiLexer";
import { BlendApiParser } from "./parser/blendApi/src/grammar/BlendApiParser";
import { BlendMongoLexer } from "./parser/blendMongo/src/grammar/BlendMongoLexer";
import { BlendMongoParser } from "./parser/blendMongo/src/grammar/BlendMongoParser";
import { BlendRNLexer } from "./parser/blendRN/src/grammar/BlendRNLexer";
import { BlendRNParser } from "./parser/blendRN/src/grammar/BlendRNParser";
import { BlendReactLexer } from "./parser/blendReact/src/grammar/BlendReactLexer";
import { BlendReactParser } from "./parser/blendReact/src/grammar/BlendReactParser";
import { BlendExpressErrorListener } from "./error-listner/BlendExpressErrorListener";
import { BlendExpressLexer } from "./parser/blendExpress/src/grammar/BlendExpressLexer";
import { BlendExpressParser } from "./parser/blendExpress/src/grammar/BlendExpressParser";
import { BlendRnBasicLexer } from "./parser/blendRnBasic/src/grammar/BlendRnBasicLexer";
import { BlendRnBasicParser } from "./parser/blendRnBasic/src/grammar/BlendRnBasicParser";
import { BlendApiErrorListener } from "./error-listner/BlendApiErrorListener";

/**
 * Validates a `.basic` file using BlendBasicParser.
 */
export function validateBasicFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendBasicLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendBasicParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.sections() // Adjust based on grammar entry point
}

export function validateRNBasicFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendRnBasicLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendRnBasicParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.sections() // Adjust based on grammar entry point
}



/**
 * Validates a `.data` file using BlendDataParser.
 */
export function validateDataFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendDataLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendDataParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.program() // Adjust based on grammar entry point
}

export function validateExpressFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendExpressLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendExpressParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    
      const tree = parser.program(); // ✅ parse once

    BlendExpressErrorListener.checkForDuplicates(document, tree, diagnostics);

}


export function validateApiFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendApiLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendApiParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    
      const tree = parser.program(); // ✅ parse once

    BlendApiErrorListener.checkForDuplicates(document, tree, diagnostics);

}


export function validateReactFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendReactLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendReactParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.program() // Adjust based on grammar entry point
}


export function validateMongoFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendMongoLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendMongoParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.program() // Adjust based on grammar entry point
}


export function validateRNFile(document: vscode.TextDocument, diagnostics: vscode.Diagnostic[]): void {
    const text = document.getText();
    const inputStream = CharStreams.fromString(text);
    const lexer = new BlendRNLexer(inputStream);
    const tokenStream = new CommonTokenStream(lexer);
    const parser = new BlendRNParser(tokenStream);

    parser.removeErrorListeners();
    parser.addErrorListener(new BlendBasicErrorListener(document, diagnostics));
    parser.program() // Adjust based on grammar entry point
}


/**
 * Determines which validation function to call based on the file type.
 */
export function validateDocument(
    document: vscode.TextDocument,
    diagnosticCollection: vscode.DiagnosticCollection
): void {
    const diagnostics: vscode.Diagnostic[] = [];

    if (document.languageId === "blend-basic") {
        validateBasicFile(document, diagnostics);
    } else if (document.languageId === "blend-data") {
        validateDataFile(document,diagnostics);
    } else if (document.languageId === "blend-express") {
        validateExpressFile(document,diagnostics);
    }
    else if (document.languageId === "blend-mongo") {
        validateMongoFile(document,diagnostics);
    }
    else if (document.languageId === "blend-rn") {
        validateRNFile(document,diagnostics);
    }
    else if (document.languageId === "blend-react") {
        validateReactFile(document,diagnostics);
    }
    else if (document.languageId === "blend-api") {
        validateApiFile(document,diagnostics);
    }
    else if (document.languageId === "blend-rn-basic") {
        validateRNBasicFile(document,diagnostics);
    }
    

    diagnosticCollection.set(document.uri, diagnostics);
}
