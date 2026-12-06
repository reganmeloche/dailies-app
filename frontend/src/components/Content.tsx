import React, { useState, useEffect } from 'react';
import Menu from './Menu';
import Display from './Display';
import { Category } from '@shared/category';

const Content: React.FC = () => {
    const [selected, setSelected] = useState<string>("joke");
    const [dailies, setDailies] = useState<Category[]>([]);

    useEffect(() => {
        const fetchItems = async () => {
            const response = await fetch('/api/categories');
            const data = await response.json();
            const dailiesCat = data.filter((cat: Category) => cat.frequency === 'daily');
            setDailies(dailiesCat);
        };
    
        fetchItems();  
    }, []);

    const handleCategoryClick = (category: string) => {
        setSelected(category);
    };

    return (
        <div className="content-layout">
            <aside className="content-sidebar">
                <Menu
                    dailyItems={dailies}
                    selected={selected}
                    onItemClick={handleCategoryClick}
                />
            </aside>

            <main className="content-main">
                <Display selected={selected} />
            </main>
        </div>
    );
};

export default Content;
