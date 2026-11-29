<div align="center">

<img src="https://capsule-render.vercel.app/api?type=soft&color=0:1A1B26,100:2E3C6E&height=180&section=header&text=Galaxy%20S25%20Custom%20Kernel&fontSize=38&fontColor=D0BCFF&fontAlignY=45&desc=BakaSU%20%E2%80%A2%20SUSFS%20%E2%80%A2%20300Hz%20%E2%80%A2%20MGLRU%20%E2%80%A2%20BBRv3&descSize=16&descColor=CCC2DC&descAlignY=70" width="100%" />

<br/>

[![Device](https://img.shields.io/badge/Device-Galaxy%20S25%20(SM--S931B)-D0BCFF?style=for-the-badge&logo=samsung&logoColor=1D192B&labelColor=332D41)](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS)
[![OS](https://img.shields.io/badge/OneUI-8.0%20(Android%2016)-CCC2DC?style=for-the-badge&logo=android&logoColor=1D192B&labelColor=332D41)](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS)
[![Root](https://img.shields.io/badge/Root-BakaSU%20%2B%20SUSFS-EFB8C8?style=for-the-badge&logo=linux&logoColor=1D192B&labelColor=332D41)](https://github.com/Baka-SU/BakaSU)
[![License](https://img.shields.io/badge/License-GPL--3.0-E8DEF8?style=for-the-badge&labelColor=332D41)](LICENSE)

</div>

---

> [!CAUTION]
> **Disclaimer:** Flashing a custom kernel voids your warranty and carries inherent risks. Always back up your `boot.img` before flashing. You assume full responsibility for any modifications made to your device.

---

### 📱 Device & Architecture

| Parameter | Specification |
| :--- | :--- |
| **Model** | Samsung Galaxy S25 (`SM-S931B`) |
| **SoC** | Qualcomm Snapdragon 8 Elite |
| **Kernel Base** | GKI `6.6.x` (`SM-S931B-Oneui8`) |
| **Toolchain** | Samsung Official Bazel (`kleaf`) |
| **Auto-Sync** | Automated upstream tracking for **BakaSU** & **WildKernels** patches |

---

### ⚡ Kernel Highlights & Gaming Tuning

* **Root & Stealth Stack:** Built-in **BakaSU** (latest upstream) paired with **SUSFS**, **NoMount**, **UnicodeFix**, and **Baseband Guard (BBG)** for clean kernel-level root hiding.
* **300Hz Kernel Timer (`CONFIG_HZ_300=y`):** Balanced tick rate tuned for smooth frame pacing and low input latency without extra idle battery drain.
* **Memory Management (`MGLRU` + `LZ4`):** Multi-Gen LRU (`CONFIG_LRU_GEN=y`) combined with native `LZ4` ZRAM compression (`CONFIG_ZRAM_DEF_COMP_LZ4=y`) for fast asset streaming and zero stutters.
* **Network & Latency (`BBRv3` + `TTL`):** Google **BBRv3** congestion control, `IPv6 NAT`, and `TTL` target modifications for lower ping and stable packets in competitive games.
* **System & Runtime:** **NTSync** synchronization primitives, **DroidSpaces** container support, and kernel-wide `optimization` tweaks.

---

### 📦 Download & Flashing

1. Open the **[Actions](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/actions)** tab (or **[Releases](https://github.com/Zilibobka228/SamsungS25BakaSu_SUSFS/releases)**) and download the latest `AnyKernel3` archive.
2. Flash the `.zip` archive directly via **BakaSU Manager** (or a compatible kernel flasher such as Horizon / Franco Kernel Manager).
3. Reboot and verify the active build in terminal (`uname -r`).

---

### 🙏 Credits & Upstream Sources

* **BakaSU** — [Baka-SU](https://github.com/Baka-SU/BakaSU)
* **SUSFS** — [simonpunk](https://gitlab.com/simonpunk/susfs4ksu)
* **KernelSU / Next** — [tiann](https://github.com/tiann/KernelSU) & [rifsxd](https://github.com/KernelSU-Next/KernelSU-Next)
* **Baseband Guard (BBG)** — [vc-teahouse](https://github.com/vc-teahouse/Baseband-guard)
* **NoMount** — [maxsteeel](https://github.com/maxsteeel/nomount)
* **DroidSpaces-OSS** — [ravindu644](https://github.com/ravindu644/Droidspaces-OSS)
* **Build System & Patches** — [WildKernels](https://github.com/WildKernels)
* **AnyKernel3** — [osm0sis](https://github.com/osm0sis/AnyKernel3)

<div align="center">
<br/>
<sub>Built automatically for <b>Zilibobka228/SamsungS25BakaSu_SUSFS</b></sub>
</div>
