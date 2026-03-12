import { useEffect, useState } from 'react';

export function Home() {
  const [releases, setReleases] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // GitHub API'den release'leri çekme (Önbellekleme ile)
  useEffect(() => {
    const fetchReleases = async () => {
      try {
        const cacheKey = 'github_releases_cache';
        const cached = localStorage.getItem(cacheKey);
        const cacheTime = localStorage.getItem(`${cacheKey}_time`);
        
        // 1 saatlik önbellek (API limitlerine takılmamak için)
        if (cached && cacheTime && Date.now() - parseInt(cacheTime) < 3600000) {
          setReleases(JSON.parse(cached));
          setLoading(false);
          return;
        }

        // TODO: Kendi repo adınızı buraya yazın (örnek olarak vitejs/vite kullanıldı)
        const response = await fetch('https://api.github.com/repos/vitejs/vite/releases');
        if (!response.ok) throw new Error('API error');
        
        const data = await response.json();
        setReleases(data.slice(0, 5)); // Sadece son 5 release
        
        localStorage.setItem(cacheKey, JSON.stringify(data.slice(0, 5)));
        localStorage.setItem(`${cacheKey}_time`, Date.now().toString());
      } catch (error) {
        console.error('Failed to load releases:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReleases();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-[#f4f0e6] p-2 border-[3px] border-[#d1c7b7] rounded-sm shadow-sm">
        <div className="border border-[#d1c7b7] p-6 sm:p-10 bg-[#eee9dc]">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#332f29] tracking-widest mb-4 uppercase">
              Desloppify
            </h1>
            <div className="text-lg font-mono text-[#8a8173] mb-6">
              // The ultimate code quality & refactoring engine
            </div>
            <div className="flex items-center justify-center w-full max-w-[240px] mx-auto">
              <div className="flex-1 h-px bg-[#a39887]"></div>
              <div className="w-2.5 h-2.5 rotate-45 bg-[#8a8173] mx-2"></div>
              <div className="flex-1 h-px bg-[#a39887]"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <p className="text-[#5c5446] font-sans text-lg leading-relaxed">
              Welcome to the Desloppify dashboard. Monitor your codebase health, track technical debt, and ensure architectural coherence across your modules with our vintage-inspired metrics system.
            </p>
          </div>

          {/* Releases Section */}
          <div className="border border-[#d1c7b7] bg-[#fdfbf7] p-6 rounded-sm shadow-[2px_2px_0px_rgba(209,199,183,0.5)]">
            <h2 className="text-xl font-serif font-bold text-[#332f29] mb-4 border-b border-dotted border-[#a39887] pb-2 inline-block">
              LATEST RELEASES (GITHUB)
            </h2>
            
            {loading ? (
              <div className="font-mono text-[#8a8173] animate-pulse py-4">Loading data...</div>
            ) : (
              <ul className="space-y-3 mt-4">
                {releases.map(release => (
                  <li key={release.id} className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#e6e0d1] pb-3 group">
                    <a 
                      href={release.html_url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-lg font-serif font-bold text-[#b86b56] group-hover:text-[#7a8f4e] transition-colors"
                    >
                      {release.name || release.tag_name}
                    </a>
                    <div className="flex items-center gap-4 mt-1 sm:mt-0">
                      <span className="font-mono text-xs px-2 py-1 bg-[#eee9dc] border border-[#d1c7b7] text-[#5c5446] rounded-sm">
                        {release.tag_name}
                      </span>
                      <span className="font-mono text-sm text-[#8a8173]">
                        {new Date(release.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
