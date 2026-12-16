import type { Question } from './lessons';

const q = (prompt:string,hint:string,say:string,options:string[],answer:string):Question =>
  ({prompt,hint,say,options:options.map(text=>({text})),answer});

/** Additional short, child-friendly questions for the six learning islands. */
export const EXTRA_QUESTIONS:Record<string,Question[]>={
  letters:[
    q('Find little a','找到大写 A 的小伙伴 a。','a',['a','b','c'],'a'),
    q('Find little d','大写 D 的小写字母是 d。','d',['b','d','p'],'d'),
    q('Find little g','找到字母 g。','g',['q','g','j'],'g'),
    q('Which word starts with M?','Moon（月亮）以 M 开头。','Moon',['Moon','Sun','Fish'],'Moon'),
    q('Which word starts with S?','Star（星星）以 S 开头。','Star',['Star','Frog','Apple'],'Star'),
    q('Which word starts with T?','Tree（树）以 T 开头。','Tree',['Tree','Bear','Moon'],'Tree'),
    q('Which word starts with W?','Water（水）以 W 开头。','Water',['Water','Banana','Cat'],'Water'),
    q('Which word starts with B?','Ball（球）以 B 开头。','Ball',['Ball','Elephant','Lemon'],'Ball'),
    q('Which word starts with P?','Pizza（披萨）以 P 开头。','Pizza',['Pizza','Dog','Kite'],'Pizza'),
    q('Which word starts with R?','Rain（雨）以 R 开头。','Rain',['Rain','Grapes','Chicken'],'Rain')
  ],
  animals:[
    q('Find the giraffe','长长脖子的长颈鹿。','Giraffe',['Giraffe','Fox','Mouse'],'Giraffe'),
    q('Who says hoot?','猫头鹰会咕咕叫。','Owl',['Owl','Bee','Snail'],'Owl'),
    q('Find the little mouse','小老鼠吱吱叫。','Mouse',['Mouse','Dolphin','Butterfly'],'Mouse'),
    q('Who slithers?','蛇会在地上爬行。','Snake',['Snake','Seal','Giraffe'],'Snake'),
    q('Find the fox','狐狸有毛茸茸的大尾巴。','Fox',['Fox','Snail','Bee'],'Fox'),
    q('Who makes honey?','小蜜蜂会采花蜜。','Bee',['Bee','Snake','Mouse'],'Bee'),
    q('Find the butterfly','蝴蝶有漂亮的翅膀。','Butterfly',['Butterfly','Seal','Owl'],'Butterfly'),
    q('Who swims in the sea?','海豚在海里游泳。','Dolphin',['Dolphin','Giraffe','Bee'],'Dolphin'),
    q('Find the seal','海豹喜欢在水里游。','Seal',['Seal','Snake','Fox'],'Seal'),
    q('Which animal has black and white stripes?','斑马身上有黑白条纹。','Zebra',['Zebra','Owl','Mouse'],'Zebra')
  ],
  fruit:[
    q('Which fruit is small and red?','小小的红樱桃。','Cherry',['Cherry','Watermelon','Pear'],'Cherry'),
    q('Which fruit has a yellow peel?','香蕉穿着黄色的外衣。','Banana',['Banana','Kiwi','Apple'],'Banana'),
    q('Which fruit has tiny seeds outside?','草莓的小籽长在外面。','Strawberry',['Strawberry','Orange','Pear'],'Strawberry'),
    q('Which fruit is round and orange?','圆圆的橙子。','Orange',['Orange','Grapes','Pineapple'],'Orange'),
    q('Which fruit is green inside?','猕猴桃里面是绿色的。','Kiwi',['Kiwi','Cherry','Banana'],'Kiwi'),
    q('Which fruit grows in a bunch?','葡萄一串一串地长。','Grapes',['Grapes','Peach','Lemon'],'Grapes'),
    q('Which fruit is long and yellow?','长长的黄香蕉。','Banana',['Banana','Apple','Cherry'],'Banana'),
    q('Which fruit is big and green outside?','大西瓜穿着绿色的外衣。','Watermelon',['Watermelon','Strawberry','Pear'],'Watermelon'),
    q('Which fruit tastes sour?','柠檬酸酸的。','Lemon',['Lemon','Banana','Watermelon'],'Lemon'),
    q('Which fruit has fuzzy skin?','桃子的皮毛茸茸。','Peach',['Peach','Orange','Grapes'],'Peach')
  ],
  colors:[
    q('Find the light blue star','浅蓝色像晴天的天空。','Light blue',['Light blue','Brown','Red'],'Light blue'),
    q('Touch the dark blue square','深蓝色像夜晚的海。','Dark blue',['Dark blue','Yellow','Orange'],'Dark blue'),
    q('Which one is teal?','青绿色像蓝蓝绿绿的海水。','Teal',['Teal','Red','Yellow'],'Teal'),
    q('Find the lavender flower','薰衣草是淡淡的紫色。','Lavender',['Lavender','Yellow','Red'],'Lavender'),
    q('Touch the colorful rainbow','彩虹有好多种颜色。','Rainbow',['Rainbow','Black','White'],'Rainbow'),
    q('Which one is light green?','浅绿色像嫩嫩的小叶子。','Light green',['Light green','Purple','Red'],'Light green'),
    q('Find the dark green leaf','深绿色像森林里的大树。','Dark green',['Dark green','Gray','Yellow'],'Dark green'),
    q('Touch the beige teddy bear','米色是一种浅浅的棕色。','Beige',['Beige','Red','Purple'],'Beige'),
    q('Which one is coral?','珊瑚色是暖暖的粉橘色。','Coral',['Coral','Green','Blue'],'Coral'),
    q('Find the colorful ball','五颜六色的球有很多颜色。','Colorful',['Colorful','Black','White'],'Colorful')
  ],
  numbers:[
    q('Find zero apples','一个苹果也没有，就是零个。','Zero',['1','2','0'],'0'),
    q('What comes after five?','5 后面是 6。','Six',['4','6','8'],'6'),
    q('What comes after eight?','8 后面是 9。','Nine',['7','9','6'],'9'),
    q('What comes after nine?','9 后面是 10。','Ten',['8','10','7'],'10'),
    q('Which group has more?','看看哪一边的积木比较多。','Three',['2','3','1'],'3'),
    q('One more than two','2 再多一个是 3。','Three',['2','3','5'],'3'),
    q('One less than five','5 少一个是 4。','Four',['3','4','6'],'4'),
    q('Two and one more','2 颗星星再加 1 颗。','Three',['1','3','4'],'3'),
    q('How many wheels on a tricycle?','三轮车有三只轮子。','Three',['2','3','4'],'3'),
    q('Show me number ten','找到数字 10。','Ten',['10','8','5'],'10')
  ],
  everyday:[
    q('I feel happy!','开心的时候笑一笑。','I am happy',['I am happy','I am sad','I am sleepy'],'I am happy'),
    q('I feel sleepy','困了的时候该休息啦。','I am sleepy',['I am sleepy','I am hungry','I am happy'],'I am sleepy'),
    q('Say: I am hungry','肚子饿了，可以告诉大人。','I am hungry',['I am hungry','I am thirsty','I am happy'],'I am hungry'),
    q('I would like some water','渴了可以说想喝水。','I am thirsty',['I am thirsty','I am sleepy','I am sad'],'I am thirsty'),
    q('Who is your mom?','妈妈是 Mom。','Mom',['Mom','Dad','Baby'],'Mom'),
    q('Who is your dad?','爸爸是 Dad。','Dad',['Dad','Mom','Grandma'],'Dad'),
    q('A tiny little baby','小宝宝是 Baby。','Baby',['Baby','Grandpa','Mom'],'Baby'),
    q('Please open the door','请把门打开。','Open',['Open','Quiet','Stop'],'Open'),
    q('Wash your hands','饭前要洗洗小手。','Wash your hands',['Wash your hands','Go to bed','Wave hello'],'Wash your hands'),
    q('Put on your shoes','出门前穿好鞋子。','Shoes',['Shoes','Socks','Hat'],'Shoes')
  ]
};
