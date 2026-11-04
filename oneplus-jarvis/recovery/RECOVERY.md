# Recovery procedure

## Debloat (stage 2)
Each applied run writes `recovery/restore-<timestamp>.sh`. To undo, run it
with the phone connected:

    ./recovery/restore-<timestamp>.sh

To restore one package by hand:

    adb shell pm enable --user 0 <pkg>
    adb shell cmd package install-existing --user 0 <pkg>

If the phone bootloops after a debloat (unlikely, because protected packages
are skipped), a factory reset from stock recovery puts every per-user removal
back, since the APKs never left `/system`. A factory reset erases user data.

## Termux / Linux (stages 3–5)
Uninstall the Termux apps. Nothing outside their app sandbox is changed.

## Root / bootloader (stage 6, not performed)
Do not start until all of these are true:
1. The full firmware for the *exact* build in `inventory/latest/SUMMARY.md`
   is in `firmware/`, with checksums recorded.
2. The stock `boot`/`init_boot` and `vbmeta` images for that build are
   backed up.
3. Anti-rollback has been checked. Never flash an older build.
4. You have explicitly approved the exact commands.
