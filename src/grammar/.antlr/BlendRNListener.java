// Generated from /Users/govindve/govi/Projects/VsCodeExtensions/mixit/src/grammar/BlendRN.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link BlendRNParser}.
 */
public interface BlendRNListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link BlendRNParser#program}.
	 * @param ctx the parse tree
	 */
	void enterProgram(BlendRNParser.ProgramContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendRNParser#program}.
	 * @param ctx the parse tree
	 */
	void exitProgram(BlendRNParser.ProgramContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendRNParser#moduleDefinition}.
	 * @param ctx the parse tree
	 */
	void enterModuleDefinition(BlendRNParser.ModuleDefinitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendRNParser#moduleDefinition}.
	 * @param ctx the parse tree
	 */
	void exitModuleDefinition(BlendRNParser.ModuleDefinitionContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendRNParser#screenDefenition}.
	 * @param ctx the parse tree
	 */
	void enterScreenDefenition(BlendRNParser.ScreenDefenitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendRNParser#screenDefenition}.
	 * @param ctx the parse tree
	 */
	void exitScreenDefenition(BlendRNParser.ScreenDefenitionContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendRNParser#layoutDefinition}.
	 * @param ctx the parse tree
	 */
	void enterLayoutDefinition(BlendRNParser.LayoutDefinitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendRNParser#layoutDefinition}.
	 * @param ctx the parse tree
	 */
	void exitLayoutDefinition(BlendRNParser.LayoutDefinitionContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendRNParser#pageDefinition}.
	 * @param ctx the parse tree
	 */
	void enterPageDefinition(BlendRNParser.PageDefinitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendRNParser#pageDefinition}.
	 * @param ctx the parse tree
	 */
	void exitPageDefinition(BlendRNParser.PageDefinitionContext ctx);
}