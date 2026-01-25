const API_URL = import.meta.env.VITE_API_URL || '/api/v1';

// Callback para marcar servidor como offline
let onServerError: (() => void) | null = null;

export const setServerErrorCallback = (callback: () => void) => {
  onServerError = callback;
};

const handleFetchError = (error: any) => {
  if (onServerError) {
    onServerError();
  }
  throw error;
};

const handleResponseError = async (response: Response) => {
  if (!response.ok) {
    // 5xx errors indicam problema no servidor
    if (response.status >= 500) {
      if (onServerError) {
        onServerError();
      }
    }
    const errorData = await response.json().catch(() => ({ message: 'Erro na requisição' }));
    throw new Error(errorData.message || `Erro ${response.status}: ${response.statusText}`);
  }
};

export interface CreateRafflePayload {
  title: string;
  totalTickets: number;
  ticketPrice: number;
  description: string;
  hasDrawDate: boolean;
  drawDate: string;
  drawTime: string;
  coverImage: string;
  contactPhoneNumber: string;
  isPublic: boolean;
  showWinnerPublicly: boolean;
  paymentMethods: string[];
  drawMethod: string;
}

export interface RaffleResponse {
  id: string;
  slug: string;
  title: string;
  totalTickets: number;
  ticketPrice: number;
  description: string;
  hasDrawDate: boolean;
  drawDate: string;
  drawTime: string;
  coverImage: string;
  contactPhoneNumber: string;
  isPublic: boolean;
  showWinnerPublicly: boolean;
  paymentMethods: string[];
  drawMethod: string;
  createdAt: string;
}

export interface SoldTicketsResponse {
  raffleId: string | number;
  soldCount: number;
  numbers: number[]; // zero-based from API
}

export const deleteRaffle = async (raffleId: string, token: string): Promise<void> => {
  try {
    const response = await fetch(`${API_URL}/raffles/${raffleId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    await handleResponseError(response);
  } catch (error) {
    handleFetchError(error);
  }
};

export const createRaffle = async (payload: CreateRafflePayload, token: string): Promise<RaffleResponse> => {
  try {
    const response = await fetch(`${API_URL}/raffles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    await handleResponseError(response);
    return response.json();
  } catch (error) {
    return handleFetchError(error);
  }
};

export const getMyRaffles = async (token: string): Promise<RaffleResponse[]> => {
  try {
    const response = await fetch(`${API_URL}/raffles/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    await handleResponseError(response);
    return response.json();
  } catch (error) {
    return handleFetchError(error);
  }
};

export const purchaseTickets = async (
  raffleId: string,
  numbers: number[],
  token: string
): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/raffles/${raffleId}/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ numbers }),
    });

    await handleResponseError(response);
    return response.json().catch(() => ({}));
  } catch (error) {
    return handleFetchError(error);
  }
};

export const getSoldTickets = async (
  raffleId: string,
  token?: string
): Promise<SoldTicketsResponse> => {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const response = await fetch(`${API_URL}/raffles/${raffleId}/tickets/sold`, {
      method: 'GET',
      headers,
    });

    await handleResponseError(response);
    return response.json();
  } catch (error) {
    return handleFetchError(error);
  }
};
