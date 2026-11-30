<p align="center">
  <img src="assets/overview.svg" alt="BakaSu SUSFS — Samsung Galaxy S25" width="100%">
</p>

<p align="center">
  <img src="assets/badges.svg" alt="Android 16, One UI 8, Linux 6.6.77 and Bazel" width="100%">
</p>

<p align="center">
  <img src="assets/build-flow.svg" alt="Animated atlas of all BakaSu features and kernel patches" width="100%">
</p>

# BakaSu SUSFS — Samsung Galaxy S25

A Samsung Galaxy S25 kernel build based on the WildKernels Samsung KernelSU/SUSFS project, targeting **SM-S931B (One UI 8)**. The build workflow uses **Bazel** and integrates root-management, SUSFS, system, and networking patches.

> [!WARNING]
> Flashing a custom kernel carries risk. Back up your data, keep a known-good boot image available, and make sure the build matches your exact device and firmware. You are responsible for any damage or data loss.

## Kernel base

| Item | Target |
|---|---|
| Device | Samsung Galaxy S25 — SM-S931B |
| Firmware branch | One UI 8 |
| Android | 16 |
| Kernel | Linux 6.6.77 |
| Build system | Bazel |
| LTO | Workflow default (can be changed to Thin or Full) |

## What's included

The workflow currently enables the following integrations by default. They can be toggled in the GitHub Actions workflow inputs before starting a build.

### Root and SUSFS

- **KernelSU-Next** — kernel-based root solution, integrated from the pershoot fork. It provides the kernel side of root access and works with a compatible KernelSU manager.
- **SUSFS** — filesystem and mount-view features intended to make root-related filesystem changes less obvious to applications. The build integrates the SUSFS patches and inline hooks.
- **SUSFS Ptrace Leak Fix** — addresses a ptrace-related information leak associated with root-detection checks.
- **Unicode Fix** — hardens path handling against detection and path tricks involving non-printable Unicode code points.

### Mount and system features

- **NoMount** — mount-management support for compatible mount modules; useful for managing module mounts without relying on the traditional overlay approach.
- **Baseband Guard (BBG)** — adds protection around baseband-related partitions and helps prevent unwanted writes to sensitive modem firmware areas.
- **DroidSpaces** — adds kernel support used by the DroidSpaces container environment.
- **NTSync** — provides NT-compatible synchronization primitives in the kernel, useful for software layers that need Windows NT-style synchronization.

### Networking

- **TCP BBRv3** — an alternative TCP congestion-control algorithm designed to improve throughput and latency on supported networks.
- **CAKE and PIE qdiscs** — additional queueing disciplines for traffic shaping and bufferbloat management.
- **IPSet** — efficient matching of groups of IP addresses and networks, useful for firewall rules.
- **IPv6 NAT** — adds IPv6 network address translation support.
- **TTL target** — enables packet TTL manipulation through the relevant netfilter target.

### Kernel tuning

- **Optimization patches** — a collection of memory, I/O, CPU-scheduler, networking, and general kernel tuning changes from [WildKernels/kernel_patches](https://github.com/WildKernels/kernel_patches/tree/main/common).
- **LTO** — the workflow supports the default toolchain setting, Thin LTO, and Full LTO. The selected mode can affect build time, binary size, and runtime performance.

## Build configuration

The current Samsung target is `SM-S931B-Oneui8`, built with Bazel. The workflow inputs default to enabling KernelSU-Next, SUSFS, NoMount, BBG, Unicode Fix, DroidSpaces, NTSync, BBRv3, IPv6 NAT/IPSet, TTL, and optimization patches.

The animated feature-and-patch atlas above summarizes every integration documented in this README. Builds can be started from **Actions → Build Kernels → Run workflow**. Choose whether to keep the output as an Actions artifact or publish a pre-release/release, then select the LTO mode and optional integrations.

## Credits

This project builds on the work of:

- [WildKernels/Samsung_KernelSU_SUSFS](https://github.com/WildKernels/Samsung_KernelSU_SUSFS) — Samsung kernel integration and build workflow.
- [KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next) and [pershoot's fork](https://github.com/pershoot/KernelSU-Next).
- [SUSFS](https://gitlab.com/simonpunk/susfs4ksu).
- [NoMount](https://github.com/maxsteeel/nomount).
- [Baseband Guard](https://github.com/vc-teahouse/Baseband-guard).
- [DroidSpaces](https://github.com/ravindu644/Droidspaces-OSS).
- [WildKernels kernel patches](https://github.com/WildKernels/kernel_patches).

## Visual language

The illustrations use a **Liquid Glass-inspired** visual language: luminous ambient color beneath translucent surfaces, rounded floating forms, layered edge highlights, animated specular sweeps, subtle lens distortion, and soft depth shadows. Typography uses Google Sans with system fallbacks. All visible labels, specifications, and descriptions are embedded inside the illustrated glass surfaces. SVG recreates these optical cues with gradients, filters, and motion; it cannot reproduce Apple's native real-time backdrop sampling or device-responsive glass material.

<p align="center">
  <img src="assets/material-shapes.svg" alt="BakaSu Liquid Glass feature cards" width="100%">
</p>
