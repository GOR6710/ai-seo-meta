'use client';

import { useState } from 'react';
import { Loader2, Copy, Check, Search, BarChart3 } from 'lucide-react';

export default function HomePage() {
  const [content, setContent] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!content) return;
    setLoading(true);
    setError('');
    setMetaDescription('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Generation failed');
      }

      const data = await response.json();
      setMetaDescription(data.metaDescription);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate meta description');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(metaDescription);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">AI SEO Meta Description Generator</h1>
          <nav className="flex gap-4 items-center">
            <a href="#about" className="text-gray-600 hover:text-green-600 transition-colors">About</a>
            <a href="#pricing" className="text-gray-600 hover:text-green-600 transition-colors">Pricing</a>
            <a href="/login" className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors">Login</a>
          </nav>
        </div>
      </header>

      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-500">
          Generate SEO-Optimized Meta Descriptions
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Paste your page content or URL, and let AI craft the perfect meta description. 
          Boost your click-through rates with compelling, keyword-rich descriptions.
        </p>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 space-y-6">
          <h3 className="text-2xl font-bold text-left">Generate Meta Description</h3>

          <div className="space-y-3">
            <label className="text-base font-semibold block text-left">Page Content or URL</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste your page content, article text, or URL here..."
              className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 resize-none"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-left">{error}</div>
          )}

          <button
            onClick={handleGenerate}
            disabled={!content || loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${
              !content || loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" /> Generating...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Search className="h-5 w-5" /> Generate Meta Description
              </span>
            )}
          </button>

          {metaDescription && (
            <div className="space-y-3 pt-6 border-t">
              <div className="flex justify-between items-center">
                <label className="text-base font-semibold flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-green-600" />
                  Generated Meta Description
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  {copied ? <><Check className="h-4 w-4" /> Copied!</> : <><Copy className="h-4 w-4" /> Copy</>}
                </button>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-left">
                <p className="text-gray-800 leading-relaxed">{metaDescription}</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className={`${metaDescription.length > 160 ? 'text-red-500 font-bold' : metaDescription.length > 140 ? 'text-amber-500' : 'text-green-600'} font-medium`}>
                  {metaDescription.length}/160 characters
                </span>
                {metaDescription.length > 160 && (
                  <span className="text-red-500">Too long! Meta descriptions should be under 160 characters.</span>
                )}
                {metaDescription.length <= 160 && metaDescription.length >= 120 && (
                  <span className="text-green-600">Perfect length for SEO!</span>
                )}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                <p className="text-sm font-semibold text-blue-800 mb-1">Search Preview:</p>
                <p className="text-blue-600 text-lg font-medium hover:underline cursor-pointer">Your Page Title Here</p>
                <p className="text-green-700 text-sm">https://yourdomain.com/page-url</p>
                <p className="text-gray-700 text-sm mt-1">{metaDescription}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="about" className="container mx-auto px-4 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Why Meta Descriptions Matter for SEO</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '📈', title: 'Higher Click-Through Rates', description: 'Well-written meta descriptions can increase CTR by 5-15%, driving more organic traffic.' },
            { icon: '🎯', title: 'Keyword Optimization', description: 'Include relevant keywords naturally to help search engines understand your content.' },
            { icon: '💡', title: 'Better User Experience', description: 'Clear, compelling descriptions help users decide if your page matches their search intent.' }
          ].map((f, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h4 className="text-xl font-bold mb-3">{f.title}</h4>
              <p className="text-gray-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t bg-gray-50">
        <div className="container mx-auto px-4 py-8 text-center text-gray-500">
          <p>&copy; 2026 AI SEO Meta Description Generator. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
