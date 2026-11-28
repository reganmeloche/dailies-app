import React from 'react';
import './Display.css';
import JokeDisplay from './categories/JokeDisplay';
import FactDisplay from './categories/FactDisplay';
import QuoteDisplay from './categories/QuoteDisplay';
import CalvinAndHobbesDisplay from './categories/CalvinAndHobbesDisplay';
import RiddleDisplay from './categories/RiddleDisplay';
import PictureDisplay from './categories/PictureDisplay';
import QuizDisplay from './categories/QuizDisplay';
import TipDisplay from './categories/TipDisplay';
import ArtDisplay from './categories/ArtDisplay';
import SoftwareDisplay from './categories/SoftwareDisplay';
//... import other category components as needed

interface DisplayProps {
    selected: string;
}

const displayMap: Record<string, JSX.Element> = {
    joke: <JokeDisplay />,
    fact: <FactDisplay />,
    riddle: <RiddleDisplay />,
    quote: <QuoteDisplay />,
    picture: <PictureDisplay />,
    comic: <CalvinAndHobbesDisplay />,
    quiz: <QuizDisplay/>,
    tip: <TipDisplay/>,
    art: <ArtDisplay/>,
    software: <SoftwareDisplay/>
    //...
};

const Display: React.FC<DisplayProps> = ({ selected }) => {
    let content = displayMap[selected] || null;

    if (!content) {
        content = <div>Select a valid category</div>;
    }

    return (
        <div>{content}</div>
    );
};

export default Display;
