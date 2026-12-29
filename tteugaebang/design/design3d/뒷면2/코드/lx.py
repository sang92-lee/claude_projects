# 벗겨진 고리: 새 실 두 가닥을 감싼 채 코 위에 느슨하게 서 있는 고리(위쪽이 뒤로 기운다)
import os
from e import RHO,ZL
UPH=float(os.environ.get('UPH','14'));W_=float(os.environ.get('LW','11'));RI=float(os.environ.get('RI','24'))
def loose(xc,yr,front=True):
    w=RHO+W_
    return [(xc-.8*w,yr-.1*RI,ZL+.45*w),(xc-w,yr-.55*RI,ZL+.05*w),(xc-.72*w,yr-.9*RI,ZL-.5*w),(xc,yr-RI,ZL-.8*w),(xc+.72*w,yr-.9*RI,ZL-.5*w),(xc+w,yr-.55*RI,ZL+.05*w),(xc+.8*w,yr-.1*RI,ZL+.45*w)]
