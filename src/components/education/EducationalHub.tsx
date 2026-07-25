import React, { useState } from 'react';
import { BookOpen, CheckCircle, Shield, ArrowRight, X, Search } from 'lucide-react';
import { EDUCATIONAL_MODULES, EducationalTopic } from '../../data/educationData';

export const EducationalHub: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<EducationalTopic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredTopics = EDUCATIONAL_MODULES.filter((topic) => {
    const matchesCategory = activeCategory === 'all' || topic.category === activeCategory;
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          topic.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="educational-hub-container" className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div id="educational-hub-header" className="space-y-2">
        <div id="edu-badge-row" className="flex items-center gap-2">
          <span id="edu-clinician-verified-pill" className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-md flex items-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Human Clinician Reviewed &amp; Approved
          </span>
          <span id="edu-ai-policy-pill" className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[11px] font-semibold rounded-md">
            AI Drafts &bull; Human Publishes
          </span>
        </div>
        <h1 id="educational-hub-title" className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          Clinician Educational Hub &amp; Science
        </h1>
        <p id="educational-hub-desc" className="text-slate-600 text-sm max-w-2xl">
          Evidence-based psychoeducation on neurobiology, dopamine receptor recovery, harm reduction, and coping strategies.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div id="edu-filter-search-bar" className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        {/* Category Tabs */}
        <div id="edu-category-tabs" className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {['all', 'neurobiology', 'harm_reduction', 'coping_skills', 'stigma_and_peer'].map((cat) => (
            <button
              id={`cat-tab-${cat}`}
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Topics' : cat.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div id="edu-search-input-wrapper" className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="edu-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>
      </div>

      {/* Topics Grid */}
      <div id="edu-topics-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTopics.map((topic) => (
          <div
            id={`topic-card-${topic.id}`}
            key={topic.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div id={`topic-card-body-${topic.id}`} className="space-y-3">
              <div id={`topic-meta-row-${topic.id}`} className="flex items-center justify-between">
                <span id={`topic-category-tag-${topic.id}`} className="px-2.5 py-0.5 bg-indigo-50 text-indigo-800 text-[10px] font-bold rounded uppercase">
                  {topic.category.replace('_', ' ')}
                </span>
                <span id={`topic-verified-tag-${topic.id}`} className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                  <Shield className="w-3 h-3 text-emerald-600" /> Clinician Approved
                </span>
              </div>

              <h2 id={`topic-title-${topic.id}`} className="text-lg font-extrabold text-slate-900">{topic.title}</h2>
              <p id={`topic-summary-${topic.id}`} className="text-xs text-slate-600 leading-relaxed">{topic.summary}</p>

              <div id={`topic-takeaways-preview-${topic.id}`} className="space-y-1.5 pt-2">
                <span id={`takeaways-heading-${topic.id}`} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Key Takeaways:</span>
                <ul id={`takeaways-list-${topic.id}`} className="space-y-1">
                  {topic.keyTakeaways.slice(0, 2).map((kt, i) => (
                    <li id={`takeaway-item-${topic.id}-${i}`} key={i} className="text-xs text-slate-700 flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">&bull;</span> {kt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              id={`read-topic-btn-${topic.id}`}
              onClick={() => setSelectedTopic(topic)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all"
            >
              Read Full Module <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Module Reader Modal */}
      {selectedTopic && (
        <div id="edu-module-modal-backdrop" className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div id="edu-module-modal-container" className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 space-y-6">
            <div id="edu-module-modal-header" className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <span id="edu-modal-category-tag" className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded uppercase">
                  {selectedTopic.category.replace('_', ' ')}
                </span>
                <h2 id="edu-modal-title" className="text-xl font-extrabold text-slate-900 mt-1">{selectedTopic.title}</h2>
              </div>
              <button
                id="close-edu-modal-btn"
                onClick={() => setSelectedTopic(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div id="edu-modal-body" className="space-y-4">
              <div id="edu-modal-takeaways-box" className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-2xl space-y-2">
                <h3 id="edu-modal-takeaways-title" className="text-xs font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Key Clinical Takeaways
                </h3>
                <ul id="edu-modal-takeaways-list" className="space-y-1">
                  {selectedTopic.keyTakeaways.map((kt, i) => (
                    <li id={`modal-takeaway-item-${i}`} key={i} className="text-xs text-emerald-900 font-medium flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">&bull;</span> {kt}
                    </li>
                  ))}
                </ul>
              </div>

              <div id="edu-modal-content-text" className="text-sm text-slate-800 leading-relaxed whitespace-pre-line p-4 bg-slate-50 rounded-2xl border border-slate-200">
                {selectedTopic.content}
              </div>
            </div>

            <div id="edu-modal-footer" className="pt-4 border-t border-slate-200 flex justify-end">
              <button
                id="edu-modal-dismiss-btn"
                onClick={() => setSelectedTopic(null)}
                className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors"
              >
                Done Reading
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
