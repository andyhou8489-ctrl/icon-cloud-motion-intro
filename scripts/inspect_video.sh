#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 /path/to/video" >&2
  exit 2
fi

video="$1"
ffprobe -v error \
  -show_entries format=duration:stream=index,codec_name,codec_type,width,height,avg_frame_rate,duration \
  -of json "$video"
