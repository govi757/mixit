// Generated from src/grammar/BlendRnBasic.g4 by ANTLR 4.9.0-SNAPSHOT


import { ATN } from "antlr4ts/atn/ATN";
import { ATNDeserializer } from "antlr4ts/atn/ATNDeserializer";
import { FailedPredicateException } from "antlr4ts/FailedPredicateException";
import { NotNull } from "antlr4ts/Decorators";
import { NoViableAltException } from "antlr4ts/NoViableAltException";
import { Override } from "antlr4ts/Decorators";
import { Parser } from "antlr4ts/Parser";
import { ParserRuleContext } from "antlr4ts/ParserRuleContext";
import { ParserATNSimulator } from "antlr4ts/atn/ParserATNSimulator";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { RuleContext } from "antlr4ts/RuleContext";
//import { RuleVersion } from "antlr4ts/RuleVersion";
import { TerminalNode } from "antlr4ts/tree/TerminalNode";
import { Token } from "antlr4ts/Token";
import { TokenStream } from "antlr4ts/TokenStream";
import { Vocabulary } from "antlr4ts/Vocabulary";
import { VocabularyImpl } from "antlr4ts/VocabularyImpl";

import * as Utils from "antlr4ts/misc/Utils";

import { BlendRnBasicListener } from "./BlendRnBasicListener";

