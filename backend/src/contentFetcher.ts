import Joke from './classes/joke';
import Quote from './classes/quote';
import Fact from './classes/fact';
import CalvinAndHobbes from './classes/calvinAndHobbes';
import Riddle from './classes/riddle';
import Picture from './classes/picture';
import Quiz from './classes/quiz';
import TipSet from './classes/tip';
import Art from './classes/art';
import Software from './classes/software';

import { IComicLib } from './libs/comicLib';
import { IJokeLib } from './libs/jokeLib';
import { IQuoteLib } from './libs/quoteLib';
import { IRiddleLib } from './libs/riddleLib';
import { IFactLib } from './libs/factLib';
import { IPictureLib } from './libs/pictureLib';
import { IQuizLib } from './libs/quizLib';
import { ITipLib } from './libs/tipLib';
import { IArtLib } from './libs/artLib';
import { ISoftwareLib } from './libs/softwareLib';

import IFetchContent from './interfaces/IFetchContent';
import IStoreContent from './interfaces/IStoreContent';

// Class for fetching original content from various libraries
class ContentFetcher implements IFetchContent {
    private contentStorage: IStoreContent;
    private comicLib: IComicLib;
    private jokeLib: IJokeLib;
    private quoteLib: IQuoteLib;
    private riddleLib: IRiddleLib;
    private factLib: IFactLib;
    private pictureLib: IPictureLib;
    private quizLib: IQuizLib;
    private tipLib: ITipLib;
    private artLib: IArtLib;
    private softwareLib: ISoftwareLib;


    constructor(
        contentStorage: IStoreContent,
        comicLib: IComicLib,
        jokeLib: IJokeLib,
        quoteLib: IQuoteLib,
        riddleLib: IRiddleLib,
        factLib: IFactLib,
        pictureLib: IPictureLib,
        quizLib: IQuizLib,
        tipLib: ITipLib,
        artLib: IArtLib,
        softwareLib: ISoftwareLib
    ) {
        this.contentStorage = contentStorage;
        this.comicLib = comicLib;
        this.jokeLib = jokeLib;
        this.quoteLib = quoteLib;
        this.riddleLib = riddleLib;
        this.factLib = factLib;
        this.pictureLib = pictureLib;
        this.quizLib = quizLib;
        this.tipLib = tipLib;
        this.artLib = artLib;
        this.softwareLib = softwareLib;
    }

    public async getArt() : Promise<Art | null> {
        return await this.artLib.fetchArt();
    }

    public async getJoke(): Promise<Joke | null> {
        return await this.jokeLib.fetchJoke();
    }

    public async getQuote(): Promise<Quote | null> {
        return await this.quoteLib.fetchQuote();
    }

    public async getRiddle(): Promise<Riddle | null> {
        const prevSummaries = await this.getPreviousSummaries<Riddle>('riddle', 30);
        return await this.riddleLib.fetchRiddle(prevSummaries);
    }

    public async getFact(): Promise<Fact | null> {
        const prevSummaries = await this.getPreviousSummaries<Fact>('fact', 30);
        return await this.factLib.fetchFact(prevSummaries);
    }

    public async getPicture(): Promise<Picture | null> {
        return await this.pictureLib.fetchPicture();
    }

    public async getCalvinAndHobbes(): Promise<CalvinAndHobbes | null> {
        return await this.comicLib.fetchComic();
    }

    public async getQuiz(): Promise<Quiz | null> {
        return await this.quizLib.fetchQuiz();
    }

    public async getTips(): Promise<TipSet | null> {
        const prevSummaries = await this.getPreviousSummaries<TipSet>('tip', 30);
        return await this.tipLib.fetchTips(prevSummaries);
    }

    public async getSoftware(): Promise<Software | null> {
        const prevSummaries = await this.getPreviousSummaries<Software>('software', 30);
        return await this.softwareLib.fetchSoftware(prevSummaries);
    }

    private async getPreviousSummaries<T extends { summary: string }>(category: string, n: number): Promise<string[]> {
        const prevItems = await this.contentStorage.getN<T>(category, n);
        return prevItems.map(item => item.summary);
    }
  }
  
  export default ContentFetcher;
  