import os

os.makedirs('img/logos', exist_ok=True)

svg_template = """<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150">
  <rect width="150" height="150" fill="{bg_color}"/>
  <text x="75" y="85" font-family="Arial, sans-serif" font-size="{font_size}px" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">{text}</text>
</svg>"""

logos = {
    'udelar.svg': {'text': 'UdelaR', 'bg_color': '#0d47a1', 'font_size': 30},
    'utec.svg': {'text': 'UTEC', 'bg_color': '#2e7d32', 'font_size': 36},
    'ort.svg': {'text': 'ORT', 'bg_color': '#212121', 'font_size': 40},
    'utu.svg': {'text': 'UTU', 'bg_color': '#b71c1c', 'font_size': 44},
    'ucu.svg': {'text': 'UCU', 'bg_color': '#1565c0', 'font_size': 44},
    'um.svg': {'text': 'UM', 'bg_color': '#880e4f', 'font_size': 50},
    'anep.svg': {'text': 'ANEP', 'bg_color': '#0277bd', 'font_size': 36},
    'claeh.svg': {'text': 'CLAEH', 'bg_color': '#e65100', 'font_size': 30},
    'ude.svg': {'text': 'UDE', 'bg_color': '#1a237e', 'font_size': 44},
    'iuacj.svg': {'text': 'IUACJ', 'bg_color': '#f44336', 'font_size': 36},
    'policia.svg': {'text': 'POLICÍA', 'bg_color': '#263238', 'font_size': 28},
    'militar.svg': {'text': 'MILITAR', 'bg_color': '#33691e', 'font_size': 28}
}

for filename, props in logos.items():
    svg_content = svg_template.format(bg_color=props['bg_color'], text=props['text'], font_size=props['font_size'])
    filepath = os.path.join('img/logos', filename)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(svg_content)
    print(f"Created {filename}")
