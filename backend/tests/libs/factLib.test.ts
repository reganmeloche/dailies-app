import { mock } from 'ts-jest-mocker';
import FactLib from '../../src/libs/factLib';
import { ILlmApi } from '../../src/helpers/llmApi';

describe('FactLib Tests', () => {
    let api: jest.Mocked<ILlmApi>;
    let sut: FactLib;

    beforeEach(() => {
        api = mock<ILlmApi>();
        sut = new FactLib(api);
    });

    it('should get fact', async () => {
        const sampleText = 'After the Eiffel Tower was built, one person was killed during the installation of the lifts. No one was killed during the actual construction of the tower';
        const testApiValue = `{
			"title": "Eiffel Tower lifts fatality",
			"text": "${sampleText}",
			"summary": "eiffel tower lifts"
		}`;
        
        api.query.mockResolvedValue(testApiValue);

        const result = await sut.fetchFact();
        
		expect(result!.text).toEqual(sampleText);
        expect(api.query).toHaveBeenCalled();
    });
});