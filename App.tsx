
import React, { useState, useEffect } from 'react';
import { 
  Home, Search, User, MessageSquare, Settings, 
  Image as ImageIcon, Video, Box, ChevronRight, 
  Layers, Maximize2, Sparkles, Plus, Minus,
  ArrowRight, Menu, X, Clock, SlidersHorizontal,
  Heart, Share2, Shield, Bell, Zap, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateImage } from './services/gemini';
import { GeneratedImage, GenerationMode, AspectRatio, AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('Home');
  const [mode, setMode] = useState<GenerationMode>('Image');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [numImages, setNumImages] = useState(4);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.PORTRAIT);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  
  // Responsive UI state
  const [isControlsOpen, setIsControlsOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    // Initial content with a nice fade-in sequence
    setTimeout(() => {
      setFeaturedImage('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop');
      setHistory([
        { id: '1', url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1000&auto=format&fit=crop', prompt: 'Abstract glass architecture', timestamp: Date.now(), aspectRatio: '1:1' },
        { id: '2', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop', prompt: 'Cyberpunk neon city', timestamp: Date.now(), aspectRatio: '9:16' },
        { id: '3', url: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=1000&auto=format&fit=crop', prompt: 'Minimalist landscape', timestamp: Date.now(), aspectRatio: '16:9' },
      ]);
    }, 500);
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    if (window.innerWidth < 1024) setIsControlsOpen(false);
    
    const result = await generateImage(prompt, aspectRatio);
    if (result) {
      const newImg: GeneratedImage = {
        id: Math.random().toString(36).substr(2, 9),
        url: result,
        prompt,
        timestamp: Date.now(),
        aspectRatio
      };
      setFeaturedImage(result);
      setHistory(prev => [newImg, ...prev]);
    }
    setIsGenerating(false);
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
    transition: { type: 'spring', duration: 0.4 }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-screen bg-[#050505] text-white overflow-hidden">
      
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex w-20 flex-col items-center py-8 border-r border-white/5 space-y-8 glass-dark z-50">
        <motion.div 
          initial={{ scale: 0.8 }} 
          animate={{ scale: 1 }} 
          className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4 cursor-pointer"
          onClick={() => setActiveTab('Home')}
        >
          <span className="text-black font-black text-xl italic">F</span>
        </motion.div>
        
        <nav className="flex flex-col space-y-6">
          <SidebarIcon icon={<Home size={22} />} active={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
          <SidebarIcon icon={<Search size={22} />} active={activeTab === 'Search'} onClick={() => setActiveTab('Search')} />
          <SidebarIcon icon={<MessageSquare size={22} />} active={activeTab === 'Messages'} onClick={() => setActiveTab('Messages')} />
          <SidebarIcon icon={<User size={22} />} active={activeTab === 'User'} onClick={() => setActiveTab('User')} />
          <SidebarIcon icon={<Settings size={22} />} active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* Render active tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 'Home' && (
            <motion.div key="home" {...pageVariants} className="flex-1 flex flex-col">
              {/* Top Navigation for Home */}
              <header className="h-16 lg:h-20 flex items-center px-4 lg:px-8 border-b border-white/5 justify-between lg:justify-start space-x-0 lg:space-x-4 glass-dark lg:bg-transparent z-40">
                <div className="flex items-center space-x-2 lg:space-x-4">
                  <ModeToggle active={mode === 'Image'} onClick={() => setMode('Image')} icon={<ImageIcon size={18} />} label="Image" />
                  <div className="hidden sm:flex">
                    <ModeToggle active={mode === 'Video'} onClick={() => setMode('Video')} icon={<Video size={18} />} label="Video" />
                  </div>
                </div>
                <div className="flex items-center space-x-2 lg:hidden">
                  <button onClick={() => setIsControlsOpen(true)} className="p-2 glass rounded-full text-white/60"><SlidersHorizontal size={20} /></button>
                  <button onClick={() => setIsHistoryOpen(true)} className="p-2 glass rounded-full text-white/60"><Clock size={20} /></button>
                </div>
              </header>

              <div className="flex-1 flex overflow-hidden">
                {/* Left Panel: Controls */}
                <AnimatePresence>
                  {(isControlsOpen || window.innerWidth >= 1024) && (
                    <motion.section 
                      initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }}
                      className="fixed inset-y-0 left-0 w-80 z-50 glass-dark lg:static lg:bg-transparent lg:z-0 p-6 lg:p-8 flex flex-col space-y-8 border-r border-white/5 overflow-y-auto"
                    >
                      <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-medium tracking-tight">Generation</h1>
                        <button className="lg:hidden p-2" onClick={() => setIsControlsOpen(false)}><X size={20} /></button>
                      </div>
                      <div className="space-y-4">
                        <textarea 
                          value={prompt} onChange={(e) => setPrompt(e.target.value)}
                          placeholder="Describe your masterpiece..."
                          className="w-full bg-[#111] border border-white/10 rounded-2xl p-4 min-h-[140px] text-sm focus:outline-none focus:ring-1 focus:ring-white/20 resize-none"
                        />
                        <div className="space-y-3">
                          <ControlOption icon={<Plus size={14} />} label="Model" value="Gemini 2.5 Flash" />
                          <ControlOption icon={<Sparkles size={14} />} label="Style" value="Cinematic" />
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex-1 flex items-center justify-between bg-[#111] border border-white/10 rounded-xl p-3">
                             <div className="flex items-center space-x-3">
                                <button onClick={() => setNumImages(Math.max(1, numImages - 1))}><Minus size={14} /></button>
                                <span className="text-sm font-medium">{numImages}</span>
                                <button onClick={() => setNumImages(Math.min(10, numImages + 1))}><Plus size={14} /></button>
                             </div>
                             <Layers size={14} className="text-white/20" />
                          </div>
                          <div className="p-3 bg-[#111] border border-white/10 rounded-xl cursor-pointer" onClick={() => setAspectRatio(aspectRatio === AspectRatio.PORTRAIT ? AspectRatio.LANDSCAPE : AspectRatio.SQUARE)}>
                             <span className="text-xs font-bold">{aspectRatio}</span>
                          </div>
                        </div>
                        <motion.button 
                          whileTap={{ scale: 0.98 }} onClick={handleGenerate} disabled={isGenerating || !prompt.trim()}
                          className="w-full py-4 rounded-2xl font-semibold flex items-center justify-center space-x-2 bg-white text-black disabled:opacity-20"
                        >
                          <span>{isGenerating ? 'Dreaming...' : 'Generate'}</span>
                          <Sparkles size={18} fill="black" />
                        </motion.button>
                      </div>
                    </motion.section>
                  )}
                </AnimatePresence>

                {/* Center Canvas */}
                <section className="flex-1 p-4 lg:p-12 flex items-center justify-center bg-[#080808]">
                   <AnimatePresence mode="wait">
                    {featuredImage ? (
                      <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative group shadow-2xl rounded-3xl overflow-hidden border border-white/10">
                        <img src={featuredImage} className={`${aspectRatio === AspectRatio.PORTRAIT ? 'h-[70vh]' : 'w-full max-w-4xl'} object-cover`} />
                        {isGenerating && (
                          <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center">
                             <div className="w-10 h-10 border-2 border-white/10 border-t-white rounded-full animate-spin"></div>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <div className="text-white/5 flex flex-col items-center"><ImageIcon size={100} strokeWidth={0.5} /><p className="mt-4 uppercase tracking-[0.3em] text-[10px] font-bold">Workspace Empty</p></div>
                    )}
                   </AnimatePresence>
                </section>

                {/* Right History Panel */}
                <AnimatePresence>
                   {(isHistoryOpen || window.innerWidth >= 1280) && (
                     <motion.section initial={{ x: 384 }} animate={{ x: 0 }} exit={{ x: 384 }} className="fixed inset-y-0 right-0 w-80 lg:w-96 glass-dark border-l border-white/5 p-8 overflow-y-auto z-50 lg:static lg:z-0 lg:bg-transparent">
                        <div className="flex items-center justify-between mb-8">
                          <h3 className="text-xl font-medium">History</h3>
                          <button className="lg:hidden" onClick={() => setIsHistoryOpen(false)}><X size={20}/></button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          {history.map(img => (
                            <div key={img.id} onClick={() => setFeaturedImage(img.url)} className="aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-white/20 transition-all">
                              <img src={img.url} className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                     </motion.section>
                   )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeTab === 'Search' && (
            <motion.div key="search" {...pageVariants} className="flex-1 p-8 lg:p-16 overflow-y-auto custom-scrollbar">
              <div className="max-w-6xl mx-auto space-y-12">
                <div className="space-y-4">
                  <h2 className="text-4xl font-semibold">Explore Community</h2>
                  <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                    {['All', 'Abstract', 'Nature', 'Portrait', 'Sci-Fi', 'Architecture'].map(cat => (
                      <button key={cat} className="px-6 py-2 rounded-full glass text-sm font-medium whitespace-nowrap hover:bg-white/10 transition-all">{cat}</button>
                    ))}
                  </div>
                </div>
                <div className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
                  {[1,2,3,4,5,6,7,8,9,10].map(i => (
                    <motion.div key={i} whileHover={{ y: -5 }} className="break-inside-avoid relative rounded-2xl overflow-hidden group cursor-pointer border border-white/5">
                      <img src={`https://picsum.photos/seed/${i+50}/400/${300 + (i % 3) * 100}`} className="w-full h-auto" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                        <p className="text-xs font-medium truncate">Masterpiece #{i}</p>
                        <div className="flex items-center space-x-2 mt-2">
                           <div className="w-4 h-4 bg-white/20 rounded-full" />
                           <span className="text-[10px] text-white/60">@artist_id</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Messages' && (
            <motion.div key="messages" {...pageVariants} className="flex-1 flex">
              <div className="w-80 border-r border-white/5 flex flex-col">
                <div className="p-8"><h2 className="text-2xl font-semibold">Chats</h2></div>
                <div className="flex-1 overflow-y-auto space-y-1 px-4">
                   {[1,2,3,4].map(i => (
                     <div key={i} className={`p-4 rounded-2xl flex items-center space-x-4 cursor-pointer hover:bg-white/5 ${i === 1 ? 'bg-white/5 border border-white/10' : ''}`}>
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                        <div>
                           <p className="text-sm font-semibold">User {i}</p>
                           <p className="text-[10px] text-white/40 truncate">Shared a new creation...</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
              <div className="flex-1 flex flex-col bg-[#080808]">
                 <div className="h-20 flex items-center px-8 border-b border-white/5 justify-between">
                    <div className="flex items-center space-x-3">
                       <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                       <span className="font-medium text-sm">User 1</span>
                    </div>
                    <div className="flex space-x-2"><button className="p-2 glass rounded-full"><Plus size={16}/></button></div>
                 </div>
                 <div className="flex-1 p-8 flex flex-col justify-end space-y-4">
                    <div className="self-start max-w-sm p-4 rounded-2xl rounded-bl-none glass-dark border border-white/10 text-sm">That new generation turned out amazing! What model did you use?</div>
                    <div className="self-end max-w-sm p-4 rounded-2xl rounded-br-none bg-white text-black font-medium text-sm">Thanks! I used Gemini 2.5 Flash with the 'Cinematic' style override.</div>
                 </div>
                 <div className="p-8">
                    <div className="relative flex items-center">
                       <input className="w-full bg-[#111] border border-white/10 rounded-full py-4 px-6 text-sm focus:outline-none focus:ring-1 focus:ring-white/20" placeholder="Type a message..." />
                       <button className="absolute right-3 p-3 bg-white text-black rounded-full hover:scale-105 transition-transform"><ArrowRight size={16} /></button>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'User' && (
            <motion.div key="user" {...pageVariants} className="flex-1 overflow-y-auto p-8 lg:p-16">
               <div className="max-w-4xl mx-auto space-y-12">
                  <div className="flex flex-col md:flex-row items-center md:items-end space-y-6 md:space-y-0 md:space-x-8">
                     <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-2xl relative">
                        <div className="absolute bottom-[-10px] right-[-10px] bg-white text-black px-3 py-1 rounded-full text-[10px] font-black italic">PRO</div>
                     </div>
                     <div className="text-center md:text-left space-y-2">
                        <h2 className="text-4xl font-bold">Alex Sterling</h2>
                        <p className="text-white/40 text-sm">Visionary AI Artist & Curator of Digital Dreams</p>
                        <div className="flex space-x-6 pt-4 justify-center md:justify-start">
                           <div><p className="text-xl font-bold">1.2k</p><p className="text-[10px] uppercase opacity-40">Followers</p></div>
                           <div><p className="text-xl font-bold">850</p><p className="text-[10px] uppercase opacity-40">Generations</p></div>
                           <div><p className="text-xl font-bold">42</p><p className="text-[10px] uppercase opacity-40">Collections</p></div>
                        </div>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                     {[1,2,3,4,5,6].map(i => (
                       <div key={i} className="aspect-square rounded-2xl glass border border-white/5 overflow-hidden group cursor-pointer">
                          <img src={`https://picsum.photos/seed/user${i}/400/400`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                       </div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'Settings' && (
            <motion.div key="settings" {...pageVariants} className="flex-1 overflow-y-auto p-8 lg:p-16">
               <div className="max-w-2xl mx-auto space-y-12">
                  <h2 className="text-4xl font-semibold">Settings</h2>
                  
                  <div className="space-y-8">
                    <section className="space-y-4">
                       <h3 className="text-xs font-black uppercase tracking-widest text-white/30">Account Preferences</h3>
                       <div className="space-y-2">
                          <SettingsItem icon={<User size={18}/>} label="Public Profile" value="Enabled" toggle />
                          <SettingsItem icon={<Bell size={18}/>} label="Notifications" value="Updates only" />
                          <SettingsItem icon={<Shield size={18}/>} label="Privacy & Security" />
                       </div>
                    </section>

                    <section className="space-y-4">
                       <h3 className="text-xs font-black uppercase tracking-widest text-white/30">Generative Engine</h3>
                       <div className="space-y-2">
                          <SettingsItem icon={<Zap size={18}/>} label="Turbo Mode" value="On" toggle />
                          <SettingsItem icon={<Box size={18}/>} label="Default Model" value="Gemini-3-Pro" />
                          <SettingsItem icon={<SlidersHorizontal size={18}/>} label="Precision Tuning" value="Manual" />
                       </div>
                    </section>

                    <section className="pt-8 flex flex-col space-y-4">
                       <button className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors px-4 py-2">
                          <LogOut size={18}/>
                          <span className="text-sm font-semibold">Log out of session</span>
                       </button>
                    </section>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation */}
        <nav className="lg:hidden h-16 border-t border-white/5 glass-dark flex items-center justify-around px-4 z-50">
          <SidebarIcon icon={<Home size={20} />} active={activeTab === 'Home'} onClick={() => setActiveTab('Home')} />
          <SidebarIcon icon={<Search size={20} />} active={activeTab === 'Search'} onClick={() => setActiveTab('Search')} />
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center -translate-y-4 shadow-2xl" onClick={() => setActiveTab('Home')}>
             <Plus size={20} className="text-black" />
          </div>
          <SidebarIcon icon={<MessageSquare size={20} />} active={activeTab === 'Messages'} onClick={() => setActiveTab('Messages')} />
          <SidebarIcon icon={<User size={20} />} active={activeTab === 'User'} onClick={() => setActiveTab('User')} />
        </nav>
      </main>
    </div>
  );
};

// Sub-components
const SidebarIcon: React.FC<{ icon: React.ReactNode; active?: boolean; onClick?: () => void }> = ({ icon, active, onClick }) => (
  <motion.div 
    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onClick}
    className={`p-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/60 hover:bg-white/5'}`}
  >
    {icon}
  </motion.div>
);

const ModeToggle: React.FC<{ active: boolean; icon: React.ReactNode; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <motion.button 
    whileTap={{ scale: 0.95 }} onClick={onClick}
    className={`flex items-center space-x-2 px-4 lg:px-6 py-2 rounded-full border transition-all ${
      active ? 'bg-white text-black border-white' : 'bg-transparent border-white/10 text-white/40 hover:bg-white/5'
    }`}
  >
    {icon}
    <span className="text-xs lg:text-sm font-semibold">{label}</span>
  </motion.button>
);

const ControlOption: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <motion.div 
    whileHover={{ x: 4 }}
    className="flex items-center justify-between px-4 py-3 bg-[#111] border border-white/5 rounded-2xl cursor-pointer"
  >
    <div className="flex items-center space-x-3">
      <div className="text-white/30">{icon}</div>
      <span className="text-xs font-medium text-white/70">{label}</span>
    </div>
    <div className="flex items-center space-x-2">
      <span className="text-[10px] font-bold uppercase tracking-wider text-white/30">{value}</span>
      <ChevronRight size={14} className="text-white/10" />
    </div>
  </motion.div>
);

const SettingsItem: React.FC<{ icon: React.ReactNode; label: string; value?: string; toggle?: boolean }> = ({ icon, label, value, toggle }) => (
  <div className="flex items-center justify-between p-4 glass rounded-2xl border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
    <div className="flex items-center space-x-4">
      <div className="text-white/30 group-hover:text-white/60 transition-colors">{icon}</div>
      <span className="text-sm font-medium">{label}</span>
    </div>
    <div className="flex items-center space-x-3">
      {value && <span className="text-xs text-white/40">{value}</span>}
      {toggle ? (
        <div className="w-10 h-5 bg-white rounded-full relative p-1"><div className="absolute right-1 top-1 w-3 h-3 bg-black rounded-full" /></div>
      ) : (
        <ChevronRight size={16} className="text-white/20" />
      )}
    </div>
  </div>
);

export default App;
