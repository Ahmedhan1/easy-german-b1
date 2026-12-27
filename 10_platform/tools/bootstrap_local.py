"""Set up a new or previously initialized LOCAL D1 database. Never targets remote."""
from pathlib import Path
import json
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
ALTER = re.compile(r"^ALTER TABLE (\w+) ADD COLUMN (\w+) [^;]+;", re.I | re.M)


def build(columns):
    # schema.sql incorporates 0002-0008. Keep idempotent CREATEs for old fixtures.
    def include(match):
        pair = tuple(word.lower() for word in match.groups())
        if pair in columns:
            return ""
        columns.add(pair)
        return match.group()

    return "\n".join(ALTER.sub(include, path.read_text())
                     for path in sorted((ROOT / 'migrations').glob('*.sql')))


def main():
    def execute(*args):
        return subprocess.check_output(['npx','--yes','wrangler@4.176.0','d1','execute','dabei',
                                        '--local','--json',*args],cwd=ROOT,text=True)
    execute('--file','schema.sql')
    query = """SELECT m.name AS t, p.name AS c FROM sqlite_schema m,
               pragma_table_info(m.name) p WHERE m.type='table'"""
    rows = json.loads(execute('--command',query))[0]['results']
    sql = build({(r['t'].lower(),r['c'].lower()) for r in rows})
    with tempfile.TemporaryDirectory() as tmp:
        file = Path(tmp)/'local.sql'
        file.write_text(sql)
        execute('--file',str(file))
    print('Local D1 schema ready')


if __name__ == '__main__':
    main()
