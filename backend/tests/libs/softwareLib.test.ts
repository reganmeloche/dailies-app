import { mock } from 'ts-jest-mocker';
import SoftwareLib from '../../src/libs/softwareLib';
import { ILlmApi } from '../../src/helpers/llmApi';

describe('SoftwareLib Tests', () => {
    let api: jest.Mocked<ILlmApi>;
    let sut: SoftwareLib;

    beforeEach(() => {
        api = mock<ILlmApi>();
        sut = new SoftwareLib(api);
    });

    it('should get software challenge', async () => {
        const sampleProblem = 'Write a function that reverses a string.';
        const sampleCode = 'function reverseString(str: string): string { }';
        const sampleSolution = 'return str.split("").reverse().join("");';

        const testApiValue = JSON.stringify({
            title: 'Reverse a String',
            type: 'coding',
            problem: sampleProblem,
            code: sampleCode,
            solution: sampleSolution,
            summary: 'string reversal'
        });

        api.query.mockResolvedValue(testApiValue);

        const result = await sut.fetchSoftware();

        expect(result!.title).toEqual('Reverse a String');
        expect(result!.type).toEqual('coding');
        expect(result!.problem).toEqual(sampleProblem);
        expect(result!.code).toEqual(sampleCode);
        expect(result!.solution).toEqual(sampleSolution);
        expect(result!.summary).toEqual('string reversal');

        expect(api.query).toHaveBeenCalled();
    });
});