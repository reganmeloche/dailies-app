import { MyCategory } from './myCategory';

export default interface IStoreContent {
    get(category: string): Promise<MyCategory | null>;
    getN<T>(category: string, n: number): Promise<T[]>;
    deleteBefore(earliestDate: Date): Promise<void>;
    create(category: string, content: string): Promise<void>;
} 