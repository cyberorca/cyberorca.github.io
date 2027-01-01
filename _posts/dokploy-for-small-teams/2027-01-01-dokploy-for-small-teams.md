---
title: "Dokploy Offers a Self-Hosted PaaS; the Server Stays Yours"
date: 2027-01-01 09:45:00 +07:00
tags: [devops, self-hosting, deployment]
description: "Dokploy, a self-hosted deploy panel, automates deploys, HTTPS and backups on your own server. What it covers, what stays your job, and the alternatives."
image: /dokploy-for-small-teams/dokploy-for-small-teams-og.png
image_alt: "Illustration: one small server with a control panel, a closed padlock on a port, and a checklist labelled your job."
image_width: 1200
image_height: 630
twitter_card: summary_large_image
toc: true
---

Dokploy, a self-hosted platform for deploying applications and databases to your own servers, released v0.32.2 on 31 December 2026. The project is still 0.x and has 39,361 GitHub stars, a measure of attention rather than of quality.

For a small team with one or two VPS machines, the pitch is one panel for Git or image deploys, databases, domains and S3 backups. The catch, by the project's own documentation, is that the host, the firewall, Docker and the backups remain the operator's job.

This post is a short orientation: what Dokploy does, the high-level steps, what it leaves to you, and where other tools may suit better. It does not tell you to install it, and it does not rank it against alternatives. Detail belongs in the official documentation, which is linked throughout.

Facts are as of 1 January 2027. Versions, prices and advisory counts change, so check the linked pages before you decide.

<figure>
<img src="dokploy-for-small-teams-hero.svg" alt="Illustration: one small server with a control panel, a closed padlock on a port, and a checklist labelled your job." width="1200" height="630" decoding="async" style="max-width:100%;height:auto">
<figcaption>The panel handles deployment. The server around it is still yours.</figcaption>
</figure>

## Key takeaways

