import React from 'react';
import { Category } from '@shared/category';

interface MenuProps {
    dailyItems: Category[];
    selected: string | null;
    onItemClick: (itemId: string) => void;
}

const Menu: React.FC<MenuProps> = ({ dailyItems, selected, onItemClick }) => {
    return (
        <nav className="category-menu">
            {dailyItems.map(item => (
                <button
                    key={item.name}
                    className={`menu-item ${selected === item.name ? 'active' : ''}`}
                    onClick={() => onItemClick(item.name)}
                >
                    {item.title}
                </button>
            ))}
        </nav>
    );
};

export default Menu;
