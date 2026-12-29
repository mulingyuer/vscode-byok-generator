/*
 * @Author: mulingyuer
 * @Date: 2026-08-21 10:00:00
 * @LastEditTime: 2026-12-20 00:50:00
 * @LastEditors: mulingyuer
 * @Description: 豆包（火山方舟）模型预设（来源：docs.volcengine.com/docs/82379/1536428 模型列表、docs.volcengine.com/docs/82379/1449737 深度思考）
 * @FilePath: \vscode-byok-generator\src\constant\modelPresets\providers\doubao.ts
 * 怎么可能会有bug！！！
 */
import type { ModelPreset } from "@/types/wizard";
import { preset } from "../modelPresetFactory";

const DOUBAO_SEED_STANDARD_REASONING = ["minimal", "low", "medium", "high"] as const;

const DOUBAO_SEED_EVOLVING_REASONING = ["minimal", "low", "high", "max"] as const;

export const DOUBAO_PRESETS: ModelPreset[] = [
	preset("doubao", "doubao-seed-2-1-lite-260915", "Doubao Seed 2.1 Lite", {
		// 官方：1M 上下文，最大输入 1M，最大输出 256K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 1000000,
		maxOutputTokens: 256000,
		contextWindow: 1000000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_STANDARD_REASONING],
		defaultReasoningEffort: "high",
		patterns: [
			"doubao-seed-2-1-lite-260915",
			"doubaoseed21lite260915",
			"doubao-seed-2.1-lite-260915"
		]
	}),
	preset("doubao", "doubao-seed-2-1-pro-260628", "Doubao Seed 2.1 Pro", {
		// 官方：256K 上下文，最大输入 256K，最大输出 256K，支持深度思考/多模态理解/工具调用
		// 注意：VS Code 会从 contextWindow 中预留 maxOutputTokens，必须小于上下文窗口，故不取官方上限
		maxInputTokens: 256000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_STANDARD_REASONING],
		defaultReasoningEffort: "high",
		patterns: [
			"doubao-seed-2-1-pro-260628",
			"doubaoseed21pro260628",
			"doubao-seed-2.1-pro-260628"
		]
	}),
	preset("doubao", "doubao-seed-2-1-turbo-260628", "Doubao Seed 2.1 Turbo", {
		// 官方：256K 上下文，最大输入 256K，最大输出 256K，支持深度思考/多模态理解/工具调用
		// 注意：VS Code 会从 contextWindow 中预留 maxOutputTokens，必须小于上下文窗口，故不取官方上限
		maxInputTokens: 256000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_STANDARD_REASONING],
		defaultReasoningEffort: "high",
		patterns: [
			"doubao-seed-2-1-turbo-260628",
			"doubaoseed21turbo260628",
			"doubao-seed-2.1-turbo-260628"
		]
	}),
	preset("doubao", "doubao-seed-2-0-lite-260428", "Doubao Seed 2.0 Lite", {
		// 官方：256K 上下文，最大输入 224K，最大输出 128K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_STANDARD_REASONING],
		defaultReasoningEffort: "medium",
		patterns: [
			"doubao-seed-2-0-lite-260428",
			"doubaoseed20lite260428",
			"doubao-seed-2.0-lite-260428"
		]
	}),
	preset("doubao", "doubao-seed-2-0-mini-260428", "Doubao Seed 2.0 Mini", {
		// 官方：256K 上下文，最大输入 224K，最大输出 128K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_STANDARD_REASONING],
		defaultReasoningEffort: "medium",
		patterns: [
			"doubao-seed-2-0-mini-260428",
			"doubaoseed20mini260428",
			"doubao-seed-2.0-mini-260428"
		]
	}),
	preset("doubao", "doubao-seed-evolving", "Doubao Seed Evolving", {
		// 官方：1M 上下文，最大输入 1M，最大输出 256K，支持深度思考/多模态理解/工具调用；有效推理档位为 minimal/low/high/max
		maxInputTokens: 1000000,
		maxOutputTokens: 256000,
		contextWindow: 1000000,
		toolCalling: true,
		vision: true,
		thinking: true,
		supportsReasoningEffort: [...DOUBAO_SEED_EVOLVING_REASONING],
		defaultReasoningEffort: "high",
		patterns: ["doubao-seed-evolving", "doubaoseedevolving"]
	}),
	preset("doubao", "doubao-seed-2-0-pro-260215", "Doubao Seed 2.0 Pro", {
		// 官方：256K 上下文，最大输入 224K，最大回答 128K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: [
			"doubao-seed-2-0-pro-260215",
			"doubaoseed20pro260215",
			"doubao-seed-2.0-pro-260215",
			"doubao-seed-2-0-pro"
		]
	}),
	preset("doubao", "doubao-seed-2-0-lite-260215", "Doubao Seed 2.0 Lite", {
		// 官方：256K 上下文，最大输入 224K，最大回答 128K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 128000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: [
			"doubao-seed-2-0-lite-260215",
			"doubaoseed20lite260215",
			"doubao-seed-2.0-lite-260215",
			"doubao-seed-2-0-lite"
		]
	}),
	preset("doubao", "doubao-seed-1-8-251228", "Doubao Seed 1.8", {
		// 官方：256K 上下文，最大输入 224K，最大回答 32K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 32000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: [
			"doubao-seed-1-8-251228",
			"doubaoseed18251228",
			"doubao-seed-1.8-251228",
			"doubao-seed-1-8"
		]
	}),
	preset("doubao", "doubao-seed-1-6-251015", "Doubao Seed 1.6 (251015)", {
		// 官方：256K 上下文，最大输入 224K，最大回答 32K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 32000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: ["doubao-seed-1-6-251015", "doubaoseed16251015", "doubao-seed-1.6-251015"]
	}),
	preset("doubao", "doubao-seed-1-6-250615", "Doubao Seed 1.6 (250615)", {
		// 官方：256K 上下文，最大输入 224K，最大回答 32K，支持深度思考/多模态理解/工具调用
		maxInputTokens: 224000,
		maxOutputTokens: 32000,
		contextWindow: 256000,
		toolCalling: true,
		vision: true,
		thinking: true,
		patterns: [
			"doubao-seed-1-6-250615",
			"doubaoseed16250615",
			"doubao-seed-1.6-250615",
			"doubao-seed-1-6"
		]
	})
];
