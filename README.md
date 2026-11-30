# Samsung S25 BakaSu SUSFS Kernel

Custom kernel project for **Samsung Galaxy S25 (SM-S931B)**, based on the Samsung One UI 8 / Android 16 kernel source.

## Material 3 Expressive shape atlas

![All 35 Material 3 Expressive shapes, with labels inside their contours](assets/material-shapes.svg)

The atlas is generated from the 35 predefined `MaterialShapes` in AndroidX Compose Material3, using the corresponding `@kyralabs/m3e-shapes` port of AndroidX Graphics Shapes. The labels are placed **inside the actual shape paths**. It is not a hand-drawn approximation. The palette is strictly monochrome.

To regenerate locally:

```bash
npm install --no-save @kyralabs/m3e-shapes
node scripts/generate-material-shapes.mjs
```

A GitHub Actions workflow regenerates and commits the SVG when the generator changes.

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

## Project notes

This repository contains the kernel build/configuration work for the target device. Always review the source tree, configuration, and build logs for the exact state of the current branch before flashing.

## Build outline

1. Prepare a Linux build environment with the toolchain and dependencies required by the Samsung kernel source.
2. Clone this repository and the matching Samsung kernel source.
3. Check out the `SM-S931B-Oneui8` source branch.
4. Use the repository's Bazel build configuration and workflow inputs as documented in the source.
5. Verify the resulting artifacts and device compatibility before installation.

## Safety

Kernel flashing can cause data loss, boot loops, or device damage. Keep a recoverable stock firmware package and a tested backup. Do not flash images built for a different model or firmware revision.

## Credits

- Samsung, for the device kernel source.
- Android Open Source Project / AndroidX, for Material 3 Expressive shape definitions and AndroidX Graphics Shapes.
- Kyra Labs, for the TypeScript port used to render the exact shape geometry in the SVG atlas.
