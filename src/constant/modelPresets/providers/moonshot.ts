/*
 * @Author: mulingyuer
 * @Date: 2026-08-20 15:00:00
 * @LastEditTime: 2026-10-24 14:05:19
 * @LastEditors: mulingyuer
 * @Description: 月之暗面 Kimi 模型预设（来源：platform.kimi.ai/docs）
 * @FilePath: \vscode-byok-generator\src\constant\modelPresets\providers\moonshot.ts
 * 怎么可能会有bug！！！
 */
import type { ModelPreset } from "@/types/wizard";
import {
	MOONSHOT_K32_FLASH_REASONING,
	MOONSHOT_K3_REASONING,
	STANDARD_REASONING,
	preset
} from "../modelPresetFactory";

// TODO: kimi-k2.x 各模型 maxOutputTokens 官方未逐项公布，当前为保守值 8192，待官方文档补充后更新
export const MOONSHOT_PRESETS: ModelPreset[] = [
	// 官方：1,048,576 上下文，最大输入/输出均 1M；thinking 可调且可关闭，effort low/high/max（默认 max）；文本/图片/视频输入，工具调用
	// 注意：VS Code 会从 contextWindow 中预留 maxOutputTokens，必须小于上下文窗口，故不取官方上限
	preset("moonshot", "kimi-k2.8", "Kimi K2.8", {
		maxInputTokens: 1048576,
		maxOutputTokens: 131072,
		contextWindow: 1048576,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: MOONSHOT_K3_REASONING,
		patterns: ["kimi-k2.8", "kimik28", "kimi-k2-8"]
	}),
	// 官方：1M 上下文，thinking 常开不可关，reasoning_effort 支持五档（默认 max）；temperature/top_p 固定 1.0/0.95
	// max_completion_tokens 默认 131072（可调至 1048576，但会占满上下文预算，故取默认值）
	preset("moonshot", "kimi-k3.2-flash", "Kimi K3.2 Flash", {
		maxInputTokens: 1000000,
		maxOutputTokens: 131072,
		contextWindow: 1000000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: MOONSHOT_K32_FLASH_REASONING,
		defaultReasoningEffort: "max",
		apiType: "chat-completions",
		patterns: ["kimi-k3.2-flash", "kimik32flash", "kimi-k3-2-flash", "kimi-k3.2-flash-highspeed"]
	}),
	preset("moonshot", "kimi-k3.1-pro", "Kimi K3.1 Pro", {
		// 官方：1M 上下文（需高阶套餐），thinking 常开不可关，effort low/high/max（默认 max）；temperature/top_p 固定 1.0/0.95
		// TODO: maxOutputTokens 官方未公布，沿用保守值 131072，待官方文档补充后更新
		maxInputTokens: 1000000,
		maxOutputTokens: 131072,
		contextWindow: 1000000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: MOONSHOT_K3_REASONING,
		patterns: ["kimi-k3.1-pro", "kimik31pro", "kimi-k3-1-pro", "kimi-k3.1-pro-highspeed"]
	}),
	preset("moonshot", "kimi-k3", "Kimi K3", {
		// 官方：1M 上下文，max_completion_tokens 默认 131072，thinking 常开(Preserved Thinking)，effort low/high/max(默认 max)
		maxInputTokens: 1000000,
		maxOutputTokens: 131072,
		contextWindow: 1000000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: MOONSHOT_K3_REASONING,
		patterns: ["kimi-k3", "kimik3", "kimi-k-3"]
	}),
	preset("moonshot", "kimi-k2.7-code", "Kimi K2.7 Code", {
		// 官方：thinking 常开不可关，keep="all" 固定
		maxInputTokens: 256000,
		maxOutputTokens: 8192,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: ["kimi-k2.7-code", "kimik27code", "kimi-k2-7-code", "kimi-k2.7-code-highspeed"]
	}),
	preset("moonshot", "kimi-k2.6", "Kimi K2.6", {
		maxInputTokens: 256000,
		maxOutputTokens: 8192,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: STANDARD_REASONING,
		patterns: ["kimi-k2.6", "kimik26", "kimi-k2-6"]
	}),
	preset("moonshot", "kimi-k2.5", "Kimi K2.5", {
		maxInputTokens: 256000,
		maxOutputTokens: 8192,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: STANDARD_REASONING,
		patterns: ["kimi-k2.5", "kimik25", "kimi-k2-5"]
	})
];
