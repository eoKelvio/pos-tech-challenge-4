# Blog Educacional - Aplicativo Mobile

![Expo](https://img.shields.io/badge/Expo-54.0.23-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.81.5-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

Aplicativo mobile desenvolvido com React Native e Expo para gerenciamento de posts educacionais. O aplicativo permite criar, editar, visualizar e buscar posts de um blog educacional.

## 📋 Índice

- [Características](#-características)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Como Executar](#-como-executar)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Desenvolvimento](#-desenvolvimento)

## ✨ Características

- 📱 Interface mobile nativa usando React Native
- 🎨 Estilização moderna com NativeWind (Tailwind CSS)
- 🔐 Autenticação segura com armazenamento de tokens
- 📝 CRUD completo de posts
- 🔍 Sistema de busca de posts
- 📸 Suporte para upload de imagens
- 🌓 Suporte a modo claro e escuro
- 📊 Gerenciamento de estado com React Query
- 🧭 Navegação fluída com React Navigation

## 🛠 Tecnologias Utilizadas

### Core
- **React Native** (0.81.5) - Framework para desenvolvimento mobile
- **Expo** (54.0.23) - Plataforma para desenvolvimento React Native
- **TypeScript** (5.9.2) - Superset JavaScript com tipagem estática
- **React** (19.1.0) - Biblioteca JavaScript para construção de interfaces

### Navegação e Estado
- **React Navigation** (7.1.18) - Navegação entre telas
- **@react-navigation/native-stack** (7.5.1) - Stack navigator nativo
- **TanStack React Query** (5.90.5) - Gerenciamento de estado assíncrono e cache
- **Axios** (1.12.2) - Cliente HTTP para requisições API

### UI e Estilização
- **NativeWind** (4.2.1) - Tailwind CSS para React Native
- **TailwindCSS** (3.4.17) - Framework CSS utility-first
- **Lucide React Native** (0.546.0) - Biblioteca de ícones
- **React Native Linear Gradient** (2.8.3) - Gradientes nativos
- **Expo Linear Gradient** (15.0.7) - Gradientes via Expo

### Recursos Nativos
- **Expo Image Picker** (17.0.10) - Seleção de imagens da galeria/câmera
- **Expo Secure Store** (15.0.7) - Armazenamento seguro de dados sensíveis
- **Expo Notifications** (0.32.16) - Sistema de notificações push
- **@react-native-async-storage/async-storage** (2.2.0) - Armazenamento persistente
- **@react-native-community/datetimepicker** (8.6.0) - Seletor de data/hora

### Animações e Gestos
- **React Native Reanimated** (4.1.1) - Animações de alta performance
- **React Native Gesture Handler** (2.28.0) - Gestos nativos
- **React Native Worklets Core** (1.6.2) - Processamento em threads separadas

### Utilitários
- **Expo Localization** (17.0.7) - Internacionalização e localização
- **Expo Blur** (15.0.7) - Efeitos de blur nativos
- **D3 Shape** (3.2.0) - Geração de formas e gráficos

## 📌 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn** (gerenciador de pacotes)
- **Expo CLI** (será instalado globalmente)
- **Android Studio** (para emulador Android) ou **Xcode** (para emulador iOS - apenas macOS)
- **ADB** (Android Debug Bridge) - para conectar com dispositivos Android

### Para Android (Windows)
```bash
# Instalar Android Studio
# Configurar variáveis de ambiente ANDROID_HOME
# Adicionar platform-tools ao PATH
# Exemplo: C:\Users\SeuUsuario\AppData\Local\Android\Sdk\platform-tools
```

### Para iOS (macOS apenas)
```bash
# Instalar Xcode da App Store
# Instalar Xcode Command Line Tools
xcode-select --install

# Instalar CocoaPods
sudo gem install cocoapods
```

## 🔧 Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd pos-tech-challenge-4
```

2. **Instale as dependências**
```bash
npm install
```

3. **Para iOS (macOS apenas), instale os pods**
```bash
cd ios
pod install
cd ..
```

## ⚙ Configuração

### 1. Configuração da API

O aplicativo está configurado para conectar-se a uma API backend. Por padrão, em modo de desenvolvimento, ele conecta ao `http://localhost:3000`.

Edite o arquivo [src/api/api.ts](src/api/api.ts) para configurar a URL da API:

```typescript
const API_URL = __DEV__
  ? 'http://localhost:3000'  // URL para desenvolvimento
  : 'https://sua-api-producao.com';  // URL para produção
```

### 2. Configuração do Emulador Android (Acesso ao localhost)

Para que o emulador Android acesse o backend rodando em `localhost:3000` na sua máquina:

#### Windows
```powershell
# Execute este comando sempre que iniciar o emulador
%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe reverse tcp:3000 tcp:3000
```

#### Linux/macOS
```bash
# Execute este comando sempre que iniciar o emulador
adb reverse tcp:3000 tcp:3000
```

Este comando redireciona a porta 3000 do emulador para a porta 3000 do host.

### 3. Configuração de Permissões

As permissões necessárias já estão configuradas no [app.json](app.json):

**Android:**
- CAMERA - Para tirar fotos
- READ_EXTERNAL_STORAGE - Para ler imagens da galeria
- WRITE_EXTERNAL_STORAGE - Para salvar imagens
- READ_MEDIA_IMAGES - Para acessar imagens
- POST_NOTIFICATIONS - Para enviar notificações

**iOS:**
- Câmera e galeria de fotos configuradas via Info.plist

## 🚀 Como Executar

### Desenvolvimento com Expo Go (Mais Rápido)

1. **Inicie o servidor Expo**
```bash
npm start
```

2. **Execute no dispositivo desejado**
   - Escaneie o QR Code com o app Expo Go (Android/iOS)
   - Ou escolha uma opção no terminal:
     - Pressione `a` para abrir no emulador Android
     - Pressione `i` para abrir no simulador iOS (macOS apenas)
     - Pressione `w` para abrir no navegador web

### Build de Desenvolvimento (Nativo)

Para recursos nativos que não funcionam no Expo Go:

#### Android
```bash
npm run android
```

Este comando irá:
1. Compilar o aplicativo Android nativo
2. Instalar no emulador/dispositivo conectado
3. Iniciar o servidor Metro bundler

#### iOS (macOS apenas)
```bash
npm run ios
```

Este comando irá:
1. Compilar o aplicativo iOS nativo
2. Instalar no simulador
3. Iniciar o servidor Metro bundler

### Web
```bash
npm run web
```

## 📁 Estrutura do Projeto

```
pos-tech-challenge-4/
├── assets/                          # Arquivos estáticos (imagens, ícones)
│   ├── icon.png
│   ├── splash-icon.png
│   └── adaptive-icon.png
├── ios/                             # Configurações nativas iOS
│   ├── Podfile
│   └── Podfile.properties.json
├── src/                             # Código fonte do aplicativo
│   ├── api/                         # Configuração de API
│   │   └── api.ts                   # Cliente Axios configurado
│   ├── assets/                      # Assets específicos do src
│   ├── components/                  # Componentes reutilizáveis
│   │   ├── PostCard.tsx             # Card de exibição de post
│   │   └── PostFormModal.tsx        # Modal para criar/editar posts
│   ├── contexts/                    # Contextos React
│   │   └── AuthContext.tsx          # Contexto de autenticação
│   ├── hooks/                       # Custom React Hooks
│   │   └── usePosts.ts              # Hook para gerenciar posts
│   ├── pages/                       # Telas do aplicativo
│   │   ├── Login/
│   │   │   └── LoginPage.tsx        # Tela de login
│   │   └── Posts/
│   │       └── PostsPage.tsx        # Tela principal de posts
│   ├── theme/                       # Configurações de tema
│   │   └── colors.ts                # Paleta de cores
│   ├── types/                       # Definições TypeScript
│   │   ├── images.d.ts              # Tipos para imagens
│   │   ├── Post.ts                  # Interface de Post
│   │   └── User.ts                  # Interface de User
│   └── utils/                       # Funções utilitárias
│       └── dateFormatter.ts         # Formatação de datas
├── App.tsx                          # Componente principal do app
├── app.json                         # Configurações do Expo
├── babel.config.js                  # Configuração do Babel
├── global.css                       # Estilos globais (NativeWind)
├── index.ts                         # Entry point do aplicativo
├── metro.config.js                  # Configuração do Metro bundler
├── nativewind-env.d.ts              # Tipos para NativeWind
├── package.json                     # Dependências e scripts
├── tailwind.config.js               # Configuração do Tailwind CSS
└── tsconfig.json                    # Configuração do TypeScript
```

## 🎯 Funcionalidades

### Autenticação
- ✅ Login de usuários
- ✅ Modo convidado (guest)
- ✅ Armazenamento seguro de tokens JWT
- ✅ Logout com limpeza de dados

### Gerenciamento de Posts
- ✅ Visualizar lista de posts
- ✅ Criar novos posts (usuários autenticados)
- ✅ Editar posts existentes
- ✅ Excluir posts
- ✅ Buscar posts por título/conteúdo
- ✅ Upload de imagens para posts
- ✅ Filtrar posts por data
- ✅ Visualizar posts públicos (modo convidado)

### Interface
- ✅ Design responsivo e moderno
- ✅ Animações suaves
- ✅ Loading states
- ✅ Feedback visual de ações
- ✅ Modais para criação/edição
- ✅ Sistema de busca em tempo real

## 📜 Scripts Disponíveis

```bash
# Iniciar o servidor de desenvolvimento Expo
npm start

# Executar no emulador/dispositivo Android
npm run android

# Executar no simulador iOS (macOS apenas)
npm run ios

# Executar no navegador web
npm run web
```

## 💻 Desenvolvimento

### Estrutura de Componentes

O projeto utiliza componentes funcionais com React Hooks:

```typescript
// Exemplo de uso do hook customizado
import { usePosts } from '../../hooks/usePosts';

const { data: posts, isLoading } = useAllPosts();
```

### Gerenciamento de Estado

**React Query** é usado para gerenciar estado assíncrono:
- Cache automático de dados
- Refetch inteligente
- Otimistic updates
- Retry automático

**AuthContext** gerencia o estado de autenticação:
```typescript
const { authState, login, logout } = useAuth();
```

### Estilização

O projeto usa **NativeWind**, que permite usar classes Tailwind no React Native:

```tsx
<View className="flex-1 bg-gray-900 p-4">
  <Text className="text-xl font-bold text-white">
    Título
  </Text>
</View>
```

### API Client

Todas as requisições HTTP são feitas através do cliente Axios configurado em [src/api/api.ts](src/api/api.ts):

- Interceptor automático para adicionar token JWT
- Base URL configurável por ambiente
- Headers padrão configurados

### Tipos TypeScript

O projeto é totalmente tipado com TypeScript:

```typescript
// src/types/Post.ts
export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
  imageUrl?: string;
}
```

## 🔐 Segurança

- Tokens JWT armazenados em **Expo Secure Store** (keychain/keystore nativo)
- Headers de autorização automaticamente adicionados
- Validação de dados no frontend
- Limpeza de dados sensíveis ao fazer logout

## 📱 Compatibilidade

- **Android:** 5.0 (Lollipop) ou superior
- **iOS:** 13.0 ou superior
- **Web:** Navegadores modernos com suporte a ES6

## 🐛 Debug

### Logs
```bash
# Ver logs do dispositivo/emulador
npx react-native log-android  # Android
npx react-native log-ios      # iOS
```

### React Native Debugger
```bash
# Abrir o menu de debug no dispositivo
# Android: Cmd/Ctrl + M
# iOS: Cmd + D
```

### Limpar Cache
```bash
# Limpar cache do Metro bundler
npm start -- --reset-cache

# Limpar cache do npm
npm cache clean --force
```

## 📝 Notas Importantes

1. **Conexão com Backend**: Certifique-se de que o backend está rodando antes de iniciar o app
2. **ADB Reverse**: Execute o comando `adb reverse` sempre que reiniciar o emulador Android
3. **Pods iOS**: Após adicionar dependências que usam código nativo, rode `pod install` na pasta `ios/`
4. **Hot Reload**: O hot reload está habilitado por padrão no Expo