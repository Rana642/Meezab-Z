S="C:/Users/shoai/AppData/Local/Temp/claude/26f1586707913a82/29281c48-3aa4-4606-aa75-17d07ded9a73/scratchpad"
python $S/one.py $1 ${4:-12} ${2:-215} ${3:-4} && python -c "
from PIL import Image
im=Image.open('$S/one.png'); w,h=im.size
half=im.crop((0,0,w//2,h))
bot=im.crop((0,h-150,w//2,h)).resize((w//2*2,300))
c=Image.new('RGB',(half.width+bot.width+10,max(h,300)),(255,255,255)); c.paste(half,(0,0)); c.paste(bot,(half.width+10,0)); c.save('$S/oz.png')"
