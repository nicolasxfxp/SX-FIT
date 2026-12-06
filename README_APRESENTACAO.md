# SX FIT — APK de apresentação

Esta configuração prepara uma versão de demonstração para apresentação. Ela não substitui a autenticação real nem representa a versão final de produção.

## O que funciona sem arquivo .env

- O app abre normalmente.
- Na tela de login aparece **ENTRAR NA DEMONSTRAÇÃO**.
- O acesso demonstrativo abre a Home com o perfil “Atleta Demonstração”.
- A sessão demonstrativa é mantida no armazenamento local do aparelho.
- O mapa e o GPS da corrida usam os módulos nativos instalados no projeto.

O cadastro, login por e-mail e recuperação de senha do Supabase só funcionam quando as variáveis de ambiente do Supabase forem configuradas.

## Gerar o APK Android

No terminal do Codespaces, na pasta raiz do repositório:

```bash
npm install
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

Na primeira execução, o EAS pode pedir para criar/vincular o projeto Expo. Confirme a criação. O perfil `preview` em `eas.json` gera um APK instalável (não um AAB da Play Store).

Quando a compilação terminar, o EAS fornecerá uma página com o link do APK. Baixe o arquivo no celular e instale-o. Se o Android perguntar, permita a instalação de apps dessa fonte.

## Observações para a apresentação

- O botão **ENTRAR NA DEMONSTRAÇÃO** é um acesso local de demonstração, não uma conta real.
- Dados de treinos e corridas continuam salvos localmente no aparelho.
- A versão de apresentação não sincroniza treinos com o Supabase.
- Para a versão definitiva, configure o Supabase e remova/oculte o acesso demonstrativo antes de publicar.
