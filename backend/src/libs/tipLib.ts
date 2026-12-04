import TipSet, { Tip } from '../classes/tip';
import { ILlmApi } from '../helpers/llmApi';
import logger from '../utils/logger';

export interface ITipLib {
    fetchTips(prevTips: string[]): Promise<TipSet | null>;
} 

class TipLib implements ITipLib {
    private _llmApi: ILlmApi;
    private _tipTopics: string[][];
    
    constructor(llmApi: ILlmApi, tipTopics: string[][]) {
        this._llmApi = llmApi;
        this._tipTopics = tipTopics;
    }

    public async fetchTips(prevTips: string[] = []): Promise<TipSet | null> {
        try {
            const results: TipSet = new TipSet({}, "");

            for (const topics of this._tipTopics) {
                const randomIndex = Math.floor(Math.random() * topics.length);
                const topic = topics[randomIndex];
                const prompt = TipLib.generatePrompt(topic, prevTips);
                const response = await this._llmApi.query(prompt);
                results.tipDict[topic] = JSON.parse(response) as Tip;
            }

            results.summary = Object.values(results.tipDict).map(tip => tip.summary).join(', ');

            return results;
        } catch (error) {
            logger.error('Error fetching tip', { error });
            return null;
        }
    }

    private static generatePrompt(topic: string, prevTips: string[] = []): string {
        const prevTipsStr = prevTips.join(', ');

        return `
            Generate one genuinely useful, practical tip about the following topic: ${topic}.

            The tip should be insightful, specific, and actionable, ideally revealing a technique, approach, or consideration that even someone familiar with the topic might not have thought of.

            Assume the reader already understands the basics. Avoid generic advice, obvious recommendations, clichés, and tips that could apply equally well to almost any topic.

            Provide enough detail to explain exactly what to do, how to do it, and when it is useful. Where appropriate, include a concrete example or explain the reasoning behind the recommendation.

            Aim for approximately 40-80 words. Prioritize substance over brevity.

            Avoid previously covered tips:
            ${prevTipsStr}

            Do not repeat previous tips or generate advice that substantially overlaps with their underlying idea. Look for a different technique, scenario, or insight.

            Return exactly one valid JSON object:
            {
            "theme": "The topic this tip relates to",
            "text": "The practical tip, with sufficient detail to explain how and when to apply it.",
            "summary": "exactly three lowercase words describing the central idea"
            }

            The summary should identify the actual technique or insight, not simply repeat the topic.

            Return only valid JSON. No markdown, code fences, or additional text.
        `;
    }
}

export default TipLib;