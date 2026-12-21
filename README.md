<div align="center">
<img src="./assets/wormgpt-github-banner.png" alt="WormGPT Skills Hub" width="100%" />

# `wormgpt-skills-hub`

**Open Declarative Playbooks & Autonomous Skill Definitions for AI Coding & Security Agents**

[![Cloud IDE](https://img.shields.io/badge/Try_in_IDE-app.worm--ai.one-00D4FF?style=flat-square)](https://app.worm-ai.one)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=flat-square)](./LICENSE)

</div>

## How Auto-Skill Routing Works

```mermaid
flowchart LR
    Prompt["User Prompt"] --> Router["Skill Detector<br/>(Regex + Intent Matching)"]
    Router --> S1["API Security Audit"]
    Router --> S2["High-Speed Async Scraping"]
    Router --> S3["DuckDB / Polars Analytics"]
    Router --> S4["Full-Stack Patch Workflow"]
    S1 & S2 & S3 & S4 --> Exec["Structured Tool Execution<br/>+ Verified Output"]
```

## Included Playbooks

| File | Category | Recommended Model |
|---|---|---|
| [`skills/api-security-audit.json`](./skills/api-security-audit.json) | Authorized AppSec | `WormGPT-Apex-Sec` |
| [`skills/high-speed-scraping.json`](./skills/high-speed-scraping.json) | Web Extraction | `WormGPT-6.5-Turbo` |
| [`skills/data-wrangler-duckdb.json`](./skills/data-wrangler-duckdb.json) | Data Engineering | `WormGPT-6.5-Turbo` |
| [`skills/fullstack-patch-workflow.json`](./skills/fullstack-patch-workflow.json) | Engineering | `WormGPT-Pro-Thinking` |

<div align="center">
<img src="./assets/hero-core.jpg" alt="WormGPT Skills Core" width="380" />
</div>

Published by **WormGPT Admin** ([admin@worm-ai.one](mailto:admin@worm-ai.one)) · [worm-ai.one](https://worm-ai.one) · [@WormGPT_ide](https://t.me/WormGPT_ide)
