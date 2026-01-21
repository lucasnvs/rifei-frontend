import React, { useState, useEffect } from 'react';
import { Lightbulb, ThumbsUp, User, Calendar, Sparkles, Plus, X, Trash2, FileText } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import Button from '../components/Button';
import TabSelector from '../components/TabSelector';

interface Suggestion {
  id: number;
  text: string;
  likes: number;
  author: string;
  date: string;
  status: 'pending' | 'in-progress' | 'completed';
  isMyOwn?: boolean;
}

const CURRENT_USER = 'Você';

const SuggestionPage: React.FC = () => {
  const { success } = useToast();
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [newSuggestion, setNewSuggestion] = useState<string>('');
  const [likedSuggestions, setLikedSuggestions] = useState<Set<number>>(new Set());
  const [animatingLike, setAnimatingLike] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'my'>('all');

  // Mock data for suggestions
  useEffect(() => {
    const mockData: Suggestion[] = [
      {
        id: 1,
        text: 'Adicionar modo escuro para melhorar a experiência noturna',
        likes: 7,
        author: 'Plataforma Rifei',
        date: '2026-01-02',
        status: 'in-progress'
      },
      {
        id: 2,
        text: 'Melhorar a performance do carregamento das campanhas',
        likes: 1,
        author: 'Maria Silva',
        date: '2026-01-03',
        status: 'pending'
      },
      {
        id: 3,
        text: 'Adicionar mais temas personalizáveis para as rifas',
        likes: 7,
        author: 'João Santos',
        date: '2026-01-01',
        status: 'completed'
      },
      {
        id: 4,
        text: 'Implementar sistema de notificações em tempo real',
        likes: 4,
        author: 'Ana Costa',
        date: '2025-12-30',
        status: 'pending'
      },
      {
        id: 5,
        text: 'Adicionar exportação de relatórios em PDF',
        likes: 2,
        author: 'Meas Cars',
        date: '2026-01-04',
        status: 'in-progress'
      },
      {
        id: 6,
        text: 'Adicionar venda de bilhetes em grupos, turmas, empresas, equipes',
        likes: 9,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'in-progress'
      },
      {
        id: 7,
        text: 'Adicionar pagina publica de rifas disponiveis para compra na plataforma',
        likes: 4,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'in-progress'
      },
      {
        id: 8,
        text: 'Implementar sistema de afiliados para promover rifas',
        likes: 0,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'in-progress'
      },
      {
        id: 8,
        text: 'Implementar Internacionalização (i18n) para suportar múltiplos idiomas.',
        likes: 10,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'in-progress'
      },
      {
        id: 9,
        text: 'Finalizar Compra de Ticket',
        likes: 15,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'pending'
      },
      {
        id: 10,
        text: 'Implementar Pagamento',
        likes: 12,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'pending'
      },
      {
        id: 11,
        text: 'Finalizar LandingPage',
        likes: 30,
        author: 'Plataforma Rifei',
        date: '2026-01-04',
        status: 'pending'
      },
    ];
    setSuggestions(mockData.sort((a, b) => b.likes - a.likes));
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSuggestion.trim()) return;

    // Add new suggestion to the mock data
    const newSuggestionData: Suggestion = {
      id: Date.now(),
      text: newSuggestion,
      likes: 0,
      author: CURRENT_USER,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      isMyOwn: true
    };
    setSuggestions((prev) => [newSuggestionData, ...prev]);
    setNewSuggestion('');
    setIsModalOpen(false);
    success('Sugestão enviada com sucesso! Obrigado pelo feedback 💡');
  };

  const handleDelete = (id: number) => {
    setSuggestions((prev) => prev.filter(s => s.id !== id));
    success('Sugestão deletada com sucesso!');
  };

  const handleLike = (id: number) => {
    const isCurrentlyLiked = likedSuggestions.has(id);

    // Add animation
    setAnimatingLike(id);
    setTimeout(() => setAnimatingLike(null), 600);

    // Toggle like status
    if (isCurrentlyLiked) {
      // Remove like
      setLikedSuggestions(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });

      // Decrement like count
      setSuggestions((prev) =>
        prev.map((suggestion) =>
          suggestion.id === id
            ? { ...suggestion, likes: Math.max(0, suggestion.likes - 1) }
            : suggestion
        ).sort((a, b) => b.likes - a.likes)
      );
    } else {
      // Add like
      setLikedSuggestions(prev => new Set(prev).add(id));

      // Increment like count
      setSuggestions((prev) =>
        prev.map((suggestion) =>
          suggestion.id === id
            ? { ...suggestion, likes: suggestion.likes + 1 }
            : suggestion
        ).sort((a, b) => b.likes - a.likes)
      );
    }
  };

  const getStatusBadge = (status: Suggestion['status']) => {
    const badges = {
      'pending': { text: 'Pendente', class: 'bg-gray-100 text-gray-700' },
      'in-progress': { text: 'Em Andamento', class: 'bg-blue-100 text-blue-700' },
      'completed': { text: 'Concluída', class: 'bg-green-100 text-green-700' }
    };
    return badges[status];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const filteredSuggestions = suggestions
    .filter(s => filterType === 'all' ? true : s.isMyOwn);

  const mySuggestionsCount = suggestions.filter(s => s.isMyOwn).length;
  // ...existing code...

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-500 rounded-lg">
              <Lightbulb className="text-white" size={28} />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">
              Build in Public
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Compartilhe suas ideias e vote nas sugestões da comunidade
          </p>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          {/* Action Button */}
          <Button
            onClick={() => setIsModalOpen(true)}
            variant="primary"
            size="md"
            leftIcon={<Plus size={20} />}
          >
            Enviar uma sugestão
          </Button>

          {/* Filter Tabs */}
          <TabSelector
            tabs={[
              { id: 'all', label: 'Todas', count: suggestions.length },
              { id: 'my', label: 'Minhas Sugestões', count: mySuggestionsCount },
            ]}
            activeTab={filterType}
            onChange={(tabId) => setFilterType(tabId as 'all' | 'my')}
          />
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-blue-900 flex items-center gap-2">
                  <Lightbulb size={24} className="text-blue-500" />
                  Nova Sugestão
                </h2>
                <Button
                  onClick={() => {
                    setIsModalOpen(false);
                    setNewSuggestion('');
                  }}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </Button>
              </div>

              {/* Modal Body */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descreva sua ideia
                  </label>
                  <textarea
                    value={newSuggestion}
                    onChange={(e) => setNewSuggestion(e.target.value)}
                    placeholder="Descreva sua sugestão de melhoria ou nova funcionalidade..."
                    className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows={6}
                    autoFocus
                  />
                </div>

                {/* Modal Footer */}
                <div className="flex gap-3 justify-end pt-4">
                  <Button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setNewSuggestion('');
                    }}
                    variant="outline"
                    size="lg"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={!newSuggestion.trim()}
                    variant="primary"
                    size="lg"
                  >
                    Enviar Sugestão
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Suggestions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSuggestions.length === 0 ? (
            <div className="col-span-full bg-white rounded-xl shadow-md border border-blue-100 p-12 text-center">
              <Lightbulb className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600">
                {filterType === 'my'
                  ? 'Você ainda não enviou nenhuma sugestão.'
                  : 'Nenhuma sugestão ainda. Seja o primeiro a contribuir!'}
              </p>
            </div>
          ) : (
            filteredSuggestions.map((suggestion) => {
              const statusBadge = getStatusBadge(suggestion.status);
              const isLiked = likedSuggestions.has(suggestion.id);
              const isAnimating = animatingLike === suggestion.id;

              return (
                <div
                  key={suggestion.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg border border-blue-100 p-5 transition-all duration-200 flex flex-col"
                >
                  {/* Status Badge */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusBadge.class}`}>
                      {statusBadge.text}
                    </span>
                    {suggestion.isMyOwn && (
                      <Button
                        onClick={() => handleDelete(suggestion.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                        title="Deletar sugestão"
                      >
                        <Trash2 size={16} />
                      </Button>
                    )}
                  </div>

                  {/* Suggestion text */}
                  <p className="text-gray-800 mb-4 leading-relaxed flex-grow">
                    {suggestion.text}
                  </p>

                  {/* Footer */}
                  <div className="space-y-3 pt-3 border-t border-gray-100">
                    {/* Author and Date */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <User size={14} />
                        <span className="font-medium text-gray-700">{suggestion.author}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        <span>{formatDate(suggestion.date)}</span>
                      </div>
                    </div>

                    {/* Like Button */}
                    <Button
                      onClick={() => handleLike(suggestion.id)}
                      variant={isLiked ? 'primary' : 'ghost'}
                      size="lg"
                      className={`w-full relative overflow-hidden ${isLiked
                        ? ''
                        : 'bg-blue-50 hover:bg-blue-100 text-blue-600 hover:scale-105'
                        }`}
                    >
                      {isAnimating && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles className="text-yellow-400 animate-ping" size={24} />
                        </div>
                      )}
                      <ThumbsUp
                        size={18}
                        className={`transition-all duration-300 ${isAnimating ? 'scale-150 rotate-12' : ''
                          } ${isLiked ? 'fill-current' : ''}`}
                      />
                      <span className={isAnimating ? 'scale-110' : ''}>
                        {suggestion.likes} {suggestion.likes === 1 ? 'Like' : 'Likes'}
                      </span>
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default SuggestionPage;