# BakaSu SUSFS — Samsung Galaxy S25

Custom kernel build configuration for the **Samsung Galaxy S25 (SM-S931B)**, targeting **One UI 8 / Android 16**.

The project uses the upstream Samsung kernel sources and a GitHub Actions workflow to apply selected integrations and patches, configure the kernel, build it with Bazel, and package the result.

> [!WARNING]
> Flashing a custom kernel can cause boot failures, data loss, or device damage. Verify the device model and firmware compatibility before flashing. Keep a known-good boot image and a recovery path available. You are responsible for the consequences of flashing.

## Target configuration

| Component | Value |
| --- | --- |
| Device | Samsung Galaxy S25 |
| Model | SM-S931B |
| Firmware target | One UI 8 |
| Android | 16 |
| Kernel line | Linux 6.6.77 |
| Build system | Bazel |

The exact kernel source revision and resulting build configuration depend on the selected workflow inputs and the upstream source state used for that run.

## Integrations and patches

The build workflow exposes options for the following components. Each integration is conditional and can be enabled or disabled through the workflow inputs; their presence in this list does not mean every build contains all of them.

### Root and filesystem

- **KernelSU-Next** — kernel-side root solution. The workflow integrates the WildKernels variant.
- **SUSFS** — filesystem-related patches and hooks used alongside supported KernelSU setups.
- **Ptrace leak fix** — included through the SUSFS patch integration.
- **Unicode fix** — optional path-handling patch.
- **NoMount Suite (Prism) v1.3.220** — optional in-kernel VFS redirection engine with a matching userspace metamodule artifact.

### Device and system support

- **Baseband Guard** — optional protection for baseband-related partitions.
- **DroidSpaces** — optional kernel support for the DroidSpaces environment.
- **NTSync** — optional NT-compatible synchronization support.

### Networking

- **BBRv3** — optional TCP congestion-control integration.
- **IPSet and IPv6 NAT** — optional network-filtering and IPv6 NAT support.
- **TTL** — optional netfilter TTL target support.

### Kernel configuration

- **Optimization patches** — optional patch set from [WildKernels/kernel_patches](https://github.com/WildKernels/kernel_patches). The workflow skips this step for branches beginning with `SM-S711`.
- **LTO** — the workflow has an LTO configuration step. For kernel version 6.6, the build workflow forces the default LTO setting; other kernel versions use the selected input.

## Building

1. Open the repository's **Actions** tab.
2. Select the build workflow intended for the Samsung kernel.
3. Choose **Run workflow**, if the workflow supports manual dispatch.
4. Select the target branch and the available integration options.
5. Choose the requested LTO option where applicable, then start the run.
6. When the workflow finishes, open the run and download the generated artifacts.

The workflow packages an **AnyKernel3** artifact and, when NoMount is enabled, a separate **NoMount Suite v1.3.220 metamodule** artifact. Install the kernel first, then replace the old NoMount metamodule with the matching `00_NoMount-Module-v1.3.220.zip` and reboot. KernelSU supports only one metamodule at a time; do not leave the old NoMount metamodule installed alongside Suite. Suite's upstream hookless integration does not include the optional `_ghost`/`_pathhide` cloaks. Check the build summary and logs for the exact contents and whether the build completed successfully.

## Build diagnostics

The build workflow collects rejected patch files (`.rej`) and creates a build summary. If a patch is rejected or an expected artifact is missing, inspect the corresponding workflow logs and diagnostic artifacts before attempting to flash anything.

## Credits

- [WildKernels/Samsung_KernelSU_SUSFS](https://github.com/WildKernels/Samsung_KernelSU_SUSFS) — Samsung kernel integration and workflow base.
- [WildKernels/KernelSU-Next](https://github.com/WildKernels/KernelSU-Next) — KernelSU-Next integration.
- [SUSFS](https://gitlab.com/simonpunk/susfs4ksu) — SUSFS project.
- [NoMount Suite](https://github.com/Bouteillepleine/NoMount-Suite) — Prism engine and metamodule.
- [Baseband Guard](https://github.com/vc-teahouse/Baseband-guard) — Baseband Guard.
- [DroidSpaces](https://github.com/ravindu644/Droidspaces-OSS) — DroidSpaces.
- [WildKernels/kernel_patches](https://github.com/WildKernels/kernel_patches) — optional kernel patch collection.

## License

Refer to the licenses of the upstream kernel sources and each integrated project. Their licenses and terms remain applicable to the respective components.
