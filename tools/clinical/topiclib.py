"""Helpers for adding clinical topics to index.html.

Each topic is a dict:
  id, spec (upper|lower|liver|panc|proc), title, sum, intro, chips[list], before (topic id it is inserted in front of),
  sections: list of (sec_id, label, h2, html), sources: list of (text, doi_or_url)
Used by add_topics_*.py. Every function is idempotent: a topic that already exists is skipped.
"""
import html, re

INDEX = '/home/user/gi-quick-reference/index.html'


def esc(s):
    return html.escape(s, quote=False)


def table(head, rows):
    """rows: list of lists; a row whose first cell starts with '!' is highlighted."""
    h = '<div class="tablewrap"><table>\n<thead><tr>' + ''.join('<th>%s</th>' % c for c in head) + '</tr></thead>\n<tbody>\n'
    for r in rows:
        hl = r[0].startswith('!')
        cells = [r[0][1:] if hl else r[0]] + list(r[1:])
        h += '<tr%s>' % (' class="hl"' if hl else '') + ''.join('<td>%s</td>' % c for c in cells) + '</tr>\n'
    return h + '</tbody></table></div>\n'


def cards(items, cls='grid2'):
    """items: list of (h4, [li, ...]) ; li strings are raw HTML."""
    h = '<div class="%s">\n' % cls
    for t, lis in items:
        h += '<div class="card"><h4>%s</h4><ul>\n' % t + ''.join('<li>%s</li>\n' % x for x in lis) + '</ul></div>\n'
    return h + '</div>\n'


def callout(text, kind=''):
    return '<div class="callout%s">%s</div>\n' % ((' ' + kind) if kind else '', text)


def p(text):
    return '<p>%s</p>\n' % text


def section(sid, label, h2, body):
    return ('<section class="section searchable" id="%s">\n<div class="clinical-label">%s</div>\n<h2>%s</h2>\n' % (sid, label, h2)) + body + '</section>\n'


def sources_html(sid, srcs):
    lis = ''.join('<li><a href="%s" rel="noopener" target="_blank">%s</a></li>\n' % (
        u if u.startswith('http') else 'https://doi.org/' + u, t) for t, u in srcs)
    return ('<section class="section searchable" id="%s"><div class="kicker">Sources</div><h2>Primary / authoritative links</h2>'
            '<div class="sourcebox"><ol>\n%s</ol></div></section>\n' % (sid, lis))


def build(t):
    tid = 'topic-' + t['id']
    secs = t['sections']
    n = len(secs) + 1
    chips = ''.join('<span class="chip">%s</span>' % c for c in t['chips']) + '<span class="chip warn">Prototype - verify against source guideline</span>'
    out = ('<div class="topic" id="%s" data-spec="%s"><h3 class="topic-head"><button class="topic-toggle" type="button" aria-expanded="false" '
           'aria-controls="body-%s"><span class="chev" aria-hidden="true"></span><span class="topic-title">%s</span>'
           '<span class="topic-count">%d sections</span><span class="topic-sum">%s</span></button></h3>'
           '<div class="topic-body" id="body-%s" hidden>\n') % (tid, t['spec'], tid, t['title'], n, t['sum'], tid)
    out += ('<section class="hero searchable">\n<div class="kicker">GI quick reference</div>\n<h1>%s</h1>\n<p>%s</p>\n'
            '<div class="chips">%s</div>\n</section>\n') % (t['title'], t['intro'], chips)
    for sid, label, h2, body in secs:
        out += section(sid, label, h2, body)
    src_id = t['id'] + '-sources'
    out += sources_html(src_id, t['sources'])
    out += '\n</div></div>\n'
    links = ''.join('<a href="#%s">%s</a>' % (sid, h2) for sid, _, h2, _ in secs) + '<a href="#%s">Primary / authoritative links</a>' % src_id
    nav = ('<div class="navtopic" data-topic="%s"><div class="navrow"><button class="navchev" type="button" aria-expanded="false" '
           'aria-label="Show sections"><span class="chev" aria-hidden="true"></span></button><a class="topic-main" href="#%s">%s</a></div>'
           '<div class="subnav" hidden>%s</div></div>') % (tid, tid, t['title'], links)
    return tid, out, nav


def add_topics(topics):
    s = open(INDEX).read()
    for t in topics:
        tid, body, nav = build(t)
        if 'id="%s"' % tid in s:
            print('skip (exists)', tid)
            continue
        b = 'topic-' + t['before']
        a1 = '<div class="topic" id="%s"' % b
        a2 = '<div class="navtopic" data-topic="%s">' % b
        assert s.count(a1) == 1 and s.count(a2) == 1, b
        s = s.replace(a1, body + a1).replace(a2, nav + a2)
        j = '<a href="#%s">' % b
        # insert the jump link in the same group as its neighbour, if that neighbour has one
        m = None
        for mm in re.finditer(r'<div class="topic-jumps">(.*?)</div>', s, re.S):
            if j in mm.group(1):
                m = mm
                break
        if m:
            seg = m.group(0).replace(j, '<a href="#%s">%s</a>' % (tid, t['title']) + j, 1)
            s = s[:m.start()] + seg + s[m.end():]
        print('added', tid, '(jump link)' if m else '(no jump link)')
    open(INDEX, 'w').write(s)


def add_section(topic_id, before_sec, sid, label, h2, body, count_delta=1):
    """Insert one section into an existing topic, before section `before_sec` (an id)."""
    s = open(INDEX).read()
    if 'id="%s"' % sid in s:
        print('skip (exists)', sid)
        return
    a = '<section class="section searchable" id="%s">' % before_sec
    assert s.count(a) == 1, before_sec
    s = s.replace(a, section(sid, label, h2, body) + a)
    # subnav link
    tid = 'topic-' + topic_id
    m = re.search(r'(<div class="navtopic" data-topic="%s">.*?<div class="subnav" hidden>)(.*?)(</div></div>)' % tid, s, re.S)
    sub = m.group(2).replace('<a href="#%s">' % before_sec, '<a href="#%s">%s</a><a href="#%s">' % (sid, h2, before_sec), 1)
    s = s[:m.start(2)] + sub + s[m.end(2):]
    # topic count
    m = re.search(r'(<div class="topic" id="%s".*?<span class="topic-count">)(\d+)( sections)' % tid, s, re.S)
    s = s[:m.start(2)] + str(int(m.group(2)) + count_delta) + s[m.end(2):]
    open(INDEX, 'w').write(s)
    print('added section', sid)
