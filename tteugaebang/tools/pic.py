"""디자인팀 원본 그림을 수업 그림으로 바꿔 넣는다. python3 tools/pic.py 원본.png 이름 [원본.png 이름 …]
원본은 1400×1000. 양옆을 잘라 340:290으로 만들고 680×580 webp로 src/files/h-이름.webp 에 둔다."""
import os, sys
from PIL import Image

FILES = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/src/files/'


def put(raw, name):
    im = Image.open(raw).convert('RGB')
    if im.size != (1400, 1000): sys.exit(f'{raw}: 크기가 {im.size}')
    im.crop((114, 0, 1296, 1000)).resize((680, 580), Image.LANCZOS).save(f'{FILES}h-{name}.webp', quality=84, method=6)


if __name__ == '__main__':
    A = sys.argv[1:]
    for raw, name in zip(A[::2], A[1::2]): put(raw, name); print(name)
