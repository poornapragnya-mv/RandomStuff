# Project J.A.R.V.I.S. — OnePlus Nord 3 5G

Status: **scaffold only. No device has been inspected yet.** The scaffold was
built in a cloud session with no USB access to the phone. Every device-specific
fact below that is marked *unverified* must be confirmed by
`scripts/01-inspect-device.sh` before anything depends on it.

## Stages

Each stage can be tested on its own. After each one, reboot and check that
calls, SMS, Wi-Fi, Bluetooth, audio and the camera still work.

| # | Stage | Risk | Needs approval |
|---|-------|------|----------------|
| 1 | `scripts/01-inspect-device.sh`: read-only inventory | none | no |
| 2 | `scripts/02-debloat.sh`: per-user disable/uninstall, writes a restore script | low, reversible | no (dry run first) |
| 3 | Termux (F-Droid/GitHub build) + `proot-distro` Debian | low, normal app | no |
| 4 | llama.cpp built on-device, benchmarked with `llama-bench` | low | no |
| 5 | FastAPI agent + dashboard on `127.0.0.1`; SSH with key auth, LAN only | low | no |
| 6 | Bootloader unlock → root (KernelSU/Magisk via patched *stock* boot) | **wipes data, changes security state** | **YES, explicitly** |

Stage 6 is optional. Stages 1–5 work without root.

## Architecture decision (pending verification)

Recommended: **keep stock OxygenOS as the host and run a full Linux userland in
Termux + proot-distro.** Why:

- *Unverified, check in `research/`*: no postmarketOS port with working
  modem, camera and GPU is known for this MediaTek Dimensity device. A
  mainline-Linux phone OS would lose telephony, camera and power management.
- Custom ROM availability for this codename (expected `vitamin`, *unverified*)
  has to be checked against current maintainer pages. Unofficial builds alone
  are not a reason to wipe the phone.
- Termux runs native arm64 binaries at full CPU speed. llama.cpp's CPU NEON
  path is the dependable way to run models. Vulkan/OpenCL on Mali has to be
  benchmarked before it is trusted.

## J.A.R.V.I.S. stack (to build in stage 4–5, on-device)

- LLM: llama.cpp `llama-server` (OpenAI-compatible API, localhost only).
  Model chosen by benchmark: try Qwen2.5/Qwen3 1.5B–3B and Gemma 2–3 2B at
  Q4_K_M. Keep one only if it does at least ~5 tok/s generation without
  thermal throttling over a 5-minute run.
- STT: whisper.cpp (tiny/base). TTS: Piper. Wake word: openWakeWord if CPU
  allows, otherwise push-to-talk.
- Agent: FastAPI with a tool registry. Each tool has a permission flag;
  destructive tools show a preview and need confirmation; every call is
  appended to `logs/`; a kill switch file stops the agent loop.
- RAG: SQLite FTS5 first (cheap). Embeddings only if the benchmark leaves room.
- Device control without root: Termux:API (battery, brightness, volume,
  Wi-Fi scan, notifications, TTS fallback).

## Not committed

`inventory/`, `backups/`, `firmware/`, `logs/` and model files are
git-ignored. They hold device identifiers and personal app lists.

See `recovery/RECOVERY.md`.
