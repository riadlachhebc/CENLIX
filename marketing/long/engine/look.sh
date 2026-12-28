# look.sh <video> <sheet name> t1,t2,...   contact sheet of moments
O=output/$1; node engine/render.mjs stills videos/$1/scene.html $O/$2 $3 && ../shorts/.venv/Scripts/python.exe engine/sheet.py $O/$2 $O/$2.jpg ${4:-3}
