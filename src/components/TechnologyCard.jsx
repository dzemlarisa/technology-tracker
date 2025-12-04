import './TechnologyCard.css';

function TechnologyCard({ id, title, description, status, onStatusChange }) {
    const handleClick = () => {
        onStatusChange(id);
    };

    const getStatusIcon = () => {
        switch(status) {
            case 'completed': return '✅';
            case 'in-progress': return '⏳';
            case 'not-started': return '🔘';
            default: return '○';
        }
    };

    const getStatusText = () => {
        switch(status) {
            case 'completed': return 'Завершено';
            case 'in-progress': return 'В процессе';
            case 'not-started': return 'Не начато';
            default: return 'Не начато';
        }
    };

    return (
        <div className={`technology-card technology-card--${status}`} onClick={handleClick}>
            <div className="technology-card__header">
                <div className="technology-card__title-section">
                    <h3 className="technology-card__title">{title}</h3>
                    <div className="technology-card__id">#{id}</div>
                </div>
                <div className={`technology-card__status technology-card__status--${status}`}>
                    {getStatusIcon()}
                </div>
            </div>
            
            <div className="technology-card__content">
                <p className="technology-card__description">{description}</p>
                <div className="technology-card__status-text">
                    Статус: {getStatusText()}
                </div>
            </div>
            
            <div className="technology-card__progress">
                <div className="technology-card__progress-bar"></div>
            </div>
            
            <div className="technology-card__hint">
                Кликните, чтобы изменить статус
            </div>
        </div>
    );
}

export default TechnologyCard;