import React, { useState, useEffect, useRef } from 'react';
import { Plus, Eye, Edit, CheckCircle, Clock, DollarSign, Trash2, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import TabSelector from '../components/TabSelector';
import { getMyRaffles, deleteRaffle, RaffleResponse, getSoldTickets } from '../services/raffleService';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useRaffles, Raffle as RaffleCache } from '../context/RaffleContext';

interface Campaign {
  id: string;
  slug: string;
  title: string;
  description: string;
  ticketPrice: number;
  totalTickets: number;
  soldTickets: number;
  endDate: string;
  status: 'active' | 'draft' | 'finished';
  createdAt: string;
}

const CampaignsPage: React.FC = () => {
  const { error: showError, success: showSuccess } = useToast();
  const { getToken } = useAuth();
  const { replaceRaffles } = useRaffles();
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'draft'>('all');
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<Campaign | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchRaffles = async () => {
      try {
        setLoading(true);
        const token = await getToken();
        if (!token) {
          showError('Você precisa estar autenticado para ver suas campanhas.');
          return;
        }

        const raffles = await getMyRaffles(token);

        // Fetch sold counts in parallel and build a map
        const soldSummaries = await Promise.all(
          raffles.map(async (r) => {
            try {
              const sold = await getSoldTickets(r.id, token);
              return { id: r.id, soldCount: sold?.soldCount ?? (sold?.numbers?.length || 0) };
            } catch {
              return { id: r.id, soldCount: 0 };
            }
          })
        );
        const soldMap = new Map(soldSummaries.map(s => [s.id, s.soldCount]));

        // Transform RaffleResponse to Campaign format
        const transformedCampaigns: Campaign[] = raffles.map((raffle) => ({
          id: raffle.id,
          slug: raffle.slug || raffle.id,
          title: raffle.title,
          description: raffle.description,
          ticketPrice: raffle.ticketPrice,
          totalTickets: raffle.totalTickets,
          soldTickets: soldMap.get(raffle.id) || 0,
          endDate: raffle.drawDate,
          status: 'draft', // TODO: Add status to API response or determine from raffle data
          createdAt: raffle.createdAt
        }));

        setCampaigns(transformedCampaigns);

        const rafflesForCache: RaffleCache[] = raffles.map((r) => ({
          id: r.id,
          slug: r.slug || r.id,
          title: r.title,
          quotas: String(r.totalTickets),
          quotaValue: new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(r.ticketPrice),
          drawMethod: r.drawMethod || '',
          description: r.description,
          drawDate: r.drawDate,
          drawTime: r.drawTime,
          phoneNumber: (r as any).contactPhoneNumber || '',
          paymentMethods: r.paymentMethods || [],
          isPublic: r.isPublic,
          createdAt: r.createdAt,
          soldTickets: soldMap.get(r.id) || 0,
        }));
        replaceRaffles(rafflesForCache);
      } catch (err) {
        console.error('Error fetching raffles:', err);
        showError('Erro ao carregar campanhas. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    fetchRaffles();
  }, []);

  const getStatusBadge = (status: Campaign['status']) => {
    const badges = {
      'active': { text: 'Ativa', class: 'bg-green-100 text-green-700', icon: <CheckCircle size={14} /> },
      'draft': { text: 'Rascunho', class: 'bg-gray-100 text-gray-700', icon: <Edit size={14} /> },
      'finished': { text: 'Finalizada', class: 'bg-blue-100 text-blue-700', icon: <CheckCircle size={14} /> }
    };
    return badges[status];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const getProgress = (sold: number, total: number) => {
    if (total === 0) return 0;
    return (sold / total) * 100;
  };

  const filteredCampaigns = filterStatus === 'all'
    ? campaigns
    : campaigns.filter(c => c.status === filterStatus);

  const stats = {
    total: campaigns.length,
    active: campaigns.filter(c => c.status === 'active').length,
    draft: campaigns.filter(c => c.status === 'draft').length
  };

  const handleDelete = (campaign: Campaign) => {
    if (campaign.status !== 'draft') {
      showError('Só é possível apagar rifas que ainda não foram pagas/iniciadas.');
      return;
    }
    setDeleteTarget(campaign);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    if (deleteTarget.status !== 'draft') {
      showError('Só é possível apagar rifas que ainda não foram pagas/iniciadas.');
      return;
    }
    try {
      const token = await getToken();
      if (!token) {
        showError('Você precisa estar autenticado para apagar.');
        return;
      }
      await deleteRaffle(deleteTarget.id, token);
      setCampaigns(prev => prev.filter(c => c.id !== deleteTarget.id));
      showSuccess('Rifa apagada com sucesso.');
      setDeleteTarget(null);
    } catch (err) {
      console.error('Erro ao apagar', err);
      showError('Não foi possível apagar esta rifa.');
    }
  };

  const closeDeleteModal = () => setDeleteTarget(null);

  const handlePublishCampaign = (id: string) => {
    // Simulate publishing campaign (payment and activation)
    setCampaigns(prev => prev.map(c =>
      c.id === id ? { ...c, status: 'active' as const } : c
    ));
  };

  const getRaffleLink = (campaign: Campaign) => `${window.location.origin}/rifa/${campaign.slug || campaign.id}`;

  const handleShare = async (campaign: Campaign) => {
    try {
      await navigator.clipboard.writeText(getRaffleLink(campaign));
      showSuccess('Link copiado para a área de transferência');
    } catch (err) {
      console.error('Erro ao copiar link', err);
      showError('Não foi possível copiar o link');
    }
  };

  const handleView = (campaign: Campaign) => {
    // Passa dados mínimos para a página pública exibir sem depender do contexto
    const raffleState = {
      id: campaign.id,
      slug: campaign.slug,
      title: campaign.title,
      quotas: String(campaign.totalTickets),
      quotaValue: campaign.ticketPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }),
      drawMethod: '',
      description: campaign.description,
      drawDate: campaign.endDate,
      drawTime: '',
      phoneNumber: '',
      paymentMethods: [],
      isPublic: true,
      createdAt: campaign.createdAt,
    };

    navigate(`/rifa/${campaign.slug || campaign.id}`, { state: raffleState });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando campanhas...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-2">
              Minhas Campanhas
            </h1>
            <p className="text-gray-600 text-lg">
              Gerencie todas as suas campanhas
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg border border-blue-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total de Campanhas</p>
                  <p className="text-2xl font-bold text-blue-900">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CheckCircle className="text-blue-600" size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-green-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Ativas</p>
                  <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="text-green-600" size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Rascunhos</p>
                  <p className="text-2xl font-bold text-gray-600">{stats.draft}</p>
                </div>
                <div className="p-3 bg-gray-100 rounded-lg">
                  <Edit className="text-gray-600" size={24} />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6 items-center">
            <Button
              className='w-full lg:w-fit'
              onClick={() => navigate('/app/campanhas/criar')}
              leftIcon={<Plus size={20} />
              }
            >
              Criar Nova Campanha
            </Button>

            {/* Tab Selector */}
            <TabSelector
              className='w-full lg:w-fit justify-center'
              tabs={[
                { id: 'all', label: 'Todas', count: stats.total },
                { id: 'active', label: 'Ativas', count: stats.active },
                { id: 'draft', label: 'Rascunhos', count: stats.draft },
              ]}
              activeTab={filterStatus}
              onChange={(tabId) => setFilterStatus(tabId as 'all' | 'active' | 'draft')}
            />
          </div>

          {/* Campaigns List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredCampaigns.length === 0 ? (
              <div className="bg-white rounded-xl border border-blue-100 p-12 text-center">
                <CheckCircle className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 mb-4">
                  Nenhuma campanha encontrada nesta categoria.
                </p>
                <Button
                  onClick={() => navigate('/app/campanhas/criar')}
                  leftIcon={<Plus size={20} />}
                >
                  Criar primeira campanha
                </Button>
              </div>
            ) : (
              filteredCampaigns.map((campaign) => {
                const statusBadge = getStatusBadge(campaign.status);
                const progress = getProgress(campaign.soldTickets, campaign.totalTickets);

                return (
                  <div
                    key={campaign.id}
                    className="bg-white rounded-xl hover:shadow-lg border border-blue-100 p-6 transition-all duration-200"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Campaign Info */}
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {campaign.title}
                            </h3>
                            <p className="text-gray-600">
                              {campaign.description}
                            </p>
                          </div>
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusBadge.class}`}>
                            {statusBadge.icon}
                            {statusBadge.text}
                          </span>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-gray-500">Valor do Bilhete</p>
                            <p className="text-lg font-semibold text-blue-600">
                              {formatCurrency(campaign.ticketPrice)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Bilhetes Vendidos</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {campaign.soldTickets}/{campaign.totalTickets}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Arrecadado</p>
                            <p className="text-lg font-semibold text-green-600">
                              {formatCurrency(campaign.soldTickets * campaign.ticketPrice)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500">Encerramento</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {formatDate(campaign.endDate)}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar - Only for active campaigns */}

                        <div className='mt-auto'>
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">{campaign.status === 'active' ? 'Progresso' : 'Não iniciado'}</span>
                            <span className="font-semibold text-blue-600">{progress.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                              className="bg-blue-500 h-2.5 rounded-full transition-all duration-300"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row lg:flex-col gap-1.5 w-full lg:w-auto">
                        <Button
                          onClick={() => handleView(campaign)}
                          size="sm"
                          leftIcon={<Eye size={18} />}
                          variant="outline"
                          className="w-full sm:flex-1 lg:w-full"
                        >
                          Visualizar rifa
                        </Button>

                        <Button
                          onClick={() => handleShare(campaign)}
                          size="sm"
                          leftIcon={<Share2 size={18} />}
                          variant="secondary"
                          className="w-full sm:flex-1 lg:w-full"
                        >
                          Compartilhar link
                        </Button>

                        {campaign.status === 'draft' && (
                          <>
                            <Button
                              onClick={() => handlePublishCampaign(campaign.id)}
                              variant="primary"
                              size="sm"
                              leftIcon={<DollarSign size={18} />}
                              className="bg-green-500 hover:bg-green-600 focus:ring-green-500 w-full sm:flex-1 lg:w-full"
                            >
                              Publicar e Pagar
                            </Button>
                            <Button
                              onClick={() => handleDelete(campaign)}
                              variant="danger"
                              size="sm"
                              leftIcon={<Trash2 size={18} />}
                              className="w-full sm:flex-1 lg:w-full"
                            >
                              Apagar
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Modal de confirmação de exclusão */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Apagar rifa?</h3>
            <p className="text-sm text-gray-700 mb-4">
              Esta ação só é permitida para rifas que ainda não foram pagas ou iniciadas. Confirme para remover
              <span className="font-semibold"> "{deleteTarget?.title}"</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 sm:justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={closeDeleteModal}
                className="w-full sm:w-auto"
              >
                Cancelar
              </Button>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<Trash2 size={16} />}
                onClick={confirmDelete}
                className="w-full sm:w-auto"
              >
                Confirmar exclusão
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CampaignsPage;
