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
        <div className="row" style={{ margin: 0, height:'100%' }}>
            <div className="col-3" style={{ padding: 20, backgroundColor: '#1F2933'}}>
                <Menu dailyItems={dailies} selected={selected} onItemClick={handleCategoryClick} />
            </div>
            <div className="col-9" style={{ padding: 20, borderLeft: '2px solid #dee2e6', overflowY: 'auto', height:'100%' }}>
                <Display selected={selected} />
            </div>
        </div>
    );
};

export default Content;
