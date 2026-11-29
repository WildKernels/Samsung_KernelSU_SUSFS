<div align="center">

<img src="assets/hero.svg" alt="Samsung S25 BakaSU SUSFS — monochrome expressive header" width="100%">

# Samsung S25 BakaSU SUSFS

**Custom kernel build for Samsung Galaxy S25 · SM-S931B**

[![Device](https://img.shields.io/badge/device-SM--S931B-111111?style=flat-square)](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS)
[![Kernel](https://img.shields.io/badge/kernel-6.6.77-555555?style=flat-square)](https://github.com/WildKernels/Samsung_Kernels/tree/SM-S931B-Oneui8)
[![Android](https://img.shields.io/badge/Android-16-777777?style=flat-square)](https://www.samsung.com/)
[![One UI](https://img.shields.io/badge/One%20UI-8-222222?style=flat-square)](https://www.samsung.com/)

*A feature-oriented kernel build with KernelSU/BakaSU integration, SUSFS support and optional networking, namespace and compatibility patches.*

</div>

---

## Overview

This repository contains the build workflow and configuration for a custom Samsung Galaxy S25 kernel. The workflow targets the **SM-S931B** device and uses the Samsung kernel source branch **`SM-S931B-Oneui8`**, with a **Bazel**-based build.

<img src="assets/shapes.svg" alt="Monochrome expressive geometric shapes" width="100%">

## Platform

| Component | Target |
|---|---|
| Device | Samsung Galaxy S25 — SM-S931B |
| One UI generation | One UI 8 |
| Android generation | Android 16 |
| Kernel source branch | `SM-S931B-Oneui8` |
| Linux kernel version | 6.6.77 |
| Build system | Bazel |

## Features

The build workflow contains configurable feature groups. Availability in a particular image depends on the selected workflow options and the patches/configuration successfully applied for that run.

### Root and kernel integration

- **BakaSU / KernelSU integration** — root solution setup through the BakaSU installation script.
- **SUSFS** — filesystem-related concealment and compatibility patch set.
- **NoMount** — optional mount-related integration.
- **BBG** — optional feature switch exposed by the build workflow.
- **KPM** — kernel patch module support where enabled by the selected configuration.

### Compatibility and Android features

- **Unicode Fix** — compatibility patch for Unicode-related bypass handling on supported kernel versions.
- **Droidspaces** — namespace and IPC-related configuration, including SYSVIPC, POSIX message queues and namespace options.
- **NTSync** — optional NTSync integration.
- **OverlayFS** — overlay filesystem support when enabled.
- **TMPFS XATTR / POSIX ACL** — filesystem capability options exposed by the configuration.

### Networking

- **IPv6 NAT** — IPv6 NAT and masquerading support.
- **IP Set** — IP set framework and related configuration options.
- **TTL / HL targets** — IPv4 TTL and IPv6 Hop Limit netfilter targets.
- **BBRv3** — optional TCP congestion-control integration.
- **FQ-CoDel** — fair-queueing and active queue management support.
- **CAKE / PIE** — queue-management options where present in the selected kernel configuration.

These options are not all enabled in every build. Network behavior also depends on the active kernel config, userspace tools, carrier/network and device environment.

## Performance-oriented configuration

<img src="assets/feature-grid.svg" alt="Monochrome feature overview" width="100%">

The workflow includes a set of general-purpose kernel configuration and patch options:

- **`CONFIG_HZ=300`** — 300 Hz timer frequency (a tick interval of approximately 3.33 ms); this is not the display refresh rate and does not directly raise FPS.
- **MGLRU** — Multi-Gen LRU memory reclaim support.
- **LZ4 ZRAM** — LZ4 compression option for ZRAM.
- **eBPF / BPF JIT** — programmable BPF support and JIT compilation options.
- **FTRACE / Uprobe Events** — tracing and instrumentation facilities.
- **Memory and string routines** — optimization patches/options affecting memory operations, prefetching and `memcmp`.
- **Filesystem tuning** — F2FS/ext4-related tuning options.
- **CPU frequency support** — cpufreq-related configuration and helpers.
- **Power-management options** — wakelock/suspend-related tuning.
- **Other low-level options** — page alignment, integer square-root and socket-memory-related changes where included by the workflow.

These are kernel-level configuration choices, not a promise of higher benchmark scores or sustained gaming FPS. Actual results depend on thermal limits, scheduler behavior, firmware, workload and the exact build configuration.

## Build workflow

<img src="assets/build-flow.svg" alt="Build workflow diagram" width="100%">

The repository automates the following high-level steps:

1. Select the Samsung kernel source branch for the target device.
2. Apply the selected KernelSU/BakaSU and SUSFS integration.
3. Apply optional feature patches (for example IPv6 NAT, TTL, Droidspaces and Unicode Fix).
4. Configure the kernel options selected for the workflow run.
5. Build the kernel with the Bazel-based build action.
6. Package the output artifact with a name reflecting enabled feature switches.

### Workflow options

The workflow exposes switches for feature groups such as:

`SUSFS` · `BBG` · `UnicodeFix` · `NoMount` · `BakaSU/KSUN` · `Droidspaces` · `NTSync` · `BBRv3` · `IPv6_NAT` · `Optimization` · `TTL` · `LTO`

Not every switch represents a standalone performance optimization. Some add compatibility, root, filesystem, namespace or network functionality.

## Important notes

- The target is **Samsung Galaxy S25 SM-S931B**. Do not flash builds intended for another model.
- Kernel configuration and optional patches can change between workflow runs. Check the build artifact name and workflow inputs for the exact feature set.
- A feature listed here may be optional and is not necessarily active in every published image.
- Root/kernel modifications can cause instability, data loss, boot failure or loss of access to device services. Keep a known-good backup and understand the recovery procedure before flashing.
- This project is provided as-is. You are responsible for testing and using builds safely.

## Credits

> Add project, patch and tool authors here.

- 
- 
- 

---

<div align="center">

<img src="assets/footer.svg" alt="Monochrome abstract footer" width="100%">

**Samsung S25 BakaSU SUSFS** · SM-S931B

</div>
