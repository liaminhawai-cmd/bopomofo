#!/bin/sh
# Run before each push. Gives every file a new address, so nobody's browser keeps an old copy.
cd "$(dirname "$0")/.." && v=$(date +%y%m%d%H%M) && sed -i -E "s#(src|href)=\"([^\"?:]+\.(js|css))(\?v=[0-9]*)?\"#\1=\"\2?v=$v\"#g" index.html sounds.html
