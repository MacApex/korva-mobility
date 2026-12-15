#!/usr/bin/env bash
set -euo pipefail

# Generate KORVA R4 hero & ecosystem showcase reels using Gemini Omni 1.2 Flash
# via the official `gemini-api` CLI.
#
# Prerequisites:
#   1. Install CLI:
#        curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash
#   2. Authenticate:
#        export GEMINI_API_KEY="your-api-key"
#      (or run: gemini-api configure --api-key "your-api-key")

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
MEDIA_DIR="${PROJECT_ROOT}/public/media"

if ! command -v gemini-api >/dev/null 2>&1; then
  echo "Error: 'gemini-api' CLI is not installed on PATH." >&2
  echo "Install with: curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash" >&2
  exit 1
fi

if [[ -z "${GEMINI_API_KEY:-}" ]] && ! gemini-api whoami >/dev/null 2>&1; then
  echo "Error: Gemini API credentials not configured." >&2
  echo "Set GEMINI_API_KEY or run 'gemini-api configure --api-key \"...\"' first." >&2
  exit 1
fi

HERO_REF="${MEDIA_DIR}/hero-poster.jpg"
ECO_REF="${MEDIA_DIR}/gt3-4wd-olive.jpg"

if [[ ! -f "${HERO_REF}" ]]; then
  echo "Error: Missing reference image ${HERO_REF}" >&2
  exit 1
fi

if [[ ! -f "${ECO_REF}" ]]; then
  echo "Error: Missing reference image ${ECO_REF}" >&2
  exit 1
fi

echo "Generating ${MEDIA_DIR}/hero-reel.mp4 via gemini-omni-1.2-flash..."
gemini-api video \
  "Use this image as the starting frame. In a single unbroken cinematic tracking shot, the matte-black and blaze-orange KORVA R4 electric utility wagon rolls smoothly forward along the misty alpine gravel trail at dusk while low pine mist drifts across the foreground and the integrated LED headlight cuts softly through the twilight. Stable gimbal camera motion, realistic suspension micro-travel over gravel, crisp industrial hardware detail, no scene cuts, no text, no watermarks. Ambient sound: quiet electric hub hum, soft gravel crunch, distant mountain wind." \
  -m gemini-omni-1.2-flash \
  -i "${HERO_REF}" \
  --aspect-ratio 16:9 \
  --resolution 1080p \
  --out "${MEDIA_DIR}/hero-reel.mp4"

echo "Generating ${MEDIA_DIR}/ecosystem-reel.mp4 via gemini-omni-1.2-flash..."
gemini-api video \
  "Use this image as the starting frame. In a single continuous slow-motion studio orbit around the Alpine Olive and matte-black KORVA R4 electric utility wagon on a dark obsidian floor, cool architectural rim lighting glides smoothly across the CNC 6061 aluminum scissor frame, blaze-orange anodized struts, 16-spring coil suspension, and chunky all-terrain treads. Crisp product commercial cinematography, no scene cuts, no text, no watermarks. Ambient sound: subtle low atmospheric synth pad, no dialogue." \
  -m gemini-omni-1.2-flash \
  -i "${ECO_REF}" \
  --aspect-ratio 16:9 \
  --resolution 1080p \
  --out "${MEDIA_DIR}/ecosystem-reel.mp4"

echo "Done. Generated reels:"
ls -lh "${MEDIA_DIR}/hero-reel.mp4" "${MEDIA_DIR}/ecosystem-reel.mp4"
