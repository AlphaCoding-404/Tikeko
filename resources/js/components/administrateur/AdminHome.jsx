import {
  BarChart3, Users, Ticket, Calendar, DollarSign, TrendingUp,
  Bell, Settings, LogOut, CreditCard
} from 'lucide-react';
import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import React, { useState, useEffect, useContext } from 'react';
import AdminEvents from './AdminEvents';
import AdminUsers from './AdminUsers';
import AdminPayements from './AdminPayments';
import AdminSuperUsers from './AdminSuperUsers';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
// MES HOOKS
import useEvenement from '../../hooks/useEvenement';
import { useBilletsUtilises } from '../../hooks/useBilletHomeAdmin';

export default function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Hooks personnalisés
  const { evenements, loading: loadingEvents } = useEvenement();
  const { billets, totalMontants, loading: loadingBillets } = useBilletsUtilises(user?.id);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({ totalEvents: 0, totalTickets: 0, totalRevenue: 0, totalUsers: 0 });
  const [recentActivities, setRecentActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ventes aujourd'hui
  const ventesAujourdHui = billets.filter(b => {
    const dateBillet = new Date(b.created_at);
    const today = new Date();
    return dateBillet.getFullYear() === today.getFullYear() &&
           dateBillet.getMonth() === today.getMonth() &&
           dateBillet.getDate() === today.getDate();
  }).length;

  // Ventes des 7 derniers jours
  const ventes7Jours = useMemo(() => {
    const result = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(today.getDate() - i);

      const count = billets.filter(b => {
        const dateBillet = new Date(b.created_at);
        return dateBillet.getFullYear() === day.getFullYear() &&
               dateBillet.getMonth() === day.getMonth() &&
               dateBillet.getDate() === day.getDate();
      }).length;

      result.push({ date: day.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }), ventes: count });
    }

    return result;
  }, [billets]);

  // Activités récentes dynamiques
  useEffect(() => {
    if (!evenements || !billets) return;

    const recent = [];

    // Billets vendus
    billets
      .slice(-10)
      .forEach(b => {
        recent.push({
          id: `billet-${b.id}`,
          type: 'purchase',
          user: b.client?.nom || 'Inconnu',
          event: b.evenement?.titre || 'Événement inconnu',
          amount: b.evenement?.tarif?.montant || 0,
          date: b.created_at
        });
      });

    // Événements créés
    evenements
      .slice(-10)
      .forEach(e => {
        recent.push({
          id: `event-${e.id}`,
          type: 'event_creation',
          user: user?.nom || 'Admin',
          event: e.titre,
          date: e.created_at
        });
      });

    // Tri par date décroissante et garder les 10 derniers
    recent.sort((a, b) => new Date(b.date) - new Date(a.date));
    setRecentActivities(recent.slice(0, 10));
  }, [evenements, billets, user]);

  // Stats générales
  useEffect(() => {
    setStats({
      totalEvents: evenements.filter(evt => evt.administrateur_id === user?.id).length,
      totalTickets: billets.length,
      totalRevenue: totalMontants,
      totalUsers: 367 // tu peux le rendre dynamique plus tard
    });
    setLoading(false);
  }, [evenements, billets, totalMontants, user]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'MGA' }).format(amount);

  // Dashboard
  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Événements', value: stats.totalEvents, icon: Calendar, color: 'blue' },
          { label: 'Billets Vendus', value: stats.totalTickets, icon: Ticket, color: 'green' },
          { label: 'Revenu Total', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'amber' },
          { label: 'Utilisateurs', value: stats.totalUsers, icon: Users, color: 'purple' }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-gray-900 rounded-xl p-6 shadow-md border border-gray-800 hover:scale-105 transition-transform min-w-0">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg bg-${stat.color}-900/20 text-${stat.color}-400 mr-4 flex-shrink-0`}>
                  <Icon size={24} />
                </div>
                <div className="truncate">
                  <h3 className="text-2xl font-bold text-white truncate">{stat.value}</h3>
                  <p className="text-gray-400 truncate">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Graphes et activités */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique ventes 7 derniers jours */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-md border border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-4">Ventes des 7 derniers jours</h3>
          <div className="h-64 bg-gray-800 rounded-lg flex items-center justify-center">
            {ventes7Jours.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-gray-500">
                <TrendingUp size={48} className="mb-2 text-gray-600" />
                Aucune vente
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ventes7Jours}>
                  <XAxis dataKey="date" stroke="#9CA3AF" />
                  <YAxis allowDecimals={false} stroke="#9CA3AF" />
                  <Tooltip formatter={(value) => `${value} billet(s)`} />
                  <Bar dataKey="ventes" fill="#34D399" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Activités récentes */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-md border border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-4">Activités Récentes</h3>
          <div className="space-y-4 overflow-auto max-h-96">
            {recentActivities.map(activity => (
              <div key={activity.id} className="flex flex-col sm:flex-row sm:items-center p-3 bg-gray-800 rounded-lg border-l-4 border-blue-500">
                <div className="flex-1 truncate">
                  <p className="font-medium text-white truncate">{activity.user}</p>
                  <p className="text-sm text-gray-400 truncate">
                    {activity.type === 'purchase' && `Achat billet: ${activity.event}`}
                    {activity.type === 'registration' && 'Nouvelle inscription'}
                    {activity.type === 'event_creation' && `Création événement: ${activity.event}`}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{new Date(activity.date).toLocaleString('fr-FR')}</p>
                </div>
                {activity.amount && (
                  <div className="text-green-400 font-semibold mt-2 sm:mt-0 sm:ml-4 truncate">
                    {formatCurrency(activity.amount)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Contenu selon l'onglet actif
  const renderContent = () => {
    switch (activeTab) {
      case 'events': return <AdminEvents />;
      case 'users':
        if (user?.statut === 'administrateur') return <AdminUsers />;
        if (user?.statut === 'super_utilisateur') return <AdminSuperUsers />;
        return <div className="text-gray-400">Accès non autorisé</div>;
      case 'payments': return <AdminPayements />;
      case 'settings':
        return <div className="bg-gray-900 rounded-xl p-6 shadow-md border border-gray-800 text-gray-400 text-center py-12">
          Configuration système à implémenter
        </div>;
      default: return renderDashboard();
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      {/* Header fixe */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900 shadow-md border-b border-gray-800 flex justify-between items-center px-4 py-3 h-16">
        <h1 className="text-xl font-bold text-white truncate">Bienvenue {user?.nom} {user?.prenom}</h1>
        <div className="flex items-center space-x-3">
          <button className="relative p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 rounded-full w-3 h-3"></span>
          </button>
          <button onClick={handleLogout} className="flex items-center text-gray-400 hover:text-white">
            <LogOut size={20} className="mr-2" />
            Déconnexion
          </button>
        </div>
      </header>

      {/* Contenu principal */}
      <div className="flex flex-col lg:flex-row pt-16 min-h-screen">
        {/* Sidebar */}
        <aside className="bg-gray-900 lg:w-64 w-full flex-shrink-0 p-4 flex flex-col overflow-y-auto lg:h-screen">
          <nav className="space-y-2 flex lg:flex-col flex-row overflow-x-auto lg:overflow-x-visible">
            {[
              { key: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
              { key: 'events', label: 'Événements', icon: Calendar },
              {
                key: 'users',
                label: user?.statut === 'administrateur' ? 'Organisateurs' :
                       user?.statut === 'super_utilisateur' ? 'Utilisateurs' : 'Utilisateurs',
                icon: Users
              },
              { key: 'payments', label: 'Paiements', icon: CreditCard },
              { key: 'settings', label: 'Paramètres', icon: Settings },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                >
                  <Icon size={20} className="mr-3 flex-shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Quick Stats */}
          <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700 flex-shrink-0">
            <h3 className="font-semibold text-white mb-3">Aperçu rapide</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Événements actifs</span>
                <span className="font-semibold text-white">{evenements.filter(evt => evt.administrateur_id === user?.id).length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Ventes aujourd'hui</span>
                <span className="font-semibold text-white">{ventesAujourdHui}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Nouveaux users</span>
                <span className="font-semibold text-white">15</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">ID Utilisateur</span>
                <span className="font-semibold text-white">{user?.id}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 lg:p-6 min-w-0 min-h-0">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            renderContent()
          )}
        </main>
      </div>
    </div>
  );
}
