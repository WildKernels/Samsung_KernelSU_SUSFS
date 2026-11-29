<div align="center">

<img src="./assets/hero.svg" alt="Samsung S25 BakaSU kernel" width="100%">

# SamsungS25BakaSu_SUSFS

**A custom Samsung Galaxy S25 kernel build**

BakaSU integration · SUSFS · NoMount · additional kernel features

</div>

---

<div align="center">

| PROJECT | DEVICE | BUILD | ANDROID |
|:---:|:---:|:---:|:---:|
| **BAKASU** | **GALAXY S25** | **BAZEL** | **ONE UI 8** |

</div>

## Overview

**SamsungS25BakaSu_SUSFS** is a custom Samsung kernel project based on the [WildKernels Samsung KernelSU/SUSFS project](https://github.com/WildKernels/Samsung_KernelSU_SUSFS).

The repository keeps the upstream WildKernels GitHub Actions while replacing the KernelSU setup action with a custom **BakaSU** setup. The build workflow combines the selected kernel source branch with the enabled patches and integrations, then produces an AnyKernel3 flashable artifact.

> This README describes the options and behavior visible in this repository's workflow configuration. Individual patch implementation details are maintained by their respective upstream projects.

## Feature set

<img src="./assets/feature-grid.svg" alt="Kernel feature overview" width="100%">

The available integrations are controlled by workflow inputs. Not every feature is necessarily enabled in every build.

| Feature | Description |
|---|---|
| **BakaSU** | Root solution integration |
| **SUSFS** | SUSFS integration |
| **NoMount** | NoMount patch integration |
| **BBG** | BBG integration |
| **Unicode Fix** | Unicode-related fix integration |
| **Droidspaces** | Droidspaces integration |
| **NTSync** | NTSync integration |
| **BBRv3** | BBRv3 congestion-control integration |
| **IPv6 NAT / IP Set** | Network-related integration |
| **TTL** | TTL-related option |
| **Optimization** | Optional optimization patches |
| **LTO** | Link-time optimization selection |

## Build flow

<img src="./assets/build-flow.svg" alt="Build workflow diagram" width="100%">

The automated workflow checks for a new BakaSU revision. When a new revision is detected, it triggers the configured kernel build workflow. The build then prepares the kernel source, applies the selected integrations, compiles the kernel and packages the output as an AnyKernel3 artifact.

## Device and build target

| Item | Value |
|---|---|
| Device target | `SM-S931B` |
| Branch | `SM-S931B-Oneui8` |
| Build system | Bazel |
| Android skin | One UI 8 |
| Output | AnyKernel3 flashable package |

## Building

Builds can be started using the repository's GitHub Actions workflows.

1. Open the **Actions** tab.
2. Select the manual build workflow.
3. Choose the target branch and build options.
4. Start the workflow and wait for the build to finish.
5. Download the generated artifact from the workflow run.

The automatic BakaSU workflow checks upstream for a new BakaSU commit and starts a build when it detects an update.

## Installation

1. Read the device-specific installation and recovery instructions before proceeding.
2. Verify that the package is built for your exact device model and firmware.
3. Keep a copy of your original boot image and a reliable recovery method.
4. Flash only if you understand the risks and have confirmed the package is suitable for your device.

**Do not flash a build intended for a different device or firmware.**

## Disclaimer

This project is provided **as is**, without warranty. Kernel modification and flashing can cause boot loops, data loss, device malfunction or other damage. You are responsible for verifying compatibility and understanding the recovery procedure before installing.

## Credits

- [WildKernels](https://github.com/WildKernels/Samsung_KernelSU_SUSFS) — upstream project and workflow foundation
- [BakaSU](https://github.com/Baka-SU/BakaSU) — BakaSU integration
- The respective upstream projects and maintainers of the included kernel integrations

---

<div align="center">

**SamsungS25BakaSu_SUSFS**

*Built for experimentation. Flash responsibly.*

</div>
