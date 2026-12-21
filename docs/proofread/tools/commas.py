"""Put a comma in every number from 1,000 up that a reader sees without one. It can only insert commas.
   commas.py [--write] [--show text|math|all] <path fragments…>   (no fragment = every lesson and glossary)"""
import re,glob,sys,os
args=sys.argv[1:]; write='--write' in args; show=args[args.index('--show')+1] if '--show' in args else 'all'
only=[a for i,a in enumerate(args) if not a.startswith('--') and not (i and args[i-1]=='--show')]
VISIBLE={'prompt','prompts','solution','hint','hints','rubric','answerTex','short','long','formula','choices'}
ALLOY={'2219','6061','7075','2195','5083','3003','7050','2024','6082','1100','8009','2090','7068','2014','5052','5086','4130','4340'}
UNIT=r"\s?(?:nm\b|µs|ns\b|°/s|km|m\b|cm|mm|kg|g\b|t\b|K\b|°|N\b|kN|MN|s\b|ms\b|W\b|kW|MW|V\b|mV|A\b|mA|Pa|kPa|MPa|GPa|psi|bar|J\b|kJ|MJ|m/s|m²|m³|Hz|kHz|MHz|GHz|bit|byte|Ω|rpm|hours|days|meters|kilometers|satellites|cycles|flights|times|tons|kelvin|samples|counts|steps)"
BINARY=('information-entropy','error-correction','serial-buses','digital-logic','microcontrollers')
def mask(s,isyaml):
    """1 = plain text a reader sees, 2 = math, 0 = leave alone"""
    m=bytearray(len(s)); i=0; key=None; fence=None; dollars=False
    fm=re.match(r'(?s)---\n.*?\n---\n',s) if not isyaml else None
    pos=0; infront=bool(fm); frontend=fm.end() if fm else 0
    for ln in s.splitlines(keepends=True):
        a,b=pos,pos+len(ln); pos=b
        if a<frontend: continue
        st=ln.strip()
        f=re.match(r'^\s*```(\w*)',ln)
        if f:
            if fence is None: fence=f.group(1) or 'code'; key=None
            else: fence=None
            continue
        if fence and fence!='problem': continue
        if fence=='problem' or isyaml:
            k=re.match(r'^(?:- |  )?([A-Za-z_]+):',ln) if isyaml else re.match(r'^([A-Za-z_]+):',ln)
            if k:
                key=k.group(1)
                if key in VISIBLE:
                    for j in range(a+k.end(),b): m[j]=1
                continue
            if key not in VISIBLE: continue
        for j in range(a,b): m[j]=1
    # things inside visible text that are not text
    for pat in (r'`[^`\n]+`',r'\{\{.*?\}\}',r'\]\([^)\n]*\)',r'\[\[[^\]|\n]*',r'<!--.*?-->',r'(?m)^:::+\w*(?:\{[^\n]*\})?',r'\{(?:src|name|circuit|id)=[^\n}]*\}',r'https?://\S+'):
        for x in re.finditer(pat,s,re.S if '<!--' in pat else 0):
            for j in range(*x.span()): m[j]=0
    for x in re.finditer(r'(?s)\$\$.+?\$\$|(?<!\\)\$(?!\s)[^$\n]+?(?<!\\)\$',s):
        for j in range(*x.span()):
            if m[j]: m[j]=2
    return m
total=0; skipped=[]
for f in sorted(glob.glob('content/**/*.md',recursive=True)+glob.glob('content/**/glossary*.yaml',recursive=True)):
    if only and not any(o in f for o in only): continue
    s=open(f,encoding='utf-8').read(); m=mask(s,f.endswith('.yaml')); out=[]; last=0
    for n in re.finditer(r"(?<![\d.,}\w#])([1-9]\d{3,9})(?=(\.\d+)?(?![\d\w,{]|\.\d))",s):
        if not m[n.start()]: continue
        math=m[n.start()]==2; v=n.group(1); g=f'{int(v):,}'.replace(',','{,}' if math else ','); before=s[max(0,n.start()-34):n.start()].replace('\n','⏎'); after=s[n.end():n.end()+26].replace('\n','⏎')
        prev=s[n.start()-1]; why=None
        if prev=='/' and not math: why='slash'
        if why: pass
        elif not math:
            if prev=='-': why='hyphen'
            elif s[n.end():n.end()+1]=='-' and not re.match(r'-(?:meter|kilometer|second|hour|day|cycle|bit|point|satellite|ton|newton|volt|watt|mile|foot)',s[n.end():]): why='hyphen'
            elif 1500<=int(v)<=2100 and not re.match(UNIT,s[n.end():]) and not re.match(r'\.\d',s[n.end():]): why='year?'
            elif v in ALLOY: why='alloy'
        elif v in ALLOY and 'text' in before[-12:]: why='alloy'
        if set(v)<= {'0','1'} and (re.match(r'\\,[01]|_2',s[n.end():]) or (v!='1000' and any(b in f for b in BINARY))): why='binary'
        if re.match(r'/72',s[n.end():]): why='Walker notation'
        if 'microcontrollers' in f and v in ('1518','1519'): why=None
        if re.match(r' baud',s[n.end():]): why='serial setting'
        if v=='1000' and any(b in f for b in BINARY[:2]) : why='binary?'
        row=(f.replace('content/',''),before,v,after)
        if why: skipped.append((why,)+row); continue
        total+=1; out.append(s[last:n.start()]+g); last=n.end()
        if show=='all' or (show=='text')==(not math): print(('$ ' if math else 'T ')+f"{row[0]}: {before}[{v}]{after}")
    if out:
        new=''.join(out)+s[last:]
        strip=lambda t: re.sub(r'(?<=\d)(?:\{,\}|,)(?=\d{3})','',t)
        assert strip(new)==strip(s),f
        if write:
            open(f+'.tmp','w',encoding='utf-8').write(new); os.replace(f+'.tmp',f)
print(f"{total} numbers {'changed' if write else 'would change'}")
for x in skipped: print('  left',*x[:2],'…'+x[2]+'['+x[3]+']'+x[4])