export class BlendRnBasicParser extends Parser {
	public static readonly T__0 = 1;
	public static readonly T__1 = 2;
	public static readonly T__2 = 3;
	public static readonly T__3 = 4;
	public static readonly T__4 = 5;
	public static readonly T__5 = 6;
	public static readonly T__6 = 7;
	public static readonly T__7 = 8;
	public static readonly T__8 = 9;
	public static readonly T__9 = 10;
	public static readonly T__10 = 11;
	public static readonly T__11 = 12;
	public static readonly T__12 = 13;
	public static readonly T__13 = 14;
	public static readonly T__14 = 15;
	public static readonly T__15 = 16;
	public static readonly T__16 = 17;
	public static readonly T__17 = 18;
	public static readonly T__18 = 19;
	public static readonly T__19 = 20;
	public static readonly LAYOUT_TYPE = 21;
	public static readonly PATH_IDENTIFIER = 22;
	public static readonly IDENTIFIER = 23;
	public static readonly CAPITAL_IDENTIFIER = 24;
	public static readonly WS = 25;
	public static readonly RULE_sections = 0;
	public static readonly RULE_module = 1;
	public static readonly RULE_dataModule = 2;
	public static readonly RULE_apiModule = 3;
	public static readonly RULE_program = 4;
	public static readonly RULE_screenDefenition = 5;
	public static readonly RULE_componentDefenition = 6;
	public static readonly RULE_layoutDefinition = 7;
	public static readonly RULE_pageDefinition = 8;
	public static readonly RULE_paramsSection = 9;
	public static readonly RULE_paramsDefinition = 10;
	public static readonly RULE_field = 11;
	public static readonly RULE_type = 12;
	public static readonly RULE_primitiveType = 13;
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"sections", "module", "dataModule", "apiModule", "program", "screenDefenition", 
		"componentDefenition", "layoutDefinition", "pageDefinition", "paramsSection", 
		"paramsDefinition", "field", "type", "primitiveType",
	];

	private static readonly _LITERAL_NAMES: Array<string | undefined> = [
		undefined, "'data-module'", "','", "'api-module'", "'screen'", "'under'", 
		"'component'", "'layout'", "'type'", "'('", "')'", "'{'", "'}'", "'page'", 
		"':'", "'?'", "'string'", "'number'", "'boolean'", "'any'", "'object'",
	];
	private static readonly _SYMBOLIC_NAMES: Array<string | undefined> = [
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		"LAYOUT_TYPE", "PATH_IDENTIFIER", "IDENTIFIER", "CAPITAL_IDENTIFIER", 
		"WS",
	];
	public static readonly VOCABULARY: Vocabulary = new VocabularyImpl(BlendRnBasicParser._LITERAL_NAMES, BlendRnBasicParser._SYMBOLIC_NAMES, []);

	// @Override
	// @NotNull
	public get vocabulary(): Vocabulary {
		return BlendRnBasicParser.VOCABULARY;
	}
	// tslint:enable:no-trailing-whitespace

	// @Override
	public get grammarFileName(): string { return "BlendRnBasic.g4"; }

	// @Override
	public get ruleNames(): string[] { return BlendRnBasicParser.ruleNames; }

	// @Override
	public get serializedATN(): string { return BlendRnBasicParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(BlendRnBasicParser._ATN, this);
	}
	// @RuleVersion(0)
	public sections(): SectionsContext {
		let _localctx: SectionsContext = new SectionsContext(this._ctx, this.state);
		this.enterRule(_localctx, 0, BlendRnBasicParser.RULE_sections);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 31;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__0 || _la === BlendRnBasicParser.T__2) {
				{
				{
				this.state = 28;
				this.module();
				}
				}
				this.state = 33;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 34;
			this.program();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public module(): ModuleContext {
		let _localctx: ModuleContext = new ModuleContext(this._ctx, this.state);
		this.enterRule(_localctx, 2, BlendRnBasicParser.RULE_module);
		try {
			this.state = 38;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case BlendRnBasicParser.T__0:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 36;
				this.dataModule();
				}
				break;
			case BlendRnBasicParser.T__2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 37;
				this.apiModule();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public dataModule(): DataModuleContext {
		let _localctx: DataModuleContext = new DataModuleContext(this._ctx, this.state);
		this.enterRule(_localctx, 4, BlendRnBasicParser.RULE_dataModule);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 40;
			this.match(BlendRnBasicParser.T__0);
			this.state = 41;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 46;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__1) {
				{
				{
				this.state = 42;
				this.match(BlendRnBasicParser.T__1);
				this.state = 43;
				this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
				}
				}
				this.state = 48;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public apiModule(): ApiModuleContext {
		let _localctx: ApiModuleContext = new ApiModuleContext(this._ctx, this.state);
		this.enterRule(_localctx, 6, BlendRnBasicParser.RULE_apiModule);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 49;
			this.match(BlendRnBasicParser.T__2);
			this.state = 50;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 55;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__1) {
				{
				{
				this.state = 51;
				this.match(BlendRnBasicParser.T__1);
				this.state = 52;
				this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
				}
				}
				this.state = 57;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public program(): ProgramContext {
		let _localctx: ProgramContext = new ProgramContext(this._ctx, this.state);
		this.enterRule(_localctx, 8, BlendRnBasicParser.RULE_program);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 61;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__5) {
				{
				{
				this.state = 58;
				this.componentDefenition();
				}
				}
				this.state = 63;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 67;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__3) {
				{
				{
				this.state = 64;
				this.screenDefenition();
				}
				}
				this.state = 69;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 73;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__6) {
				{
				{
				this.state = 70;
				this.layoutDefinition();
				}
				}
				this.state = 75;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public screenDefenition(): ScreenDefenitionContext {
		let _localctx: ScreenDefenitionContext = new ScreenDefenitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 10, BlendRnBasicParser.RULE_screenDefenition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 76;
			this.match(BlendRnBasicParser.T__3);
			this.state = 77;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 82;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__1) {
				{
				{
				this.state = 78;
				this.match(BlendRnBasicParser.T__1);
				this.state = 79;
				this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
				}
				}
				this.state = 84;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 85;
			this.match(BlendRnBasicParser.T__4);
			this.state = 86;
			this.match(BlendRnBasicParser.PATH_IDENTIFIER);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public componentDefenition(): ComponentDefenitionContext {
		let _localctx: ComponentDefenitionContext = new ComponentDefenitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 12, BlendRnBasicParser.RULE_componentDefenition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 88;
			this.match(BlendRnBasicParser.T__5);
			this.state = 89;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 94;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__1) {
				{
				{
				this.state = 90;
				this.match(BlendRnBasicParser.T__1);
				this.state = 91;
				this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
				}
				}
				this.state = 96;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 97;
			this.match(BlendRnBasicParser.T__4);
			this.state = 98;
			this.match(BlendRnBasicParser.PATH_IDENTIFIER);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public layoutDefinition(): LayoutDefinitionContext {
		let _localctx: LayoutDefinitionContext = new LayoutDefinitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 14, BlendRnBasicParser.RULE_layoutDefinition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 100;
			this.match(BlendRnBasicParser.T__6);
			this.state = 101;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 103;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === BlendRnBasicParser.T__8) {
				{
				this.state = 102;
				this.paramsSection();
				}
			}

			this.state = 105;
			this.match(BlendRnBasicParser.T__7);
			this.state = 106;
			this.match(BlendRnBasicParser.T__8);
			this.state = 107;
			this.match(BlendRnBasicParser.LAYOUT_TYPE);
			this.state = 108;
			this.match(BlendRnBasicParser.T__9);
			this.state = 109;
			this.match(BlendRnBasicParser.T__10);
			this.state = 114;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__6 || _la === BlendRnBasicParser.T__12) {
				{
				this.state = 112;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case BlendRnBasicParser.T__12:
					{
					this.state = 110;
					this.pageDefinition();
					}
					break;
				case BlendRnBasicParser.T__6:
					{
					this.state = 111;
					this.layoutDefinition();
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 116;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 117;
			this.match(BlendRnBasicParser.T__11);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public pageDefinition(): PageDefinitionContext {
		let _localctx: PageDefinitionContext = new PageDefinitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 16, BlendRnBasicParser.RULE_pageDefinition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 119;
			this.match(BlendRnBasicParser.T__12);
			this.state = 120;
			this.match(BlendRnBasicParser.CAPITAL_IDENTIFIER);
			this.state = 122;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === BlendRnBasicParser.T__8) {
				{
				this.state = 121;
				this.paramsSection();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public paramsSection(): ParamsSectionContext {
		let _localctx: ParamsSectionContext = new ParamsSectionContext(this._ctx, this.state);
		this.enterRule(_localctx, 18, BlendRnBasicParser.RULE_paramsSection);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 124;
			this.match(BlendRnBasicParser.T__8);
			this.state = 125;
			this.paramsDefinition();
			this.state = 126;
			this.match(BlendRnBasicParser.T__9);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public paramsDefinition(): ParamsDefinitionContext {
		let _localctx: ParamsDefinitionContext = new ParamsDefinitionContext(this._ctx, this.state);
		this.enterRule(_localctx, 20, BlendRnBasicParser.RULE_paramsDefinition);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 128;
			this.field();
			this.state = 133;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === BlendRnBasicParser.T__1) {
				{
				{
				this.state = 129;
				this.match(BlendRnBasicParser.T__1);
				this.state = 130;
				this.field();
				}
				}
				this.state = 135;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public field(): FieldContext {
		let _localctx: FieldContext = new FieldContext(this._ctx, this.state);
		this.enterRule(_localctx, 22, BlendRnBasicParser.RULE_field);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 136;
			this.match(BlendRnBasicParser.IDENTIFIER);
			this.state = 137;
			this.match(BlendRnBasicParser.T__13);
			this.state = 138;
			this.type();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public type(): TypeContext {
		let _localctx: TypeContext = new TypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 24, BlendRnBasicParser.RULE_type);
		try {
			this.state = 144;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 14, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 140;
				this.primitiveType();
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 141;
				this.primitiveType();
				this.state = 142;
				this.match(BlendRnBasicParser.T__14);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public primitiveType(): PrimitiveTypeContext {
		let _localctx: PrimitiveTypeContext = new PrimitiveTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 26, BlendRnBasicParser.RULE_primitiveType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 146;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << BlendRnBasicParser.T__15) | (1 << BlendRnBasicParser.T__16) | (1 << BlendRnBasicParser.T__17) | (1 << BlendRnBasicParser.T__18) | (1 << BlendRnBasicParser.T__19))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public static readonly _serializedATN: string =
		"\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x03\x1B\x97\x04\x02" +
		"\t\x02\x04\x03\t\x03\x04\x04\t\x04\x04\x05\t\x05\x04\x06\t\x06\x04\x07" +
		"\t\x07\x04\b\t\b\x04\t\t\t\x04\n\t\n\x04\v\t\v\x04\f\t\f\x04\r\t\r\x04" +
		"\x0E\t\x0E\x04\x0F\t\x0F\x03\x02\x07\x02 \n\x02\f\x02\x0E\x02#\v\x02\x03" +
		"\x02\x03\x02\x03\x03\x03\x03\x05\x03)\n\x03\x03\x04\x03\x04\x03\x04\x03" +
		"\x04\x07\x04/\n\x04\f\x04\x0E\x042\v\x04\x03\x05\x03\x05\x03\x05\x03\x05" +
		"\x07\x058\n\x05\f\x05\x0E\x05;\v\x05\x03\x06\x07\x06>\n\x06\f\x06\x0E" +
		"\x06A\v\x06\x03\x06\x07\x06D\n\x06\f\x06\x0E\x06G\v\x06\x03\x06\x07\x06" +
		"J\n\x06\f\x06\x0E\x06M\v\x06\x03\x07\x03\x07\x03\x07\x03\x07\x07\x07S" +
		"\n\x07\f\x07\x0E\x07V\v\x07\x03\x07\x03\x07\x03\x07\x03\b\x03\b\x03\b" +
		"\x03\b\x07\b_\n\b\f\b\x0E\bb\v\b\x03\b\x03\b\x03\b\x03\t\x03\t\x03\t\x05" +
		"\tj\n\t\x03\t\x03\t\x03\t\x03\t\x03\t\x03\t\x03\t\x07\ts\n\t\f\t\x0E\t" +
		"v\v\t\x03\t\x03\t\x03\n\x03\n\x03\n\x05\n}\n\n\x03\v\x03\v\x03\v\x03\v" +
		"\x03\f\x03\f\x03\f\x07\f\x86\n\f\f\f\x0E\f\x89\v\f\x03\r\x03\r\x03\r\x03" +
		"\r\x03\x0E\x03\x0E\x03\x0E\x03\x0E\x05\x0E\x93\n\x0E\x03\x0F\x03\x0F\x03" +
		"\x0F\x02\x02\x02\x10\x02\x02\x04\x02\x06\x02\b\x02\n\x02\f\x02\x0E\x02" +
		"\x10\x02\x12\x02\x14\x02\x16\x02\x18\x02\x1A\x02\x1C\x02\x02\x03\x03\x02" +
		"\x12\x16\x02\x97\x02!\x03\x02\x02\x02\x04(\x03\x02\x02\x02\x06*\x03\x02" +
		"\x02\x02\b3\x03\x02\x02\x02\n?\x03\x02\x02\x02\fN\x03\x02\x02\x02\x0E" +
		"Z\x03\x02\x02\x02\x10f\x03\x02\x02\x02\x12y\x03\x02\x02\x02\x14~\x03\x02" +
		"\x02\x02\x16\x82\x03\x02\x02\x02\x18\x8A\x03\x02\x02\x02\x1A\x92\x03\x02" +
		"\x02\x02\x1C\x94\x03\x02\x02\x02\x1E \x05\x04\x03\x02\x1F\x1E\x03\x02" +
		"\x02\x02 #\x03\x02\x02\x02!\x1F\x03\x02\x02\x02!\"\x03\x02\x02\x02\"$" +
		"\x03\x02\x02\x02#!\x03\x02\x02\x02$%\x05\n\x06\x02%\x03\x03\x02\x02\x02" +
		"&)\x05\x06\x04\x02\')\x05\b\x05\x02(&\x03\x02\x02\x02(\'\x03\x02\x02\x02" +
		")\x05\x03\x02\x02\x02*+\x07\x03\x02\x02+0\x07\x1A\x02\x02,-\x07\x04\x02" +
		"\x02-/\x07\x1A\x02\x02.,\x03\x02\x02\x02/2\x03\x02\x02\x020.\x03\x02\x02" +
		"\x0201\x03\x02\x02\x021\x07\x03\x02\x02\x0220\x03\x02\x02\x0234\x07\x05" +
		"\x02\x0249\x07\x1A\x02\x0256\x07\x04\x02\x0268\x07\x1A\x02\x0275\x03\x02" +
		"\x02\x028;\x03\x02\x02\x0297\x03\x02\x02\x029:\x03\x02\x02\x02:\t\x03" +
		"\x02\x02\x02;9\x03\x02\x02\x02<>\x05\x0E\b\x02=<\x03\x02\x02\x02>A\x03" +
		"\x02\x02\x02?=\x03\x02\x02\x02?@\x03\x02\x02\x02@E\x03\x02\x02\x02A?\x03" +
		"\x02\x02\x02BD\x05\f\x07\x02CB\x03\x02\x02\x02DG\x03\x02\x02\x02EC\x03" +
		"\x02\x02\x02EF\x03\x02\x02\x02FK\x03\x02\x02\x02GE\x03\x02\x02\x02HJ\x05" +
		"\x10\t\x02IH\x03\x02\x02\x02JM\x03\x02\x02\x02KI\x03\x02\x02\x02KL\x03" +
		"\x02\x02\x02L\v\x03\x02\x02\x02MK\x03\x02\x02\x02NO\x07\x06\x02\x02OT" +
		"\x07\x1A\x02\x02PQ\x07\x04\x02\x02QS\x07\x1A\x02\x02RP\x03\x02\x02\x02" +
		"SV\x03\x02\x02\x02TR\x03\x02\x02\x02TU\x03\x02\x02\x02UW\x03\x02\x02\x02" +
		"VT\x03\x02\x02\x02WX\x07\x07\x02\x02XY\x07\x18\x02\x02Y\r\x03\x02\x02" +
		"\x02Z[\x07\b\x02\x02[`\x07\x1A\x02\x02\\]\x07\x04\x02\x02]_\x07\x1A\x02" +
		"\x02^\\\x03\x02\x02\x02_b\x03\x02\x02\x02`^\x03\x02\x02\x02`a\x03\x02" +
		"\x02\x02ac\x03\x02\x02\x02b`\x03\x02\x02\x02cd\x07\x07\x02\x02de\x07\x18" +
		"\x02\x02e\x0F\x03\x02\x02\x02fg\x07\t\x02\x02gi\x07\x1A\x02\x02hj\x05" +
		"\x14\v\x02ih\x03\x02\x02\x02ij\x03\x02\x02\x02jk\x03\x02\x02\x02kl\x07" +
		"\n\x02\x02lm\x07\v\x02\x02mn\x07\x17\x02\x02no\x07\f\x02\x02ot\x07\r\x02" +
		"\x02ps\x05\x12\n\x02qs\x05\x10\t\x02rp\x03\x02\x02\x02rq\x03\x02\x02\x02" +
		"sv\x03\x02\x02\x02tr\x03\x02\x02\x02tu\x03\x02\x02\x02uw\x03\x02\x02\x02" +
		"vt\x03\x02\x02\x02wx\x07\x0E\x02\x02x\x11\x03\x02\x02\x02yz\x07\x0F\x02" +
		"\x02z|\x07\x1A\x02\x02{}\x05\x14\v\x02|{\x03\x02\x02\x02|}\x03\x02\x02" +
		"\x02}\x13\x03\x02\x02\x02~\x7F\x07\v\x02\x02\x7F\x80\x05\x16\f\x02\x80" +
		"\x81\x07\f\x02\x02\x81\x15\x03\x02\x02\x02\x82\x87\x05\x18\r\x02\x83\x84" +
		"\x07\x04\x02\x02\x84\x86\x05\x18\r\x02\x85\x83\x03\x02\x02\x02\x86\x89" +
		"\x03\x02\x02\x02\x87\x85\x03\x02\x02\x02\x87\x88\x03\x02\x02\x02\x88\x17" +
		"\x03\x02\x02\x02\x89\x87\x03\x02\x02\x02\x8A\x8B\x07\x19\x02\x02\x8B\x8C" +
		"\x07\x10\x02\x02\x8C\x8D\x05\x1A\x0E\x02\x8D\x19\x03\x02\x02\x02\x8E\x93" +
		"\x05\x1C\x0F\x02\x8F\x90\x05\x1C\x0F\x02\x90\x91\x07\x11\x02\x02\x91\x93" +
		"\x03\x02\x02\x02\x92\x8E\x03\x02\x02\x02\x92\x8F\x03\x02\x02\x02\x93\x1B" +
		"\x03\x02\x02\x02\x94\x95\t\x02\x02\x02\x95\x1D\x03\x02\x02\x02\x11!(0" +
		"9?EKT`irt|\x87\x92";
	public static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!BlendRnBasicParser.__ATN) {
			BlendRnBasicParser.__ATN = new ATNDeserializer().deserialize(Utils.toCharArray(BlendRnBasicParser._serializedATN));
		}

		return BlendRnBasicParser.__ATN;
	}

}

export class SectionsContext extends ParserRuleContext {
	public program(): ProgramContext {
		return this.getRuleContext(0, ProgramContext);
	}
	public module(): ModuleContext[];
	public module(i: number): ModuleContext;
	public module(i?: number): ModuleContext | ModuleContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ModuleContext);
		} else {
			return this.getRuleContext(i, ModuleContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_sections; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterSections) {
			listener.enterSections(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitSections) {
			listener.exitSections(this);
		}
	}
}


export class ModuleContext extends ParserRuleContext {
	public dataModule(): DataModuleContext | undefined {
		return this.tryGetRuleContext(0, DataModuleContext);
	}
	public apiModule(): ApiModuleContext | undefined {
		return this.tryGetRuleContext(0, ApiModuleContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_module; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterModule) {
			listener.enterModule(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitModule) {
			listener.exitModule(this);
		}
	}
}


export class DataModuleContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode[];
	public CAPITAL_IDENTIFIER(i: number): TerminalNode;
	public CAPITAL_IDENTIFIER(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(BlendRnBasicParser.CAPITAL_IDENTIFIER);
		} else {
			return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_dataModule; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterDataModule) {
			listener.enterDataModule(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitDataModule) {
			listener.exitDataModule(this);
		}
	}
}


export class ApiModuleContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode[];
	public CAPITAL_IDENTIFIER(i: number): TerminalNode;
	public CAPITAL_IDENTIFIER(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(BlendRnBasicParser.CAPITAL_IDENTIFIER);
		} else {
			return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_apiModule; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterApiModule) {
			listener.enterApiModule(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitApiModule) {
			listener.exitApiModule(this);
		}
	}
}


export class ProgramContext extends ParserRuleContext {
	public componentDefenition(): ComponentDefenitionContext[];
	public componentDefenition(i: number): ComponentDefenitionContext;
	public componentDefenition(i?: number): ComponentDefenitionContext | ComponentDefenitionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ComponentDefenitionContext);
		} else {
			return this.getRuleContext(i, ComponentDefenitionContext);
		}
	}
	public screenDefenition(): ScreenDefenitionContext[];
	public screenDefenition(i: number): ScreenDefenitionContext;
	public screenDefenition(i?: number): ScreenDefenitionContext | ScreenDefenitionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ScreenDefenitionContext);
		} else {
			return this.getRuleContext(i, ScreenDefenitionContext);
		}
	}
	public layoutDefinition(): LayoutDefinitionContext[];
	public layoutDefinition(i: number): LayoutDefinitionContext;
	public layoutDefinition(i?: number): LayoutDefinitionContext | LayoutDefinitionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(LayoutDefinitionContext);
		} else {
			return this.getRuleContext(i, LayoutDefinitionContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_program; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterProgram) {
			listener.enterProgram(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitProgram) {
			listener.exitProgram(this);
		}
	}
}


export class ScreenDefenitionContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode[];
	public CAPITAL_IDENTIFIER(i: number): TerminalNode;
	public CAPITAL_IDENTIFIER(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(BlendRnBasicParser.CAPITAL_IDENTIFIER);
		} else {
			return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, i);
		}
	}
	public PATH_IDENTIFIER(): TerminalNode { return this.getToken(BlendRnBasicParser.PATH_IDENTIFIER, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_screenDefenition; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterScreenDefenition) {
			listener.enterScreenDefenition(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitScreenDefenition) {
			listener.exitScreenDefenition(this);
		}
	}
}


export class ComponentDefenitionContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode[];
	public CAPITAL_IDENTIFIER(i: number): TerminalNode;
	public CAPITAL_IDENTIFIER(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(BlendRnBasicParser.CAPITAL_IDENTIFIER);
		} else {
			return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, i);
		}
	}
	public PATH_IDENTIFIER(): TerminalNode { return this.getToken(BlendRnBasicParser.PATH_IDENTIFIER, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_componentDefenition; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterComponentDefenition) {
			listener.enterComponentDefenition(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitComponentDefenition) {
			listener.exitComponentDefenition(this);
		}
	}
}


