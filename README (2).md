<div align="center">

<!-- Material 3 Monochrome Header Banner with Waves -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:121212,50:242424,100:121212&height=190&section=header&text=SM-S931B%20KERNEL&fontSize=42&fontColor=F4F4F4&fontAlignY=38&desc=OneUI%208%20%E2%80%A2%20BakaSU%20%E2%80%A2%20SUSFS%20%E2%80%A2%20300Hz&descSize=16&descAlignY=60&descColor=A6A6A6" width="100%" />

<!-- Material 3 Pill Badges -->
<p>
  <img src="https://img.shields.io/badge/DEVICE-GALAXY%20S25%20(SM--S931B)-1A1A1A?style=for-the-badge&labelColor=2E2E2E&color=F4F4F4" />
  <img src="https://img.shields.io/badge/LINUX-GKI%206.6-1A1A1A?style=for-the-badge&labelColor=2E2E2E&color=D4D4D4" />
  <img src="https://img.shields.io/badge/ROOT-BAKASU-1A1A1A?style=for-the-badge&labelColor=2E2E2E&color=F4F4F4" />
  <img src="https://img.shields.io/badge/STEALTH-SUSFS-1A1A1A?style=for-the-badge&labelColor=2E2E2E&color=D4D4D4" />
</p>

</div>

---

<!-- Section 01: Pill Title -->
<p>
  <img src="https://img.shields.io/badge/01-OVERVIEW-141414?style=for-the-badge&labelColor=F4F4F4&color=141414" />
</p>

Минималистичная сборка ядра Linux 6.6 для **Samsung Galaxy S25 (`SM-S931B` / OneUI 8)** с автоматическим ежедневным отслеживанием обновлений **BakaSU** и интегрированным стеком производительности и скрытия root.

```
◉  DEVICE   :  Samsung Galaxy S25 (SM-S931B)
◎  FIRMWARE :  OneUI 8 (Android 16)
◉  TOOLCHAIN:  Samsung Bazel (Kleaf)
◎  AUTO-CI  :  GitHub Actions + Cron Trigger
```

---

<!-- Section 02: Wave Divider + Pill Title -->
<img src="https://capsule-render.vercel.app/api?type=wave&color=0:181818,100:262626&height=42&section=header" width="100%" />

<p>
  <img src="https://img.shields.io/badge/02-KERNEL%20MODULES%20%26%20PATCHES-141414?style=for-the-badge&labelColor=F4F4F4&color=141414" />
</p>

### ◉ Root & Stealth Layer

<p>
  <img src="https://img.shields.io/badge/%E2%97%89%20BakaSU-Latest%20Main-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20SUSFS-Kernel%20Hiding-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%89%20NoMount-Metamodule-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20BBG-Baseband%20Guard-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%89%20UnicodeFix-Path%20Protection-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
</p>

* **`◉ BakaSU`** — ядровой менеджер root-прав (автоматическая сборка из актуальной ветки `main`).
* **`◎ SUSFS`** — скрытие следов root и файловой системы на уровне ядра.
* **`◉ NoMount`** — скрытие точек монтирования модулей без следов `overlayfs`.
* **`◎ Baseband Guard (BBG)`** — блокировка несанкционированной записи в критические разделы.
* **`◉ Unicode Fix`** — защита от обхода путей через непечатные символы Unicode.

### ◎ Performance & Memory

<p>
  <img src="https://img.shields.io/badge/%E2%97%89%20300%20Hz-CONFIG__HZ__300-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20MGLRU-CONFIG__LRU__GEN-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%89%20LZ4-ZRAM%20Default-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20NTSync-Sync%20Primitives-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%89%20Optimization-Zero%20Debug%20Overhead-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
</p>

* **`◉ 300 Hz Timer`** — сбалансированная частота системного таймера для плавности интерфейса и отзывчивости в играх.
* **`◎ MGLRU`** — многопоколенческий алгоритм управления страницами памяти без микрофризов.
* **`◉ ZRAM LZ4`** — сверхбыстрое сжатие оперативной памяти по умолчанию.
* **`◎ NTSync`** — высокопроизводительные примитивы синхронизации потоков.
* **`◉ Kernel Optimization`** — отключение лишней отладки и накладных расходов ядра.

### ◉ Network & Runtime

<p>
  <img src="https://img.shields.io/badge/%E2%97%89%20BBRv3-Congestion%20Control-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20TTL%20Target-Tethering%20Fix-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%89%20IPv6%20NAT-Full%20Routing-1A1A1A?style=flat-square&labelColor=F4F4F4&color=1A1A1A" />
  <img src="https://img.shields.io/badge/%E2%97%8E%20DroidSpaces-Linux%20Containers-1A1A1A?style=flat-square&labelColor=E0E0E0&color=1A1A1A" />
</p>

* **`◉ BBRv3`** — алгоритм контроля перегрузок TCP для минимального пинга и стабильного соединения.
* **`◎ TTL Target`** — фиксация TTL сетевых пакетов при раздаче интернета.
* **`◉ IPv6 NAT`** — полноценная трансляция адресов для IPv6-сетей.
* **`◎ DroidSpaces`** — поддержка изолированных Linux-контейнеров.

---

<!-- Section 03: Wave Divider + Pill Title -->
<img src="https://capsule-render.vercel.app/api?type=wave&color=0:181818,100:262626&height=42&section=header" width="100%" />

<p>
  <img src="https://img.shields.io/badge/03-INSTALLATION-141414?style=for-the-badge&labelColor=F4F4F4&color=141414" />
</p>

```
1.  Скачать актуальный архив AnyKernel3 (*.zip) из раздела Actions или Releases.
2.  Открыть менеджер BakaSU -> раздел прошивки ядра (Flash) или Horizon Kernel Flasher.
3.  Выбрать скачанный zip-архив и дождаться завершения установки.
4.  Перезагрузить устройство.
```

> **Disclaimer:** Прошивка кастомного ядра выполняется на ваш собственный риск. Перед установкой рекомендуется сделать резервную копию раздела `boot`.

---

<!-- Section 04: Wave Divider + Pill Title -->
<img src="https://capsule-render.vercel.app/api?type=wave&color=0:181818,100:262626&height=42&section=header" width="100%" />

<p>
  <img src="https://img.shields.io/badge/04-CREDITS-141414?style=for-the-badge&labelColor=F4F4F4&color=141414" />
</p>

* **`◉ BakaSU`** — Baka-SU
* **`◎ SUSFS`** — simonpunk
* **`◉ Kernel Patches & Base`** — WildKernels / tiann / rifsxd
* **`◎ NoMount`** — maxsteeel
* **`◉ Baseband Guard`** — vc-teahouse
* **`◎ AnyKernel3`** — osm0sis

---

<!-- Material 3 Monochrome Footer Wave -->
<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:121212,50:242424,100:121212&height=110&section=footer" width="100%" />
</div>
