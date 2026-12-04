import Joke from '../classes/joke';
import Quote from '../classes/quote';
import Fact from '../classes/fact';
import CalvinAndHobbes from '../classes/calvinAndHobbes';
import Riddle from '../classes/riddle';
import Picture from '../classes/picture';
import Quiz from '../classes/quiz';
import TipSet from '../classes/tip';
import Art from '../classes/art';
import Software from '../classes/software';


export default interface IFetchContent {
    getJoke(): Promise<Joke | null>;
    getQuote(): Promise<Quote | null>;
    getRiddle(): Promise<Riddle | null>;
    getFact(): Promise<Fact | null>;
    getCalvinAndHobbes(): Promise<CalvinAndHobbes | null>;
    getPicture(): Promise<Picture | null>,
    getQuiz(): Promise<Quiz | null>,
    getTips(): Promise<TipSet | null>,
    getArt(): Promise<Art | null>;
    getSoftware(): Promise<Software | null>;
} 