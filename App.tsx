import { Lobby } from './pages/Lobby.tsx';
import { GameTable } from './components/GameTable.tsx';
import { useGameStore } from './store/gameStore.ts';
import { BannerAd } from './components/ads/BannerAd.tsx';
import { InterstitialAd } from './components/ads/InterstitialAd.tsx';
import { RewardedAd } from './components/ads/RewardedAd.tsx';

import { ToastContainer } from './components/ui/ToastContainer.tsx';

import { useEffect } from 'react';
import { socketService } from './services/socket.ts';

function App() {
  const roomId = useGameStore(state => state.roomId);

  useEffect(() => {
    socketService.connect();
  }, []);

  return (
    <div className="w-full h-full min-h-screen bg-slate-900 text-white font-sans overflow-hidden select-none">
      {roomId ? <GameTable /> : <Lobby />}
      
      {/* Ad Layer */}
      <BannerAd />
      <InterstitialAd />
      <RewardedAd />
      <ToastContainer />
    </div>
  )
}

export default App
