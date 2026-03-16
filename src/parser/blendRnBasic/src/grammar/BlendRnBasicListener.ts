// Generated from src/grammar/BlendRnBasic.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";

import { SectionsContext } from "./BlendRnBasicParser";
import { ModuleContext } from "./BlendRnBasicParser";
import { DataModuleContext } from "./BlendRnBasicParser";
import { ApiModuleContext } from "./BlendRnBasicParser";
import { ProgramContext } from "./BlendRnBasicParser";
import { ScreenDefenitionContext } from "./BlendRnBasicParser";
import { ComponentDefenitionContext } from "./BlendRnBasicParser";
import { LayoutDefinitionContext } from "./BlendRnBasicParser";
import { PageDefinitionContext } from "./BlendRnBasicParser";
import { ParamsSectionContext } from "./BlendRnBasicParser";
import { ParamsDefinitionContext } from "./BlendRnBasicParser";
import { FieldContext } from "./BlendRnBasicParser";
import { TypeContext } from "./BlendRnBasicParser";
import { PrimitiveTypeContext } from "./BlendRnBasicParser";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `BlendRnBasicParser`.
 */
export interface BlendRnBasicListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.sections`.
	 * @param ctx the parse tree
	 */
	enterSections?: (ctx: SectionsContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.sections`.
	 * @param ctx the parse tree
	 */
	exitSections?: (ctx: SectionsContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.module`.
	 * @param ctx the parse tree
	 */
	enterModule?: (ctx: ModuleContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.module`.
	 * @param ctx the parse tree
	 */
	exitModule?: (ctx: ModuleContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.dataModule`.
	 * @param ctx the parse tree
	 */
	enterDataModule?: (ctx: DataModuleContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.dataModule`.
	 * @param ctx the parse tree
	 */
	exitDataModule?: (ctx: DataModuleContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.apiModule`.
	 * @param ctx the parse tree
	 */
	enterApiModule?: (ctx: ApiModuleContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.apiModule`.
	 * @param ctx the parse tree
	 */
	exitApiModule?: (ctx: ApiModuleContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.program`.
	 * @param ctx the parse tree
	 */
	enterProgram?: (ctx: ProgramContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.program`.
	 * @param ctx the parse tree
	 */
	exitProgram?: (ctx: ProgramContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.screenDefenition`.
	 * @param ctx the parse tree
	 */
	enterScreenDefenition?: (ctx: ScreenDefenitionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.screenDefenition`.
	 * @param ctx the parse tree
	 */
	exitScreenDefenition?: (ctx: ScreenDefenitionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.componentDefenition`.
	 * @param ctx the parse tree
	 */
	enterComponentDefenition?: (ctx: ComponentDefenitionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.componentDefenition`.
	 * @param ctx the parse tree
	 */
	exitComponentDefenition?: (ctx: ComponentDefenitionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.layoutDefinition`.
	 * @param ctx the parse tree
	 */
	enterLayoutDefinition?: (ctx: LayoutDefinitionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.layoutDefinition`.
	 * @param ctx the parse tree
	 */
	exitLayoutDefinition?: (ctx: LayoutDefinitionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.pageDefinition`.
	 * @param ctx the parse tree
	 */
	enterPageDefinition?: (ctx: PageDefinitionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.pageDefinition`.
	 * @param ctx the parse tree
	 */
	exitPageDefinition?: (ctx: PageDefinitionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.paramsSection`.
	 * @param ctx the parse tree
	 */
	enterParamsSection?: (ctx: ParamsSectionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.paramsSection`.
	 * @param ctx the parse tree
	 */
	exitParamsSection?: (ctx: ParamsSectionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.paramsDefinition`.
	 * @param ctx the parse tree
	 */
	enterParamsDefinition?: (ctx: ParamsDefinitionContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.paramsDefinition`.
	 * @param ctx the parse tree
	 */
	exitParamsDefinition?: (ctx: ParamsDefinitionContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.field`.
	 * @param ctx the parse tree
	 */
	enterField?: (ctx: FieldContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.field`.
	 * @param ctx the parse tree
	 */
	exitField?: (ctx: FieldContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.type`.
	 * @param ctx the parse tree
	 */
	enterType?: (ctx: TypeContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.type`.
	 * @param ctx the parse tree
	 */
	exitType?: (ctx: TypeContext) => void;

	/**
	 * Enter a parse tree produced by `BlendRnBasicParser.primitiveType`.
	 * @param ctx the parse tree
	 */
	enterPrimitiveType?: (ctx: PrimitiveTypeContext) => void;
	/**
	 * Exit a parse tree produced by `BlendRnBasicParser.primitiveType`.
	 * @param ctx the parse tree
	 */
	exitPrimitiveType?: (ctx: PrimitiveTypeContext) => void;
}

