import { useEffect, useState } from 'react';
import './App.css';

const StatCard = ({ label, value }) => (
  <article className="stat-card">
    <p>{label}</p>
    <h3>{value}</h3>
  </article>
);

function App() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await fetch('/api/dashboard');

        if (!response.ok) {
          throw new Error('Failed to load dashboard data');
        }

        const data = await response.json();
        setDashboard(data);
      } catch (fetchError) {
        setError(fetchError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <main className="layout">Loading esports dashboard...</main>;
  }

  if (error) {
    return <main className="layout">{error}</main>;
  }

  return (
    <main className="layout">
      <header className="hero">
        <p>Powering the next generation of esports events</p>
        <h1>Esport Tournament Hub</h1>
      </header>

      <section className="stats-grid">
        <StatCard label="Total Teams" value={dashboard.stats.totalTeams} />
        <StatCard label="Tournaments" value={dashboard.stats.totalTournaments} />
        <StatCard label="Live Now" value={dashboard.stats.liveTournaments} />
        <StatCard label="Scheduled Matches" value={dashboard.stats.scheduledMatches} />
      </section>

      <section className="content-grid">
        <article className="panel">
          <h2>Top Teams</h2>
          {dashboard.teams.map((team) => (
            <div className="row" key={team.name}>
              <div>
                <strong>{team.name}</strong>
                <p>
                  {team.game} · {team.region}
                </p>
              </div>
              <span>#{team.ranking}</span>
            </div>
          ))}
        </article>

        <article className="panel">
          <h2>Tournaments</h2>
          {dashboard.tournaments.map((tournament) => (
            <div className="row" key={tournament.title}>
              <div>
                <strong>{tournament.title}</strong>
                <p>
                  {tournament.game} · {tournament.location}
                </p>
              </div>
              <span className={`badge ${tournament.status.toLowerCase()}`}>{tournament.status}</span>
            </div>
          ))}
        </article>
      </section>

      <section className="panel matches">
        <h2>Featured Matches</h2>
        {dashboard.matches.map((match) => (
          <div className="row" key={`${match.teamA}-${match.teamB}-${match.stage}`}>
            <div>
              <strong>
                {match.teamA} vs {match.teamB}
              </strong>
              <p>
                {match.game} · {match.stage} · BO{match.bestOf}
              </p>
            </div>
            <a href={match.streamUrl} target="_blank" rel="noreferrer">
              Watch
            </a>
          </div>
        ))}
      </section>
    </main>
  );
}

export default App;
