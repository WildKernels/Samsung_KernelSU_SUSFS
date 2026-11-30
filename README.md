# Samsung S25 BakaSu SUSFS Kernel

<p align="center">
  <img src="assets/overview.svg" alt="Samsung Galaxy S25 BakaSu SUSFS project overview" width="100%">
</p>

Kernel project for **Samsung Galaxy S25 (SM-S931B)**, based on the Samsung One UI 8 / Android 16 kernel source.

<p align="center">
  <img src="assets/badges.svg" alt="Android 16, One UI 8, Linux 6.6.77 and Bazel" width="100%">
</p>

## Device and source

| Item | Value |
|---|---|
| Device | Samsung Galaxy S25 |
| Model | SM-S931B |
| Android | 16 |
| One UI | 8 |
| Kernel base | Linux 6.6.77 |
| Source branch | `SM-S931B-Oneui8` |
| Build system | Bazel |

## Build outline

<p align="center">
  <img src="assets/build-flow.svg" alt="Kernel build flow: source, patch, config, build, flash" width="100%">
</p>

1. Prepare a Linux build environment with the toolchain and dependencies required by the Samsung kernel source.
2. Clone this repository and the matching Samsung kernel source.
3. Check out the `SM-S931B-Oneui8` source branch.
4. Use the repository's Bazel build configuration.
5. Verify the resulting artifacts and device compatibility before installation.

## Safety

Kernel flashing can cause data loss, boot loops, or device damage. Keep a recoverable stock firmware package and a tested backup. Do not flash images built for a different model or firmware revision.

## Credits

Samsung, for the device kernel source; Android Open Source Project, for the Android platform.
