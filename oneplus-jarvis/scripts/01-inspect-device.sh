#!/usr/bin/env bash
# Stage 1 — READ-ONLY device inspection over ADB.
# Writes nothing to the phone. Does not reboot, flash, or change settings.
# Output: inventory/<serial>-<timestamp>/
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
command -v adb >/dev/null || { echo "adb not found (install android-platform-tools)"; exit 1; }

STATE="$(adb get-state 2>/dev/null || true)"
if [[ "$STATE" != "device" ]]; then
  printf '\a\n=== HUMAN ACTION REQUIRED ===\n'
  echo "No authorized ADB device. Plug in the phone, enable USB debugging,"
  echo "and accept the 'Allow USB debugging' prompt on the phone screen."
  exit 2
fi

SERIAL="$(adb get-serialno)"
OUT="$ROOT/inventory/${SERIAL}-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$OUT"
sh_() { adb shell "$@" 2>&1 || true; }
cap() { local name="$1"; shift; sh_ "$@" > "$OUT/$name.txt"; }

echo "[*] Writing to $OUT"
cap getprop          getprop
cap uname            uname -a
cap kernel-version   cat /proc/version
cap cpuinfo          cat /proc/cpuinfo
cap meminfo          cat /proc/meminfo
cap df               df -h
cap mounts           cat /proc/mounts
cap block-by-name    ls -l /dev/block/by-name
cap partitions       cat /proc/partitions
cap battery          dumpsys battery
cap thermal          dumpsys thermalservice
cap gpu              dumpsys SurfaceFlinger --list
cap gles             sh -c 'dumpsys SurfaceFlinger | grep -iE "GLES|vulkan|mali"'
cap vulkan-feature   pm list features
cap packages-all     pm list packages -f -U
cap packages-system  pm list packages -s
cap packages-3p      pm list packages -3
cap packages-disabled pm list packages -d
cap su-check         sh -c 'which su; ls -l /system/bin/su /system/xbin/su 2>/dev/null; id'
cap selinux          getenforce
cap cpufreq          sh -c 'for c in /sys/devices/system/cpu/cpu[0-9]*; do echo "$c $(cat $c/cpufreq/cpuinfo_max_freq 2>/dev/null)"; done'

# Summary of the facts that decide every later stage.
P="$OUT/getprop.txt"
g() { grep -F "[$1]" "$P" | sed -E 's/.*\]: \[(.*)\]/\1/' | head -1; }
{
  echo "# Device summary ($(date -Iseconds))"
  echo "model:              $(g ro.product.model)"
  echo "device/codename:    $(g ro.product.device) / $(g ro.product.vendor.device)"
  echo "board/platform:     $(g ro.board.platform) / $(g ro.hardware)"
  echo "soc:                $(g ro.soc.manufacturer) $(g ro.soc.model)"
  echo "android:            $(g ro.build.version.release) (SDK $(g ro.build.version.sdk))"
  echo "security patch:     $(g ro.build.version.security_patch)"
  echo "build display id:   $(g ro.build.display.id)"
  echo "fingerprint:        $(g ro.build.fingerprint)"
  echo "region/ota version: $(g ro.oplus.image.my_region.type) / $(g ro.build.version.ota)"
  echo "A/B slot suffix:    $(g ro.boot.slot_suffix)   (non-empty => A/B)"
  echo "dynamic partitions: $(g ro.boot.dynamic_partitions)"
  echo "verified boot:      $(g ro.boot.verifiedbootstate)   (green=locked, orange=unlocked)"
  echo "flash.locked:       $(g ro.boot.flash.locked)"
  echo "vbmeta state:       $(g ro.boot.vbmeta.device_state)"
  echo "rollback index:     $(g ro.boot.vbmeta.avb_version)"
  echo "kernel:             $(cat "$OUT/kernel-version.txt")"
  echo "selinux:            $(cat "$OUT/selinux.txt")"
  echo "RAM:                $(grep MemTotal "$OUT/meminfo.txt")"
  echo "packages (sys/3p/disabled): $(wc -l <"$OUT/packages-system.txt") / $(wc -l <"$OUT/packages-3p.txt") / $(wc -l <"$OUT/packages-disabled.txt")"
} | tee "$OUT/SUMMARY.md"

# Keep a stable pointer for later scripts.
ln -sfn "$(basename "$OUT")" "$ROOT/inventory/latest"
echo "[+] Done. Review $OUT/SUMMARY.md before any further stage."
