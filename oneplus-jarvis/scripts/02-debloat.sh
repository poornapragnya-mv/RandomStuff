#!/usr/bin/env bash
# Stage 2 — REVERSIBLE debloat (no root). For each package it either
# disables it or removes it for user 0 only. The APK stays on the system
# partition, so every action can be undone without a reflash.
#
# Usage: scripts/02-debloat.sh <list-file> [--apply]
#   list-file lines:  <package> <disable|uninstall>   # comment
#   Without --apply it prints what would happen (a dry run).
# Every applied action is logged with its exact restore command in
# recovery/restore-<timestamp>.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
LIST="${1:?list file required}"; APPLY="${2:-}"

# These are never touched, whatever the list says (boot, telephony, wifi,
# audio, display, thermal, charging, crypto, recovery, input).
PROTECT='^(android|com\.android\.(systemui|phone|settings|providers\..*|shell|bluetooth|networkstack.*|wifi.*|server\.telecom|se|nfc|permissioncontroller|packageinstaller|inputmethod.*|externalstorage|location\.fused|cellbroadcast.*|ims|carrierconfig)|com\.mediatek\..*(ims|telephony|wfo|engineermode).*|com\.oplus\.(thermal|battery|wifi.*|telephony|engineermode|crypto|ota)|com\.qualcomm\..*|.*\.(launcher|ime)|com\.google\.android\.(gms|gsf)\.?)$'

TS="$(date +%Y%m%d-%H%M%S)"
RESTORE="$ROOT/recovery/restore-$TS.sh"
LOG="$ROOT/logs/debloat-$TS.log"

if [[ "$APPLY" == "--apply" ]]; then
  adb get-state >/dev/null
  adb shell pm list packages > "$ROOT/backups/packages-before-$TS.txt"
  printf '#!/usr/bin/env bash\n# Undo debloat run %s\nset -x\n' "$TS" > "$RESTORE"
  chmod +x "$RESTORE"
fi

while read -r pkg action _; do
  [[ -z "${pkg:-}" || "$pkg" == \#* ]] && continue
  if [[ "$pkg" =~ $PROTECT ]]; then echo "SKIP (protected): $pkg"; continue; fi
  case "$action" in
    disable)   cmd="pm disable-user --user 0 $pkg"; undo="adb shell pm enable --user 0 $pkg" ;;
    uninstall) cmd="pm uninstall -k --user 0 $pkg"; undo="adb shell cmd package install-existing --user 0 $pkg" ;;
    *) echo "SKIP (bad action '$action'): $pkg"; continue ;;
  esac
  if [[ "$APPLY" != "--apply" ]]; then echo "DRY: adb shell $cmd"; continue; fi
  if out=$(adb shell "$cmd" 2>&1); then
    echo "$undo" >> "$RESTORE"; echo "OK  $pkg: $out" | tee -a "$LOG"
  else
    echo "ERR $pkg: $out" | tee -a "$LOG"
  fi
done < "$LIST"

[[ "$APPLY" == "--apply" ]] && echo "[+] Restore script: $RESTORE  — reboot and check calls, SMS, Wi-Fi, BT, audio, camera."
