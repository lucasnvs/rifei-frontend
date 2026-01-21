# Configuração do Firebase

Este projeto usa Firebase Authentication para autenticação de usuários.

## Passos para Configurar

### 1. Criar um Projeto no Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Clique em "Adicionar projeto"
3. Siga os passos para criar seu projeto

### 2. Habilitar Authentication

1. No console do Firebase, vá para "Authentication"
2. Clique em "Começar"
3. Na aba "Sign-in method", habilite:
   - **Email/Password** (para login tradicional)
   - **Google** (para login com Google)

### 3. Obter as Credenciais do Projeto

1. No console do Firebase, vá para **Configurações do Projeto** (ícone de engrenagem)
2. Role até "Seus apps" e clique no ícone web `</>`
3. Registre seu app e copie as credenciais do `firebaseConfig`

### 4. Configurar as Variáveis de Ambiente

1. Crie um arquivo `.env` na raiz do projeto (copie de `.env.example` se existir)
2. Adicione as seguintes variáveis com os valores do seu projeto Firebase:

```env
VITE_FIREBASE_API_KEY=sua_api_key_aqui
VITE_FIREBASE_AUTH_DOMAIN=seu_auth_domain_aqui
VITE_FIREBASE_PROJECT_ID=seu_project_id_aqui
VITE_FIREBASE_STORAGE_BUCKET=seu_storage_bucket_aqui
VITE_FIREBASE_MESSAGING_SENDER_ID=seu_messaging_sender_id_aqui
VITE_FIREBASE_APP_ID=seu_app_id_aqui
```

### 5. Configurar Domínios Autorizados

1. No Firebase Console, vá para **Authentication > Settings > Authorized domains**
2. Adicione os domínios onde sua aplicação será executada:
   - `localhost` (para desenvolvimento)
   - Seu domínio de produção

## Funcionalidades Implementadas

- ✅ Login com Email/Senha
- ✅ Registro de novos usuários
- ✅ Login com Google
- ✅ Logout
- ✅ Reset de senha
- ✅ Proteção de rotas (ProtectedRoute)
- ✅ Autenticação automática de requisições API

## Uso no Código

### AuthContext

O contexto de autenticação fornece:

```typescript
const {
  currentUser,      // Usuário atual (null se não autenticado)
  loading,          // Estado de carregamento
  register,         // Função para registrar novo usuário
  login,            // Função para login com email/senha
  loginWithGoogle,  // Função para login com Google
  logout,           // Função para logout
  resetPassword,    // Função para reset de senha
  getToken,         // Função para obter o token JWT
} = useAuth();
```

### Exemplo de Uso

```tsx
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const { currentUser, getToken } = useAuth();

  const handleApiCall = async () => {
    const token = await getToken();
    // Usar token nas requisições API
  };

  return (
    <div>
      {currentUser ? (
        <p>Olá, {currentUser.email}</p>
      ) : (
        <p>Faça login</p>
      )}
    </div>
  );
}
```

## Segurança

⚠️ **IMPORTANTE**:
- Nunca commite o arquivo `.env` com suas credenciais reais
- As credenciais do Firebase podem ser expostas no frontend (é seguro)
- Configure as regras de segurança do Firebase adequadamente
- Use autenticação no backend para validar os tokens

## Troubleshooting

### Erro: "Firebase: Error (auth/operation-not-allowed)"
- Verifique se o método de autenticação está habilitado no Firebase Console

### Erro: "Firebase: Error (auth/unauthorized-domain)"
- Adicione o domínio aos domínios autorizados no Firebase Console

### Erro: "Firebase: Error (auth/invalid-api-key)"
- Verifique se as variáveis de ambiente estão configuradas corretamente
- Reinicie o servidor de desenvolvimento após alterar o `.env`