export class LayoutDefinitionContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode { return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, 0); }
	public LAYOUT_TYPE(): TerminalNode { return this.getToken(BlendRnBasicParser.LAYOUT_TYPE, 0); }
	public paramsSection(): ParamsSectionContext | undefined {
		return this.tryGetRuleContext(0, ParamsSectionContext);
	}
	public pageDefinition(): PageDefinitionContext[];
	public pageDefinition(i: number): PageDefinitionContext;
	public pageDefinition(i?: number): PageDefinitionContext | PageDefinitionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(PageDefinitionContext);
		} else {
			return this.getRuleContext(i, PageDefinitionContext);
		}
	}
	public layoutDefinition(): LayoutDefinitionContext[];
	public layoutDefinition(i: number): LayoutDefinitionContext;
	public layoutDefinition(i?: number): LayoutDefinitionContext | LayoutDefinitionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(LayoutDefinitionContext);
		} else {
			return this.getRuleContext(i, LayoutDefinitionContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_layoutDefinition; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterLayoutDefinition) {
			listener.enterLayoutDefinition(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitLayoutDefinition) {
			listener.exitLayoutDefinition(this);
		}
	}
}


export class PageDefinitionContext extends ParserRuleContext {
	public CAPITAL_IDENTIFIER(): TerminalNode { return this.getToken(BlendRnBasicParser.CAPITAL_IDENTIFIER, 0); }
	public paramsSection(): ParamsSectionContext | undefined {
		return this.tryGetRuleContext(0, ParamsSectionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_pageDefinition; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterPageDefinition) {
			listener.enterPageDefinition(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitPageDefinition) {
			listener.exitPageDefinition(this);
		}
	}
}


export class ParamsSectionContext extends ParserRuleContext {
	public paramsDefinition(): ParamsDefinitionContext {
		return this.getRuleContext(0, ParamsDefinitionContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_paramsSection; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterParamsSection) {
			listener.enterParamsSection(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitParamsSection) {
			listener.exitParamsSection(this);
		}
	}
}


export class ParamsDefinitionContext extends ParserRuleContext {
	public field(): FieldContext[];
	public field(i: number): FieldContext;
	public field(i?: number): FieldContext | FieldContext[] {
		if (i === undefined) {
			return this.getRuleContexts(FieldContext);
		} else {
			return this.getRuleContext(i, FieldContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_paramsDefinition; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterParamsDefinition) {
			listener.enterParamsDefinition(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitParamsDefinition) {
			listener.exitParamsDefinition(this);
		}
	}
}


export class FieldContext extends ParserRuleContext {
	public IDENTIFIER(): TerminalNode { return this.getToken(BlendRnBasicParser.IDENTIFIER, 0); }
	public type(): TypeContext {
		return this.getRuleContext(0, TypeContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_field; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterField) {
			listener.enterField(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitField) {
			listener.exitField(this);
		}
	}
}


export class TypeContext extends ParserRuleContext {
	public primitiveType(): PrimitiveTypeContext {
		return this.getRuleContext(0, PrimitiveTypeContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_type; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterType) {
			listener.enterType(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitType) {
			listener.exitType(this);
		}
	}
}


export class PrimitiveTypeContext extends ParserRuleContext {
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return BlendRnBasicParser.RULE_primitiveType; }
	// @Override
	public enterRule(listener: BlendRnBasicListener): void {
		if (listener.enterPrimitiveType) {
			listener.enterPrimitiveType(this);
		}
	}
	// @Override
	public exitRule(listener: BlendRnBasicListener): void {
		if (listener.exitPrimitiveType) {
			listener.exitPrimitiveType(this);
		}
	}
}


