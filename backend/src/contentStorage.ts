import { CategoryEnum } from './helpers/initialCategories';
import { PrismaClient } from '@prisma/client';

import { MyCategory } from './interfaces/myCategory';

import { sampleArt } from './classes/art';
import { sampleJokes } from './classes/joke';
import { sampleComic } from './classes/calvinAndHobbes';
import { sampleFacts } from './classes/fact';
import { sampleQuotes } from './classes/quote';
import { sampleRiddles } from './classes/riddle';
import { samplePicture } from './classes/picture';
import { sampleQuiz } from './classes/quiz';
import { sampleTipSet } from './classes/tip';
import { sampleSoftware } from './classes/software';
import IStoreContent from './interfaces/IStoreContent';


// For retrieving stored content
class ContentStorage implements IStoreContent {
    private dbClient: PrismaClient;
    private sampleData: { [key in CategoryEnum]: MyCategory };
    
    constructor(dbClient:PrismaClient) {
        this.dbClient = dbClient;

        this.sampleData = {
            [CategoryEnum.ART]: sampleArt,
            [CategoryEnum.JOKE]: sampleJokes[0],
            [CategoryEnum.COMIC]: sampleComic,  
            [CategoryEnum.FACT]: sampleFacts[0],
            [CategoryEnum.QUOTE]: sampleQuotes[0],
            [CategoryEnum.RIDDLE]: sampleRiddles[0],
            [CategoryEnum.PICTURE]: samplePicture,
            [CategoryEnum.QUIZ]: sampleQuiz,
            [CategoryEnum.TIP]: sampleTipSet,
            [CategoryEnum.SOFTWARE]: sampleSoftware,
        };
    }

    public async get(category:CategoryEnum): Promise<MyCategory> {
        const categoryKey: string = category; 

        const record = await this.dbClient.entry.findFirst({
            where: { category: categoryKey },
            orderBy: { datetime: 'desc' },
        });

        if (record && record.content) {
            return JSON.parse(record.content as string);
        } else {
            // Maybe we just want to send error...?
            return JSON.parse(JSON.stringify(this.sampleData[category]));
        }
    }

    public async getN<T>(category: string, n: number): Promise<T[]> {
        const categoryKey: string = category;

        const records = await this.dbClient.entry.findMany({
            where: { category: categoryKey },
            orderBy: { datetime: 'desc' },
            take: n,
        });

        if (records && records.length > 0) {
            return records.map(record => JSON.parse(record.content as string));
        } else {
            // Probably log an error here, but for now just return empty array
            return [] as T[];
        }
    }

    public async deleteBefore(earliestDate: Date) {
        await this.dbClient.entry.deleteMany({
            where: {
                datetime: { lt: earliestDate }
            }
        });
    }

    public async create(category: CategoryEnum, content: string) {
        await this.dbClient.entry.create({
            data: {
                datetime: new Date(),
                day: "", // Deprecated
                category,
                content
            }
        });
    }

}
  
export default ContentStorage;
  