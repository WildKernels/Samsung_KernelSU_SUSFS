<div align="center">

<img src="assets/overview.svg" alt="Samsung S25 BakaSU SUSFS — monochrome expressive overview" width="100%">

**Samsung Galaxy S25 · SM-S931B · One UI 8 · Android 16 · Linux 6.6.77**

</div>

---

## Project

Custom kernel build workflow for the Samsung Galaxy S25 (SM-S931B), based on the Samsung kernel source branch `SM-S931B-Oneui8` and built with Bazel.

| Component | Target |
|---|---|
| Device | Samsung Galaxy S25 — SM-S931B |
| One UI | 8 |
| Android | 16 |
| Linux kernel | 6.6.77 |
| Source branch | `SM-S931B-Oneui8` |
| Build system | Bazel |

## Features

The workflow exposes optional feature groups. Their presence in a particular image depends on the selected workflow inputs and the patches/configuration applied for that run.

### Root and kernel integration

- **BakaSU / KernelSU** integration.
- **SUSFS** patch integration.
- **NoMount** and **BBG** workflow options.
- **KPM** support where enabled by the selected configuration.

### Compatibility and Android features

- **Unicode Fix** patch for supported kernel versions.
- **Droidspaces** namespace and IPC-related configuration.
- **NTSync** option.
- **OverlayFS**, **TMPFS XATTR** and **POSIX ACL** options where enabled.

### Performance-oriented configuration

- `CONFIG_HZ=300` — 300 Hz kernel timer frequency (approximately 3.33 ms per tick; not the screen refresh rate and not a direct FPS unlock).
- **MGLRU** memory reclaim support.
- **LZ4 ZRAM** option.
- **eBPF / BPF JIT**, **FTRACE** and **Uprobe Events** options.
- Memory/string routine and prefetch-related optimizations.
- F2FS/ext4-related tuning.
- CPU frequency and power-management configuration.
- Wakelock/suspend-related tuning.

### Networking

- **BBRv3** option.
- **FQ-CoDel** and other queue-management options where present.
- **IPv6 NAT** and **IP Set**.
- IPv4 **TTL** and IPv6 **Hop Limit** netfilter targets.

## Build workflow

The repository automates source selection, selected root/SUSFS integration, optional patch application, kernel configuration, Bazel compilation and artifact packaging.

Workflow switches include feature groups such as:

`SUSFS` · `BBG` · `UnicodeFix` · `NoMount` · `BakaSU/KSUN` · `Droidspaces` · `NTSync` · `BBRv3` · `IPv6_NAT` · `Optimization` · `TTL` · `LTO`

Not every option is enabled in every artifact. Check the Actions run inputs and artifact name to determine the exact feature set of a build.

## Important notes

- This build targets **SM-S931B only**. Do not flash it on another model.
- `CONFIG_HZ=300` is a timer-frequency setting, not a direct FPS increase.
- Kernel options and patches do not guarantee higher gaming FPS. Sustained performance depends on thermal limits, scheduler behavior, firmware and workload.
- Flashing custom kernels carries risks including boot failure, instability and data loss. Keep a backup and a recovery path.

## Credits

_Add contributors, patch authors and upstream projects here._

- 
- 
- 

---

<div align="center">

**Samsung S25 BakaSU SUSFS** · Monochrome Expressive Edition

</div>
