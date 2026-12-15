# Linux Fundamentals Semester Project — Deploy and Harden Portfolio Website on AWS

- **Name:** Muhammad Sikandar Nazir
- **Roll Number:** 70182063
- **Program:** BS Robotics & Artificial Intelligence (BSRAI — 4th Semester)
- **Institution:** Department of Intelligent Systems, The University of Lahore
- **Instructor:** Umaira Ahmad Sial
- **Live Server IP:** http://51.21.197.90

## Architecture Overview
Internet User -> AWS Security Group (Ports 22, 80) -> EC2 Ubuntu 24.04 LTS (UFW, SSH Keys Only, Unattended-Upgrades, Lynis) -> Docker Container (nginx:alpine on Port 80) -> cron + Bash Scripts (deploy.sh, healthcheck.sh, backup.sh)

## Repository Structure
- site/ : Static 4-page portfolio (index.html, about.html, projects.html, contact.html, style.css, avatar.svg, health.txt)
- Dockerfile : Lightweight nginx:alpine container image definition (mysite:1.0)
- .dockerignore & .gitignore : Excludes sensitive keys (*.pem), .env, logs, and internal files
- scripts/deploy.sh : Builds image, replaces old container, and verifies deployment health
- scripts/healthcheck.sh : Checks HTTP 200 status on /health.txt and logs timestamped results
- scripts/backup.sh : Archives site/ into ~/backups (tar.gz) and retains only the last 3 backups

## Setup & Deployment
1. Run ./scripts/deploy.sh to build and start the container.
2. Run ./scripts/backup.sh to create a timestamped backup.
