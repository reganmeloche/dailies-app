import { Category } from '../classes/category';

export enum CategoryEnum {
    JOKE = "joke",
    FACT = "fact",
    RIDDLE = "riddle",
    QUOTE = "quote",
    PICTURE = "picture",
    COMIC = "comic",
    QUIZ = "quiz",
    TIP = "tip",
    ART = "art",
    SOFTWARE = "software"
    // ...
}

// Likely don't need the ids...
export const initialCategories: Category[] = [
    // Daily
    { name: CategoryEnum.JOKE, frequency: 'daily', title: 'Joke' },
    { name: CategoryEnum.FACT, frequency: 'daily', title: 'Fact' },
    { name: CategoryEnum.RIDDLE, frequency: 'daily', title: 'Riddle' },
    { name: CategoryEnum.QUOTE, frequency: 'daily', title: 'Quote' },
    { name: CategoryEnum.PICTURE, frequency: 'daily', title: 'Picture' },
    { name: CategoryEnum.QUIZ, frequency: 'daily', title: 'Quiz' },
    { name: CategoryEnum.TIP, frequency: 'daily', title: 'Tip' },
    { name: CategoryEnum.COMIC, frequency: 'daily', title: 'Comic' },
    { name: CategoryEnum.SOFTWARE, frequency: 'daily', title: 'Software' },
    { name: CategoryEnum.ART, frequency: 'daily', title: 'Art' },
];
