#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 /path/to/video /path/to/output-dir [times_csv]" >&2
  exit 2
fi

video="$1"
out_dir="$2"
times_csv="${3:-0.6,1.4,2.4,3.0,3.6,4.4,5.2}"
mkdir -p "$out_dir"

IFS=',' read -r -a times <<< "$times_csv"
for t in "${times[@]}"; do
  safe="${t//./_}"
  ffmpeg -y -v error -ss "$t" -i "$video" -frames:v 1 "$out_dir/frame_${safe}s.jpg"
done

printf '%s\n' "$out_dir"/frame_*s.jpg
