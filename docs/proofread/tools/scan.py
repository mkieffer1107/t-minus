import json,glob,re,collections,sys
files=sorted(glob.glob('public/content/lessons/*.json'))
PAT=[
 ('stray-markup', re.compile(r'\*\*|(?<![\\$])\$(?!\d)|:::|\[\[|\]\]|\{\{|\}\}|\\\(|\\\[|</?[a-z]+>|`')),
 ('doubled-word', re.compile(r'\b([A-Za-z]{2,})\s+\1\b')),
 ('placeholder', re.compile(r'\b(TODO|FIXME|XXX|TBD|lorem|undefined|NaN)\b')),
 ('hopper', re.compile(r'\bHopper\b')),
 ('emdash', re.compile(r'—')),
 ('space-punct', re.compile(r'\s[,.;:!?](\s|$)|,,|\.\.(?!\.)|\(\s|\s\)')),
 ('a-an', re.compile(r'\b[Aa] (?=[aeio][a-z])(?!one\b|once\b|uni|use|usa|eu|ouija)|\b[Aa]n (?=[bcdfgjklmnpqrstvwxyz][a-z]{2,})(?!hour|honest|heir|honor)')),
]
OKDOUBLE={'that','had','is','very','so','no','bye','far','more','again','on','in','one','up','out','long'}
out=collections.defaultdict(list)
def texts(x, path, lesson):
    if isinstance(x,dict):
        if x.get('t')=='text' and isinstance(x.get('v'),str): yield path, x['v']
        elif x.get('t') in ('code','codeblock','math','mathblock','svg','html','widget','codelab'): return
        else:
            for k,v in x.items():
                if k in ('svg','html','code','starter','solution_code','tests','tex','v') and not isinstance(v,(list,dict)): 
                    continue
                yield from texts(v, path, lesson)
    elif isinstance(x,list):
        for v in x: yield from texts(v, path, lesson)
for f in files:
    d=json.load(open(f)); lid=d['id']
    for si,s in enumerate(d['sections']):
        for p,t in texts(s['blocks'], s['id'], lid):
            for name,rx in PAT:
                for m in rx.finditer(t):
                    if name=='doubled-word' and m.group(1).lower() in OKDOUBLE: continue
                    a=max(0,m.start()-40); out[name].append((lid, s['id'], t[a:m.end()+40].replace('\n',' ')))
    # joined paragraph text: spacing around inline nodes
for name in out:
    print('==',name,len(out[name]))
    for lid,sec,ctx in out[name][:int(sys.argv[1]) if len(sys.argv)>1 else 25]: print('  ',lid,'/',sec,'|',ctx)
