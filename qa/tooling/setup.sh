#!/usr/bin/env bash
# Tools of the test system, inside the project folder only (git-ignored), with fixed versions and checksums.   bash qa/tooling/setup.sh
set -euo pipefail; cd "$(dirname "$0")"; npm ci --silent --ignore-scripts
[ -x venv/bin/python ] || python3 -m venv venv; venv/bin/pip install -q --no-deps "german-nouns==1.2.5" "zstandard==0.25.0" "numpy==2.5.5" "soundfile==0.14.0" "cffi==2.1.1" "pycparser==3.12"
[ -x k6/k6 ] || { mkdir -p k6; curl -fsSL https://github.com/grafana/k6/releases/download/v1.4.2/k6-v1.4.2-linux-amd64.tar.gz | tar xz --strip-components=1 -C k6; }
# Firefox and its driver from conda-forge (Mozilla's own download host is not needed)
get() { curl -fsSL -o "$1" "https://conda.anaconda.org/conda-forge/linux-64/$1"; echo "$2  $1" | sha256sum -c --quiet; }
[ -x firefox/bin/geckodriver ] || { mkdir -p firefox; ( cd firefox; get firefox-162.0-hee9eb32_0.conda d003ab1ef6f7b94cd7d5546c409904230df89d309220845a82048e406cb5ebe7; get geckodriver-0.37.1-hbf1d777_0.conda 60cf809fd1aedcfe98ca558f032f756a03f0ab176e7960543c2f064645e8025a
  ../venv/bin/python - <<'P'
import glob, io, tarfile, zipfile, zstandard, os
for f in glob.glob('*.conda'):
    z = zipfile.ZipFile(f); n = [x for x in z.namelist() if x.startswith('pkg-')][0]
    tarfile.open(fileobj=io.BytesIO(zstandard.ZstdDecompressor().stream_reader(io.BytesIO(z.read(n))).read())).extractall('.', filter='data'); os.remove(f)
P
  ); }
echo "tools ready"
