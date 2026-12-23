"""Draw the public contribution calendar and two original arcade sprites."""
import json, os, urllib.request as http
from datetime import date
from pathlib import Path

def collect():
    query = """{user(login:"tahamrahim0-gif"){
      repositories(first:100,ownerAffiliations:[OWNER],privacy:PUBLIC){
        totalCount nodes{stargazerCount}}
      contributionsCollection{totalCommitContributions
        contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
    }}"""
    req = http.Request('https://api.github.com/graphql', json.dumps({'query':query}).encode(),
                       {'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Content-Type':'application/json'})
    with http.urlopen(req,timeout=30) as response:
        data = json.load(response)
    if data.get('errors'):
        raise ValueError(data['errors'][0]['message'])
    return data['data']['user']

def draw(user, motion):
    repos = user['repositories']
    stats = user['contributionsCollection']
    cal = stats['contributionCalendar']
    days = [d for w in cal['weeks'] for d in w['contributionDays']]
    end = date.fromisoformat(days[-1]['date'])
    if not days[-1]['contributionCount'] and end >= date.today():
        days = days[:-1]
    streak = best = 0
    for d in days:
        streak = streak+1 if d['contributionCount'] else 0
        best = max(streak,best)
    values = [('Repos',repos['totalCount']),('Stars',sum(r['stargazerCount'] for r in repos['nodes'])),
              ('Commits',stats['totalCommitContributions']),('Activity',cal['totalContributions']),
              ('Streak',f'{streak}d'),('Best',f'{best}d')]
    out = ['<svg xmlns="http://www.w3.org/2000/svg" width="960" height="330" viewBox="0 0 960 330">',
           '<rect width="960" height="330" rx="18" fill="#11122e"/>',
           '<g font-family="monospace" text-anchor="middle" fill="#e0dcff">']
    for i,(name,n) in enumerate(values):
        x=80+160*i
        out.append(f'<text x="{x}" y="52" font-weight="bold" font-size="34" fill="#77f8ea">{n}</text><text x="{x}" y="81" font-size="21">{name}</text>')
    out.append(f'<text x="480" y="313" font-size="18">Contribution year ending {end}  ·  GitHub</text></g>')
    weeks=cal['weeks']
    active=[]
    for i,w in enumerate(weeks):
        for d in w['contributionDays']:
            x=55+i*16
            y=141+(date.fromisoformat(d['date']).weekday()+1)%7*17
            n=d['contributionCount']
            color=['#2a2a50','#7664c6','#9773fc','#41c5d8','#7effe1'][min(4,n.bit_length())]
            if n: active.append((x+6,y+6))
            out.append(f'<rect x="{x}" y="{y}" width="12" height="13" rx="3" fill="{color}"/>')
    # A snake follows active days. A small salvage drone collects energy cells above them.
    points=[(30,267)]+active+[(925,267),(925,278),(30,278),(30,267)]
    route='M'+' L'.join(f'{x} {y}' for x,y in points)
    for j in reversed(range(8)):
        col=['#ffda83','#ffab83','#fd829c','#ee77bc','#c372db','#aa75fb','#895bd9','#6743b3'][j]
        out.append('<g>')
        if motion:
            out.append(f'<animateMotion path="{route}" dur="20s" begin="{-1+j*.115}s" repeatCount="indefinite"/>')
        else:
            out.append(f'<g transform="translate({142-12*j} 271)">')
        out.append(f'<rect x="-6" y="-6" width="12" height="12" rx="3" fill="{col}"/>')
        if not j: out.append('<path d="M0-4h3v3H0zM0 1h3v3H0z" fill="#281647"/>')
        out.append('</g>' if motion else '</g></g>')
    for x in range(68,920,32):
        out.append(f'<path fill="#86f6ec" d="M{x} 108l5 5-5 5-5-5z">')
        if motion:
            t=round((x-22)/916,4)
            out.append(f'<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;{t};{t+.01};1" dur="12s" repeatCount="indefinite"/>')
        out.append('</path>')
    out.append('<g>')
    if motion: out.append('<animateMotion path="M22 113H938" dur="12s" repeatCount="indefinite"/>')
    else: out.append('<g transform="translate(36 113)">')
    out.append('<path fill="#ff966e" d="M-16-3h-8v6h8z"/><path fill="#f7e2ff" d="M-15-9h8v-5h10v5h9v5h6v8h-6v5H3v5H-7V9h-8z"/><path fill="#34275b" d="M-7-5H9V5H-7z"/><path fill="#6affff" d="M-4-2h4v4h-4zM3-2h4v4H3z"/>')
    out.append('</g></svg>' if motion else '</g></g></svg>')
    return '\n'.join(out)

if __name__=='__main__':
    user=collect()
    for moving in (True,False):
        Path('assets/activity'+('' if moving else '-still')+'.svg').write_text(draw(user,moving))
