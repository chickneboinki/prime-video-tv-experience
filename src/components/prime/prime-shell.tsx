import { Link, useRouterState } from '@tanstack/react-router';
import { Search, LayoutGrid, Bookmark, ShoppingBag, UserRound, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const nav = [{ label: 'Home', to: '/' }, { label: 'Free to Me', to: '/free' }, { label: 'Movies', to: '/movies' }, { label: 'TV Shows', to: '/tv-shows' }, { label: 'Sports', to: '/sports' }, { label: 'News', to: '/news' }, { label: 'Live TV', to: '/live' }, { label: 'Games', to: '/games' }] as const;
export function PrimeShell({ children }: { children: ReactNode }) {
 const path = useRouterState({ select: s => s.location.pathname });
 const [ready,setReady] = useState(false);
 const [profile,setProfile] = useState(false);
 useEffect(() => setReady(true),[]);
 return <div className="prime-app" data-testid={ready ? 'app-ready' : 'app-loading'}>
  <header className="topbar">
   <Link to="/" className="brand" aria-label="Prime Video home">prime video<span className="brand-smile" /></Link>
   <nav aria-label="Main navigation">{nav.map(n => <Link key={n.to} to={n.to} className={path===n.to ? 'nav-link selected' : 'nav-link'}>{n.label}</Link>)}</nav>
   <Link to="/join" className="join-button">Join Prime</Link>
   <Link to="/subscriptions" className="subscription-link"><LayoutGrid size={17}/> <span>Subscriptions</span></Link>
   <button className="avatar" aria-label="Choose profile" onClick={() => setProfile(!profile)}><UserRound size={22}/></button>
   {profile && <div className="profile-menu"><strong>Who's watching?</strong><button onClick={()=>setProfile(false)}><span className="avatar">J</span> Your profile <ChevronDown size={16}/></button><p>Demo profile · English</p></div>}
  </header>
  <aside className="side-rail" aria-label="Shortcuts"><Link to="/search" aria-label="Search"><Search/></Link><Link to="/categories" aria-label="Categories"><LayoutGrid/></Link><Link to="/watchlist" aria-label="Watchlist"><Bookmark/></Link><Link to="/subscriptions" aria-label="Store and subscriptions"><ShoppingBag/></Link></aside>
  {children}
  <footer><span className="footer-brand">prime video</span><p>TV experience demo · Not affiliated with Amazon</p><p>Title artwork sourced from TMDB. Live schedules and recommendations are mock content.</p></footer>
 </div>;
}
