<p align="center">
  <a href="https://squarecloud.app/pt-br/templates/evolutionapi-web"><img alt="Evolution API na Square Cloud: a API de WhatsApp de código aberto, com o PostgreSQL" src="https://cdn.squarecloud.app/png/github/cover/evolution-api-pt.png" width="100%"></a>
</p>

# Hospede a Evolution API na Square Cloud

[English](README.md) | **Português**

Tenha a sua própria [Evolution API](https://github.com/evolution-foundation/evolution-api), a API de WhatsApp de código aberto, online 24/7 com o PostgreSQL ao lado dela. Crie bots e automações de WhatsApp por uma API REST, com integrações como Typebot, Chatwoot e OpenAI. Instale pelo dashboard com um formulário, ou configure e envie o zip deste repositório.

**[Instalar a Evolution API](https://squarecloud.app/pt-br/templates/evolutionapi-web)** · [Baixar o project.zip](https://github.com/squarecloud-education/evolutionapi-web/releases/latest) · [Guia completo](https://docs.squarecloud.app/pt-br/tutorials/how-to-deploy-evolution-api)

<table>
<tr>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/whatsapp-dark.png"><img alt="A marca do WhatsApp" src="https://cdn.squarecloud.app/png/github/tile/whatsapp-light.png" width="100%"></picture><br><b>WhatsApp por REST</b><br>Envie e receba mensagens pelo seu código.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/databases-dark.png"><img alt="Um banco de dados" src="https://cdn.squarecloud.app/png/github/tile/databases-light.png" width="100%"></picture><br><b>PostgreSQL incluso</b><br>Criado junto com a API, no mesmo datacenter.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/talk-dark.png"><img alt="Dois balões de conversa" src="https://cdn.squarecloud.app/png/github/tile/talk-light.png" width="100%"></picture><br><b>Bots e automações</b><br>Typebot, Chatwoot, OpenAI e mais.</td>
</tr>
</table>

| Do que você precisa | |
| --- | --- |
| Memória | 3 GB de RAM para a API, mais 1 GB para um PostgreSQL na Square Cloud |
| Plano | [Standard](https://squarecloud.app/pt-br/pricing), que tem 4 GB de RAM e 4 vCPU e inclui bancos de dados, ou superior |
| Versão da Evolution API | `2.3.8` |
| Banco de dados | PostgreSQL. O cache no Redis é opcional |

## Instale pelo dashboard

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/dashboard-dark.png"><img alt="Escolha o template, preencha o formulário e abra a sua aplicação" src="https://cdn.squarecloud.app/png/github/band/dashboard-light.png" width="100%"></picture></p>

1. Cadastre-se na [página de cadastro da Square Cloud](https://squarecloud.app/pt-br/signup) e escolha um [plano](https://squarecloud.app/pt-br/pricing).
2. Abra o [template da Evolution API](https://squarecloud.app/pt-br/templates/evolutionapi-web), escolha o nome e o subdomínio e defina o banco: crie um PostgreSQL junto ou informe a URL de um que você já tem.
3. Instale. O dashboard gera a chave da API (`AUTHENTICATION_API_KEY`) e a mostra uma vez, no fim da instalação: guarde-a. O primeiro início leva alguns minutos. Depois, [abra o manager](#abra-o-manager).

## Envie o projeto por conta própria

### 1. Crie sua conta e escolha um plano

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/account-dark.png"><img alt="A sua conta, o plano e o pagamento" src="https://cdn.squarecloud.app/png/github/band/account-light.png" width="100%"></picture></p>

Cadastre-se com seu e-mail na [página de cadastro da Square Cloud](https://squarecloud.app/pt-br/signup). Hospedar na Square Cloud exige um plano ativo, e tanto o banco quanto o envio pedem um. A Evolution API precisa de **3 GB de RAM** e de um banco PostgreSQL: escolha o **plano Standard** ou superior. A [página de preços](https://squarecloud.app/pt-br/pricing) compara todos os planos.

### 2. Crie o banco PostgreSQL

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/postgres-dark.png"><img alt="O banco é criado e entrega a URL de conexão" src="https://cdn.squarecloud.app/png/github/band/postgres-light.png" width="100%"></picture></p>

1. Crie um banco PostgreSQL no [dashboard da Square Cloud](https://squarecloud.app/pt-br/dashboard) (veja [como criar um banco de dados](https://docs.squarecloud.app/pt-br/tutorials/how-to-deploy-your-database)) e copie a URL de conexão, que aparece uma única vez.
2. Na página do banco, baixe os arquivos do certificado (`.crt` e `.key`).
3. A Evolution API lê o certificado como um arquivo `.p12`. Converta com o [OpenSSL](https://www.openssl.org/) e escolha uma senha de exportação:

   ```bash
   openssl pkcs12 -export -out client-identity.p12 -inkey <certificado>.key -in <certificado>.crt
   ```

### 3. Baixe e configure o projeto

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/download-dark.png"><img alt="Do repositório para um arquivo zip" src="https://cdn.squarecloud.app/png/github/band/download-light.png" width="100%"></picture></p>

1. Baixe o **`project.zip`** da [última release](https://github.com/squarecloud-education/evolutionapi-web/releases/latest) e extraia.
2. Coloque o arquivo `client-identity.p12` na pasta extraída.
3. Abra o arquivo `.env` e preencha:
   - `DATABASE_CONNECTION_URI`: a URL do seu banco, terminando com `?sslmode=require&sslidentity=client-identity.p12&sslpassword=<senha de exportação>`
   - `AUTHENTICATION_API_KEY`: uma chave aleatória sua, com 32 caracteres ou mais. Ela controla todas as instâncias de WhatsApp, então nunca reaproveite uma chave de exemplo ou de tutorial. Gere uma com o OpenSSL:

     ```bash
     openssl rand -hex 32
     ```

     A Evolution API não inicia enquanto essa chave estiver vazia, tiver menos de 32 caracteres ou for uma chave publicada em um arquivo de exemplo.
4. Deixe `SERVER_URL` e `CORS_ORIGIN` como estão: no envio, o dashboard coloca seu subdomínio no lugar de `{random-hash}-evoapi`. Se fizer o deploy de outro jeito, escreva `https://<subdominio>.squareweb.app` nos dois.

### 4. Envie para a Square Cloud

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/upload-dark.png"><img alt="O zip sobe e a aplicação fica online" src="https://cdn.squarecloud.app/png/github/band/upload-light.png" width="100%"></picture></p>

1. Selecione **todos os arquivos dentro da pasta**, inclusive os ocultos (os nomes começam com ponto, como `.env`), e compacte em um novo `.zip`. Compacte os arquivos, não a pasta: o `squarecloud.app` precisa ficar na raiz do zip.
2. Abra a [página de nova aplicação](https://squarecloud.app/pt-br/dashboard/new) e solte o seu zip nela.
3. Confira se **Publicar com um subdomínio** está ativado. Mantenha o subdomínio sugerido ou escolha o seu, por exemplo `minha-evolution-api`: `SERVER_URL` e `CORS_ORIGIN` acompanham.
4. Clique em **Realizar o deploy** e aguarde alguns minutos: o primeiro início cria as tabelas do banco e compila o projeto.

## Abra o manager

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/whatsapp-dark.png"><img alt="Abra o manager, leia o QR Code e conecte o WhatsApp" src="https://cdn.squarecloud.app/png/github/band/whatsapp-light.png" width="100%"></picture></p>

Abra `https://<subdominio>.squareweb.app/manager`, informe seu `SERVER_URL` e sua `AUTHENTICATION_API_KEY` e crie sua primeira instância de WhatsApp.

Para conferir a API pelo terminal, liste as instâncias. A lista fica vazia (`[]`) até você criar uma:

```bash
curl https://<subdominio>.squareweb.app/instance/fetchInstances --header "apikey: SUA_CHAVE"
```

Para o cache opcional no Redis e os erros comuns, leia o [guia completo da Evolution API](https://docs.squarecloud.app/pt-br/tutorials/how-to-deploy-evolution-api).

## Atualize de uma release antiga

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/update-dark.png"><img alt="Um snapshot, a versão nova e a aplicação online de novo" src="https://cdn.squarecloud.app/png/github/band/update-light.png" width="100%"></picture></p>

> [!WARNING]
> As releases anteriores à v1.2.0 traziam uma chave de exemplo no `.env`. Se a sua aplicação ainda usa essa chave, gere uma nova antes de atualizar: esta versão não inicia com ela.

As migrações do banco agora rodam a cada início, então você não precisa mais rodá-las no seu computador.

## Ajuda e contribuição

- Dúvidas sobre hospedagem: [suporte da Square Cloud](https://squarecloud.app/pt-br/support) ou a [comunidade no Discord](https://discord.gg/squarecloudofc).
- Um problema neste projeto: abra uma issue ou um pull request neste repositório.
- Uma falha de segurança: avise em particular, como explica a [política de divulgação de vulnerabilidades](https://squarecloud.app/pt-br/legal/disclosure).

Mais projetos prontos para hospedar: [Square Cloud Education](https://github.com/squarecloud-education).

## Evolution API

A Evolution API controla o WhatsApp e outros serviços de mensagem por uma API REST, com integrações como Typebot, Chatwoot, RabbitMQ, Apache Kafka, Amazon SQS, Socket.io, Dify, OpenAI e Amazon S3 ou MinIO. A lista completa e a descrição de cada integração estão no [README em inglês](README.md#evolution-api).

### Créditos

A Evolution API é feita pelo [projeto oficial](https://github.com/evolution-foundation/evolution-api). Este repositório só a prepara para a Square Cloud.

### Licença

A Evolution API é licenciada sob a Apache License 2.0, com condições adicionais (manter o logo e as informações de copyright no frontend, e avisar que o sistema usa a Evolution API). O texto completo está no [README em inglês](README.md#license) e no arquivo [LICENSE](LICENSE).

© 2025 Evolution API

<p align="center">
  <a href="https://squarecloud.app/pt-br/signup"><img alt="Square Cloud: hospedagem em nuvem all-in-one. Aplicações, bancos de dados, armazenamento, rede e IA em um só lugar" src="https://cdn.squarecloud.app/png/github/cover/footer-pt.png" width="100%"></a>
</p>
