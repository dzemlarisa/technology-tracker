import './StatusFilter.css';

function StatusFilter({ activeFilter, setActiveFilter, technologies }) {
    
    const countTechnologiesByStatus = (status) => {
        return technologies.filter(tech => tech.status === status).length;
    };

    return (
        <div className="status-filter">
            <h3>Фильтр по статусу</h3>
            <div className="status-filter__buttons">
                <button 
                    className={`status-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('all')}
                >
                    Все ({technologies.length})
                </button>
                <button 
                    className={`status-filter-btn ${activeFilter === 'not-started' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('not-started')}
                >
                    Не начатые ({countTechnologiesByStatus('not-started')})
                </button>
                <button 
                    className={`status-filter-btn ${activeFilter === 'in-progress' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('in-progress')}
                >
                    В процессе ({countTechnologiesByStatus('in-progress')})
                </button>
                <button 
                    className={`status-filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
                    onClick={() => setActiveFilter('completed')}
                >
                    Выполненные ({countTechnologiesByStatus('completed')})
                </button>
            </div>
        </div>
    );
}

export default StatusFilter;