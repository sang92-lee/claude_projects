import json,os,sys
O={'icut1':dict(labels=[[186,46,'한 뼘 남기고 잘라요'],[74,14,'실뭉치 쪽']],arrows=[],lead=''),
'icut2':dict(labels=[[150,46,'싹둑'],[30,156,'남은 실']],arrows=[],lead=''),
'i1x':dict(labels=[[84,28,'자른 실 끝'],[118,64,'실 걸기']],arrows=[],lead=''),
'b23a':dict(labels=[[272,238,'실뭉치 쪽'],[104,262,'짧은 실']],arrows=['M262 214 C284 178 288 120 280 84'],lead=''),
'b23b':dict(labels=[[244,142,'여기 밑으로'],[82,26,'실뭉치 쪽'],[104,262,'짧은 실']],arrows=[],lead='M212 144 L198 146'),
'h12a':dict(labels=[[66,112,'첫 사슬'],[170,62,'바늘 끝을 사슬 앞에']],arrows=['M284 58 L250 69'],lead='M90 118 L118 134'),
'h12b':dict(labels=[[56,130,'첫 사슬 속으로']],arrows=['M262 66 L226 78'],lead='')}
if __name__=='__main__':
    H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));json.dump(O,open(H+'/중간_ov.json','w'),ensure_ascii=False,indent=1)
    D3=os.path.dirname(os.path.dirname(H));sys.dont_write_bytecode=True;os.environ['T']='1';sys.path.insert(0,D3+'/대바늘/코드')
    import dk;dk.OUT=H;g='../../'
    dk.sheet(['icut1','icut2','i1x',g+'i_1',g+'i_2','../b_2x','b23a','b23b','../b_3x',g+'b_5',g+'h_1','h12a','h12b',g+'h_2',g+'h_3'],H+'/확인_중간_폰크기.png',5,340,ov=O)
    dk.sheet(list(O),H+'/확인_중간_2배.png',4,680,ov=O)
