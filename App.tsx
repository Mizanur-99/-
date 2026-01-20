
import React, { useState, useEffect } from 'react';
import { AppTab, Surah, Dua, Quote } from './types';
import { SURAHS, DUAS, QUOTES } from './data';

// --- Sub-components ---

const Header: React.FC<{ title: string }> = ({ title }) => (
  <header className="bg-emerald-600 text-white p-4 sticky top-0 z-10 shadow-md">
    <h1 className="text-xl font-bold text-center">{title}</h1>
  </header>
);

const SurahDetail: React.FC<{ surah: Surah; onBack: () => void }> = ({ surah, onBack }) => (
  <div className="p-4 bg-white min-h-screen">
    <button 
      onClick={onBack}
      className="mb-4 text-emerald-600 font-semibold flex items-center gap-2"
    >
      ← ফিরে যান
    </button>
    <h2 className="text-2xl font-bold text-center text-emerald-800 mb-6">{surah.name}</h2>
    <div className="space-y-8">
      {surah.arabic.map((verse, idx) => (
        <div key={idx} className="border-b border-emerald-100 pb-4">
          <p className="arabic text-3xl text-right leading-loose mb-3 text-gray-800">{verse}</p>
          <p className="text-sm text-gray-500 italic mb-1">উচ্চারণ: {surah.pronunciation[idx]}</p>
          <p className="text-emerald-700 font-medium">অর্থ: {surah.meaning[idx]}</p>
        </div>
      ))}
    </div>
  </div>
);

const QuranView: React.FC = () => {
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);

  if (selectedSurah) {
    return <SurahDetail surah={selectedSurah} onBack={() => setSelectedSurah(null)} />;
  }

  return (
    <div className="p-4 space-y-3">
      {SURAHS.map((surah) => (
        <button
          key={surah.id}
          onClick={() => setSelectedSurah(surah)}
          className="w-full bg-white p-4 rounded-xl shadow-sm border border-emerald-100 text-left hover:bg-emerald-50 transition-colors flex justify-between items-center"
        >
          <div>
            <h3 className="font-bold text-emerald-900">{surah.name}</h3>
            <p className="text-xs text-gray-400">ছোট সূরা (অফলাইন)</p>
          </div>
          <span className="text-emerald-300">→</span>
        </button>
      ))}
    </div>
  );
};

const DuaView: React.FC = () => (
  <div className="p-4 space-y-4">
    {DUAS.map((dua) => (
      <div key={dua.id} className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
        <h3 className="text-lg font-bold text-emerald-800 mb-3">{dua.title}</h3>
        <p className="arabic text-2xl text-right mb-4 text-gray-800 leading-relaxed">{dua.arabic}</p>
        <div className="space-y-2 text-sm">
          <p className="text-gray-500"><span className="font-semibold">উচ্চারণ:</span> {dua.pronunciation}</p>
          <p className="text-emerald-700 font-medium"><span className="font-semibold">অর্থ:</span> {dua.meaning}</p>
        </div>
      </div>
    ))}
  </div>
);

const NamazGuideView: React.FC = () => (
  <div className="p-4 space-y-6">
    <section className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
      <h3 className="text-lg font-bold text-emerald-800 mb-3 border-b pb-2">ওযুর ধাপসমূহ</h3>
      <ol className="list-decimal list-inside space-y-2 text-gray-700">
        <li>নিয়ত করা ও বিসমিল্লাহ বলা।</li>
        <li>দুই হাতের কবজি পর্যন্ত ৩ বার ধোয়া।</li>
        <li>৩ বার কুলি করা।</li>
        <li>৩ বার নাকে পানি দেওয়া ও পরিষ্কার করা।</li>
        <li>মুখমণ্ডল ৩ বার ধোয়া।</li>
        <li>দুই হাতের কনুই পর্যন্ত ৩ বার ধোয়া।</li>
        <li>মাথা মাসেহ করা।</li>
        <li>দুই পায়ের টাখনু পর্যন্ত ৩ বার ধোয়া।</li>
      </ol>
    </section>

    <section className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
      <h3 className="text-lg font-bold text-emerald-800 mb-3 border-b pb-2">নামাজের ফরজসমূহ</h3>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>শরীর পাক হওয়া।</li>
        <li>কাপড় পাক হওয়া।</li>
        <li>নামাজের জায়গা পাক হওয়া।</li>
        <li>সতর ঢাকা।</li>
        <li>কিবলামুখী হওয়া।</li>
        <li>ওয়াক্ত হওয়া।</li>
        <li>নামাজের নিয়ত করা।</li>
        <li>তাকবীরে তাহরিমা বলা।</li>
        <li>দাঁড়িয়ে নামাজ পড়া।</li>
        <li>কেরাত পড়া।</li>
        <li>রুকু করা।</li>
        <li>দুই সিজদা করা।</li>
        <li>শেষ বৈঠকে বসা।</li>
      </ul>
    </section>

    <section className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-50">
      <h3 className="text-lg font-bold text-red-800 mb-3 border-b pb-2">নামাজ ভঙ্গের কারণ</h3>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>নামাজে কথা বলা।</li>
        <li>কাউকে সালাম দেওয়া।</li>
        <li>সালামের উত্তর দেওয়া।</li>
        <li>দুঃখসূচক শব্দ করা (উহ্-আহ্)।</li>
        <li>বিনা প্রয়োজনে কাশি দেওয়া।</li>
        <li>আমলে কাসীর (বেশি নড়াচড়া) করা।</li>
        <li>খাওয়াদাওয়া করা।</li>
        <li>কিরাতের অশুদ্ধি পড়া যা অর্থ পরিবর্তন করে।</li>
      </ul>
    </section>
  </div>
);

