"""Public, bilingual diagrams. Inputs are a set of category codes, never project records."""
import json
from pathlib import Path

# Stable indices shared with the local classifier. Only fixed text is rendered.
FLOWS = [
    ('Booking', '預約管理', 'Availability|Time slot|Confirm', '查詢空位|選擇時間|確認預約'),
    ('Commerce', '商務流程', 'Catalogue|Order|Delivery', '瀏覽商品|建立訂單|出貨追蹤'),
    ('AI assistant', 'AI 助理', 'Request|Draft|Review', '提出需求|生成草稿|人工確認'),
    ('Finance', '財務工具', 'Records|Categories|Summary', '記錄收支|分類帳目|查看總覽'),
    ('Learning', '互動學習', 'Lesson|Practice|Progress', '選擇課程|互動練習|查看進度'),
    ('Exploration', '地圖探索', 'Search|Map|Details', '搜尋地點|地圖定位|查看詳情'),
    ('Analytics', '資料分析', 'Sources|Trends|Insights', '匯入資料|分析趨勢|整理洞察'),
    ('Workflow', '工作管理', 'Backlog|In progress|Done', '待辦事項|處理中|完成任務'),
    ('Automation', '自動化工具', 'Trigger|Process|Result', '觸發條件|執行流程|輸出結果'),
    ('Publishing', '內容網站', 'Content|Preview|Publish', '編輯內容|預覽頁面|發布上線'),
]


# Public synthetic artwork. The project-to-category map is stored only on the owner's Mac.
CONCEPTS = [
    ('renewals', 'Subscription reminders', '訂閱續費提醒',
     'Check the plan status and schedule a reminder before renewal.', '檢查訂閱狀態，依續費日期安排提醒。'),
    ('inbox', 'Inbox risk labels', '可疑郵件標記',
     'Flag a message and explain which sender details need review.', '標出可疑郵件，說明寄件資訊中需要核對的地方。'),
    ('library', 'Resource library', '團隊資源庫',
     'Group technical notes into collections and pin frequently used references.', '將技術筆記分類收藏，釘選常用參考資料。'),
    ('advisories', 'Bilingual advisory feed', '雙語公告看板',
     'Browse public alerts and switch between English and Chinese.', '集中瀏覽公開警示，隨時切換中英文介面。'),
    ('activity', 'Activity log', '日常活動紀錄',
     'Record steps and calories, then review or edit an entry.', '記錄每天的步數與熱量，回顧或修改既有紀錄。'),
    ('exercise', 'Exercise search', '運動教學搜尋',
     'Find exercises by keyword and explore related videos.', '依關鍵字搜尋運動項目，查看相關示範影片。'),
]


def validate(codes):
    if (type(codes) is not list or any(type(i) is not int or not 0 <= i < len(FLOWS) + len(CONCEPTS) for i in codes)
            or codes != sorted(set(codes))):
        raise ValueError('Expected unique sorted workflow categories')
    return codes


def render(lang):
    codes = validate(json.loads(Path(__file__).with_name('anonymous.json').read_text()))
    if not codes:
        return ''
    zh = lang == 'zh'
    title = '私人專案功能示意' if zh else 'Private project workflows'
    note = ('相似功能合併展示。圖中以範例說明流程，保留客戶與專案隱私。' if zh else
            'Illustrative flows grouped by capability. Project names and client details stay private.')
    examples = []
    cards = []
    for i in codes:
        if i >= len(FLOWS):
            item = CONCEPTS[i-len(FLOWS)]
            art = (Path(__file__).resolve().parents[1] / 'assets/work/concepts' / (item[0]+'.svg')).read_text()
            examples.append(f'<figure><figcaption>{item[1+zh]}</figcaption>'
                            f'<p>{item[3+zh]}</p><div aria-hidden="true">{art}</div></figure>')
            continue
        name = FLOWS[i][int(zh)]
        steps = FLOWS[i][2 + int(zh)].split('|')
        label = name + ' · ' + ' → '.join(steps)
        colors = ['#ff9949','#95dfcb','#e9be85','#b0bbff']
        color = colors[(i // 2 + i) % 4]
        icons = [
            '<path d="M-10 -11h20v22h-20zM-5 -5h10M-5 0h10M-5 5h6"/>',
            '<path d="M-11 -7h22M-11 0h22M-11 7h22M-5 -10v6M6 -3v6M-2 4v6"/>',
            '<path d="M-10 0l7 7 14-15"/>',
        ]
        if i == 6:
            icons[1] = '<path d="M-10 10V0M0 10V-7M10 10V-11"/>'
        if i == 2:
            icons[1] = '<path d="M0 -14Q1 -1 13 0Q1 1 0 14Q-1 1 -13 0Q-1 -1 0 -14Z"/>'
        if i == 9:
            icons[1] = '<path d="M-13 0Q0 -17 13 0Q0 17 -13 0Z"/><circle r="3"/>'
        nodes = ''.join(f'''<g transform="translate({76+149*n} 49)">
<circle r="26" stroke="{color}" fill="#182025"/>
<g stroke="{color}" stroke-width="2" stroke-linecap="round" fill="none">{icons[n]}</g>
<text y="59" text-anchor="middle" fill="#f6ebd7" font-size="18">{step}</text></g>''' for n,step in enumerate(steps))
        cards.append(f'''<figure><figcaption>{name}</figcaption>
<svg role="img" aria-label="{label}" viewBox="0 0 450 130">
<path d="M102 49H199M251 49H348M163 43l6 6-6 6M312 43l6 6-6 6" stroke="{color}" fill="none"/>
{nodes}</svg></figure>''')
    if examples:
        note = ('以下為匿名介面示意圖，使用虛構資料。' if zh else
                'Interface concepts shown with fictional data to protect client privacy.')
        label = '查看更多功能流程' if zh else 'More workflow diagrams'
        other = f'<details><summary>{label}</summary><div>{"".join(cards)}</div></details>' if cards else ''
        return (f'<section class="anonymous"><h3>{title}</h3><p>{note}</p>'
                f'<div>{"".join(examples)}</div>{other}</section>')
    return f'<section class="anonymous"><h3>{title}</h3><p>{note}</p><div>{"".join(cards)}</div></section>'


if __name__ == '__main__':
    import os
    codes = validate(json.loads(os.environ['FLOW_CODES']))
    Path(__file__).with_name('anonymous.json').write_text(json.dumps(codes)+'\n')
