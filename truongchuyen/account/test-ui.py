from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from pathlib import Path
import os,json
os.chdir(Path(__file__).parent)
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://localhost:{server.server_port}/intake.html'
results=[]
mock="""export function createClient(){const q=new URLSearchParams(location.search), mode=q.get('mode');const user={email:'qa@example.invalid',email_confirmed_at:'2026-12-31'};const admin=mode==='admin'||mode==='aal1';return {auth:{getUser:async()=>({data:{user}}),mfa:{getAuthenticatorAssuranceLevel:async()=>({data:{currentLevel:mode==='admin'?'aal2':'aal1'}})},onAuthStateChange(){},signOut:async()=>({}),signInWithOtp:async()=>({})},rpc:async(name,args)=>({data:name==='vt_library_me'?{role:admin?'admin':'reader',status:admin?'active':'pending'}:name==='vt_intake_me'?null:name==='vt_intake_admin_page'?[{uid:'qa',full_name:'Synthetic Student',email:'qa@example.invalid',phone:'0900000000',role:'reader',status:'pending',programs:['AMC8'],needs:['coaching'],institution:'Synthetic School',grade:'8'}]:{saved:true}})}}"""
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox'])
 for width in [390,1440]:
  page=b.new_page(viewport={'width':width,'height':900})
  page.goto(url)
  page.get_by_text('Bản staging chưa kích hoạt.',exact=False).wait_for()
  assert not page.locator('#send').is_enabled()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  results.append(f'PASS {width}: disabled staging / no overflow')
  page.route('**/config.mjs',lambda route:route.fulfill(status=200,content_type='text/javascript',body='export const config={url:"https://example.invalid",publishableKey:"mock",enabled:true};'))
  page.route('https://cdn.jsdelivr.net/**',lambda route:route.fulfill(status=200,content_type='text/javascript',headers={'Access-Control-Allow-Origin':'*'},body=mock))
  page.goto(url+'?mode=reader')
  page.locator('#registration').wait_for()
  assert not page.locator('#admin').is_visible()
  for key,val in {'full_name':'Synthetic Learner','phone':'0900000000','institution':'Synthetic School','grade':'8','goals':'Improve geometry'}.items(): page.locator('#'+key).fill(val)
  page.locator('#programs input[value="AMC8"]').check()
  page.locator('#needs input[value="coaching"]').check()
  page.locator('#consent').check();page.locator('#synthetic').check()
  page.locator('#profile-form button[type="submit"]').click()
  page.get_by_text('Đã lưu đăng ký.',exact=False).wait_for()
  page.locator('#kind').select_option('teacher')
  assert not page.locator('#grade-wrap').is_visible()
  assert page.locator('#needs input[value="teacher_training"]').is_checked()
  page.locator('#lang').click()
  assert page.locator('h1').inner_text()=='Learning & coaching registration'
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  results.append(f'PASS {width}: learner form / teacher fields / EN / no overflow')
  page.goto(url+'?mode=aal1');page.locator('#admin-mfa').wait_for();assert not page.locator('#admin').is_visible()
  results.append(f'PASS {width}: admin AAL1 blocked')
  page.goto(url+'?mode=admin');page.locator('#admin').wait_for();page.get_by_text('Synthetic Student').wait_for()
  page.locator('#filter').fill('not found');assert not page.get_by_text('Synthetic Student').is_visible()
  page.locator('#filter').fill('AMC8');page.get_by_text('Synthetic Student').wait_for()
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
  results.append(f'PASS {width}: admin AAL2 mock list / filter / no overflow')
  page.close()
 b.close()
server.shutdown()
Path('ui-results.json').write_text(json.dumps(results,indent=2))
print('\n'.join(results))
