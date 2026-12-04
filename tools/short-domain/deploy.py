# -*- coding: utf-8 -*-
r"""짧은 주소 연결기(site/_worker.js)를 Cloudflare Pages 프로젝트 novax-alux 에 올린다 — Cloudflare API 직접(wrangler 없이).
   white 에서는 npx wrangler 가 npm 임시 폴더 지우기에서 멈춰(2026-12-04) API 로 한다. 열쇠는 0_env\.env 에서 읽고 출력하지 않는다.
   쓰기: python tools/short-domain/deploy.py   (몇 번 돌려도 같다 — 프로젝트가 있으면 만들기는 건너뜀)"""
import json
import os
import urllib.error
import urllib.request
import uuid

PROJECT = "novax-alux"
HERE = os.path.dirname(os.path.abspath(__file__))
env = {}
for ln in open(r"D:\1_Work\1_project\0_env\.env", encoding="utf-8"):
    if "=" in ln and not ln.lstrip().startswith("#"):
        k, v = ln.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
TOK, ACC = env["CF_API_TOKEN"], env["CF_ACCOUNT_ID"]
API = "https://api.cloudflare.com/client/v4/accounts/%s/pages/projects" % ACC


def call(method, url, body=None, ctype="application/json"):
    req = urllib.request.Request(url, data=body, method=method, headers={"Authorization": "Bearer " + TOK, "Content-Type": ctype})
    try:
        return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e:
        return json.loads(e.read() or b"{}") | {"http": e.code}


def multipart(fields):
    b = uuid.uuid4().hex
    out = b""
    for name, (fname, ctype, data) in fields.items():
        disp = 'form-data; name="%s"' % name + ('; filename="%s"' % fname if fname else "")
        out += ("--%s\r\nContent-Disposition: %s\r\n" % (b, disp)).encode()
        out += (("Content-Type: %s\r\n" % ctype) if ctype else "").encode() + b"\r\n" + data + b"\r\n"
    return out + ("--%s--\r\n" % b).encode(), "multipart/form-data; boundary=" + b


p = call("GET", API + "/" + PROJECT)
if not p.get("success"):
    c = call("POST", API, json.dumps({"name": PROJECT, "production_branch": "main"}).encode())
    print("만들기:", c.get("success"), (c.get("result") or {}).get("subdomain"), c.get("errors"))
else:
    print("프로젝트 있음:", p["result"].get("subdomain"))
worker = open(os.path.join(HERE, "site", "_worker.js"), "rb").read()
body, ctype = multipart({"manifest": (None, None, b"{}"), "branch": (None, None, b"main"),
                         "_worker.js": ("_worker.js", "application/javascript+module", worker)})
d = call("POST", API + "/" + PROJECT + "/deployments", body, ctype)
r = d.get("result") or {}
print("올리기:", d.get("success"), r.get("url"), (r.get("latest_stage") or {}).get("status"), d.get("errors"))
