<!-- Contenido basado en franciscodlx.dev (web/react/portfolio → src/data/profile.ts) -->

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=210&color=0:05060f,50:0e7490,100:22d3ee&text=Francisco%20De%20La%20Cruz&fontColor=eef0ff&fontSize=46&fontAlignY=36&desc=Tech%20Lead%20%C2%B7%20Senior%20Full%20Stack%20%26%20AI%20Engineer&descSize=17&descAlignY=58&animation=fadeIn" alt="Francisco De La Cruz — Tech Lead · Senior Full Stack & AI Engineer" width="100%" />

<a href="https://franciscodlx.dev">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=18&duration=3000&pause=900&color=22D3EE&center=true&vCenter=true&width=640&lines=Agentes+con+herramientas+%C2%B7+MCP+%C2%B7+RAG;Rust+%C2%B7+TypeScript+%C2%B7+Laravel+%C2%B7+React+Native;OpenTofu+%C2%B7+OpenTelemetry+%C2%B7+AWS+%C2%B7+Azure+%C2%B7+GCP;10%2B+a%C3%B1os+construyendo+productos+web+y+m%C3%B3viles" alt="Agentes con herramientas · MCP · RAG — Rust · TypeScript · Laravel · React Native" />
</a>

<p>
  <a href="https://franciscodlx.dev"><img src="https://img.shields.io/badge/franciscodlx.dev-05060f?style=for-the-badge&logo=googlechrome&logoColor=22d3ee" alt="Portafolio" /></a>
  <a href="https://www.linkedin.com/in/franciscodlx/"><img src="https://img.shields.io/badge/LinkedIn-05060f?style=for-the-badge&logo=linkedin&logoColor=22d3ee" alt="LinkedIn" /></a>
  <a href="mailto:franciscodlx@franciscodlx.dev"><img src="https://img.shields.io/badge/Email-05060f?style=for-the-badge&logo=maildotru&logoColor=22d3ee" alt="Email" /></a>
  <a href="https://www.npmjs.com/search?q=%40franciscodlxdev"><img src="https://img.shields.io/badge/npm-37_paquetes-05060f?style=for-the-badge&logo=npm&logoColor=22d3ee" alt="37 paquetes en npm" /></a>
</p>

📍 Ciudad de México (UTC−6) · 🌎 Remoto con equipos de México y EE. UU. · 🟢 Abierto a roles Tech Lead y proyectos freelance

</div>

---

## 👋 Hola, soy Francisco

Tech Lead y Senior Full Stack Developer con **más de 10 años** construyendo productos web y móviles con Vue.js, React, React Native, TypeScript, Node.js, PHP y Laravel sobre AWS, Azure y GCP.

Hoy la IA es parte central de cómo construyo: **agentes con herramientas (MCP, Google ADK), RAG híbrido y GraphRAG, evals que bloquean el CI** y desarrollo asistido con Claude Code para todo el equipo. Despliego con infraestructura como código, quality gates y observabilidad desde el primer día.

```ts
const francisco = {
  role: ["Tech Lead", "Senior Full Stack", "AI Engineer"],
  now: "Tech Lead / AI Engineer @ Ansira · Software & AI Engineer @ Helm de México",
  building: ["agentes con MCP", "RAG + GraphRAG", "infra en Rust", "apps móviles con IA"],
  shipping: { npm: 37, githubProjects: 19, hackathonAppsLive: 4 },
  motto: "Ingeniería sólida + IA = impacto medible en el negocio",
};
```

## 📈 Resultados medibles

<div align="center">

| ⚡ **−35 %** | 🛡️ **99.9 %** | 🐞 **−20 %** | 📦 **37** | 🚀 **+60 %** |
|:---:|:---:|:---:|:---:|:---:|
| tiempo de carga en una app con +50 000 usuarios | disponibilidad en sistemas críticos | fallos en producción con QA automatizado | paquetes open source en npm | transacciones en línea en 6 meses |

</div>

## 🤖 IA aplicada · lo que estoy construyendo

