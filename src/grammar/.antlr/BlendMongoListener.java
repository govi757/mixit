// Generated from /Users/govindve/govi/Projects/VsCodeExtensions/mixit/src/grammar/BlendMongo.g4 by ANTLR 4.13.1
import org.antlr.v4.runtime.tree.ParseTreeListener;

/**
 * This interface defines a complete listener for a parse tree produced by
 * {@link BlendMongoParser}.
 */
public interface BlendMongoListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#program}.
	 * @param ctx the parse tree
	 */
	void enterProgram(BlendMongoParser.ProgramContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#program}.
	 * @param ctx the parse tree
	 */
	void exitProgram(BlendMongoParser.ProgramContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#moduleDefinition}.
	 * @param ctx the parse tree
	 */
	void enterModuleDefinition(BlendMongoParser.ModuleDefinitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#moduleDefinition}.
	 * @param ctx the parse tree
	 */
	void exitModuleDefinition(BlendMongoParser.ModuleDefinitionContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#collectionDefinition}.
	 * @param ctx the parse tree
	 */
	void enterCollectionDefinition(BlendMongoParser.CollectionDefinitionContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#collectionDefinition}.
	 * @param ctx the parse tree
	 */
	void exitCollectionDefinition(BlendMongoParser.CollectionDefinitionContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#property}.
	 * @param ctx the parse tree
	 */
	void enterProperty(BlendMongoParser.PropertyContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#property}.
	 * @param ctx the parse tree
	 */
	void exitProperty(BlendMongoParser.PropertyContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#propertyChars}.
	 * @param ctx the parse tree
	 */
	void enterPropertyChars(BlendMongoParser.PropertyCharsContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#propertyChars}.
	 * @param ctx the parse tree
	 */
	void exitPropertyChars(BlendMongoParser.PropertyCharsContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#reference}.
	 * @param ctx the parse tree
	 */
	void enterReference(BlendMongoParser.ReferenceContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#reference}.
	 * @param ctx the parse tree
	 */
	void exitReference(BlendMongoParser.ReferenceContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#mongoChars}.
	 * @param ctx the parse tree
	 */
	void enterMongoChars(BlendMongoParser.MongoCharsContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#mongoChars}.
	 * @param ctx the parse tree
	 */
	void exitMongoChars(BlendMongoParser.MongoCharsContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#type}.
	 * @param ctx the parse tree
	 */
	void enterType(BlendMongoParser.TypeContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#type}.
	 * @param ctx the parse tree
	 */
	void exitType(BlendMongoParser.TypeContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#baseType}.
	 * @param ctx the parse tree
	 */
	void enterBaseType(BlendMongoParser.BaseTypeContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#baseType}.
	 * @param ctx the parse tree
	 */
	void exitBaseType(BlendMongoParser.BaseTypeContext ctx);
	/**
	 * Enter a parse tree produced by {@link BlendMongoParser#primitiveType}.
	 * @param ctx the parse tree
	 */
	void enterPrimitiveType(BlendMongoParser.PrimitiveTypeContext ctx);
	/**
	 * Exit a parse tree produced by {@link BlendMongoParser#primitiveType}.
	 * @param ctx the parse tree
	 */
	void exitPrimitiveType(BlendMongoParser.PrimitiveTypeContext ctx);
}