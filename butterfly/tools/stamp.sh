#!/bin/sh
# Run before each push. Gives every file a new address, so nobody's browser keeps an old copy.
cd "$(dirname "$0")/.." && v=$(date +%y%m%d%H%M) && sed -i -E "s#(src|href)=\"([^\"?:]+\.(js|css))(\?v=[0-9]*)?\"#\1=\"\2?v=$v\"#g" index.html sounds.html phone.html
# The list of files the installed app keeps on the device (sw.js).
files=$(grep -oE '(src|href)="[^"]+"' index.html | sed -E 's/^(src|href)="(.*)"$/\2/' | grep -v '^http'; find audio photos icons fonts -type f ! -name '*.txt')
list=$(printf '%s\n' './' phone.html $files | sort -u | sed "s/.*/'&'/" | paste -sd, -)
sed -i -E "s#^const V = .*#const V = '$v';#; s#^const FILES = .*#const FILES = [$list];#" sw.js
