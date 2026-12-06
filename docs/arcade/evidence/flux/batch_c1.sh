#!/bin/bash
# chapter 1 key art, FLUX.1 schnell Q4 on CPU (one after another)
cd /opt/arcade_src/comfy
P=/opt/comfyvenv/bin/python
$P flux_bench.py "cinematic photo, small German regional train station at night in heavy rain, empty wet concrete platform, yellow sodium lights, reflections, old departure board with blank unreadable panels, no logos, no text, moody teal and amber, 35mm film" 768 432 4 7 c1_platform
$P flux_bench.py "cinematic portrait of a young woman in her twenties, dark curly hair, wet green rain jacket, backpack strap, worried expression looking at her phone, night train station behind her blurred, rain drops, soft rim light, no text" 512 640 4 11 c1_mira
$P flux_bench.py "close-up of a printed paper notice taped to a glass wall at a train station at night, rain on the glass, paper is blank with only abstract grey lines, warm light, shallow depth of field, no readable text" 768 432 4 23 c1_notice
$P flux_bench.py "empty station underpass at night, tiled walls, flickering fluorescent tube, wet floor, stairs leading up to a platform, arrows painted on the wall without text, cinematic, teal and amber" 768 432 4 31 c1_underpass
