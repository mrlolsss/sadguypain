import React from 'react';
// import { Sparkles } from 'lucide-react';
import { IconTopologyStarRing3 } from '@tabler/icons-react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import { api } from './lib/api';
import { useSession } from './hooks/useSession';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
// import Editors from './components/Editors';
import Editorpages from './pages/Editorpages';
import Auth from './components/Auth';
import Chat from './components/Chat';
import Partrequest from './components/Partrequest';
export default function App() {
  const session = useSession();
  const navigate = useNavigate();
  const [posts, setPosts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [query, setQuery] = React.useState('');
  const [editor, setEditor] = React.useState(null);
  const [selected, setSelected] = React.useState(null);
  const [chatOpen, setChatOpen] = React.useState(false);
  const [authOpen, setAuthOpen] = React.useState(false);
  const [requestmessageopen, setRequestmessageopen] = React.useState(false);
  async function refresh() {
    try {
      setPosts(await api('/Build-PC'));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  React.useEffect(() => {
    refresh();
  }, []);
  const visible = posts.filter(p => `${p.build_name} ${p.cpu} ${p.cpu_cooler} ${p.graphic_card} ${p.motherboard} ${p.ram} ${p.power_supply} ${p.storage_drive}`.toLowerCase().includes(query.toLowerCase()));
  const mine = post => session?.user?.id === post.author_id;
  const openCreate = () => {
    if (!session) return setAuthOpen(true);
    setEditor(null);
    navigate('/create');
  };
  async function remove(post) {
    if (!window.confirm(`Delete “${post.build_name}”? This cannot be undone.`)) return;
    try {
      await api(`/Build-PC/${post.id}`, {
        method: 'DELETE'
      });
      setSelected(null);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }
  return <div className="app">
    <Header session={session} onHome={() => {setSelected(null); navigate('/');}} onExplore={() => {
      setSelected(null);
      setChatOpen(false);
      navigate('/');
    }} onChat={() => setChatOpen(true)} onSignIn={() => setAuthOpen(true)} />
    <Routes>
      <Route
      path="/"
      element={selected ? 
      <PostDetail post={selected} isOwner={mine(selected)} onBack={() => setSelected(null)} onChat={() => setChatOpen(true)} onEdit={() => {setEditor(selected); navigate('/create');}} onDelete={() => remove(selected)} /> : <>
      <Hero onCreate={() => session ? navigate('/create') : setAuthOpen(true)} onChat={() => setChatOpen(true)} />
      <PostList posts={visible} query={query} onQueryChange={setQuery} loading={loading} error={error} onCreate={openCreate} onSelect={setSelected} />
    </>}
    />
    <Route
    path="/create"
    element={<Editorpages
      post={editor}
      onRequest={() => setRequestmessageopen(true)}
      onClose={() => {
        setEditor(null);
        navigate('/');
      }}
      onSaved={async () => {
        setEditor(null);
        setSelected(null);
        await refresh();
        navigate('/');
      }}
      />
    }
    />
    </Routes>
    <Footer />
    <button className="chat-fab" title="Ask AI" onClick={() => setChatOpen(true)}>
      <IconTopologyStarRing3 size={22} />
    </button>
    {/* {editor && <Editors onRequest={() => setRequestmessageopen(true)} post={editor.id ? editor : null} onClose={() => setEditor(null)} onSaved={async () => {
      setEditor(null);
      setSelected(null);
      await refresh();
    }} />} */}
    {authOpen && <Auth onClose={() => setAuthOpen(false)} />}
    {requestmessageopen && <Partrequest onClose={() => setRequestmessageopen(false)} />}  
    {chatOpen && <Chat session={session} onClose={() => setChatOpen(false)} onSignIn={() => {
      setChatOpen(false);
      setAuthOpen(true);
    }} onOpenPost={async id => {
      try {
        const post = posts.find(p => p.id === id) || (await api(`/Build-PC/${id}`));
        setSelected(post);
        setChatOpen(false);
      } catch (err) {
        setError(err.message);
      }
    }} />}
  </div>;
}
