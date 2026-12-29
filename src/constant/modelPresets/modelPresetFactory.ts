/*
 * @Author: mulingyuer
 * @Date: 2026-08-20 15:00:00
 * @LastEditTime: 2026-09-20 00:00:00
 * @LastEditors: mulingyuer
 * @Description: 模型预设工厂函数与各厂商推理等级常量
 * @FilePath: \vscode-byok-generator\src\constant\modelPresets\modelPresetFactory.ts
 * 怎么可能会有bug！！！
 */
import type { ModelPreset, ModelVendor } from "@/types/wizard";
import type {
	AnthropicReasoningEffort,
	DeepSeekReasoningEffort,
	GoogleReasoningEffort,
	MiniMaxReasoningEffort,
	MoonshotK32FlashReasoningEffort,
	MoonshotReasoningEffort,
	OpenAIReasoningEffort,
	GoogleReasoningEffortWithXHigh,
	StandardReasoningEffort,
	TencentReasoningEffort,
	ZhipuReasoningEffort
} from "./modelPresetTypes";

/** OpenAI 推理等级常量 */
export const OPENAI_REASONING_GPT5: OpenAIReasoningEffort[] = ["minimal", "low", "medium", "high"];
export const OPENAI_REASONING_GPT51: OpenAIReasoningEffort[] = ["none", "low", "medium", "high"];
export const OPENAI_REASONING: OpenAIReasoningEffort[] = ["none", "low", "medium", "high", "xhigh"];
export const OPENAI_REASONING_PRO_52: OpenAIReasoningEffort[] = ["medium", "high", "xhigh"];
export const OPENAI_REASONING_HIGH_ONLY: OpenAIReasoningEffort[] = ["high"];
export const OPENAI_REASONING_WITH_MAX: OpenAIReasoningEffort[] = [
	"none",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
/** gpt-6 系列（无 none，含 max） */
export const OPENAI_REASONING_NO_NONE: OpenAIReasoningEffort[] = [
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
export const OPENAI_REASONING_WITH_NONE_MAX: OpenAIReasoningEffort[] = [
	"none",
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];

/** gpt-5.3-codex 专用（无 none，仅 Responses API） */
export const OPENAI_CODEX_REASONING: OpenAIReasoningEffort[] = ["low", "medium", "high", "xhigh"];

/** Anthropic 5 级（含 xhigh+max）与 4 级（无 xhigh） */
export const ANTHROPIC_REASONING_5: AnthropicReasoningEffort[] = [
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];
export const ANTHROPIC_REASONING_4: AnthropicReasoningEffort[] = ["low", "medium", "high", "max"];

/** Google thinking_level 档位 */
export const GOOGLE_REASONING_WITH_MINIMAL: GoogleReasoningEffort[] = [
	"minimal",
	"low",
	"medium",
	"high"
];
export const GOOGLE_REASONING: GoogleReasoningEffort[] = ["low", "medium", "high"];
/** Gemini 4 Neon / Hydrogen（官方新增 xhigh，无 minimal） */
export const GOOGLE_REASONING_WITH_XHIGH: GoogleReasoningEffortWithXHigh[] = [
	"low",
	"medium",
	"high",
	"xhigh"
];

/** 标准推理等级（Qwen/xAI/MiniMax/MiMo/腾讯/美团等） */
export const STANDARD_REASONING: StandardReasoningEffort[] = ["low", "medium", "high"];

/** DeepSeek 推理等级 */
export const DEEPSEEK_REASONING: DeepSeekReasoningEffort[] = ["low", "high", "max"];

/** 智谱 GLM-5.3 档位（无 medium） */
export const ZHIPU_GLM53_REASONING: ZhipuReasoningEffort[] = ["low", "high", "max"];

/** 月之暗面 Kimi K3 / K3.1 档位（无 medium） */
export const MOONSHOT_K3_REASONING: MoonshotReasoningEffort[] = ["low", "high", "max"];

/** 月之暗面 Kimi K3.2 Flash 档位（官方五档） */
export const MOONSHOT_K32_FLASH_REASONING: MoonshotK32FlashReasoningEffort[] = [
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];

/** MiniMax M3.1 Flash 五档（默认 max） */
export const MINIMAX_M31_FLASH_REASONING: MiniMaxReasoningEffort[] = [
	"low",
	"medium",
	"high",
	"xhigh",
	"max"
];

/** 腾讯混元 HY4 档位（无 medium，none 为关闭思考） */
export const TENCENT_HY4_REASONING: TencentReasoningEffort[] = ["low", "high"];

/** 创建一条模型预设 */
export function preset(
	vendor: ModelVendor,
	canonicalId: string,
	displayName: string,
	options: Omit<ModelPreset, "vendor" | "canonicalId" | "displayName" | "patterns"> & {
		patterns?: string[];
	}
): ModelPreset {
	return {
		vendor,
		canonicalId,
		displayName,
		patterns: options.patterns ?? [canonicalId],
		maxInputTokens: options.maxInputTokens,
		maxOutputTokens: options.maxOutputTokens,
		contextWindow: options.contextWindow,
		toolCalling: options.toolCalling,
		vision: options.vision,
		thinking: options.thinking,
		supportsReasoningEffort: options.supportsReasoningEffort,
		defaultReasoningEffort: options.defaultReasoningEffort,
		apiType: options.apiType
	};
}
