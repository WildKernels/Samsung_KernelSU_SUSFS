<p align="center">
  <img src="assets/hero.svg" width="100%" alt="BakaSU Samsung Kernel">
</p>

<p align="center">
  <b>A custom Samsung kernel build for the Galaxy S25 series</b><br>
  BakaSU integration · SUSFS · NoMount · additional kernel features
</p>

<p align="center">
  <a href="https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS">
    <img src="https://img.shields.io/badge/PROJECT-SAMSUNG%20S25-222222?style=flat-square&labelColor=111111" alt="Project">
  </a>
  <img src="https://img.shields.io/badge/BUILD-BAZEL-555555?style=flat-square&labelColor=111111" alt="Build system">
  <img src="https://img.shields.io/badge/ANDROID-ONE%20UI%208-777777?style=flat-square&labelColor=111111" alt="One UI 8">
  <img src="https://img.shields.io/badge/STYLE-MONOCHROME-999999?style=flat-square&labelColor=111111" alt="Monochrome">
</p>

---

## Overview

**SamsungS25BakaSu_SUSFS** is a custom Samsung kernel project based on the [WildKernels Samsung KernelSU/SUSFS project](https://github.com/WildKernels/Samsung_KernelSU_SUSFS).

The repository keeps the upstream WildKernels GitHub Actions while replacing the KernelSU setup action with a custom **BakaSU** setup. The build workflow combines the selected kernel source branch with the enabled patches and integrations, then produces an AnyKernel3 flashable artifact.

> This README describes the options and behavior visible in this repository's workflow configuration. Individual patch implementation details are maintained by their respective upstream projects.

## Feature set

The following integrations are enabled by default in the manual build workflow and in the automatic BakaSU-triggered build.

| Component | Description |
|---|---|
| **BakaSU** | KernelSU integration installed from the Baka-SU upstream setup script. |
| **SUSFS** | SUSFS kernel patches and integration, including the SUSFS-related inline-hook feature described by the upstream release configuration. |
| **NoMount** | NoMount integration. |
| **BBG** | Baseband-guard integration. |
| **Unicode Fix** | Helps prevent path traversal and related detections using non-printable Unicode code points, as described in the upstream release configuration. |
| **Droidspaces** | Droidspaces support. |
| **NTSync** | High-performance, low-latency synchronization primitives compatible with the Windows NT kernel API. |
| **TCP BBRv3** | BBRv3 TCP congestion-control support. |
| **CAKE / PIE qdisc** | Additional network scheduler support listed with the BBRv3 feature set in the upstream release configuration. |
| **IP Set / IPv6 NAT** | IP set and IPv6 NAT support for additional networking and firewall capabilities. |
| **TTL Target** | TTL target support for network packet handling. |
| **Optimization patches** | General memory, I/O, CPU scheduler, network and other tuning patches from the WildKernels common patch collection. |

### Build configuration

- **Target branch:** `SM-S931B-Oneui8`
- **Build type:** `Bazel`
- **LTO:** `default` in the automatic build; manual builds can select `default`, `thin` or `full`.
- **Kernel 6.6:** the workflow forces LTO to `default`.
- **Optimization patches:** applied unless the selected branch starts with `SM-S711`.
- **AnyKernel3:** prepared and uploaded as a build artifact.

## Automatic BakaSU update builds

The repository includes an `auto-bakasu.yml` workflow that checks the latest commit on the `Baka-SU/BakaSU` repository.

An external scheduler (cron-job.org, configured outside this repository) can call this workflow on a 30-minute interval.

```text
cron-job.org
     │
     │ every 30 minutes
     ▼
auto-bakasu.yml
     │
     ▼
Compare latest BakaSU HEAD with .last_bakasu_sha
     │
     ├── No new commit ──► Stop
     │
     └── New commit
             │
             ▼
       Save new BakaSU SHA
             │
             ▼
       Run Samsung kernel build
             │
             ▼
       Set up BakaSU + apply enabled integrations
             │
             ▼
       Build kernel with Bazel
             │
             ▼
       Prepare and upload AnyKernel3 artifact
```

The BakaSU commit is the **trigger** for the automated rebuild. The workflow does not independently poll every integration for updates. Instead, when a new BakaSU commit is detected, the full build runs again and the WildKernels actions execute their configured download and patch steps.

The external cron schedule is not defined in this repository's YAML; it must be configured separately in cron-job.org.

## Build pipeline

The reusable build workflow performs these stages:

1. Checks out this repository and resolves the selected Samsung kernel branch.
2. Detects kernel information and configures the build environment.
3. Frees runner disk space and creates additional swap space for memory-intensive builds.
4. Installs build dependencies and downloads the kernel source.
5. Extracts source archives.
6. Sets up BakaSU and applies the enabled kernel integrations.
7. Applies kernel configuration, naming and ABI export steps.
8. Configures LTO and builds the kernel with the selected build type.
9. Prepares AnyKernel3 and uploads the resulting artifact.
10. Collects `.rej` patch-reject files and creates a build summary for diagnostics.

## Manual builds

Manual builds can be started from the **Actions → Build Kernels → Run workflow** page.

The workflow exposes toggles for:

- BakaSU integration (`ksun`)
- SUSFS
- NoMount
- BBG
- Unicode Fix
- Droidspaces
- NTSync
- BBRv3
- IP Set / IPv6 NAT
- Optimization patches
- TTL support

It also exposes the LTO selection:

- `default`
- `thin`
- `full`

The default values in the workflow enable the listed integrations.

## Build outputs

The build workflow uploads:

- **AnyKernel3** — the prepared flashable package.
- **Misc artifacts** — available kernel images or boot images, depending on which files are produced.
- **Rejected Patches** — collected `.rej` files and their corresponding original files when present.
- **Build Summary** — a report of build artifacts and diagnostic information.

A successful workflow run does not by itself prove that every patch applied cleanly. Check the build log and the **Rejected Patches** artifact for `.rej` files.

## Installation

1. Read the device-specific instructions and release notes before flashing.
2. Download the AnyKernel3 artifact from the corresponding GitHub Actions run or release.
3. Keep a backup of important data and a known-good boot image.
4. Flash only if the package is intended for your exact device and firmware.
5. Reboot and verify that the device starts normally.

**Do not flash a kernel built for a different device or firmware target.** If you are unsure whether a build matches your device, do not install it.

## Disclaimer

This project is provided for testing, development and educational purposes. Flashing a custom kernel can cause boot failures, data loss or other device issues. You are responsible for verifying device compatibility and maintaining backups. The maintainers are not responsible for damage caused by use of this software.

## Credits

- **[WildKernels](https://github.com/WildKernels/Samsung_KernelSU_SUSFS)** — original Samsung kernel workflow and integrations used as the project foundation.
- **[Baka-SU](https://github.com/Baka-SU/BakaSU)** — BakaSU kernel integration.
- **[SUSFS4KSU](https://gitlab.com/simonpunk/susfs4ksu)** — SUSFS.
- **[NoMount](https://github.com/maxsteeel/nomount)** — NoMount integration.
- **[Baseband-guard](https://github.com/vc-teahouse/Baseband-guard)** — BBG.
- **[Droidspaces](https://github.com/ravindu644/Droidspaces-OSS)** — Droidspaces support.
- **[WildKernels kernel_patches](https://github.com/WildKernels/kernel_patches/tree/main/common)** — common optimization patches.
- **[KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next)** — upstream project lineage referenced by the inherited workflow.

Additional thanks to the maintainers of the individual patches and tools integrated into the build.

---

<p align="center">
  <sub>Built with a focus on a clean kernel tree, reproducible automation and a minimal monochrome design.</sub>
</p>
