import * as vscode from "vscode";
import { BlendRNListener } from "../../parser/blendRN/src/grammar/BlendRNListener";
import { ModuleDefinitionContext, ScreenDefenitionContext, LayoutDefinitionContext, PageDefinitionContext } from "../../parser/blendRN/src/grammar/BlendRNParser";

export class ContextDetectingListener implements BlendRNListener {
  private document: vscode.TextDocument;
  private position: vscode.Position;
  private reportContext: (context: string) => void;

  constructor(document: vscode.TextDocument, position: vscode.Position, reportContext: (context: string) => void) {
    this.document = document;
    this.position = position;
    this.reportContext = reportContext;
  }

  enterModuleDefinition(ctx: ModuleDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("module");
    }
  }

  enterScreenDefenition(ctx: ScreenDefenitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("screen");
    }
  }

  enterLayoutDefinition(ctx: LayoutDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("layout");
    }
  }

  enterPageDefinition(ctx: PageDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("page");
    }
  }

  private isPositionWithin(ctx: any): boolean {
    const start = this.document.positionAt(ctx.start.startIndex);
    const stop = this.document.positionAt(ctx.stop.stopIndex);

    return this.position.isAfterOrEqual(start) && this.position.isBeforeOrEqual(stop);
  }
}