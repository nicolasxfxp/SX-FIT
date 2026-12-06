# Configuração do Supabase — SX FIT

A autenticação do SX FIT usa Supabase Auth. A URL e a chave publicável ficam em variáveis de ambiente Expo com prefixo `EXPO_PUBLIC_`.

## 1. Criar o arquivo local

Na raiz do projeto (mesma pasta do `package.json`), copie `.env.example` para um arquivo chamado `.env`.

O conteúdo esperado é:

```env
EXPO_PUBLIC_SUPABASE_URL=https://gvbizgfirrabnhjkhzde.supabase.co
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_CDNVA0GH4aUBPiHElpv0cQ_ypB-h2aZ
```

O arquivo `.env` está no `.gitignore` e não deve ser enviado ao GitHub. A chave publishable é própria para uso no aplicativo; nunca coloque uma chave `sb_secret` ou service-role no app.

## 2. Instalar dependências

Na raiz do projeto, execute:

```bash
npx expo install @supabase/supabase-js react-native-url-polyfill
```

## 3. Reiniciar o Expo

Depois de criar o `.env` e instalar as dependências:

```bash
npx expo start -c
```

O Expo precisa ser reiniciado para carregar variáveis de ambiente.

## 4. Testar

1. Abra o SX FIT e crie uma conta com um e-mail válido.
2. Se a confirmação de e-mail estiver habilitada no Supabase, abra a mensagem recebida e confirme a conta.
3. Volte ao app e entre com o mesmo e-mail e senha.
4. Feche e abra o app novamente para verificar se a sessão continua ativa.

## Arquivos de integração

- `src/lib/supabase.js`: cliente Supabase configurado para React Native com persistência de sessão no AsyncStorage.
- `src/screens/CadastroScreen.js`: cadastro com nome salvo em `user_metadata.full_name`.
- `src/screens/LoginScreen.js`: login por e-mail e senha.
- `src/screens/EsqueceuSenhaScreen.js`: solicitação de redefinição de senha.
- `src/screens/SplashScreen.js`: restauração da sessão ao iniciar o app.

**Importante:** o plano de treino, histórico e corridas ainda ficam no AsyncStorage do aparelho. Esta etapa configura a autenticação; a sincronização desses dados com tabelas protegidas do Supabase é uma etapa separada.
