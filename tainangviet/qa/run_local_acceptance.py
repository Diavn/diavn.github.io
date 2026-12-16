#!/usr/bin/env python3
"""Academy read-only QA from an existing clean checkout; no deployment or form submission."""
import argparse, json, os, subprocess, sys, tempfile, time, urllib.request, venv
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--expected-commit",required=True,help="Exact 40-character Git commit to test")
    ap.add_argument("--report-dir",required=True,help="New directory outside repository for evidence")
    args=ap.parse_args()
    root=Path(__file__).resolve().parents[2]
    head=subprocess.check_output(["git","-C",str(root),"rev-parse","HEAD"],text=True).strip()
    if head!=args.expected_commit:
        sys.exit("HEAD differs from expected commit: "+head)
    dirty=subprocess.check_output(["git","-C",str(root),"status","--porcelain","--untracked-files=all","--","tainangviet"],text=True)
    if dirty.strip():
        sys.exit("Academy checkout is not clean. Commit or remove local changes first.")
    out=Path(args.report_dir).expanduser().resolve()
    if out==root or root in out.parents:
        sys.exit("Report directory must be outside the checkout.")
    out.mkdir(parents=True,exist_ok=False)
    with tempfile.TemporaryDirectory(prefix="vt-qa-venv-") as tmp:
        venv.EnvBuilder(with_pip=True).create(tmp)
        py=Path(tmp)/("Scripts/python.exe" if os.name=="nt" else "bin/python")
        subprocess.run([str(py),"-m","pip","install","playwright==1.57.0"],check=True)
        env=dict(os.environ,PLAYWRIGHT_BROWSERS_PATH=str(Path(tmp)/"browsers"))
        subprocess.run([str(py),"-m","playwright","install","chromium"],check=True,env=env)
        server=ThreadingHTTPServer(("127.0.0.1",0),partial(SimpleHTTPRequestHandler,directory=str(root)))
        thread=Thread(target=server.serve_forever,daemon=True)
        thread.start()
        base=f"http://127.0.0.1:{server.server_port}"
        try:
            with urllib.request.urlopen(base+"/tainangviet/",timeout=10) as response:
                if response.status!=200: raise RuntimeError("Academy root not served")
            result=subprocess.run([str(py),str(root/"tainangviet/qa/browser_acceptance.py"),
                "--base",base,"--expected-commit",head,
                "--report",str(out/"vt-browser-report.json"),
                "--screenshots",str(out/"screenshots")],cwd=root,env=env)
            return result.returncode
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=5)

if __name__=="__main__":
    sys.exit(main())