const TasbihView: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-white p-10 rounded-full shadow-2xl border-8 border-emerald-100 w-64 h-64 flex flex-col items-center justify-center mb-10 transition-transform active:scale-95 cursor-pointer"
           onClick={() => setCount(prev => prev + 1)}>
        <span className="text-6xl font-bold text-emerald-600">{count}</span>
        <span className="text-emerald-300 mt-2">TAP</span>
      </div>
      
      <div className="flex gap-4">
        <button 
          onClick={() => setCount(0)}
          className="bg-red-500 text-white px-8 py-3 rounded-full font-bold shadow-lg active:bg-red-600"
        >
          রিসেট করুন
        </button>
      </div>
      
      <p className="mt-8 text-emerald-800 font-medium bg-emerald-100 px-4 py-2 rounded-lg">
        সুবহানাল্লাহ, আলহামদুলিল্লাহ, আল্লাহু আকবার
      </p>
    </div>
  );
};

const QuotesView: React.FC = () => (
  <div className="p-4 space-y-4">
    {QUOTES.map((quote) => (
      <div key={quote.id} className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-emerald-500 italic text-gray-700">
        <p className="text-lg leading-relaxed">"{quote.text}"</p>
      </div>
    ))}
  </div>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('quran');

  const renderContent = () => {
    switch (activeTab) {
      case 'quran': return <QuranView />;
      case 'dua': return <DuaView />;
      case 'namaz': return <NamazGuideView />;
      case 'tasbih': return <TasbihView />;
      case 'quotes': return <QuotesView />;
      default: return <QuranView />;
    }
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'quran': return "কোরআন (ছোট সূরা)";
      case 'dua': return "প্রতিদিনের দোয়া";
      case 'namaz': return "নামাজ শিক্ষা";
      case 'tasbih': return "তাসবিহ কাউন্টার";
      case 'quotes': return "ইসলামিক উক্তি";
    }
  };

  return (
    <div className="max-w-md mx-auto bg-emerald-50 min-h-screen pb-20 shadow-xl overflow-x-hidden">
      <Header title={getTitle()} />
      
      <main className="animate-in fade-in duration-500">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-emerald-100 flex justify-around p-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-20">
        <NavButton 
          active={activeTab === 'quran'} 
          onClick={() => setActiveTab('quran')}
          icon="📖"
          label="সূরা"
        />
        <NavButton 
          active={activeTab === 'dua'} 
          onClick={() => setActiveTab('dua')}
          icon="🤲"
          label="দোয়া"
        />
        <NavButton 
          active={activeTab === 'namaz'} 
          onClick={() => setActiveTab('namaz')}
          icon="🕌"
          label="নামাজ"
        />
        <NavButton 
          active={activeTab === 'tasbih'} 
          onClick={() => setActiveTab('tasbih')}
          icon="📿"
          label="জিকির"
        />
        <NavButton 
          active={activeTab === 'quotes'} 
          onClick={() => setActiveTab('quotes')}
          icon="📜"
          label="উক্তি"
        />
      </nav>
    </div>
  );
};

const NavButton: React.FC<{ 
  active: boolean; 
  onClick: () => void; 
  icon: string; 
  label: string 
}> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center p-2 rounded-xl transition-all ${active ? 'text-emerald-600' : 'text-gray-400'}`}
  >
    <span className="text-xl mb-1">{icon}</span>
    <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
    {active && <div className="w-1 h-1 bg-emerald-600 rounded-full mt-1"></div>}
  </button>
);

export default App;
