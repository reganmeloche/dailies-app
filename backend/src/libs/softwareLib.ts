import Software from '../classes/software';
import { ILlmApi } from '../helpers/llmApi';
import logger from '../utils/logger';

export interface ISoftwareLib {
    fetchSoftware(prevFacts: string[]): Promise<Software | null>;
} 

class SoftwareLib implements ISoftwareLib {
    private _llmApi: ILlmApi;
    
    constructor(llmApi: ILlmApi) {
        this._llmApi = llmApi;
    }

    public async fetchSoftware(prevFacts: string[] = []): Promise<Software | null> {
        const prompt = SoftwareLib.generatePrompt(prevFacts); 

        try {
            const response = await this._llmApi.query(prompt); 
            return JSON.parse(response) as Software;
        } catch (error){
            logger.error('Error fetching software', { error });
            return null;
        }
    }

    // Generate a prompt to create a structured quiz response
    
private static generatePrompt(prevSummaries: string[]): string {
    const prevSummariesStr = prevSummaries.length > 0
        ? prevSummaries.map(s => `- ${s}`).join('\n')
        : 'None';

    return `
        # Daily Software Exercise Generation Prompt

        Generate one interesting software engineering exercise that takes approximately 10-15 minutes to complete.

        ## Previously generated exercises

        Avoid generating exercises that substantially overlap with these recent exercises:

        ${prevSummariesStr}

        Use these summaries to guide variety, not as topics that must be avoided entirely.

        ## Exercise categories

        Randomly select one of the following categories:

        - **Coding** — implement, solve, refactor, optimize, or reason about code.
        - **Design** — architecture, APIs, systems, concurrency, data modelling, or engineering trade-offs.
        - **Concepts** — learn and understand an important software engineering or computer science concept.
        - **Code reading** — examine and understand a small piece of real or representative code.
        - **Debugging / investigation** — investigate a bug, unexpected behaviour, performance issue, or technical problem.

        ## Content guidelines

        - Vary the categories and subject matter. Avoid repeatedly generating the same type of exercise.
        - Mix practical software engineering challenges with deeper computer science concepts.
        - Avoid trivial exercises, endless LeetCode-style problems, and API memorization.
        - Occasionally challenge familiar assumptions or explore topics outside the usual comfort zone.
        - Exercises should be achievable in 10-15 minutes, without requiring a development environment.
        - Encourage reasoning, trade-off analysis, and explaining decisions, not just producing an answer.
        - Use C++, Python, TypeScript, pseudocode, or language-independent examples where appropriate.
        - Code examples should be small enough to understand quickly but substantial enough to provide something interesting to reason about.

        ## Code formatting requirements

        When including code:

        - Generate properly formatted, readable source code.
        - Use actual line breaks between statements and logical sections.
        - Use consistent indentation (4 spaces).
        - Include blank lines between functions and logically distinct blocks.
        - Break long expressions and function calls across multiple lines where appropriate.
        - Use sensible variable and function names.
        - Keep code complete enough to understand without relying on omitted context.
        - Do not compress code into a single line.
        - Do not include Markdown code fences inside the code field.
        - The code field must contain source code only, without explanations or commentary.
        - Preserve all indentation and whitespace.
        - If the code is not useful for the exercise, set the code field to null.

        IMPORTANT: The code property must be a JSON string containing properly escaped newline characters (\\n) and indentation. Once parsed as JSON, it must be a normal multiline string with actual line breaks. Never return literal escaped newline sequences as part of the displayed source code.

        ## Output format

        Return a single valid JSON object with exactly these properties:
        - \`title\`: Short, descriptive exercise title.
        - \`type\`: Exercise category (coding, design, concepts, code reading, debugging).
        - \`problem\`: Exercise instructions and context (approximately 100-150 words).
        - \`code\`: Multiline source code string, or null.
        - \`solution\`: A clear solution or explanation, including reasoning and relevant trade-offs.
        - \`summary\`: A 5 word summary (lowercase, no punctuation) that captures the essence of the exercise.

        Do not wrap the JSON in Markdown code fences. Do not include any additional commentary outside the JSON object.
        `;
    }

}

export default SoftwareLib;