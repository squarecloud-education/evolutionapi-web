# 🔗 Square Cloud Evolution API
## Hospede a Evolution API na Square Cloud ☁️

[English](README.md) | **Português**

> 🌐 Hospede sua Evolution API na Square Cloud com facilidade e crie automações de conversa poderosas com ela.

---

## 🚀 Como hospedar este projeto na Square Cloud

Primeira vez na Square Cloud? Siga os passos na ordem. A Evolution API precisa de um banco PostgreSQL, então além do upload você vai criar o banco e preparar o projeto no seu computador.

> 💡 **Vai instalar pelo catálogo de templates da dashboard da Square Cloud?** A dashboard gera a chave da API para você e a mostra uma vez no fim da instalação: guarde-a. Os passos abaixo são para quem envia o `project.zip` por conta própria.

### 1️⃣ Crie sua conta na Square Cloud

Cadastre-se com seu e-mail na [página de cadastro da Square Cloud](https://squarecloud.app/pt-br/signup).

### 2️⃣ Escolha um plano

Hospedar na Square Cloud exige um plano ativo, e tanto o banco quanto o upload pedem um, então escolha agora.

A Evolution API precisa de **3 GB de RAM** e de um banco PostgreSQL: escolha o **[plano Standard](https://squarecloud.app/pt-br/pricing)**, que tem 4 GB de RAM, 4 vCPU e inclui bancos de dados gerenciados. Compare os planos e preços na [página de preços](https://squarecloud.app/pt-br/pricing).

### 3️⃣ Crie o banco PostgreSQL

1. Crie um banco PostgreSQL na [dashboard da Square Cloud](https://squarecloud.app/pt-br/dashboard) (veja [como criar um banco de dados gerenciado](https://docs.squarecloud.app/pt-br/tutorials/how-to-deploy-your-database)).
2. Na página do banco, copie a URL de conexão e baixe os arquivos do certificado (`.crt` e `.key`).
3. A Evolution API lê o certificado como um arquivo `.p12`. Converta com o [OpenSSL](https://www.openssl.org/) e escolha uma senha de exportação:
   ```bash
   openssl pkcs12 -export -out client-identity.p12 -inkey <certificado>.key -in <certificado>.crt
   ```

### 4️⃣ Baixe e configure o projeto

1. Baixe o **`project.zip`** da [última release](https://github.com/squarecloud-education/evolutionapi-web/releases/latest) e extraia.
2. Coloque o arquivo `client-identity.p12` na pasta extraída.
3. Abra o arquivo `.env` e preencha:
   - `DATABASE_CONNECTION_URI`: a URL do seu banco, terminando com `?sslmode=require&sslidentity=client-identity.p12&sslpassword=<senha de exportação>`
   - `AUTHENTICATION_API_KEY`: uma chave aleatória sua, com 32 caracteres ou mais. Ela controla todas as instâncias de WhatsApp, então nunca reaproveite uma chave de exemplo ou de tutorial. Gere uma com o OpenSSL:
     ```bash
     openssl rand -hex 32
     ```
     A Evolution API não inicia enquanto essa chave estiver vazia, tiver menos de 32 caracteres ou for uma chave publicada em um arquivo de exemplo.
4. Deixe `SERVER_URL` e `CORS_ORIGIN` como estão: no upload, a dashboard coloca seu subdomínio no lugar de `{random-hash}-evoapi`. Se fizer o deploy de outro jeito, escreva `https://<subdominio>.squareweb.app` nos dois.

### 5️⃣ Envie para a Square Cloud

1. Selecione **todos os arquivos dentro da pasta**, inclusive os ocultos (os nomes começam com ponto, como `.env`), e compacte em um novo `.zip`. Compacte os arquivos, não a pasta: o `squarecloud.app` precisa ficar na raiz do zip.
2. Abra a [página de upload da Square Cloud](https://squarecloud.app/pt-br/dashboard/new).
3. Escolha a opção **zip** e envie o seu zip.
4. Selecione **Publicação Web**. Mantenha o subdomínio sugerido ou escolha o seu, por exemplo `minha-evolution-api`: `SERVER_URL` e `CORS_ORIGIN` acompanham.
5. Clique em **Deploy** e aguarde alguns minutos: o primeiro início cria as tabelas do banco e compila o projeto.

![Enviando um projeto para a Square Cloud](https://cdn.squarecloud.app/docs/articles/dashboard/uploading.gif)

### 6️⃣ Abra o manager

Abra `https://<subdominio>.squareweb.app/manager`, informe seu `SERVER_URL` e sua `AUTHENTICATION_API_KEY` e crie sua primeira instância de WhatsApp.

📖 Quer mais detalhes, como o cache opcional no Redis? Leia o [guia completo da Evolution API](https://docs.squarecloud.app/pt-br/tutorials/how-to-deploy-evolution-api) na documentação da Square Cloud.

> ⚠️ **Atualizando de uma release antiga?** As releases anteriores à v1.2.0 traziam uma chave de exemplo no `.env`. Se o seu app ainda usa essa chave, gere uma nova antes de atualizar: esta versão não inicia com ela. As migrações do banco agora rodam a cada início, então você não precisa mais rodá-las no seu computador.

---

## Evolution API

A Evolution API controla o WhatsApp e outros serviços de mensagem por uma API REST, com integrações como Typebot, Chatwoot, RabbitMQ, Apache Kafka, Amazon SQS, Socket.io, Dify, OpenAI e Amazon S3 / Minio. A lista completa e a descrição de cada integração estão no [README em inglês](README.md#evolution-api).

### Créditos

Repositório oficial da Evolution API [aqui](https://github.com/EvolutionAPI/evolution-api).

### Licença

A Evolution API é licenciada sob a Apache License 2.0, com condições adicionais (manter o logo e as informações de copyright no frontend, e avisar que o sistema usa a Evolution API). O texto completo está no [README em inglês](README.md#license) e no arquivo [LICENSE](LICENSE).

© 2025 Evolution API
