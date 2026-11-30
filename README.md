# Samsung S25 BakaSu SUSFS Kernel

Kernel project for **Samsung Galaxy S25 (SM-S931B)**, based on the Samsung One UI 8 / Android 16 kernel source.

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

## Project

This repository contains the kernel build and configuration work for the target device. Review the source tree, configuration, and build logs for the exact state of the current branch before flashing.

## Build outline

1. Prepare a Linux build environment with the toolchain and dependencies required by the Samsung kernel source.
2. Clone this repository and the matching Samsung kernel source.
3. Check out the `SM-S931B-Oneui8` source branch.
4. Use the repository's Bazel build configuration.
5. Verify the resulting artifacts and device compatibility before installation.

## Safety

Kernel flashing can cause data loss, boot loops, or device damage. Keep a recoverable stock firmware package and a tested backup. Do not flash images built for a different model or firmware revision.

## Credits

Samsung, for the device kernel source; Android Open Source Project, for the Android platform.
