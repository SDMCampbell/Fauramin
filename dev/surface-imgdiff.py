# python dev/imgdiff.py A.png B.png [out.png]  -> mean abs diff (0-255), diff of 8x8 block means (structure-insensitive), max block diff; optional A|B|diffx6 sheet
import cv2,sys,numpy as np
a=cv2.imread(sys.argv[1]).astype(np.float32); b=cv2.imread(sys.argv[2]).astype(np.float32)
d=np.abs(a-b); h,w=a.shape[:2]; k=48
blk=lambda x: cv2.resize(x,(w//k,h//k),interpolation=cv2.INTER_AREA)
bd=np.abs(blk(a)-blk(b)).mean(2)
print('%-40s mean|d| %.2f   block48 mean %.2f  p99 %.1f  max %.1f'%(sys.argv[2].split('/')[-1],d.mean(),bd.mean(),np.percentile(bd,99),bd.max()))
if len(sys.argv)>3: cv2.imwrite(sys.argv[3],np.hstack([a,b,np.clip(d*6,0,255)]).astype(np.uint8))
