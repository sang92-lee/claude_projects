# 브라우저를 띄우기 직전에 부른다: 다른 시험이 브라우저를 쓰는 동안은 30초씩 쉬며 기다린다
import subprocess,time,sys
PAT='|'.join(['runp'+'.py','reg'+'.sh','pub'+'237'])
def busy():
    r=subprocess.run(['pgrep','-fl',PAT],capture_output=True,text=True)
    return [l for l in r.stdout.splitlines() if l.strip() and 'timer238/rest' not in l]
def wait_free(minutes=20):
    n=int(minutes*2)
    for i in range(n+1):
        b=busy()
        if not b:
            if i:print('기다린 시간(초):',i*30,flush=True)
            return True
        if i==0:print('다른 시험이 도는 중, 기다림:',b[0][:90],flush=True)
        time.sleep(30)
    print('아직 바쁨:',busy()[:2],flush=True)
    return False
if __name__=='__main__':
    sys.exit(0 if wait_free(float(sys.argv[1]) if len(sys.argv)>1 else 20) else 3)
