import { mock } from 'ts-jest-mocker';
import { ILlmApi } from '../../src/helpers/llmApi';
import TipLib from '../../src/libs/tipLib';

describe('TipLib Tests', () => {
    let api: jest.Mocked<ILlmApi>;
    let sut: TipLib;

    beforeEach(() => {
        api = mock<ILlmApi>();
        sut = new TipLib(api, [["health"], ["tech"]]);
    });

    it('should get tip', async () => {
        const testApiValue1 = `{
            "theme": "health theme",
            "text": "Drink water",
            "summary": "stay hydrated"
        }`;

        const testApiValue2 = `{
            "theme": "tech theme",
            "text": "Update software",
            "summary": "stay safe"
        }`;

        api.query.mockResolvedValueOnce(testApiValue1).mockResolvedValueOnce(testApiValue2);
        
        const result = await sut.fetchTips();

        expect(Object.keys(result!.tipDict).length).toEqual(2);
        expect(result!.tipDict['health'].theme).toEqual('health theme');
        expect(result!.tipDict['tech'].theme).toEqual('tech theme');
        expect(result!.summary).toEqual('stay hydrated, stay safe');
        expect(api.query).toHaveBeenCalledTimes(2);
    });

});