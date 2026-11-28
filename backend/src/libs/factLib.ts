import Fact from '../classes/fact';
import { ILlmApi } from '../helpers/llmApi';
import logger from '../utils/logger';

export interface IFactLib {
    fetchFact(prevFacts: string[]): Promise<Fact | null>;
} 

class FactLib implements IFactLib {
    private _llmApi: ILlmApi;
    
    constructor(llmApi: ILlmApi) {
        this._llmApi = llmApi;
    }

    public async fetchFact(prevFacts: string[] = []): Promise<Fact | null> {
        const prompt = FactLib.generatePrompt(prevFacts); 

        try {
            const response = await this._llmApi.query(prompt); 
            return JSON.parse(response) as Fact;
        } catch (error){
            logger.error('Error fetching fact', { error });
            return null;
        }
    }

    // Generate a prompt to create a structured quiz response
    private static generatePrompt(prevFacts: string[]): string {
        const prevFactsStr = prevFacts.join(', ');

        logger.info(`Generating prompt with previous facts: ${prevFactsStr}`);

        return `
            Generate one thought-provoking Fact of the Day for an intelligent general audience.
            The fact should be genuinely interesting, surprising, and substantial enough to teach the reader something meaningful. Prioritize depth over trivia: explore unexpected connections, counterintuitive phenomena, fascinating discoveries, or ideas that challenge common assumptions.
            Draw from a wide range of subjects, including science, nature, history, technology, psychology, economics, geography, and philosophy.
            Write in an engaging, conversational nonfiction style. Explain the underlying idea, not just the surprising observation. Give enough context to make the fact meaningful, but keep it concise (approximately 100-150 words).

            **Avoid previously covered topics:**
            ${prevFactsStr}

            Avoid both direct repetition and facts that substantially overlap with the underlying concepts of previous topics. Favor fresh subjects and ideas.

            Ensure all claims are factually accurate and well-established. Never invent details or present speculation as fact.

            **Return exactly one valid JSON object:**

            {
            "title": "An intriguing title that hooks the reader (4-8 words)",
            "text": "The fact, explained in approximately 90-120 words.",
            "summary": "exactly three lowercase words describing the topic"
            }

            Return only JSON. No markdown, code fences, or additional text.
        `;
    }
}

export default FactLib;