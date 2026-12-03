# SX FIT

Aplicativo fitness em React Native + Expo.

## Preparar o ambiente

1. Instale as dependências: `npm install`
2. Confira as versões compatíveis com o Expo SDK: `npx expo install --fix`
3. Copie `.env.example` para `.env` e preencha as variáveis.
4. Reinicie o Expo depois de alterar variáveis: `npx expo start -c`.

## Autenticação real (Supabase)

Crie um projeto no Supabase e copie a Project URL e a chave pública (anon/publishable) para o arquivo `.env`:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

**Nunca coloque `service_role`, secret keys, senha do banco ou chave privada dentro do app, do GitHub ou de variáveis `EXPO_PUBLIC_*`.** O app guarda os tokens de sessão no armazenamento seguro do Android.

No painel do Supabase:
- Ative o provedor Email.
- Configure a confirmação de e-mail conforme a necessidade da apresentação.
- Em Authentication → URL Configuration, adicione `sxfit://reset-password` à lista de Redirect URLs.

## SX IA (OpenAI)

A conversa chama a Edge Function `sx-ia-chat`, que exige JWT de usuário autenticado. A chave OpenAI fica somente nos secrets do Supabase, nunca no aplicativo. Faça o deploy da função pelo Supabase CLI (`supabase functions deploy sx-ia-chat`) e cadastre `OPENAI_API_KEY` em Supabase Dashboard → Edge Functions → Secrets. O uso da API pode gerar cobrança na conta OpenAI.

## Mapa e localização

O app pede permissão de localização em primeiro plano para registrar corridas. Para o mapa Android no APK, crie uma chave do Google Maps, habilite Maps SDK for Android e restrinja a chave ao pacote `com.sxfit.app` e ao certificado de assinatura do app. Configure `GOOGLE_MAPS_API_KEY` no ambiente usado para gerar o APK. Não publique uma chave irrestrita.

## Gerar APK de apresentação

1. Faça login no Expo: `npx eas-cli@latest login`.
2. Vincule o projeto EAS: `npx eas-cli@latest init`.
3. Configure no ambiente de build as variáveis do Supabase e `GOOGLE_MAPS_API_KEY`.
4. Gere o APK: `npx eas-cli@latest build --platform android --profile preview`.

O perfil `preview` em `eas.json` gera um APK instalável. O build só terá login real e mapa conectado depois que as credenciais e configurações externas forem preenchidas.

## Verificações automáticas

O GitHub Actions executa `expo-doctor` e gera um bundle Android para detectar incompatibilidades e erros de importação antes da apresentação.

## Dados

Planos, corridas e histórico são armazenados localmente no aparelho, separados por ID de usuário. Eles não são sincronizados entre aparelhos nesta versão.
