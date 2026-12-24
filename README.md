<p align="center">
  <a href="https://squarecloud.app/en/templates/evolutionapi-web"><img alt="Evolution API on Square Cloud: The open-source WhatsApp API, with its PostgreSQL" src="https://cdn.squarecloud.app/png/github/cover/evolution-api.png" width="100%"></a>
</p>

# Host Evolution API on Square Cloud

**English** | [Português](README.pt-BR.md)

Run your own [Evolution API](https://github.com/evolution-foundation/evolution-api), the open-source WhatsApp API, online 24/7 with its PostgreSQL next to it. Build WhatsApp bots and automations over REST, with integrations for Typebot, Chatwoot, OpenAI and more. Install it from the dashboard with one form, or configure and upload the zip from this repository.

**[Install Evolution API](https://squarecloud.app/en/templates/evolutionapi-web)** · [Download project.zip](https://github.com/squarecloud-education/evolutionapi-web/releases/latest) · [Full guide](https://docs.squarecloud.app/en/tutorials/how-to-deploy-evolution-api)

<table>
<tr>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/whatsapp-dark.png"><img alt="The WhatsApp mark" src="https://cdn.squarecloud.app/png/github/tile/whatsapp-light.png" width="100%"></picture><br><b>WhatsApp over REST</b><br>Send and receive messages from your code.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/databases-dark.png"><img alt="A database cylinder" src="https://cdn.squarecloud.app/png/github/tile/databases-light.png" width="100%"></picture><br><b>PostgreSQL included</b><br>Created together with the API, in the same datacenter.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/talk-dark.png"><img alt="Two chat bubbles" src="https://cdn.squarecloud.app/png/github/tile/talk-light.png" width="100%"></picture><br><b>Bots and automations</b><br>Typebot, Chatwoot, OpenAI and more.</td>
</tr>
</table>

| What you need | |
| --- | --- |
| Memory | 3 GB of RAM for the API, plus 1 GB for a PostgreSQL on Square Cloud |
| Plan | [Standard](https://squarecloud.app/en/pricing), which has 4 GB of RAM and 4 vCPU and includes databases, or higher |
| Evolution API version | `2.3.8` |
| Database | PostgreSQL. Redis cache is optional |

## Install from the dashboard

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/dashboard-dark.png"><img alt="Pick the template, fill in the form and open your application" src="https://cdn.squarecloud.app/png/github/band/dashboard-light.png" width="100%"></picture></p>

1. Sign up on the [Square Cloud signup page](https://squarecloud.app/en/signup) and choose a [plan](https://squarecloud.app/en/pricing).
2. Open the [Evolution API template](https://squarecloud.app/en/templates/evolutionapi-web), choose the name and the subdomain, and pick the database: create a PostgreSQL with it, or type the URL of one you already have.
3. Install it. The dashboard generates the API key (`AUTHENTICATION_API_KEY`) and shows it once, at the end of the installation: save it. The first start takes a few minutes. Then [open the manager](#open-the-manager).

## Upload the project yourself

### 1. Create your account and choose a plan

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/account-dark.png"><img alt="Your account, the plan and the payment" src="https://cdn.squarecloud.app/png/github/band/account-light.png" width="100%"></picture></p>

Sign up on the [Square Cloud signup page](https://squarecloud.app/en/signup) with your email. Hosting on Square Cloud requires an active plan, and both the database and the upload ask for one. Evolution API needs **3 GB of RAM** and a PostgreSQL database, so choose the **Standard plan** or higher. The [pricing page](https://squarecloud.app/en/pricing) compares every plan.

### 2. Create the PostgreSQL database

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/postgres-dark.png"><img alt="The database is created and gives you its URL" src="https://cdn.squarecloud.app/png/github/band/postgres-light.png" width="100%"></picture></p>

1. Create a PostgreSQL database in the [Square Cloud dashboard](https://squarecloud.app/en/dashboard) (see [how to create a database](https://docs.squarecloud.app/en/tutorials/how-to-deploy-your-database)) and copy its connection URL, which is shown only once.
2. On the database page, open **Settings > Connection**, click **Download certificate** and get the **Certificate CA (.crt)** and the **Private Key (.key)**.
3. Evolution API reads the certificate as a `.p12` file. Convert it with [OpenSSL](https://www.openssl.org/) and choose an export password:

   ```bash
   openssl pkcs12 -export -out client-identity.p12 -inkey <certificate>.key -in <certificate>.crt
   ```

### 3. Download and configure the project

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/download-dark.png"><img alt="From the repository to a ready-made zip" src="https://cdn.squarecloud.app/png/github/band/download-light.png" width="100%"></picture></p>

1. Download **`project.zip`** from the [latest release](https://github.com/squarecloud-education/evolutionapi-web/releases/latest) and extract it.
2. Put the `client-identity.p12` file in the extracted folder.
3. Open the `.env` file and set:
   - `DATABASE_CONNECTION_URI`: your database URL, ending with `?sslmode=require&sslidentity=client-identity.p12&sslpassword=<export password>`
   - `AUTHENTICATION_API_KEY`: your own random key, with 32 characters or more. It controls every WhatsApp instance, so never reuse a key from an example or a tutorial. Generate one with OpenSSL:

     ```bash
     openssl rand -hex 32
     ```

     Evolution API refuses to start while this key is empty, shorter than 32 characters or a key published in an example file.
4. Leave `SERVER_URL` and `CORS_ORIGIN` as they are: on upload, the dashboard puts your subdomain in place of `{random-hash}-evoapi`. If you deploy another way, write `https://<subdomain>.squareweb.app` in both.

### 4. Upload it to Square Cloud

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/upload-dark.png"><img alt="The zip goes up and the application is online" src="https://cdn.squarecloud.app/png/github/band/upload-light.png" width="100%"></picture></p>

1. Select **all files inside the folder**, including the hidden ones (their names start with a dot, like `.env`), and compress them into a new `.zip`. Compress the files, not the folder itself: `squarecloud.app` must be at the root of the zip.
2. Open the [new application page](https://squarecloud.app/en/dashboard/new) and drop your zip there.
3. Check that **Publish with a subdomain** is on. Keep the suggested subdomain or choose your own, for example `my-evolution-api`: `SERVER_URL` and `CORS_ORIGIN` follow it.
4. Click **Deploy** and wait a few minutes: the first start creates the database tables and builds the project.

## Open the manager

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/whatsapp-dark.png"><img alt="Open the manager, read the QR code and connect WhatsApp" src="https://cdn.squarecloud.app/png/github/band/whatsapp-light.png" width="100%"></picture></p>

Open `https://<subdomain>.squareweb.app/manager`, enter your `SERVER_URL` and `AUTHENTICATION_API_KEY`, and create your first WhatsApp instance.

To check the API from a terminal, list the instances. The list is empty (`[]`) until you create one:

```bash
curl https://<subdomain>.squareweb.app/instance/fetchInstances --header "apikey: YOUR_API_KEY"
```

For the optional Redis cache and the common errors, read the [full Evolution API guide](https://docs.squarecloud.app/en/tutorials/how-to-deploy-evolution-api).

## Update from an older release

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/update-dark.png"><img alt="A snapshot, the new version and the application online again" src="https://cdn.squarecloud.app/png/github/band/update-light.png" width="100%"></picture></p>

> [!WARNING]
> Releases before v1.2.0 shipped an example key in `.env`. If your application still uses it, generate a new key before you update: this version refuses to start with it.

Database migrations now run on every start, so you no longer run them on your computer.

## Help and contributing

- Questions about hosting: [Square Cloud support](https://squarecloud.app/en/support) or the [Discord community](https://discord.gg/squarecloudofc).
- A problem in this project: open an issue or a pull request in this repository.
- A security problem: report it in private, as the [vulnerability disclosure policy](https://squarecloud.app/en/legal/disclosure) explains.

More projects ready to host: [Square Cloud Education](https://github.com/squarecloud-education).

## Evolution API

Evolution API controls WhatsApp and other messaging services through a REST API.

### Integrations

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/integrations-dark.png"><img alt="WhatsApp messages go through your integrations" src="https://cdn.squarecloud.app/png/github/band/integrations-light.png" width="100%"></picture></p>

| Integration | What it does |
| --- | --- |
| [Typebot](https://typebot.com/) | Conversational bots built with Typebot, with trigger management inside Evolution. |
| [Chatwoot](https://www.chatwoot.com/) | Customer service for your business in Chatwoot. |
| [RabbitMQ](https://www.rabbitmq.com/) | Receive the events of Evolution API through RabbitMQ. |
| [Apache Kafka](https://kafka.apache.org/) | Receive the events through Apache Kafka, for real-time streaming and processing. |
| [Amazon SQS](https://aws.amazon.com/sqs/) | Receive the events through Amazon SQS. |
| [Socket.io](https://socket.io/) | Receive the events over WebSocket. |
| [Dify](https://dify.ai/) | Dify AI agents, with trigger management and multiple agents. |
| [OpenAI](https://openai.com/) | AI features, including audio-to-text conversion, available across all Evolution integrations. |
| [Amazon S3](https://aws.amazon.com/s3/) or [MinIO](https://min.io/) | Store the media files you receive. |

### Credits

Evolution API is made by its [official project](https://github.com/evolution-foundation/evolution-api). This repository only packages it for Square Cloud.

### License

The full text is in [LICENSE](LICENSE) and [NOTICE](NOTICE).

Evolution API is licensed under the Apache License 2.0, with the following additional conditions:

1. **LOGO and copyright information**: In the process of using Evolution API's frontend components, you may not remove or modify the LOGO or copyright information in the Evolution API console or applications. This restriction is inapplicable to uses of Evolution API that do not involve its frontend components.

2. **Usage Notification Requirement**: If Evolution API is used as part of any project, including closed-source systems (e.g., proprietary software), the user is required to display a clear notification within the system that Evolution API is being utilized. This notification should be visible to system administrators and accessible from the system's documentation or settings page. Failure to comply with this requirement may result in the necessity for a commercial license, as determined by the producer.

Please contact contato@evolution-api.com to inquire about licensing matters.

Apart from the specific conditions mentioned above, all other rights and restrictions follow the Apache License 2.0. Detailed information about the Apache License 2.0 can be found at [https://www.apache.org/licenses/LICENSE-2.0](https://www.apache.org/licenses/LICENSE-2.0).

© 2025 Evolution API

<p align="center">
  <a href="https://squarecloud.app/en/signup"><img alt="Square Cloud: all-in-one cloud hosting. Applications, databases, storage, network and AI in one place" src="https://cdn.squarecloud.app/png/github/cover/footer-en.png" width="100%"></a>
</p>
