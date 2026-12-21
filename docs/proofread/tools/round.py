import re,glob,sys,os
# adverb/preposition "round" that American English writes "around"
ok_before=r"(a|an|the|nice|neat|big|this|that|next|first|second|third|last|one|each|every|perfectly|almost|nearly|roughly|not|is|are|be|stay|stays|very|same|no|or|and|to|we|you|I|then|must|can|could|should|would|'ll|always|never|still|exactly|more|into|other|two|three|few|several|usual|with|its|as|by|of)"
hits=[]
files=glob.glob('content/**/*.md',recursive=True)+glob.glob('content/**/*.yaml',recursive=True)+glob.glob('content/**/*.svg',recursive=True)+glob.glob('src/widgets/**/*.ts*',recursive=True)
for f in sorted(files):
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        for m in re.finditer(r"\bround\b",l):
            a=l[max(0,m.start()-40):m.start()]; b=l[m.end():m.end()+34]
            w=(re.findall(r"[\w'’]+",a) or [''])[-1]; n=(re.findall(r"^\W*([\w'’]+)",b) or [''])[0]
            if re.match(r"\s*(-trip|trip|number|figure|hole|head|off|up to|down|to|it|corner|bar|tube|tank|tunnel|wire|cross|numbers|figures|and smooth|nose|window|port|pipe|rod|shaft|orbit|\(|=|:|,? *['\"`(])",b) and w not in ('way','other','turn','come','comes','go','goes','all','swing','swings'): continue
            hits.append((f,i,a.replace('\n',' ')+'[round]'+b.replace('\n',' ')))
base=os.environ.get('ONLY')
for f,i,t in hits:
    print(f"{f.replace('content/','').replace('src/widgets/','W:')}:{i}: {t}")
print(len(hits),'hits')