| Proyecto | Qué hace | Stack |
|---|---|---|
| 🛡️ [**MCP Gateway**](https://github.com/franciscodlx/mcp-gateway) | Puerta única para que los agentes usen herramientas internas: OAuth 2.1 + SSO OIDC por tenant, permisos por herramienta, aprobación a cuatro ojos y auditoría con cadena de hashes. | `TypeScript` `MCP` `Vault` `Redis` |
| 🧪 [**Agent Evals**](https://github.com/franciscodlx/agent-eval) | Mide agentes antes y después de producción: datasets versionados, LLM-as-judge calibrado, trazas OpenTelemetry y gates que **bloquean el CI** si la calidad baja. | `TypeScript` `Claude API` `OTel` |
| 🦀 [**LLM Router**](https://github.com/franciscodlx/llm-router) | Proxy compatible con OpenAI que elige modelo por **costo y calidad medida**: caché semántica, presupuestos por equipo, failover con circuit breakers. ~100 tests, sin `unsafe`. | `Rust` `axum` `Tokio` |
| 📦 [**Agent Sandbox**](https://github.com/franciscodlx/agent-sandbox) | Ejecuta el código que generan los agentes en WebAssembly: sin red, límites de CPU/memoria/disco y cada herramienta autorizada por el gateway. | `Rust` `Wasmtime` `WASI` |
| 🏛️ [**Muse Council**](https://github.com/franciscodlx/muse-council) | Consejo de modelos: Claude y Meta Muse responden, se critican y un juez ciego elige o se abstiene. Menos alucinaciones, medido con A/B. | `TypeScript` `Multi-agente` |
| 🕸️ [**GraphRAG**](https://github.com/franciscodlx/graphrag) | RAG híbrido + grafo de conocimiento extraído por Claude; cada relación citada se verifica contra el documento. | `TypeScript` `pgvector` |
| 🔎 [**Hybrid RAG**](https://github.com/franciscodlx/hybrid-rag) | BM25 + pgvector HNSW fusionados con RRF; Claude responde solo con evidencia y cita la fuente. | `Laravel 13` `pgvector` |
| 🧰 [**Muse MCP Agent**](https://github.com/franciscodlx/muse-mcp-agent) | Agente con bucle agéntico propio y servidor MCP: 7 herramientas tipadas, stdio + Streamable HTTP y aprobación humana por riesgo. | `TypeScript` `MCP` |
| 🎙️ [**Voice Agent**](https://github.com/franciscodlx/voice-agent) | Agente de voz en tiempo real (< 1 s voz a voz) con interrupciones naturales, herramientas por MCP y lentes Ray-Ban Meta. | `WebRTC` `LiveKit` `MCP` |

## ☁️ Backend, cloud y plataforma

| Proyecto | Qué hace | Stack |
|---|---|---|
| ⚙️ [**Event-driven backend**](https://github.com/franciscodlx/event-driven-backend) | Saga de pedidos sobre Kafka (TLS + SASL + ACLs): outbox, inbox idempotente, DLQ con replay, pruebas de caos, SLOs y capacidad medida con k6. | `Laravel 13` `Node.js` `Kafka` |
| 🌩️ [**Cloud Starter**](https://github.com/franciscodlx/cloud-starter) | Servicio hexagonal que despliega igual a AWS ECS Fargate y Azure Container Apps, con SBOM, SLSA, cosign, SonarQube y OTel. | `OpenTofu` `AWS` `Azure` |
| 💳 [**Gesto Pago API**](https://github.com/franciscodlx/gestopago-api) | API de pagos y recargas con puertos y adaptadores, compatible con clientes existentes: 86 tests, ~95 % de cobertura, OpenAPI 3.1. | `Laravel 13` `PostgreSQL` |

## 🏆 Hackatón México 2026 · pagos CoDi en vivo

<div align="center">

| [**Arranca**](https://arranca.franciscodlx.dev) | [**Prende**](https://prende.franciscodlx.dev) | [**Cuadra**](https://cuadra.franciscodlx.dev) | [**Telón**](https://telon.franciscodlx.dev) |
|:---:|:---:|:---:|:---:|
| 🧾 El anticipo CoDi arranca el trabajo y la cuadrilla | 🔌 Pagas y la máquina se enciende sola | 🍽️ Cuentas compartidas, cupos y facturas que se concilian | 🎭 El público vota pagando y la IA escribe la historia |
| [código](https://github.com/franciscodlx/arranca) | [código](https://github.com/franciscodlx/prende) | [código](https://github.com/franciscodlx/cuadra) | [código](https://github.com/franciscodlx/telon) |

<sub>Las cuatro confirman cada pago en el servidor, lo cumplen una sola vez aunque el banco avise varias veces y pasan WCAG 2.2 AA.</sub>

</div>

## 📱 Móvil + IA y open source

- 🔐 [**Social Login multiplataforma**](https://github.com/franciscodlx/rn-social-login) — OAuth 2.0 + PKCE con navegador del sistema y cero secrets en la app, para [React Native](https://github.com/franciscodlx/rn-social-login), [Flutter](https://github.com/franciscodlx/flutter_social_login), [Capacitor](https://github.com/franciscodlx/capacitor-social-login), [NativePHP](https://github.com/franciscodlx/nativephp-social-login), [NativeScript](https://github.com/franciscodlx/nativescript-social-login) y [Vue Native](https://github.com/franciscodlx/vue-native-social-login). Módulos nativos en Swift y Kotlin.
- 🕶️ [**FieldVision**](https://github.com/franciscodlx/fieldvision) — asistente de campo manos libres con lentes Ray-Ban Meta: foto o video → IA de visión → diagnóstico por voz.
- 👁️ [**Lensify Vision**](https://github.com/franciscodlx/lensify-vision) — detección de objetos, OCR y segmentación con SAM 3.1 en el iPhone.
- 🔤 [**Lexia**](https://github.com/franciscodlx/lexia) — juego de palabras diario y bilingüe con Modo IA que genera palabras y pistas.

## 🧰 Stack

<div align="center">

**IA**<br/>
<img src="https://img.shields.io/badge/Claude_API-191919?style=flat-square&logo=anthropic&logoColor=white" alt="Claude API" />
<img src="https://img.shields.io/badge/MCP-05060f?style=flat-square&logo=modelcontextprotocol&logoColor=22d3ee" alt="MCP" />
<img src="https://img.shields.io/badge/OpenAI-412991?style=flat-square&logo=openai&logoColor=white" alt="OpenAI" />
<img src="https://img.shields.io/badge/Google_ADK-4285F4?style=flat-square&logo=google&logoColor=white" alt="Google ADK" />
<img src="https://img.shields.io/badge/RAG_·_GraphRAG-05060f?style=flat-square&logo=neo4j&logoColor=22d3ee" alt="RAG y GraphRAG" />
<img src="https://img.shields.io/badge/pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="pgvector" />
<img src="https://img.shields.io/badge/Claude_Code-D97757?style=flat-square&logo=claude&logoColor=white" alt="Claude Code" />

**Frontend y móvil**<br/>
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React" />
<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
<img src="https://img.shields.io/badge/Vue.js-35495E?style=flat-square&logo=vuedotjs&logoColor=4FC08D" alt="Vue.js" />
<img src="https://img.shields.io/badge/React_Native-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React Native" />
<img src="https://img.shields.io/badge/Swift-F05138?style=flat-square&logo=swift&logoColor=white" alt="Swift" />
<img src="https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white" alt="Kotlin" />
<img src="https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white" alt="Flutter" />
<img src="https://img.shields.io/badge/Tailwind-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind" />

**Backend**<br/>
<img src="https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white" alt="Rust" />
<img src="https://img.shields.io/badge/WebAssembly-654FF0?style=flat-square&logo=webassembly&logoColor=white" alt="WebAssembly" />
<img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node.js" />
<img src="https://img.shields.io/badge/PHP-777BB4?style=flat-square&logo=php&logoColor=white" alt="PHP" />
<img src="https://img.shields.io/badge/Laravel-FF2D20?style=flat-square&logo=laravel&logoColor=white" alt="Laravel" />
<img src="https://img.shields.io/badge/.NET-512BD4?style=flat-square&logo=dotnet&logoColor=white" alt=".NET" />
<img src="https://img.shields.io/badge/Go-00ADD8?style=flat-square&logo=go&logoColor=white" alt="Go" />
<img src="https://img.shields.io/badge/GraphQL-E10098?style=flat-square&logo=graphql&logoColor=white" alt="GraphQL" />
<img src="https://img.shields.io/badge/Kafka-231F20?style=flat-square&logo=apachekafka&logoColor=white" alt="Kafka" />

**Datos**<br/>
<img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL" />
<img src="https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white" alt="MySQL" />
<img src="https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
<img src="https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white" alt="Redis" />
<img src="https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
<img src="https://img.shields.io/badge/Firebase-DD2C00?style=flat-square&logo=firebase&logoColor=white" alt="Firebase" />

**Cloud y DevOps**<br/>
<img src="https://img.shields.io/badge/AWS-232F3E?style=flat-square&logo=amazonwebservices&logoColor=FF9900" alt="AWS" />
<img src="https://img.shields.io/badge/Azure-0078D4?style=flat-square&logo=microsoftazure&logoColor=white" alt="Azure" />
<img src="https://img.shields.io/badge/GCP-4285F4?style=flat-square&logo=googlecloud&logoColor=white" alt="GCP" />
<img src="https://img.shields.io/badge/Cloudflare-F38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare" />
<img src="https://img.shields.io/badge/OpenTofu-FFDA18?style=flat-square&logo=opentofu&logoColor=black" alt="OpenTofu" />
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
<img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white" alt="GitHub Actions" />
<img src="https://img.shields.io/badge/GitLab_CI-FC6D26?style=flat-square&logo=gitlab&logoColor=white" alt="GitLab CI" />
<img src="https://img.shields.io/badge/OpenTelemetry-000000?style=flat-square&logo=opentelemetry&logoColor=white" alt="OpenTelemetry" />
<img src="https://img.shields.io/badge/Grafana-F46800?style=flat-square&logo=grafana&logoColor=white" alt="Grafana" />
<img src="https://img.shields.io/badge/SonarQube-4E9BCD?style=flat-square&logo=sonarqubeserver&logoColor=white" alt="SonarQube" />

</div>

## 🎓 Certificaciones destacadas

`Anthropic` Model Context Protocol: Advanced Topics · Introduction to MCP · Claude Code in Action · Building with the Claude API · Agent Skills
`Microsoft` Designing and Implementing a Data Science Solution on Azure · Seguridad, cumplimiento e identidad
`AWS` Cloud Practitioner Essentials · `LinkedIn` OWASP Top 10 · `VMEdu` Scrum Fundamentals

→ [Ver todas en LinkedIn](https://www.linkedin.com/in/franciscodlx/details/certifications/)

## 📊 Actividad

<div align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=franciscodlx&show_icons=true&hide_border=true&bg_color=05060f&title_color=22d3ee&icon_color=22d3ee&text_color=eef0ff&count_private=true" alt="Estadísticas de GitHub de franciscodlx" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=franciscodlx&layout=compact&hide_border=true&bg_color=05060f&title_color=22d3ee&text_color=eef0ff&langs_count=8" alt="Lenguajes más usados de franciscodlx" />
</div>

---

<div align="center">

### 🛠️ ¿Construimos algo juntos?

Roles **Tech Lead / Senior Full Stack**, proyectos **freelance de punta a punta** y consultoría para **integrar IA** en productos existentes.

<a href="https://franciscodlx.dev/#contacto"><img src="https://img.shields.io/badge/Escríbeme-22d3ee?style=for-the-badge&logo=minutemailer&logoColor=05060f" alt="Escríbeme" /></a>

<sub>🇺🇸 Tech Lead & Senior Full Stack / AI Engineer from Mexico City · 10+ years · open to remote roles — full profile in English at <a href="https://franciscodlx.dev/en">franciscodlx.dev/en</a></sub>

<img src="https://capsule-render.vercel.app/api?type=waving&height=100&section=footer&color=0:22d3ee,50:0e7490,100:05060f" alt="" width="100%" />

</div>
