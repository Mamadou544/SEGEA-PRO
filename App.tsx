
import React, { useState, useEffect, useCallback } from 'react';
import { dbService } from './services/dbService';
import { AUTH_KEY } from './constants';
import { User, AppData, Section } from './types';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Dashboard from './views/Dashboard';
import Incidents from './views/Incidents';
import Accidents from './views/Accidents';
import Breakdowns from './views/Breakdowns';
import Interventions from './views/Interventions';
import TowingView from './views/Towing';
import Damages from './views/Damages';
import Audit from './views/Audit';
import Users from './views/Users';
import Login from './views/Login';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [data, setData] = useState<AppData>(dbService.getData());
  const [view, setView] = useState<string>('dashboard');
  const [globalSection, setGlobalSection] = useState<Section>('ALL');

  useEffect(() => {
    const session = sessionStorage.getItem(AUTH_KEY);
    if (session) {
      const parsedUser = JSON.parse(session);
      setUser(parsedUser);
      if (parsedUser.role === 'OPC') {
        setGlobalSection(parsedUser.section);
      }
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(u));
    if (u.role === 'OPC') setGlobalSection(u.section);
    dbService.logAction(u, 'CONNEXION', `Utilisateur ${u.name} s'est connecté.`);
    refreshData();
  };

  const handleLogout = () => {
    dbService.logAction(user, 'DECONNEXION', `Utilisateur ${user?.name} s'est déconnecté.`);
    setUser(null);
    sessionStorage.removeItem(AUTH_KEY);
  };

  const refreshData = useCallback(() => {
    setData(dbService.getData());
  }, []);

  const updateData = (newData: AppData) => {
    setData(newData);
    dbService.saveData(newData);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderView = () => {
    const props = { data, setData: updateData, globalSection, user, refreshData };
    switch (view) {
      case 'dashboard': return <Dashboard {...props} />;
      case 'incidents': return <Incidents {...props} />;
      case 'pannes': return <Breakdowns {...props} />;
      case 'accidents': return <Accidents {...props} />;
      case 'towing': return <TowingView {...props} />;
      case 'interventions': return <Interventions {...props} />;
      case 'sinistres': 
      case 'damages': return <Damages {...props} />;
      case 'audit': return <Audit {...props} />;
      case 'users': return <Users {...props} />;
      default: return <Dashboard {...props} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f8fafc] flex-col md:flex-row">
      {/* Sidebar visible uniquement sur Desktop */}
      <div className="hidden md:flex">
        <Sidebar 
          currentView={view} 
          setView={setView} 
          userRole={user.role} 
        />
      </div>

      <div className="flex flex-col flex-1 overflow-hidden relative">
        <Navbar 
          user={user} 
          onLogout={handleLogout} 
          globalSection={globalSection}
          setGlobalSection={setGlobalSection}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-10 pb-24 md:pb-10">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>

        {/* Navigation Mobile par le bas */}
        <MobileNav 
          currentView={view} 
          setView={setView} 
          userRole={user.role} 
        />
      </div>
    </div>
  );
};

export default App;
