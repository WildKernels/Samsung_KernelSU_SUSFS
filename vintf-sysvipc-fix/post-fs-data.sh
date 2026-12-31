#!/bin/sh
# VINTF SYSVIPC fix — removes the "Android System — There's an internal problem
# with your device" notification shown at boot on DroidSpaces-enabled builds.
#
# Why: DroidSpaces builds enable CONFIG_SYSVIPC=y, but Samsung's VINTF
# compatibility matrix requires CONFIG_SYSVIPC=n, so the kernel-config check
# fails and ActivityTaskManager shows the "internal problem" dialog every boot.
#
# What: for every /system/etc/vintf/compatibility_matrix*.xml that requires
# CONFIG_SYSVIPC=n, generate a patched copy (requirement flipped n -> y,
# derived from the device's own file) and bind-mount it over the original in
# post-fs-data (before zygote/system_server start). A SUSFS open_redirect is
# registered as a kernel-level fallback. /system is never modified; deleting
# this module and rebooting fully reverts.

MODDIR="${MODDIR:-${0%/*}}"
SUSFS=/data/adb/ksu/bin/ksu_susfs

log() { echo "vintf_sysvipc_fix: $1" >> /dev/kmsg; }

chcon u:object_r:system_file:s0 "$MODDIR" 2>/dev/null

for f in /system/etc/vintf/compatibility_matrix*.xml; do
  [ -f "$f" ] || continue
  # only files that actually require CONFIG_SYSVIPC=n need a patched copy
  grep -q '<key>CONFIG_SYSVIPC</key>' "$f" || continue
  grep -A1 '<key>CONFIG_SYSVIPC</key>' "$f" | grep -q '>n<' || continue

  base=$(basename "$f")
  out="$MODDIR/$base"

  awk '{
    if ($0 ~ /<key>CONFIG_SYSVIPC<\/key>/) {
      print
      if ((getline v) > 0) {
        sub(/>n<\/value>/, ">y</value>", v)
        print v
      }
      next
    }
    print
  }' "$f" > "$out" || { log "generate failed: $base"; continue; }

  chcon u:object_r:system_file:s0 "$out" 2>/dev/null

  if mount --bind "$out" "$f" 2>>/dev/kmsg; then
    log "bound $base"
  else
    log "bind failed: $base"
  fi

  if [ -x "$SUSFS" ]; then
    $SUSFS add_open_redirect "$f" "$out" >>/dev/kmsg 2>&1 \
      && log "open_redirect: $base" \
      || log "open_redirect failed: $base"
  fi
done

log "post-fs-data done"