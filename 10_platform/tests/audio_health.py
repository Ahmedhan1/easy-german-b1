"""Decode the local recordings. Run from 10_platform with numpy and soundfile installed."""
from collections import Counter
from pathlib import Path
import sys

import numpy as np
import soundfile as sf


def main():
    errors, warnings = [], []
    totals, seconds = Counter(), Counter()
    for root in ('public', 'arcade_media', 'tests'):
        for path in sorted(Path(root).rglob('*')):
            if path.suffix.lower() not in {'.mp3', '.wav', '.flac', '.ogg'}:
                continue
            try:
                data, rate = sf.read(path, dtype='float32')
                if not len(data) or not np.isfinite(data).all() or np.abs(data).max() < .001:
                    raise ValueError('empty, non-finite or silent waveform')
                duration = len(data) / rate
                db = 10 * np.log10(np.mean(data * data))
                # Ambient tracks can intentionally fall below this threshold.
                if duration < .13 or db < -40 or (np.abs(data) >= .999).mean() > .001:
                    warnings.append(f'{path} ({db:.1f} dBFS, {duration:.2f} s)')
                totals[root] += 1
                seconds[root] += duration
            except (ValueError, RuntimeError, OSError) as error:
                errors.append(f'{path} ({error})')
        if not totals[root]:
            errors.append(f'{root} has no readable recordings')
        print(f'{root} — {totals[root]} files, {seconds[root] / 3600:.2f} h')
    for msg in warnings:
        print('REVIEW', msg)
    for msg in errors:
        print('FAIL', msg)
    print(sum(totals.values()), 'decoded,', len(errors), 'errors,', len(warnings), 'for review')
    return bool(errors)


if __name__ == '__main__':
    sys.exit(main())
