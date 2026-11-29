<div align="center">

<img src="assets/overview.svg" alt="BakaSU SUSFS — Samsung Galaxy S25 kernel" width="100%">

<p>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/actions"><img src="https://img.shields.io/github/actions/workflow/status/Zilibobka228/SamsungS25BakaSu_SUSFS/main.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=BUILD" alt="Build status"></a>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/commits/main"><img src="https://img.shields.io/github/last-commit/Zilibobka228/SamsungS25BakaSu_SUSFS?style=for-the-badge&logo=git&logoColor=white&label=UPDATED" alt="Last commit"></a>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS"><img src="https://img.shields.io/github/repo-size/Zilibobka228/SamsungS25BakaSu_SUSFS?style=for-the-badge&logo=github&logoColor=white&label=REPOSITORY" alt="Repository size"></a>
</p>

**A custom Samsung Galaxy S25 kernel build setup**  
*SM-S931B · One UI 8 · Android 16 · Linux 6.6 · Bazel*

[Builds](#build-your-kernel) · [Features](#feature-set) · [Configuration](#workflow-options) · [Safety](#important)

</div>

---

<div align="center">

<img src="assets/badges.svg" alt="Project technology badges" width="100%">

</div>

## Project at a glance

| | |
|:--|:--|
| **Device target** | Samsung Galaxy S25 — **SM-S931B** |
| **Source branch** | `SM-S931B-Oneui8` |
| **Android base** | Android 16 / One UI 8 |
| **Kernel line** | Linux 6.6 |
| **Build system** | Bazel |
| **Build automation** | GitHub Actions |

> This repository contains the build automation and integration layer for the target device. It is not a universal Samsung kernel. Do not assume compatibility with other Galaxy models or variants.

## Feature set

The workflow can selectively integrate the following components. Their presence in a release depends on the options selected for that particular run.

### Root and filesystem

| Component | Purpose |
|:--|:--|
| **KernelSU-Next (KSUN)** | Kernel-side root integration. The workflow uses the configured KernelSU-Next source. |
| **SUSFS** | SUSFS kernel patches and inline-hook integration. |
| **NoMount** | Optional NoMount integration. |
| **BBG** | Baseband-guard integration. |
| **Unicode fix** | Unicode-related path handling changes. |

### System and compatibility

| Component | Purpose |
|:--|:--|
| **Droidspaces** | Droidspaces support. |
| **NTsync** | NT-compatible synchronization primitives. |
| **Optimization patches** | Optional kernel tuning patches; the workflow excludes the SM-S711-prefixed branch from this step. |

### Networking

| Component | Purpose |
|:--|:--|
| **TCP BBRv3** | Alternative TCP congestion-control implementation. |
| **IPv6 NAT / IP Set** | Optional IPv6 NAT and IP set support. |
| **TTL** | TTL target support. |

## Build your kernel

Builds are started manually from GitHub Actions.

<div align="center">

<img src="assets/build-flow.svg" alt="Build flow: choose options, run workflow, download artifact" width="100%">

</div>

1. Open the repository's [**Actions**](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/actions) tab.
2. Select **Build Kernels**.
3. Press **Run workflow**.
4. Choose the release type, LTO mode, and optional components.
5. Start the workflow and wait for the Samsung build job to finish.
6. Open the completed run and download the `*-AnyKernel3` artifact.

### Workflow options

The manual workflow currently exposes these settings:

| Input | Default | Notes |
|:--|:--:|:--|
| Release type | `Actions` | `Actions`, `Pre-Release`, or `Release` |
| LTO | `default` | `default`, `thin`, or `full`; the build workflow forces `default` for Linux 6.6 |
| KSUN | On | KernelSU-Next integration |
| SUSFS | On | SUSFS patches |
| NoMount | On | NoMount integration |
| BBG | On | Baseband-guard |
| Unicode fix | On | Unicode fix |
| Droidspaces | On | Droidspaces support |
| NTsync | On | NTsync support |
| BBRv3 | On | TCP BBRv3 |
| IPv6 NAT | On | IPv6 NAT and IP Set |
| Optimization | On | Optimization patches |
| TTL | On | TTL target support |

**Artifact naming:** the workflow creates an artifact ending in `-AnyKernel3`. Use the artifact from the exact run you configured; do not assume every build contains the same options.

## Automated BakaSU update build

The repository also includes a manually dispatched **Auto Build on BakaSU Update** workflow. It checks the upstream BakaSU HEAD against `.last_bakasu_sha`; when the SHA changes, it records the new SHA and starts the Samsung SM-S931B build with the workflow's configured feature set.

This automation is separate from the regular **Build Kernels** workflow.

## Installation notes

- Confirm the exact device model before flashing. This project targets **SM-S931B**.
- Read the release notes and verify the selected build's feature configuration.
- Keep a complete backup and a known recovery path before modifying boot-related partitions.
- Do not flash an artifact built for a different device, kernel branch, or configuration.
- Follow the installation instructions supplied with the specific release and its AnyKernel3 package.

## Important

<div align="center">

**UNOFFICIAL SOFTWARE · USE AT YOUR OWN RISK**

</div>

Kernel modification and flashing can cause bootloops, data loss, or a device that requires recovery or service. You are responsible for checking compatibility, maintaining backups, and understanding the recovery procedure before installation.

No performance, battery-life, root-hiding, or compatibility result is guaranteed. Optional components are not necessarily enabled in every artifact. Check the workflow run and release notes for the exact build configuration.

## Credits and upstream projects

This build integrates or uses work from the projects below. Please read their documentation and licenses:

- [BakaSU](https://github.com/Baka-SU/BakaSU)
- [KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next)
- [SUSFS](https://gitlab.com/simonpunk/susfs4ksu)
- [Baseband-guard](https://github.com/vc-teahouse/Baseband-guard)
- [NoMount](https://github.com/maxsteeel/nomount)
- [Droidspaces](https://github.com/ravindu644/Droidspaces-OSS)
- [WildKernels kernel patches](https://github.com/WildKernels/kernel_patches)

---

<div align="center">

**SAMSUNG GALAXY S25 · SM-S931B**

<sub>Built with a device-specific workflow. Feature availability is controlled per build.</sub>

</div>
