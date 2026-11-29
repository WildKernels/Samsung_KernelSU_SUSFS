<div align="center">

<img src="assets/overview.svg" alt="BakaSU SUSFS — expressive monochrome overview for Samsung Galaxy S25" width="100%">

<p>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/actions"><img src="https://img.shields.io/github/actions/workflow/status/Zilibobka228/SamsungS25BakaSu_SUSFS/main.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=BUILD" alt="Build status"></a>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/commits/main"><img src="https://img.shields.io/github/last-commit/Zilibobka228/SamsungS25BakaSu_SUSFS?style=for-the-badge&logo=git&logoColor=white&label=UPDATED" alt="Last commit"></a>
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS"><img src="https://img.shields.io/github/repo-size/Zilibobka228/SamsungS25BakaSu_SUSFS?style=for-the-badge&logo=github&logoColor=white&label=REPOSITORY" alt="Repository size"></a>
</p>

**Custom kernel build setup for Samsung Galaxy S25**  
*SM-S931B · One UI 8 · Android 16 · Linux 6.6 · Bazel*

[Build guide](#build-your-kernel) · [Features](#feature-set) · [Workflow inputs](#workflow-options) · [Safety](#important)

</div>

---

## Project at a glance

| Property | Value |
|---|---|
| Target device | **Samsung Galaxy S25 — SM-S931B** |
| Kernel source branch | `SM-S931B-Oneui8` |
| Android base | Android 16 / One UI 8 |
| Kernel line | Linux 6.6 |
| Build system | Bazel |
| Automation | GitHub Actions |
| Main workflow | `Build Kernels` |

> **Device scope:** this repository is configured for the Galaxy S25 SM-S931B. It is not a universal Samsung kernel. Do not flash its artifacts on another model or variant.

## Feature set

The main workflow exposes independent switches for the integrations below. The exact contents of a build depend on the options selected for that workflow run.

### Root and filesystem

| Component | What it provides |
|---|---|
| **KernelSU-Next (KSUN)** | Kernel-side root integration. The workflow pulls the configured KernelSU-Next fork. |
| **SUSFS** | SUSFS kernel patches and inline-hook integration. |
| **NoMount** | Optional NoMount integration. |
| **BBG** | Baseband-guard integration. |
| **Unicode fix** | Unicode-related path-handling changes. |

### System and compatibility

| Component | What it provides |
|---|---|
| **Droidspaces** | Droidspaces support. |
| **NTsync** | Synchronization primitives compatible with the Windows NT kernel API. |
| **Optimization patches** | Optional kernel tuning patches from the configured patch source. |

### Networking

| Component | What it provides |
|---|---|
| **TCP BBRv3** | Alternative TCP congestion-control implementation. |
| **CAKE / PIE qdisc** | Queueing-discipline support included with the BBRv3 feature description. |
| **IPv6 NAT / IP Set** | Optional IPv6 NAT and IP set support. |
| **TTL** | TTL target support. |

<div align="center">

<img src="assets/badges.svg" alt="Device and build platform badges" width="100%">

</div>

## Build your kernel

Builds are started manually from GitHub Actions.

<div align="center">

<img src="assets/build-flow.svg" alt="Build flow: source, patches, configuration, Bazel build and artifact" width="100%">

</div>

1. Open the repository's [**Actions**](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/actions) tab.
2. Select **Build Kernels**.
3. Choose **Run workflow**.
4. Select the release type, LTO option and optional integrations.
5. Start the workflow and wait for the Samsung build job to complete.
6. Open the completed run and download the artifact ending in `-AnyKernel3`.

### Workflow options

The following inputs are declared by `.github/workflows/main.yml`.

| Input | Default | Available values / meaning |
|---|:---:|---|
| Release type | `Actions` | `Actions`, `Pre-Release`, `Release` |
| LTO | `default` | `default`, `thin`, `full` |
| KSUN | On | KernelSU-Next integration |
| SUSFS | On | SUSFS patches and hooks |
| NoMount | On | NoMount integration |
| BBG | On | Baseband-guard |
| Unicode fix | On | Unicode path fix |
| Droidspaces | On | Droidspaces support |
| NTsync | On | NT-compatible sync primitives |
| BBRv3 | On | BBRv3 and related qdisc support |
| IPv6 NAT | On | IPv6 NAT and IP Set |
| Optimization | On | Kernel optimization patches |
| TTL | On | TTL target support |

**Artifact naming:** the build workflow produces an artifact ending in `-AnyKernel3`. Download the artifact from the exact run you configured; do not assume every build contains the same options.

## Automated BakaSU update build

A separate manually dispatched workflow, **Auto Build on BakaSU Update**, checks the upstream BakaSU HEAD against `.last_bakasu_sha`. When the upstream SHA changes, it records the new SHA and starts the Samsung SM-S931B build using that workflow's configured feature set.

This automation is separate from the regular **Build Kernels** workflow.

## Installation and compatibility notes

- Confirm that the device is exactly **SM-S931B** before proceeding.
- Read the release notes and verify the feature configuration used for the selected artifact.
- Keep a complete backup and a tested recovery path before modifying boot-related partitions.
- Never flash an artifact built for a different device, kernel branch or configuration.
- Follow the installation instructions supplied with the specific release and its AnyKernel3 package.

## Important

<div align="center">

**UNOFFICIAL SOFTWARE · USE AT YOUR OWN RISK**

</div>

Kernel modification and flashing can cause bootloops, data loss or a device that requires recovery or service. You are responsible for checking compatibility, maintaining backups and understanding the recovery procedure before installation.

No performance, battery-life, root-hiding or compatibility result is guaranteed. Optional components are not necessarily enabled in every artifact. Always check the workflow run and release notes for the exact build configuration.

## Credits and upstream projects

This build integrates or uses work from the projects below. Please read their documentation, licenses and upstream notices.

- [BakaSU](https://github.com/Baka-SU/BakaSU)
- [KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next)
- [SUSFS](https://gitlab.com/simonpunk/susfs4ksu)
- [Baseband-guard](https://github.com/vc-teahouse/Baseband-guard)
- [NoMount](https://github.com/maxsteeel/nomount)
- [Droidspaces](https://github.com/ravindu644/Droidspaces-OSS)
- [Wild Kernels kernel patches](https://github.com/WildKernels/kernel_patches)

Thanks to the maintainers and contributors of the upstream projects.

---

<div align="center">

**Made for the Galaxy S25 SM-S931B.**

</div>
