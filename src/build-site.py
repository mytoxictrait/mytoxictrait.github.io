# Makes the live website (the files one folder up) from this folder. Usage, from inside src/: python3 build-site.py https://mytoxictrait.github.io/
import re,shutil,os,sys
url=sys.argv[1].rstrip('/')+'/' if len(sys.argv)>1 else ''
s=open('index.html').read()
def r(a,b):
    global s
    assert s.count(a)==1,a; s=s.replace(a,b)
s=re.sub(r'<link rel="artifact-thumbnail"[^>]*>\n','',s)
s=re.sub(r'<meta name="claude:search"[^>]*>',lambda m:'''<meta name="description" content="Your ex, your friends, your 3 a.m. thoughts. Find out your toxic trait in about two minutes.">
<meta property="og:title" content="What's your toxic trait?"><meta property="og:description" content="Your ex, your friends, your 3 a.m. thoughts. The bottle already knows."><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">'''+(f'\n<meta property="og:url" content="{url}"><meta property="og:image" content="{url}thumb.png">' if url else ''),s)
s=re.sub(r"SITE='[^']*'","SITE=location.origin+location.pathname",s)
r('<button class="go" id="save" data-t="save" hidden></button>','<button class="go" id="send" hidden></button><button id="save" data-t="save"></button>')
i=s.index("window.claude?.use?.('downloads')");j=s.index('\n',i)
s=s[:i]+"""const SEND={en:'Share',fr:'Partager',ar:'مشاركة'},file=()=>new File([blob],'toxic-trait.png',{type:'image/png'});
$('save').onclick=()=>{if(!blob)return;const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='toxic-trait.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)};
$('send').hidden=!navigator.share;$('send').onclick=async()=>{if(!blob)return;const text=cap()+' '+SITE,f=file();try{await navigator.share(navigator.canShare?.({files:[f]})?{files:[f],text}:{text})}catch{}};"""+s[j:]
r("$('copy').textContent=T.copy;","$('copy').textContent=T.copy;$('send').textContent=SEND[S.lang];blob=null;")
import hashlib   # a new address for every changed script, so phones never mix old and new files
s=re.sub(r'<script src="(\w+\.js)">',lambda m:f'<script src="{m[1]}?v={hashlib.md5(open(m[1],"rb").read()).hexdigest()[:8]}">',s)
open('../index.html','w').write(s)
for f in['data.js','more.js','questions.js','results.js','thumb.png']:shutil.copy(f,'..')
open('../.nojekyll','w').close()
