"""
求人LP用プレースホルダー画像生成スクリプト

使用方法:
pip install Pillow
python generate_images.py
"""

from PIL import Image, ImageDraw, ImageFont
import os

# 画像保存先ディレクトリ
OUTPUT_DIR = "images"

# 色定義
COLORS = {
    "primary": (26, 26, 46),       # #1a1a2e
    "secondary": (79, 70, 229),    # #4f46e5
    "accent": (99, 102, 241),      # #6366f1
    "light": (243, 244, 246),      # #f3f4f6
    "white": (255, 255, 255),
    "gray": (156, 163, 175),
}

def create_gradient_image(width, height, color1, color2, direction="horizontal"):
    """グラデーション画像を生成"""
    image = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(image)

    if direction == "horizontal":
        for x in range(width):
            r = int(color1[0] + (color2[0] - color1[0]) * x / width)
            g = int(color1[1] + (color2[1] - color1[1]) * x / width)
            b = int(color1[2] + (color2[2] - color1[2]) * x / width)
            draw.line([(x, 0), (x, height)], fill=(r, g, b))
    else:
        for y in range(height):
            r = int(color1[0] + (color2[0] - color1[0]) * y / height)
            g = int(color1[1] + (color2[1] - color1[1]) * y / height)
            b = int(color1[2] + (color2[2] - color1[2]) * y / height)
            draw.line([(0, y), (width, y)], fill=(r, g, b))

    return image

def add_text_to_image(image, text, font_size=40, color=COLORS["white"]):
    """画像にテキストを追加"""
    draw = ImageDraw.Draw(image)

    try:
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        try:
            font = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", font_size)
        except:
            font = ImageFont.load_default()

    # テキストのバウンディングボックスを取得
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    # 中央に配置
    x = (image.width - text_width) // 2
    y = (image.height - text_height) // 2

    draw.text((x, y), text, font=font, fill=color)

    return image

def add_geometric_shapes(image):
    """幾何学的な装飾を追加"""
    draw = ImageDraw.Draw(image, 'RGBA')

    # 半透明の円を追加
    for i in range(5):
        x = (i * 200) % image.width
        y = (i * 150) % image.height
        radius = 50 + (i * 20)
        draw.ellipse(
            [x - radius, y - radius, x + radius, y + radius],
            fill=(255, 255, 255, 20)
        )

    return image

def create_hero_image():
    """ヒーロー画像を生成"""
    width, height = 1920, 1080
    image = create_gradient_image(width, height, COLORS["primary"], COLORS["secondary"], "diagonal")

    draw = ImageDraw.Draw(image, 'RGBA')

    # 装飾的な要素を追加
    for i in range(10):
        x = (i * 300) % width
        y = (i * 200) % height
        radius = 100 + (i * 30)
        draw.ellipse(
            [x - radius, y - radius, x + radius, y + radius],
            fill=(255, 255, 255, 15)
        )

    # グリッドパターン
    for x in range(0, width, 100):
        draw.line([(x, 0), (x, height)], fill=(255, 255, 255, 5), width=1)
    for y in range(0, height, 100):
        draw.line([(0, y), (width, y)], fill=(255, 255, 255, 5), width=1)

    return image

def create_team_image():
    """チーム画像を生成"""
    width, height = 800, 600
    image = create_gradient_image(width, height, COLORS["light"], COLORS["white"], "vertical")

    draw = ImageDraw.Draw(image, 'RGBA')

    # 人物シルエットを表現する円
    positions = [(200, 280), (400, 300), (600, 280)]
    for x, y in positions:
        # 頭
        draw.ellipse([x-40, y-120, x+40, y-40], fill=COLORS["gray"] + (180,))
        # 体
        draw.ellipse([x-60, y-20, x+60, y+100], fill=COLORS["gray"] + (180,))

    # テキスト
    image = add_text_to_image(image, "Team Meeting", 36, COLORS["primary"])

    return image

def create_employee_image(name, role, index):
    """社員画像を生成"""
    width, height = 600, 400

    # 異なる色のグラデーション
    colors = [
        (COLORS["secondary"], COLORS["accent"]),
        (COLORS["primary"], COLORS["secondary"]),
        ((59, 130, 246), (99, 102, 241)),  # blue to indigo
    ]
    color1, color2 = colors[index % len(colors)]

    image = create_gradient_image(width, height, color1, color2, "diagonal")

    draw = ImageDraw.Draw(image, 'RGBA')

    # 人物シルエット
    center_x, center_y = width // 2, height // 2 - 30
    # 頭
    draw.ellipse([center_x-50, center_y-100, center_x+50, center_y], fill=(255, 255, 255, 200))
    # 体
    draw.ellipse([center_x-70, center_y+20, center_x+70, center_y+150], fill=(255, 255, 255, 200))

    # 名前を下部に表示
    try:
        font = ImageFont.truetype("arial.ttf", 24)
    except:
        font = ImageFont.load_default()

    draw.text((width//2 - 60, height - 60), name, font=font, fill=COLORS["white"])

    return image

def main():
    """メイン実行関数"""
    # 出力ディレクトリを作成
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    print("画像を生成中...")

    # ヒーロー画像
    print("  - hero-office.jpg")
    hero = create_hero_image()
    hero.save(os.path.join(OUTPUT_DIR, "hero-office.jpg"), "JPEG", quality=90)

    # チーム画像
    print("  - about-team.jpg")
    team = create_team_image()
    team.save(os.path.join(OUTPUT_DIR, "about-team.jpg"), "JPEG", quality=90)

    # 社員画像
    employees = [
        ("Employee 1", "Frontend Engineer", 0),
        ("Employee 2", "Backend Engineer", 1),
        ("Employee 3", "UI/UX Designer", 2),
    ]

    for i, (name, role, index) in enumerate(employees, 1):
        filename = f"employee-{i}.jpg"
        print(f"  - {filename}")
        employee_img = create_employee_image(name, role, index)
        employee_img.save(os.path.join(OUTPUT_DIR, filename), "JPEG", quality=90)

    print("\n画像の生成が完了しました！")
    print(f"保存先: {os.path.abspath(OUTPUT_DIR)}")

if __name__ == "__main__":
    main()
