/*
 * @Author: mulingyuer
 * @Date: 2026-08-19 15:09:40
 * @LastEditTime: 2026-08-23 09:55:18
 * @LastEditors: mulingyuer
 * @Description: 获取模型列表
 * @FilePath: \vscode-byok-generator\src\utils\fetchModels.ts
 * 怎么可能会有bug！！！
 */

import OpenAI from "openai";
import { normalizeSdkBaseUrl } from "@/utils/configGenerator";
import type { ModelItem } from "@/types/wizard";

const CORS_PROXY = import.meta.env.VITE_CORS_PROXY || "";

/** 通过 OpenAI SDK 从网关拉取模型列表，localNetworkDirect 为 true 时绕过 CORS 代理 */
export async function fetchRemoteModels(
	baseUrl: string,
	apiKey: string,
	localNetworkDirect: boolean
): Promise<ModelItem[]> {
	const normalizedBaseUrl = normalizeSdkBaseUrl(baseUrl);
	// 开启直连时直接请求用户填写的网关；关闭时保留现有代理行为。
	const baseURL =
		localNetworkDirect || !CORS_PROXY
			? normalizedBaseUrl
			: `${CORS_PROXY}?url=${encodeURIComponent(normalizedBaseUrl)}`;

	const client = new OpenAI({
		apiKey,
		baseURL,
		dangerouslyAllowBrowser: true
	});

	const models: ModelItem[] = [];
	const seen = new Set<string>();

	for await (const item of client.models.list()) {
		if (!item.id || seen.has(item.id)) {
			continue;
		}
		seen.add(item.id);
		models.push({
			id: item.id,
			name: item.id
		});
	}

	return models.sort((a, b) => a.id.localeCompare(b.id));
}

/** 将获取模型时的错误转换为可读提示（localNetworkDirect 为开启状态） */
export function describeFetchError(error: unknown, localNetworkDirect = false): string {
	if (error instanceof OpenAI.APIError) {
		return error.message || `请求失败（${error.status ?? "unknown"}）`;
	}
	if (error instanceof TypeError) {
		if (localNetworkDirect) {
			return "直连请求被浏览器拦截。请确认目标服务可访问、允许浏览器跨域（CORS），"
				+ "HTTPS 页面访问 HTTP 本地服务未受混合内容限制，且防火墙 / 证书 / 系统代理未阻止访问。";
		}
		return "请求被浏览器拦截，可能是跨域（CORS）问题。请改用预设模型，或让网关允许浏览器访问。";
	}
	if (error instanceof Error) {
		return error.message;
	}
	return "获取模型列表失败，请稍后重试。";
}
