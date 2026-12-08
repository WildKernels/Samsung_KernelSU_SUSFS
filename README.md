# BakaSU kernel for Samsung Galaxy S25

Device-specific kernel build project for **Samsung Galaxy S25 SM-S931B**, targeting **One UI 8 / Android 16** and the Samsung GKI 6.6 kernel source family.

The kernel is built from a pinned Samsung source revision, integrated with **BakaSU** (not KernelSU-Next), and packaged as an AnyKernel3 ZIP. Optional features are applied only when selected in GitHub Actions.

> [!WARNING]
> This is a device-specific custom kernel. Do not flash it on the S25 Ultra, S25+, another model, or an unrelated firmware branch. A failed kernel flash can prevent boot. Keep a stock boot image and a reliable recovery method before testing.

## Target device

| Item | Target |
| --- | --- |
| Device | Samsung Galaxy S25 |
| Exact model | SM-S931B |
| Firmware family | One UI 8 |
| Android version | 16 |
| Linux kernel line | 6.6 |
| GKI source family used for SUSFS | Android 15 / 6.6 |
| Architecture | arm64 |
| Build system | Samsung Bazel wrapper |

The Android 15 label in the SUSFS branch name identifies the GKI 6.6 source family; it does not mean the phone is intended to run Android 15.

## Root and filesystem integration

- **BakaSU** is integrated into the kernel as the root solution. The normal workflow uses a pinned BakaSU main revision; the separate DEV workflow uses a pinned dev revision.
- A minimal Samsung KDP compatibility shim is included for the SM-S931B vendor Wi-Fi/Bluetooth module ABI.
- **SUSFS** uses the matching gki-android15-6.6 branch and BakaSU inline hooks.
- **Original NoMount v2.3.1** is integrated into the kernel. Its matching metamodule ZIP is downloaded separately and SHA-256 verified.
- SUSFS and NoMount require BakaSU to be enabled in the build. The workflow checks this before building.
- The old NoMount Suite / Prism package is not part of this build path. Replace it with the matching Original NoMount metamodule; do not keep both installed.

## Optional kernel features

- Baseband Guard
- Unicode path fix
- DroidSpaces kernel support
- NTSync
- BBRv3 and queue disciplines
- IPSet and IPv6 NAT
- TTL target support
- Device patch set from WildKernels/kernel_patches

These options are not assumed to be compatible with other Samsung devices. The workflow intentionally accepts only the configured SM-S931B One UI 8 source branch.

## Reproducible source revisions

The file .github/config/versions.env pins:
- Samsung kernel source commit for SM-S931B-Oneui8
- BakaSU main and dev commits
- kernel patch collection
- AnyKernel3
- Baseband Guard
- Original NoMount source commit and release ZIP checksum

SUSFS is selected by the matching GKI family branch (gki-android15-6.6). Its exact fetched commit is recorded in the build diagnostics artifact.

The automatic BakaSU update workflow checks the upstream main branch every 30 minutes. It builds the exact detected commit and records it as processed only after a successful kernel build. A failed build therefore does not silently mark an unbuilt BakaSU revision as completed.

## Build instructions

1. Open **Actions** in this repository.
2. Select **Build Samsung Galaxy S25 Kernel**.
3. Keep BakaSU enabled when using SUSFS or NoMount.
4. Select the optional features you need.
5. Start the build and wait for all jobs to finish successfully.
6. Download the AnyKernel3 artifact. If NoMount is enabled, also download the separate Original NoMount v2.3.1 metamodule artifact.
7. Read the Build Diagnostics artifact before flashing.

The build now fails if the compiler returns an error, a required patch is rejected, the final kernel image is missing, or the embedded kernel configuration does not contain the requested BakaSU/SUSFS/NoMount symbols.

## Installation notes

1. Confirm the phone is **SM-S931B** and the firmware matches the supported One UI 8 source branch.
2. Flash the matching AnyKernel3 ZIP using a compatible kernel flasher.
3. If NoMount is enabled, install the Original NoMount v2.3.1 metamodule ZIP through BakaSU, replacing the previous NoMount Suite package.
4. Reboot and verify that the phone boots, BakaSU Manager obtains root, and the selected modules load.
5. Keep the stock boot image until the custom kernel has been verified on-device.

## Diagnostics

Each build publishes a Build-Diagnostics artifact containing:
- exact source commits used;
- selected device and kernel family;
- requested integrations;
- final kernel image SHA-256;
- a concise build summary.

Rejected patch files are uploaded separately. A successful GitHub job alone is not a substitute for verifying that the kernel boots on the actual SM-S931B device.

## Upstream projects

- [BakaSU](https://github.com/Baka-SU/BakaSU)
- [SUSFS](https://gitlab.com/simonpunk/susfs4ksu)
- [Original NoMount](https://github.com/maxsteeel/nomount)
- [WildKernels Samsung kernel sources](https://github.com/WildKernels/Samsung_Kernels)
- [WildKernels kernel patches](https://github.com/WildKernels/kernel_patches)
- [AnyKernel3](https://github.com/WildKernels/AnyKernel3)
- [Baseband Guard](https://github.com/vc-teahouse/Baseband-guard)
- [DroidSpaces](https://github.com/ravindu644/Droidspaces-OSS)

## Licensing

This repository incorporates and modifies upstream projects with their own licenses. Preserve the applicable upstream license notices when redistributing source or binaries. No new project-wide license is declared here because the combined source tree contains components under different licensing terms.
