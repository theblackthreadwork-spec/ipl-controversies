import os
from PIL import Image, ImageDraw, ImageFont

# Attempt to load a thick, bold System font, fallback to default if unavailable
try:
    font_large = ImageFont.truetype("arialbd.ttf", 65)
    font_small = ImageFont.truetype("arialbd.ttf", 40)
except:
    font_large = ImageFont.load_default()
    font_small = ImageFont.load_default()

data = [
    {"year": "2013", "title": "The Spot-Fixing Scandal", "image": "fixing.png"},
    {"year": "2010", "title": "The Sacking of Lalit Modi", "image": "modi.png"},
    {"year": "2008", "title": "Slapgate: Harbhajan vs Sreesanth", "image": "slapgate.png"},
    {"year": "2019", "title": "MS Dhoni's On-Field Outburst", "image": "dhoni.png"},
    {"year": "2019", "title": "Ashwin 'Mankads' Buttler", "image": "mankad.png"},
    {"year": "2013 & 2023", "title": "Kohli vs Gambhir: The Royal Spat", "image": "kohli.png"},
    {"year": "2024", "title": "The Return of Hardik Pandya", "image": "pandya.png"},
    {"year": "2024", "title": "Starc's 24.75 Crore Price Tag", "image": "starc.png"},
    {"year": "2014", "title": "Pollard Throws Bat at Starc", "image": "pollard.png"},
    {"year": "2022", "title": "Pant Rebellions Over No-Ball", "image": "pant.png"},
    {"year": "2012", "title": "Shah Rukh Khan Banned from Wankhede", "image": "srk.png"},
    {"year": "2016", "title": "Teammates Clash: Rayudu vs Bhajji", "image": "rayudu.png"},
    {"year": "2023", "title": "Kohli vs Naveen-ul-Haq: The Mango Feud", "image": "naveen.png"},
    {"year": "2015", "title": "Pollard Tapes His Mouth Shut", "image": "pollard-tape.png"},
    {"year": "2024", "title": "Kohli's Rage Over High Full-Toss", "image": "kohli-dissent.png"},
    {"year": "2010", "title": "The Ban of Ravindra Jadeja", "image": "jadeja.png"},
    {"year": "2013", "title": "Pune Warriors India Quits", "image": "pwi.png"}
]

# Ensure we are using the correct paths relative to the project root
input_dir = "images"
output_dir = "social_media_exports/instagram"
os.makedirs(output_dir, exist_ok=True)

# Function to overlay a cinematic dark shadow gradient at the bottom for readability
def add_gradient(img):
    img_width, img_height = img.size
    gradient = Image.new('RGBA', (img_width, img_height), color=(0,0,0,0))
    draw = ImageDraw.Draw(gradient)
    
    # Gradient starts from 35% height down to bottom
    start_y = int(img_height * 0.35)
    for y in range(start_y, img_height):
        alpha = int(((y - start_y) / (img_height - start_y)) * 240) # Fade to 94% black
        draw.line([(0, y), (img_width, y)], fill=(12, 12, 12, alpha))
        
    img = Image.alpha_composite(img.convert('RGBA'), gradient)
    return img

def wrap_text(text, font, max_width, draw):
    words = text.split()
    lines = []
    current_line = []
    
    for word in words:
        current_line.append(word)
        test_line = " ".join(current_line)
        w = draw.textlength(test_line, font=font)
        if w > max_width:
            current_line.pop()
            lines.append(" ".join(current_line))
            current_line = [word]
    if current_line:
        lines.append(" ".join(current_line))
    return lines

for item in data:
    img_path = os.path.join(input_dir, item["image"])

    print(f"Processing {img_path}...")
    if not os.path.exists(img_path):
        print(f"Skipping {item['image']}, file not found.")
        continue
        
    try:
        # Open and resize/crop to 1080x1080 (Instagram Square Grid standard)
        img = Image.open(img_path)
        
        target_size = 1080
        w, h = img.size
        if w < h:
            new_w = target_size
            new_h = int(h * (target_size / w))
        else:
            new_h = target_size
            new_w = int(w * (target_size / h))
            
        img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
        
        # Center Crop
        left = (new_w - target_size) / 2
        top = (new_h - target_size) / 2
        right = (new_w + target_size) / 2
        bottom = (new_h + target_size) / 2
        img = img.crop((left, top, right, bottom))
        
        # Apply the aesthetic dark shadow gradient
        img = add_gradient(img)
        
        draw = ImageDraw.Draw(img)
        
        # Break title into multiple lines if too long
        title_lines = wrap_text(item["title"].upper(), font_large, target_size - 140, draw)
        
        # Calculate Y position dynamically so it sits perfectly at the bottom
        y_text = target_size - (len(title_lines) * 75) - 60
        
        # Draw Output Year in IPL Neon Gold
        draw.text((70, y_text - 50), item["year"], font=font_small, fill=(255, 170, 0, 255)) 
        
        # Draw Title in White
        for line in title_lines:
            draw.text((70, y_text), line, font=font_large, fill=(255, 255, 255, 255))
            y_text += 70
            
        # Draw "IPL CONTROVERSIES ARCHIVE" watermark at the top right
        draw.text((target_size - 380, 50), "IPL CONTROVERSIES", font=font_small, fill=(255, 255, 255, 120))
            
        # Save Export
        out_filename = f"IG_{item['image']}"
            
        out_path = os.path.join(output_dir, out_filename)
        img.convert('RGB').save(out_path, quality=95)
        print(f"  -> Saved {out_path}")
        
    except Exception as e:
        print(f"Error processing {item['image']}: {e}")

print("====================================")
print("SUCCESS: 1080x1080 Instagram Assets Generated in /social_media_exports/instagram")
