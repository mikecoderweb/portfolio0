from rembg import remove, new_session
from PIL import Image
import os

print("Starting background removal...")
session = new_session("u2netp") # Tiny model (4MB)
print("Session created. Processing image...")
input = Image.open('public/IMG_1820.jpg')
output = remove(input, session=session)
output.save('public/IMG_1820_nobg.png')
print("Background removed successfully!")
