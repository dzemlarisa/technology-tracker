import { useState } from 'react';
import './App.css';
import TechnologyCard from './TechnologyCard';
import ProgressHeader from './ProgressHeader';
import QuickActions from './QuickActions';
import StatusFilter from './StatusFilter';

function App() {
  const [technologies, setTechnologies] = useState([
    { id: 1, title: 'React Components', description: 'Изучение базовых компонентов', status: 'not-started' },
    { id: 2, title: 'JSX Syntax', description: 'Освоение синтаксиса JSX', status: 'not-started' },
    { id: 3, title: 'State Management', description: 'Работа с состоянием компонентов', status: 'not-started' },
    { id: 4, title: 'React Hooks', description: 'Изучение useState, useEffect', status: 'not-started' },
    { id: 5, title: 'React Router', description: 'Навигация в React приложении', status: 'not-started' }
  ]);

  const [activeFilter, setActiveFilter] = useState('all');

  const updateTechnologyStatus = (id) => {
    setTechnologies(prevTech => prevTech.map(tech => {
      if (tech.id === id) {
        const statusOrder = ['not-started', 'in-progress', 'completed'];
        const currentIndex = statusOrder.indexOf(tech.status);
        const nextIndex = (currentIndex + 1) % statusOrder.length;
        return { ...tech, status: statusOrder[nextIndex] };
      }
      return tech;
    }));
  };

  const filteredTechnologies = technologies.filter(tech => {
    if (activeFilter === 'all') return true;
    return tech.status === activeFilter;
  });

  const markAllAsCompleted = () => {
    setTechnologies(prevTech => 
      prevTech.map(tech => ({ ...tech, status: 'completed' }))
    );
  };

  const resetAllStatuses = () => {
    setTechnologies(prevTech => 
      prevTech.map(tech => ({ ...tech, status: 'not-started' }))
    );
  };

  const pickRandomTechnology = () => {
    const notStarted = technologies.filter(tech => tech.status === 'not-started');
    if (notStarted.length > 0) {
      const randomTech = notStarted[Math.floor(Math.random() * notStarted.length)];
      updateTechnologyStatus(randomTech.id);
    } else {
      alert('Все технологии уже в процессе или завершены!');
    }
  };

  return (
    <div className="app">
      <div className="roadmap-container">
        <h1>Дорожная карта изучения технологий</h1>

        <ProgressHeader technologies={technologies} />

        <QuickActions 
          onMarkAllCompleted={markAllAsCompleted}
          onResetAll={resetAllStatuses}
          onPickRandom={pickRandomTechnology}
        />
        
        <StatusFilter 
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          technologies={technologies}
        />

        <div className="technologies-list">
          {filteredTechnologies.map(technology => (
            <TechnologyCard
              key={technology.id}
              id={technology.id}
              title={technology.title}
              description={technology.description}
              status={technology.status}
              onStatusChange={updateTechnologyStatus}
            />
          ))}
        </div>
        
        <div className="filter-info">
          Показано: {filteredTechnologies.length} из {technologies.length} технологий
        </div>
      </div>
    </div>
  );
}

export default App;