- Dokploy describes itself as "a free, self-hostable Platform as a Service (PaaS)" for applications, databases and servers ([README](https://github.com/Dokploy/dokploy/tree/e4e60cf)).
- According to its README and documentation, it automates deploys from Git or Docker images, domains with HTTPS, database backups to S3-compatible storage, and monitoring.
- It does **not** secure the host for you. Its own hardening guide says the host, firewall, Docker daemon and backup storage are the operator's responsibility.
- Control of the Dokploy panel is effectively control of the server, because it drives Docker.
- The project is still 0.x. The latest release was v0.32.2 on 31 December 2026.
- Some features (single sign-on, audit logs, custom roles) need a paid licence.

## What Dokploy is

Under the hood, Dokploy runs as a Node.js service with a web interface and API, a PostgreSQL database and Traefik as the reverse proxy, on top of Docker Swarm. It controls Docker through the Docker socket, or over SSH for remote servers ([architecture](https://docs.dokploy.com/docs/core/architecture)). The company behind it is Dokploy Technology, Inc. The repository was created in April 2024 and had 39,361 GitHub stars on 1 January 2027. Stars measure attention, not adoption or quality.

## The workflow in six high-level steps

The official pages cover each step in detail ([Dokploy docs](https://docs.dokploy.com/docs/core)).

1. **Install it on a Linux server.** The [installation page](https://docs.dokploy.com/docs/core/installation) lists supported systems (Ubuntu LTS, Debian 12 and 13, Fedora, CentOS/RHEL family), requires root access and free ports 80, 443 and 3000, and offers a manual installation route. The documented script runs straight from the internet in a shell, so read it first or use the manual route. Because the installer can install Docker and needs ports 80, 443 and 3000, use a new, dedicated server rather than one that already runs other services.
2. **Open the interface and create a project and environment.**
3. **Add an application** from GitHub, GitLab, Bitbucket, Gitea, another Git repository, a Docker image or an upload. Builds use Nixpacks, Railpack, Heroku or Paketo buildpacks, or a Dockerfile.
4. **Set environment variables and a domain.** HTTPS certificates come from Let's Encrypt through Traefik.
5. **Add a database** (PostgreSQL, MySQL, MariaDB, MongoDB, Redis or libSQL) and set up scheduled [backups](https://docs.dokploy.com/docs/core/backups) to S3-compatible storage, plus notifications.
6. **If needed, add remote servers.** They are independent machines, not a cluster; Swarm nodes add replicas but need a Docker registry, the same CPU architecture and more operational work ([deployment options](https://docs.dokploy.com/docs/core/deployment-options)).

The project also lists preview deployments for GitHub pull requests, one-click rollback, a CLI, a REST API and a TypeScript SDK.

## Why it matters for a small team

For a small team with one or two VPS machines that wants one panel for Git or image deploys, databases, domains and S3 backups, the feature list matches that need, on paper. That is a statement about fit under those conditions, not a claim that it is better than other tools; no independent comparison is cited here.

Memory is the practical constraint. The installation page says a typical Node.js build "can take 1–2 GB of RAM on its own" and that a server short of memory during a build "can freeze". It gives 2 GB RAM and 30 GB disk as a minimum for a few applications, and 4 GB or more with 50 GB or more for production with several applications and databases.

## What stays your job

**Before you expose it to the internet**

- Port 3000 should be "closed to the public internet"; the hardening guide suggests putting the panel behind Traefik with a domain, or behind a VPN.
- Ports published by Docker can bypass the `ufw` firewall unless you use `ufw-docker`.
- Keep secrets out of your repositories and rotate any that leaked; see [Your Secrets Are Probably in Your Repo](/your-secrets-are-probably-in-your-repo/).
- Keep Dokploy updated. The project's [GitHub advisories page](https://github.com/Dokploy/dokploy/security/advisories) lists 135 published advisories (4 in 2025 and 131 in 2026), many about command injection and authorisation between users. Most advisories (83 of 135) name the fixed version. A count of published reports is not a security ranking: for comparison, the equivalent GitHub pages list 79 for Coolify, 53 for Portainer and 6 for Dokku, and the projects differ in size, age and how they publish advisories.
- Docker's documentation says the `docker` group "grants root-level privileges" ([Docker](https://docs.docker.com/engine/install/linux-postinstall/)). Since Dokploy controls Docker, whoever controls the panel effectively controls the host.
- The firewall, the Docker daemon, the host and the backup storage are the operator's responsibility, as the [production hardening guide](https://docs.dokploy.com/docs/core/guides/production-hardening) states.

## How it compares, and when another tool may fit better

Each project describes itself differently. The figures below are the projects' own stated facts, as of 1 January 2027; the last column is interpretation, not a ranking.

| Tool | What its pages and repository show | Possible fit (interpretation) |
|---|---|---|
| [Coolify](https://coolify.io/docs/get-started/installation) | Open source (Apache-2.0), 68,881 stars, v4.7.13. Minimum 2 CPU cores, 2 GB RAM, 10 GB disk. Cloud from $5/month (connects 2 servers, $3 per extra server); self-hosted "free forever". Its Docker Swarm documentation page is titled "Docker Swarm (Deprecated)". | Wanting a project with more GitHub stars (attention, not quality). |
| [Dokku](https://dokku.com/docs/getting-started/installation/) | MIT, 32,290 stars, v0.38.34. "The smallest PaaS implementation you've ever seen". Minimum 1 GB RAM with the Docker scheduler. | A command-line, minimal setup. |
| [CapRover](https://caprover.com/docs/get-started.html) | Apache-2.0, 15,224 stars, v1.17.0. Uses Docker Swarm and nginx. At least 1 GiB RAM and 5 GiB disk, plus a domain with wildcard DNS. | A small server, with a custom domain and wildcard DNS. |
| [Portainer](https://www.portainer.io/pricing) | A container management interface (Docker, Swarm, Podman, Kubernetes), not a Git-to-deploy PaaS. Community Edition is free; its README says it is meant for homelab and non-production use, without support. Business Edition from $1,045 a year for 5 nodes. | Managing containers you already run. |

Dokploy Cloud, which includes the server, is listed at $19.99 a month (1 vCPU, 2 GB RAM, 50 GB disk) up to $159.99 (8 vCPU, 16 GB, 320 GB), with extra transfer at $0.03 per GB ([pricing](https://dokploy.com/pricing)). Because the plans bundle different things, the prices above are not a like-for-like comparison: Dokploy Cloud includes the server, while Coolify Cloud connects servers you already have. A managed PaaS is another option if you do not want to run servers at all.

## Limits and licence

- **Version.** Dokploy is 0.x, with between 2 and 12 releases a month since May 2024.
- **Scale.** The documentation recommends starting with one server and adding capacity vertically; it calls that the recommended starting point.
- **Licence (paraphrased; the licence files are linked in the sources).** It is open-core. Code outside the `/proprietary` folder is Apache License 2.0; the `/proprietary` folder is under the Dokploy Source Available License (DSAL) 1.0, which requires a valid commercial agreement for production use. Enterprise features (SSO via OIDC or SAML, SCIM, audit logs, custom roles, whitelabelling, SLA and priority support) need a licence key; see the [self-hosted restrictions](https://docs.dokploy.com/docs/core/enterprise/self-hosted-restrictions) page.
- **Figures.** Stars, versions, prices and advisory counts are snapshots from 1 January 2027.

## About this piece

This is a reading of public documentation and repository pages, with commentary. Drafts on this blog are prepared with the help of AI tools, as the About page says. Sources (accessed 28 December 2026, re-checked 1 January 2027): [Dokploy repository](https://github.com/Dokploy/dokploy/tree/e4e60cf) (README, LICENSE.MD, LICENSE_PROPRIETARY.md, commit e4e60cf; release v0.32.2), [Dokploy documentation](https://docs.dokploy.com/docs/core), [Dokploy pricing](https://dokploy.com/pricing), the official pages and README files of Coolify, CapRover, Dokku and Portainer linked above, and [Docker documentation](https://docs.docker.com/engine/install/linux-postinstall/).
