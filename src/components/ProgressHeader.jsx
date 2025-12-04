import './ProgressHeader.css';

function ProgressHeader({ technologies }) {
    const totalTechnologies = technologies.length;
    const completedTechnologies = technologies.filter(tech => tech.status === 'completed').length;
    const inProgressTechnologies = technologies.filter(tech => tech.status === 'in-progress').length;
    const notStartedTechnologies = technologies.filter(tech => tech.status === 'not-started').length;
    
    const completionPercentage = totalTechnologies > 0 
        ? Math.round((completedTechnologies / totalTechnologies) * 100) 
        : 0;

    return (
        <div className="progress-header">
            <div className="progress-header__stats">
                <div className="progress-stat">
                    <span className="progress-stat__value">{totalTechnologies}</span>
                    <span className="progress-stat__label">Всего</span>
                </div>
                <div className="progress-stat">
                    <span className="progress-stat__value">{notStartedTechnologies}</span>
                    <span className="progress-stat__label">Не начато</span>
                </div>
                <div className="progress-stat">
                    <span className="progress-stat__value">{inProgressTechnologies}</span>
                    <span className="progress-stat__label">В процессе</span>
                </div>
                <div className="progress-stat">
                    <span className="progress-stat__value">{completedTechnologies}</span>
                    <span className="progress-stat__label">Завершено</span>
                </div>
            </div>

            <div className="progress-bar">
                <div 
                    className="progress-bar__fill"
                    style={{ width: `${completionPercentage}%` }}
                ></div>
                <div className="progress-bar__label">{completionPercentage}%</div>
            </div>

            <div className="detailed-stats">
                <div className="stat-item">
                    <div className="stat-color not-started"></div>
                    <span>Не начато: {notStartedTechnologies}</span>
                </div>
                <div className="stat-item">
                    <div className="stat-color in-progress"></div>
                    <span>В процессе: {inProgressTechnologies}</span>
                </div>
                <div className="stat-item">
                    <div className="stat-color completed"></div>
                    <span>Завершено: {completedTechnologies}</span>
                </div>
            </div>
        </div>
    );
}

export default ProgressHeader;