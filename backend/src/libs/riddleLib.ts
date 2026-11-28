import Riddle from '../classes/riddle';
import { ILlmApi } from '../helpers/llmApi';
import logger from '../utils/logger';

export interface IRiddleLib {
    fetchRiddle(prevRiddles: string[]): Promise<Riddle | null>;
} 

class RiddleLib implements IRiddleLib {
    private _llmApi: ILlmApi;
    
    constructor(llmApi: ILlmApi) {
        this._llmApi = llmApi;
    }

    public async fetchRiddle(prevRiddles: string[] = []): Promise<Riddle | null> {
        const prompt = RiddleLib.generatePrompt(prevRiddles);

        try {
            const response = await this._llmApi.query(prompt);
            return JSON.parse(response) as Riddle;
        } catch (error) {
            logger.error('Error fetching riddle', { error });
            return null;
        }
    }

    // Generate a prompt to create a structured quiz response
    private static generatePrompt(prevRiddles: string[]): string {
        const prevRiddlesStr = prevRiddles.join(', ');

        return `
            Generate one engaging daily puzzle for an intelligent general audience.

            Choose one of these four puzzle types:
            - **riddle** - Lateral thinking and unexpected interpretations.
            - **logic** - Deduction, clues, and logical reasoning.
            - **mathematical** - Number patterns, probability, or clever mathematical insight. Avoid tedious calculations.
            - **wordplay** - Language, spelling, ambiguity, and clever word manipulation.

            Aim for variety across puzzle types. Puzzles should be clever, satisfying, and solvable without specialized knowledge. Prefer an elegant insight over a difficult or lengthy problem.

            The question should be concise and clearly presented, but challenging enough to make the reader think. Avoid overly familiar puzzles and generic riddles.

            **Avoid previously used puzzles and topics:**
            ${prevRiddlesStr}

            Avoid direct repetition and puzzles that use substantially the same underlying trick, reasoning technique, or concept as previous puzzles.

            Provide the correct answer along with a clear explanation of the reasoning. The explanation should teach the reader how to arrive at the solution, not simply reveal it. Ensure the puzzle is logically sound and has an unambiguous answer.

            **Return exactly one valid JSON object:**

            {
            "title": "An intriguing title that hints at the puzzle",
            "type": "riddle | logic | mathematical | wordplay",
            "question": "The puzzle presented to the reader",
            "answer": "The correct answer, followed by a concise explanation of the solution.",
            "summary": "exactly three lowercase words describing the puzzle's central concept"
            }

            Return only JSON. No markdown, code fences, or additional text.
        `;
    }
}

export default RiddleLib;