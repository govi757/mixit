import * as vscode from "vscode";
import { BlendApiListener } from "../../parser/blendApi/src/grammar/BlendApiListener";
import { ApiDefinitionContext, InputDefinitionContext, SectionDefinitionContext } from "../../parser/blendApi/src/grammar/BlendApiParser";



export class ContextDetectingListener implements BlendApiListener {
  private document: vscode.TextDocument;
  private position: vscode.Position;
  private reportContext: (context: string) => void;

  constructor(document: vscode.TextDocument, position: vscode.Position, reportContext: (context: string) => void) {
    this.document = document;
    this.position = position;
    this.reportContext = reportContext;
  }

  enterSectionDefinition(ctx: SectionDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("section");
    }
  }

  enterApiDefinition(ctx: ApiDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("api");
    }
  }

  enterInputDefinition(ctx: InputDefinitionContext) {
    if (this.isPositionWithin(ctx)) {
      this.reportContext("input");
    }
  }

  // You can add more enterXYZ listeners for authenticated, output, etc.

  private isPositionWithin(ctx: any): boolean {
    const start = this.document.positionAt(ctx.start.startIndex);
    const stop = this.document.positionAt(ctx.stop.stopIndex);

    return this.position.isAfterOrEqual(start) && this.position.isBeforeOrEqual(stop);
  }
}
