# film.sh <video> ...   events + silent picture for each video, one after another (5 browsers each: 8 used up the memory)
FF=$(../shorts/.venv/Scripts/python.exe -c "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())")
for V in "$@"; do O=output/$V; node engine/render.mjs events videos/$V/scene.html $O/events.json && node engine/render.mjs video videos/$V/scene.html $O/timing.json $O/picture.mp4 "$FF" 5 > $O/render.log 2>&1; echo "$V exit $?"; done
