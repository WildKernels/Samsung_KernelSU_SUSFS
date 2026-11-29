<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:121212,50:1E1E1E,100:2B2B2B&height=175&section=header&text=Galaxy%20S25%20Kernel&fontSize=38&fontColor=F5F5F5&fontAlignY=38&desc=SM-S931B%20%E2%80%A2%20OneUI%208%20%E2%80%A2%20GKI%206.6&descSize=15&descColor=B0B0B0&descAlignY=62" width="100%" />

<p>
  <a href="LICENSE"><img src="https://img.shields.io/badge/LICENSE-GPL--3.0-1C1C1C?style=for-the-badge&labelColor=0F0F0F&color=E5E5E5&logoColor=white" alt="License" /></a>
  <img src="https://img.shields.io/badge/ROOT-BAKASU-1C1C1C?style=for-the-badge&labelColor=0F0F0F&color=CFCFCF" alt="BakaSU" />
  <img src="https://img.shields.io/badge/HIDING-SUSFS%20%2B%20NOMOUNT-1C1C1C?style=for-the-badge&labelColor=0F0F0F&color=B8B8B8" alt="SUSFS" />
  <img src="https://img.shields.io/badge/TICK-300Hz-1C1C1C?style=for-the-badge&labelColor=0F0F0F&color=9E9E9E" alt="300Hz" />
</p>

</div>

---

### `01` — Спецификация

| Параметр | Конфигурация |
| :--- | :--- |
| **Устройство** | Samsung Galaxy S25 (`SM-S931B`) |
| **Прошивка / Ядро** | OneUI 8 • GKI `6.6` • Bazel (`kleaf`) |
| **Root-доступ** | [BakaSU](https://github.com/Baka-SU/BakaSU) (автообновление из upstream) |
| **Скрытие и защита** | [SUSFS](https://gitlab.com/simonpunk/susfs4ksu) • [NoMount](https://github.com/maxsteeel/nomount) • [Baseband Guard](https://github.com/vc-teahouse/Baseband-guard) |
| **Производительность** | `300Hz` Timer • `MGLRU` • `LZ4` ZRAM • `NTSync` |
| **Сеть** | `BBRv3` • `IPv6 NAT` • `TTL Fix` |

---

### `02` — Архитектура и оптимизации

* **Отклик и кадры** — таймер ядра `300Hz` снижает задержку ввода и стабилизирует фреймтайм без лишнего нагрева в простое.
* **Память** — `MGLRU` и встроенный `LZ4` для ZRAM ускоряют работу с кэшем и исключают микрофризы при подгрузке текстур.
* **Сетевой стек** — алгоритм контроля перегрузок `BBRv3` минимизирует задержки и потери пакетов в онлайн-играх.
* **Изоляция и скрытие** — связка `BakaSU` + `SUSFS` + `NoMount` + `Baseband Guard` блокирует несанкционированный доступ к разделам и чисто скрывает модификации.
* **Среда исполнения** — поддержка `NTSync` и контейнеров `DroidSpaces`.

---

### `03` — Сборка и автоматизация

Репозиторий отслеживает новые коммиты в `Baka-SU/BakaSU` и автоматически собирает актуальный `AnyKernel3` архив с полным набором патчей.

> **Внимание:** прошивка кастомного ядра выполняется на ваш страх и риск. Перед установкой сохраните резервную копию стокового `boot.img`.

---

### `04` — База и исходники

* [BakaSU](https://github.com/Baka-SU/BakaSU) • [SUSFS](https://gitlab.com/simonpunk/susfs4ksu) • [NoMount](https://github.com/maxsteeel/nomount) • [Baseband Guard](https://github.com/vc-teahouse/Baseband-guard)
* [WildKernels](https://github.com/WildKernels) • [AnyKernel3](https://github.com/osm0sis/AnyKernel3) • [DroidSpaces-OSS](https://github.com/ravindu644/Droidspaces-OSS)

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2B2B2B,50:1E1E1E,100:121212&height=90&section=footer" width="100%" />

</div>
