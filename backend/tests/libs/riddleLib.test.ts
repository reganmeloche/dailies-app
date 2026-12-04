import { mock } from 'ts-jest-mocker';
import RiddleLib from '../../src/libs/riddleLib';
import { ILlmApi } from '../../src/helpers/llmApi';

describe('RiddleLib Tests', () => {
    let api: jest.Mocked<ILlmApi>;
    let sut: RiddleLib;

    beforeEach(() => {
        api = mock<ILlmApi>();
        sut = new RiddleLib(api);
    });

    it('should get riddle', async () => {
        const testApiValue = `
		{
			"title": "What Is It",
			"type": "riddle",
			"question": "what is naked in the winter and dressed at summer and keeps on repeating this pattern?",
			"answer": "a tree",
			"summary": "seasonal change riddle"
		}`;

        api.query.mockResolvedValue(testApiValue);
        
		const result = await sut.fetchRiddle();

        expect(result!.answer).toEqual('a tree');
		expect(result!.type).toEqual('riddle');
        expect(api.query).toHaveBeenCalled();
    });
});