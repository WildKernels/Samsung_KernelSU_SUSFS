# VINTF SYSVIPC fix

Optional KernelSU module that removes the **"Android System — There's an internal problem with your device"** notification shown on the lock screen at every boot on **DroidSpaces-enabled** WildKernels builds.

## Why it happens

DroidSpaces builds enable `CONFIG_SYSVIPC=y` in the kernel (needed for DroidSpaces containers). Samsung's VINTF compatibility matrix (`/system/etc/vintf/compatibility_matrix.8.xml` on Android 14 / One UI 6.1) declares `CONFIG_SYSVIPC=n`, so libvintf's kernel-config check fails at boot → `Build.isBuildConsistent()` becomes false → ActivityTaskManager shows the "internal problem" dialog inside `showSystemReadyErrorDialogs`.

Logcat during boot:

```
E Build: Vendor interface is incompatible, error=1
E ActivityTaskManager: Build fingerprint is not consistent, warning user
```

The dialog is **purely cosmetic** — nothing is broken.

## What the module does

In `post-fs-data` (before zygote/system_server start):

1. Finds every `/system/etc/vintf/compatibility_matrix*.xml` that requires `CONFIG_SYSVIPC=n`.
2. Generates a patched copy inside the module folder with that requirement flipped to `y` — generated from the device's own file, nothing is redistributed.
3. Bind-mounts the patched copy over the original.
4. Registers a SUSFS `open_redirect` as a kernel-level fallback.

`/system` is never modified; the bind lives only in the mount namespace for that boot.

## Install

1. Copy this folder to `/data/adb/modules/vintf_sysvipc_fix/` (keep the folder name).
2. Reboot.

## Remove

Delete `/data/adb/modules/vintf_sysvipc_fix/` and reboot. Everything reverts — `/system` was never touched.

## Requirements

- KernelSU / KernelSU-Next (post-fs-data module support).
- SUSFS — optional; the bind-mount alone is enough on tested devices, the `open_redirect` (`/data/adb/ksu/bin/ksu_susfs`) is a belt-and-suspenders fallback.

## Tested

SM-S928B (Galaxy S24 Ultra), One UI 6.1 (Android 14), KernelSU-Next 3.4.2, WildKernels kernel `6.1.75-android14-11---abS928BXXS4AYB6-Wild` (DroidSpaces build). After the bind: notification gone, logcat clean.