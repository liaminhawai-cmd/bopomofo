# -*- coding: utf-8 -*-
# Very early Taiwan Grade 1-2 characters, Traditional (zh-TW).
# char, simple English meaning, example word, word meaning, grade, write?
# "write" = simple enough that a Grade 1-2 child is expected to write it, not only read it.
CHARS = [
 # 數字 Numbers
 ("一","one","一天","one day",1,True,"numbers"),("二","two","二月","February",1,True,"numbers"),
 ("三","three","三月","March",1,True,"numbers"),("四","four","四月","April",1,True,"numbers"),
 ("五","five","五天","five days",1,True,"numbers"),("六","six","六月","June",1,True,"numbers"),
 ("七","seven","七天","seven days",1,True,"numbers"),("八","eight","八月","August",1,True,"numbers"),
 ("九","nine","九月","September",1,True,"numbers"),("十","ten","十月","October",1,True,"numbers"),
 ("百","hundred","一百","one hundred",2,True,"numbers"),("千","thousand","一千","one thousand",2,True,"numbers"),
 # 大小方位 Size and place
 ("大","big","大人","grown-up",1,True,"place"),("小","small","小魚","little fish",1,True,"place"),
 ("上","up, on top","上山","go up the hill",1,True,"place"),("下","down, under","下雨","it rains",1,True,"place"),
 ("中","middle","中午","midday",1,True,"place"),("左","left","左手","left hand",2,True,"place"),
 ("右","right","右手","right hand",2,True,"place"),("前","in front","前面","the front",2,False,"place"),
 ("後","behind","後面","the back",2,False,"place"),("裡","inside","家裡","at home",2,False,"place"),
 ("外","outside","外面","outside",2,True,"place"),("多","many","很多","a lot",2,True,"place"),
 ("少","few","很少","very few",2,True,"place"),("長","long","很長","very long",2,False,"place"),
 # 人 People
 ("人","person","大人","grown-up",1,True,"people"),("我","I, me","我們","we",1,True,"people"),
 ("你","you","你們","you (many)",1,True,"people"),("他","he, him","他們","they",1,True,"people"),
 ("爸","dad","爸爸","dad",1,True,"people"),("媽","mum","媽媽","mum",1,False,"people"),
 ("哥","big brother","哥哥","big brother",1,False,"people"),("弟","little brother","弟弟","little brother",1,True,"people"),
 ("姐","big sister","姐姐","big sister",1,False,"people"),("妹","little sister","妹妹","little sister",1,True,"people"),
 ("家","home, family","家人","family",2,False,"people"),("子","child","孩子","child",1,True,"people"),
 ("女","girl, woman","女生","girl",1,True,"people"),("男","boy, man","男生","boy",2,True,"people"),
 # 身體 Body
 ("口","mouth","開口","open your mouth",1,True,"body"),("手","hand","手心","palm",1,True,"body"),
 ("目","eye","目光","a look",1,True,"body"),("耳","ear","耳朵","ear",1,True,"body"),
 ("心","heart","小心","be careful",1,True,"body"),("足","foot","足球","football",2,True,"body"),
 ("頭","head","頭髮","hair",2,False,"body"),("牙","tooth","牙齒","teeth",2,True,"body"),
 # 自然 Nature
 ("日","sun, day","日出","sunrise",1,True,"nature"),("月","moon, month","月亮","the moon",1,True,"nature"),
 ("山","mountain","高山","high mountain",1,True,"nature"),("水","water","水果","fruit",1,True,"nature"),
 ("火","fire","火車","train",1,True,"nature"),("土","soil","土地","land",1,True,"nature"),
 ("木","tree, wood","木頭","wood",1,True,"nature"),("石","stone","石頭","stone",1,True,"nature"),
 ("田","field","田地","fields",1,True,"nature"),("天","sky, day","天空","the sky",1,True,"nature"),
 ("雨","rain","下雨","it rains",1,True,"nature"),("風","wind","大風","strong wind",2,False,"nature"),
 ("雲","cloud","白雲","white cloud",2,False,"nature"),("花","flower","花朵","flower",2,True,"nature"),
 ("草","grass","小草","little grass",2,True,"nature"),("樹","tree","大樹","big tree",2,False,"nature"),
 ("星","star","星星","stars",2,False,"nature"),("光","light","月光","moonlight",2,True,"nature"),
 # 動物 Animals
 ("牛","cow","小牛","calf",1,True,"animals"),("羊","sheep","小羊","lamb",1,True,"animals"),
 ("馬","horse","小馬","pony",2,False,"animals"),("鳥","bird","小鳥","little bird",2,False,"animals"),
 ("魚","fish","小魚","little fish",2,False,"animals"),("蟲","insect","小蟲","little bug",2,False,"animals"),
 ("犬","dog","犬齒","canine tooth",2,True,"animals"),("貓","cat","小貓","kitten",2,False,"animals"),
 # 動作 Doing
 ("看","look","看書","read a book",1,True,"doing"),("聽","listen","聽話","listen well",2,False,"doing"),
 ("說","say","說話","speak",2,False,"doing"),("走","walk","走路","walk",1,True,"doing"),
 ("跑","run","跑步","running",2,False,"doing"),("吃","eat","吃飯","eat a meal",1,True,"doing"),
 ("喝","drink","喝水","drink water",2,False,"doing"),("來","come","來了","has come",1,True,"doing"),
 ("去","go","出去","go out",1,True,"doing"),("出","go out","出門","leave home",1,True,"doing"),
 ("入","go in","入口","entrance",1,True,"doing"),("開","open","開門","open the door",2,False,"doing"),
 ("門","door","大門","front gate",2,False,"doing"),("間","between","時間","time",2,False,"doing"),("坐","sit","坐下","sit down",1,True,"doing"),
 ("立","stand","立正","stand straight",1,True,"doing"),("寫","write","寫字","write characters",2,False,"doing"),
 ("讀","read","讀書","study",2,False,"doing"),("玩","play","玩具","toy",2,False,"doing"),
 # 學校 School
 ("學","learn","學校","school",2,False,"school"),("校","school","學校","school",2,False,"school"),
 ("老","old","老師","teacher",2,True,"school"),("師","teacher","老師","teacher",2,False,"school"),
 ("同","same","同學","classmate",2,True,"school"),("友","friend","朋友","friend",2,True,"school"),
 ("書","book","看書","read a book",2,False,"school"),("字","character","寫字","write characters",2,True,"school"),
 ("文","writing","中文","Chinese",2,True,"school"),("名","name","名字","name",2,True,"school"),
 # 顏色 Colours
 ("白","white","白色","white",1,True,"colours"),("紅","red","紅色","red",2,False,"colours"),
 ("黃","yellow","黃色","yellow",2,False,"colours"),("黑","black","黑色","black",2,False,"colours"),
 ("青","green-blue","青草","green grass",2,True,"colours"),("色","colour","顏色","colour",2,True,"colours"),
 # 時間 Time
 ("早","early","早安","good morning",1,True,"time"),("午","noon","中午","midday",1,True,"time"),
 ("晚","late, evening","晚安","good night",2,False,"time"),("年","year","今年","this year",1,True,"time"),
 ("今","today, now","今天","today",2,True,"time"),("明","bright, next","明天","tomorrow",2,True,"time"),
 ("時","time","時間","time",2,False,"time"),("分","minute","十分","ten minutes",2,True,"time"),
 # 常用字 Very common words
 ("不","not","不要","do not want",1,True,"common"),("是","is","不是","is not",1,True,"common"),
 ("有","have","沒有","do not have",1,True,"common"),("好","good","很好","very good",1,True,"common"),
 ("的","(belongs to)","我的","mine",1,True,"common"),("了","(finished)","好了","done",1,True,"common"),
 ("在","at","在家","at home",1,True,"common"),("和","and","你和我","you and me",2,True,"common"),
 ("很","very","很好","very good",2,False,"common"),("也","also","我也","me too",1,True,"common"),
 ("要","want","要去","want to go",2,False,"common"),("會","can","會說","can speak",2,False,"common"),
 # 部首練習用 — extra common characters that show a radical clearly
 ("海","sea","大海","the sea",2,False,"nature"),("河","river","河水","river water",2,False,"nature"),
 ("打","hit, play","打球","play ball",2,True,"doing"),("快","fast","很快","very fast",2,False,"doing"),
 ("想","think","想家","miss home",2,False,"doing"),("們","(more than one)","我們","we",2,True,"people"),
 ("炎","blazing hot","發炎","swollen and sore",2,False,"nature"),("蚊","mosquito","蚊子","mosquito",2,False,"animals"),
]
