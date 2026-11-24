# DevOps Engineer Business Card & Sandbox

A hands-on DevOps practice repository: infrastructure automation with Ansible, CI/CD with GitHub Actions, and a personal business card web page.

## Project Overview
This repository is a sandbox for practicing Linux host configuration, automation and deployment, plus a static site that serves as a DevOps engineer business card.

## Features
* **Interactive Web Page**: HTML5/CSS3 landing page styled with custom fonts (JetBrains Mono, Syne).
* **Automated CI/CD**: Automated deployment pipeline configured via GitHub Actions (`.github/workflows`).
* **Container & Web Hosting Ready**: Lightweight static frontend ready for Nginx/Apache or Docker containerization.

## Tech Stack
* **Frontend**: HTML5, CSS3
* **Automation**: GitHub Actions
* **Configuration management**: Ansible (playbooks, roles, handlers, templates, vault)
* **Lab**: Proxmox and Vagrant (Debian/Ubuntu hosts)

## Repository Structure
* `src/` - static business card site (HTML/CSS), published to GitHub Pages
* `ansible/` - inventory, group_vars/host_vars, playbooks and roles (e.g. `sshd`)
* `.github/workflows/` - GitHub Actions deployment pipeline
