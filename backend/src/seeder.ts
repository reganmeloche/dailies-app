import { Category } from "./classes/category";
import { CategoryEnum } from "./helpers/initialCategories";
import IFetchContent from "./interfaces/IFetchContent";
import logger from './utils/logger';
import { MyCategory } from "./interfaces/myCategory";
import IStoreContent from "./interfaces/IStoreContent";

type FetchFunction<MyCategory> = () => Promise<MyCategory>;

class Seeder {
    private mainLib: IFetchContent; 
    private categories: Category[];
    private contentStorage: IStoreContent;

    constructor(mainLib: IFetchContent, categories: Category[], contentStorage: IStoreContent) {
        this.mainLib = mainLib;
        this.categories = categories;
        this.contentStorage = contentStorage;
    }

    private fetchFunctions: { [key in CategoryEnum]: FetchFunction<MyCategory | null> } = {
        [CategoryEnum.JOKE]: () => this.mainLib.getJoke(),
        [CategoryEnum.COMIC]: () => this.mainLib.getCalvinAndHobbes(),
        [CategoryEnum.FACT]: () => this.mainLib.getFact(),
        [CategoryEnum.QUOTE]: () => this.mainLib.getQuote(),
        [CategoryEnum.RIDDLE]: () => this.mainLib.getRiddle(),
        [CategoryEnum.PICTURE]: () => this.mainLib.getPicture(),
        [CategoryEnum.QUIZ]: () => this.mainLib.getQuiz(),
        [CategoryEnum.TIP]: () => this.mainLib.getTips(),
        [CategoryEnum.ART]: () => this.mainLib.getArt(),
        [CategoryEnum.SOFTWARE]: () => this.mainLib.getSoftware(),
    };

    // Fetch only a single category without seeding
    public async fetchOnly(category: CategoryEnum): Promise<MyCategory | null> {
        const result = await this.fetchFunctions[category]();
        return result;
    }

    public async seed() {
        for (const x of this.categories) {
            await this.seedSingleCategory(x.name as CategoryEnum);
        }
    }
            
    public async seedSingleCategory(category: CategoryEnum) {
        const result = await this.fetchFunctions[category]();

        if (result) {
            await this.contentStorage.create(category, JSON.stringify(result));
        } else {
            logger.warn('No content fetched for category %s, skipping DB insert.', category);
        }
    } 
}

export default Seeder;