<div align="center">

<img src="assets/hero.svg" width="100%" alt="Abstract monochrome hero artwork">

# SamsungS25BakaSu_SUSFS

**Samsung Galaxy S25 · SM-S931B · BakaSU · SUSFS**

<img src="assets/badges.svg" width="100%" alt="Abstract monochrome decorative shapes">

</div>

---

<table>
<tr>
<td width="58%" valign="top">

## ◯ Overview

**SamsungS25BakaSu_SUSFS** is a custom kernel build for the **Samsung Galaxy S25 (SM-S931B)**, based on the [WildKernels Samsung KernelSU/SUSFS](https://github.com/WildKernels/Samsung_KernelSU_SUSFS) build system and Samsung kernel sources.

This fork changes the root integration to **BakaSU** and adds a small set of target kernel configuration changes (including the 300 Hz timer, MGLRU, LZ4 ZRAM, eBPF/tracing and FQ-CoDel settings). The broader optimization patch action and optional integration actions are inherited from the WildKernels build framework. Optional integrations are controlled by GitHub Actions inputs; the exact contents of a build depend on which options are enabled.

</td>
<td width="42%" valign="top">

<img src="assets/decor-circles.svg" width="100%" alt="Monochrome circular decorative artwork">

## ◌ Device & platform

| Setting | Value |
|:--|:--|
| Device | Samsung Galaxy S25 |
| Model | `SM-S931B` |
| Kernel source branch | `SM-S931B-Oneui8` |
| Kernel | `6.6.77` |
| Android mapping | `Android 15`* |
| Samsung UI | `One UI 8` |
| Build system | Bazel |
| Architecture | ARM64 |
| Package | AnyKernel3 |

</td>
</tr>
</table>

<sub>*The repository's kernel-info action maps kernel `6.6` to the `android15` SUSFS/kernel patch family. The Android label here reflects that build mapping; check the firmware/build fingerprint of the installed ROM for the exact device OS version.</sub>

## Kernel features

<img src="assets/feature-cards.svg" width="100%" alt="Abstract feature card shapes">

### Root, filesystem and security

| Feature | Integration / configuration |
|:--|:--|
| **BakaSU** | BakaSU setup script is used instead of the upstream KernelSU-Next setup. `CONFIG_KSU` is enabled. The injected KSU version code is generated dynamically from the fetched BakaSU `main` revision (`30700 + commit count`); it is not a fixed release number. |
| **SUSFS** | SUSFS patch set for `android15-6.6`, including kernel patch files and `CONFIG_KSU_SUSFS`. The build action clones the matching `gki-android15-6.6` branch and applies the repository's SUSFS integration steps. |
| **NoMount** | NoMount setup script integration and `CONFIG_NOMOUNT`. |
| **BBG** | Baseband-guard integration, `CONFIG_BBG`, and registration in the LSM configuration. |
| **Unicode Fix** | Kernel-version-specific Unicode bypass fix (`6.1+` patch for this 6.6 kernel family). |
| **KPM support** | `CONFIG_KPM`, `CONFIG_KALLSYMS` and `CONFIG_KALLSYMS_ALL` are enabled. This is configuration support; actual module compatibility depends on the device/kernel and must not be assumed. |
| **Mount support** | `CONFIG_OVERLAY_FS`, `CONFIG_TMPFS_XATTR` and `CONFIG_TMPFS_POSIX_ACL` are enabled. |
| **Samsung security compatibility** | For the `SM-S931B` target, the generic Knox/RKP/DEFEX/PROCA/FIVE/KDP-disable block is explicitly skipped by the config action. When SUSFS is enabled, the BakaSU setup action disables the BakaSU Samsung KDP/RKP/DEFEX/NO_PATCH_TEXT compatibility options. |

### Performance, memory and scheduler tuning

| Feature / patch | What the build applies |
|:--|:--|
| **300 Hz kernel timer** | Enables `CONFIG_HZ_300`, disables the 250/1000 Hz choices and sets `CONFIG_HZ=300`. This is the kernel timer tick frequency, **not** the display refresh rate. |
| **MGLRU** | Enables `CONFIG_LRU_GEN` and `CONFIG_LRU_GEN_ENABLED` (Multi-Gen LRU page-reclaim framework). |
| **LZ4 ZRAM** | Selects LZ4 as the default ZRAM compression algorithm and enables LZ4 crypto support. |
| **eBPF / tracing** | Enables BPF, BPF syscall, BPF JIT, Uprobe Events and FTRACE. |
| **Optimized memory operations** | `optimized_mem_operations.patch`; memory prefetch tuning (`mem_opt_prefetch.patch`); cache-pressure reduction (`reduce_cache_pressure.patch`, when not excluded by branch conditions). |
| **Structure / alignment** | `file_struct_8bytes_align.patch`; `clear_page_16bytes_align.patch` (with kernel-version-specific adaptation). |
| **memcmp** | Applies the appropriate optimized `memcmp` patch for the kernel version / platform path. |
| **Integer math** | `int_sqrt.patch`. |
| **Garbage collection** | `reduce_gc_thread_sleep_time.patch` on applicable branches. |
| **Wake locks / suspend** | `add_timeout_wakelocks_globally.patch`; `reduce_freeze_timeout.patch`; branch-aware `avoid_extra_s2idle_wake_attempts` patch (One UI 8.5 has a dedicated variant). |
| **F2FS** | `f2fs_reduce_congestion.patch` and `f2fs_enlarge_min_fsync_blocks.patch`. |
| **ext4** | `increase_ext4_default_commit_age.patch`. |
| **CPU frequency / topology** | `add_limitation_scaling_min_freq.patch`, `re_write_limitation_scaling_min_freq.patch`, `adjust_cpu_scan_order.patch` and `use_unlikely_wrap_cpufreq.patch`. |
| **Memory/cache behaviour** | `disable_cache_hot_buddy.patch` on applicable branches. |
| **Networking / power / logs** | `increase_sk_mem_packets.patch`, `reduce_pci_pme_wakeups.patch`, `silence_irq_cpu_logspam.patch` and `silence_system_logspam.patch`. |
| **Alarm timer** | Rewrites the alarm-timer wakeup event delay to use the calculated minimum timeout (`ktime_to_ms(min) + 1`). |

> Some optimization patches are conditional on the target branch or kernel version. The build script skips selected patches on specified device branches; the table describes the patch set and logic present in this repository, not a guarantee that every conditional patch is applied to every target. The `300 Hz`, MGLRU, LZ4 ZRAM, eBPF/tracing and FQ-CoDel config step runs inside the workflow step gated by the BakaSU/KSUN input.

### Networking

| Feature | Integration / configuration |
|:--|:--|
| **BBRv3** | Backports the BBRv3 TCP congestion-control implementation for the detected Android/kernel combination. |
| **TCP congestion control** | Enables advanced TCP congestion control, BBR, BBRv3 and CUBIC; disables BIC, Westwood and HTCP in the BBRv3 action. |
| **Queue disciplines** | Enables FQ, FQ-CoDel, CAKE, PIE and FQ-PIE. FQ-CoDel is also selected as the default qdisc by the general config action. |
| **IP Set** | Enables IP Set with maximum set size `65534`, bitmap and hash set types, list sets, xt_set and address-type matching. |
| **IPv6 NAT** | Enables IPv6 netfilter NAT and masquerading, with `IPv6_NAT_FIX.patch`. |
| **TTL / Hop Limit** | Enables IPv4 TTL target and IPv6 Hop Limit match/target support. |

### Compatibility and runtime features

| Feature | Integration / configuration |
|:--|:--|
| **NTSync** | Applies NTSync base and kernel-version compatibility patches and enables `CONFIG_NTSYNC`. |
| **Droidspaces** | Adds the SYSVIPC KABI compatibility patch and enables System V IPC, POSIX message queues, IPC/PID/user namespaces, devtmpfs and related netfilter/IP-set options. |
| **OverlayFS / TMPFS** | Enables OverlayFS, TMPFS extended attributes and POSIX ACL support (also listed above under mount support). |

## Versions and build details

| Component | Version / source selection |
|:--|:--|
| Device firmware UI target | One UI 8 |
| Android patch family | `android15` (as selected by the repository's 6.6 kernel mapping) |
| Kernel source | `WildKernels/Samsung_Kernels`, branch `SM-S931B-Oneui8` |
| Kernel release in source Makefile | `6.6.77` |
| BakaSU | Fetched from `Baka-SU/BakaSU` `main`; KSU version code is generated dynamically at build time |
| SUSFS | `gki-android15-6.6` branch; upstream release workflow labels SUSFS as `v2.4.0` |
| NoMount | `maxsteeel/nomount`, `dev` setup script |
| BBG | `vc-teahouse/Baseband-guard`, `main` setup script |
| LTO | `default`, `thin` or `full` offered by workflow; **kernel 6.6 is forced to `default`** by the build workflow |

The repository's release template and artifact naming still contain some inherited KernelSU-Next/`KSUN` labels. The actual kernel integration step in this fork invokes **BakaSU**, so the BakaSU source and dynamically generated KSU version code above are the relevant root-integration details.

## Build and output

The configured target is built through GitHub Actions using the **Bazel** build path for `SM-S931B-Oneui8`. The workflow clones the Samsung kernel source, applies the selected integrations and configuration steps, builds the kernel, prepares an **AnyKernel3** package and uploads the package as a workflow artifact.

Available workflow switches include BakaSU/KSUN input, SUSFS, NoMount, BBG, Unicode Fix, Droidspaces, NTSync, BBRv3, IPv6 NAT/IP Set, TTL, optimization patches and LTO selection. Feature availability in an individual ZIP depends on the options selected for that run.

## Installation notes

- Confirm that the package is built for **Samsung Galaxy S25 `SM-S931B`** and the firmware you are running.
- Read the device-specific recovery and flashing instructions before installing.
- Keep a copy of the original boot image and ensure you have a reliable recovery path.
- Do not flash packages built for a different device or firmware.

## Disclaimer

This project is provided **as is**, without warranty. Kernel modification and flashing can cause boot loops, data loss, device malfunction or other damage. You are responsible for checking compatibility and understanding the recovery procedure before installation.

---

<div align="center">

<img src="assets/waves.svg" width="100%" alt="Abstract monochrome wave artwork">

*Built for experimentation. Flash responsibly.*

</div>
