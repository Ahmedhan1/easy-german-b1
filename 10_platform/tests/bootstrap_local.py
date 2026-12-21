import sqlite3
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'tools'))
from bootstrap_local import build, ROOT

db = sqlite3.connect(':memory:')
for n in range(2):
    db.executescript((ROOT/'schema.sql').read_text())
    columns = set(db.execute("select m.name,p.name from sqlite_schema m, pragma_table_info(m.name) p where m.type='table'"))
    db.executescript(build(columns))
    assert db.execute('pragma integrity_check').fetchone()[0]=='ok'
    if not n:
        db.execute("insert into settings values('fixture','preserved')")
    assert db.execute("select value from settings where key='fixture'").fetchone()[0]=='preserved'
    for table, field in [('submissions','request_id'),('slots','week'),('users','is_test'),('assignments','required')]:
        assert field in {r[1] for r in db.execute('pragma table_info('+table+')')}
print('PASS bootstrap and rerun preserve records and expected columns')
