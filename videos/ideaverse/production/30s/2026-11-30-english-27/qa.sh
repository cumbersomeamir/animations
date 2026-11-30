#!/usr/bin/env bash
# QA evidence (English episode) for ideaverse-30s-english27-01.mp4 (ASR step needs ASRPY=python with faster-whisper; skipped if unset)
set -euo pipefail
cd "$(dirname "$0")"
MP4=ideaverse-30s-english27-01.mp4
mkdir -p qa
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=index,codec_type,codec_name,profile,width,height,pix_fmt,r_frame_rate,avg_frame_rate,nb_frames,duration,sample_rate,channels,channel_layout,bit_rate -of json "$MP4" > qa/ffprobe.json
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$MP4" > qa/decoded-video-frames.txt
ffmpeg -nostdin -v error -i "$MP4" -f null - > qa/full-decode.log 2>&1 && echo "full decode: OK (no errors)" >> qa/full-decode.log
ffmpeg -nostdin -hide_banner -i "$MP4" -vn -af "ebur128=peak=true" -f null - 2>&1 | sed -n '/Summary/,$p' > qa/loudness.txt
ffmpeg -nostdin -v error -y -i "$MP4" -lavfi "showspectrumpic=s=1200x400:legend=1" qa/spectrum.png
python3 src/tools/contact_sheet.py qa/contact-sheet-full.png --video "$MP4" --frames $(python3 -c "print(','.join(str(f) for f in range(0,900,30))+',899')") --cols 8 --width 200
# scene transitions (frame before / at / after each cut-like camera move) + CTA end
python3 src/tools/contact_sheet.py qa/contact-sheet-transitions.png --video "$MP4" --frames 0,6,20,33,45,52,60,90,114,115,116,117,130,150,170,186,200,215,222,223,224,225,250,268,280,300,315,330,350,370,371,372,373,390,410,430,445,460,471,472,473,474,500,520,540,560,580,600,627,628,629,630,660,690,700,720,740,760,780,804,805,806,840,870,899 --cols 6 --width 220
python3 src/tools/caption_check.py qa/caption-geometry.json "$MP4" qa/top-band-strips.png > qa/caption-bounds.txt
if [ -n "${ASRPY:-}" ]; then "$ASRPY" src/tools/asr_check.py "$MP4" src/narration/lines.json src/stage/cues.js > qa/asr-narration.txt; fi
sha256sum "$MP4" > qa/sha256.txt
echo done
