import { EXTRA_QUESTIONS } from './questionExpansion';

export type Question={prompt:string;hint:string;say:string;options:{text:string}[];answer:string};
export type Island={id:string;name:string;en:string;icon:string;tagline:string;color:string;questions:Question[]};
const q=(prompt:string,hint:string,say:string,options:string[],answer:string):Question=>({prompt,hint,say,options:options.map(text=>({text})),answer});
export const ISLANDS:Island[]=[
{id:'letters',name:'字母森林',en:'LETTER WOODS',icon:'🌳',tagline:'跟字母朋友打招呼',color:'#96d18d',questions:[q('Find the letter A','Apple 的第一个字母是？','A',['A','B','C'],'A'),q('Which starts with B?','小熊 Bear 的开头音','Bear',['Apple','Bear','Cat'],'Bear'),q('Find the letter C','Cat 的第一个字母是？','C',['A','C','D'],'C'),q('Which starts with D?','小狗 Dog 的开头音','Dog',['Dog','Fish','Egg'],'Dog'),q('A, B, C…','下一个字母是谁？','D',['B','D','A'],'D')]},
{id:'animals',name:'动物乐园',en:'ANIMAL GARDEN',icon:'🦁',tagline:'听一听，猜猜谁来了',color:'#ffc47b',questions:[q('Who is the cat?','小猫说 meow～','Cat',['Dog','Cat','Lion'],'Cat'),q('Find the dog!','小狗说 woof～','Dog',['Rabbit','Dog','Frog'],'Dog'),q('Who is the jungle king?','听听狮子的声音 roar！','Lion',['Elephant','Lion','Bear'],'Lion'),q('Find the little bird','小鸟会飞上天空','Bird',['Bird','Turtle','Fish'],'Bird'),q('Who says ribbit?','呱呱叫的是谁呢？','Frog',['Frog','Cat','Cow'],'Frog')]},
{id:'fruit',name:'水果王国',en:'FRUIT KINGDOM',icon:'🍓',tagline:'水果朋友甜甜的',color:'#ff9c9d',questions:[q('Find the apple','红红圆圆的苹果','Apple',['Banana','Apple','Orange'],'Apple'),q('Touch the banana','香蕉黄黄的','Banana',['Grapes','Berry','Banana'],'Banana'),q('Find the orange','圆圆的橙子来啦','Orange',['Orange','Pear','Melon'],'Orange'),q('Which fruit is purple?','一串紫色的小果子','Grapes',['Grapes','Lemon','Apple'],'Grapes'),q('Say strawberry!','红红的小草莓','Strawberry',['Cherry','Pineapple','Strawberry'],'Strawberry')]},
{id:'colors',name:'颜色城堡',en:'COLOR CASTLE',icon:'🏰',tagline:'找到彩虹的颜色',color:'#bea4f3',questions:[q('Find something red','像苹果一样红红的','Red',['Red','Blue','Yellow'],'Red'),q('Touch the blue star','像天空一样蓝蓝的','Blue',['Green','Blue','Red'],'Blue'),q('Which one is yellow?','像太阳公公一样黄','Yellow',['Purple','Yellow','Blue'],'Yellow'),q('Find the green leaf','像草地一样绿绿的','Green',['Green','Red','Blue'],'Green'),q('What color is the cloud?','白云飘呀飘','White',['Black','White','Orange'],'White')]},
{id:'numbers',name:'数字星球',en:'NUMBER PLANET',icon:'🪐',tagline:'一起数星星吧',color:'#89cbee',questions:[q('Count the stars!','数一数有几颗星星','Two',['1','2','3'],'2'),q('Show me number 3','三颗小星星','Three',['1','3','5'],'3'),q('One, two…','接下来是几呢？','Three',['3','1','4'],'3'),q('Count the berries','数数草莓有几个','Four',['2','4','5'],'4'),q('Find number five','一只手有五根手指','Five',['4','5','2'],'5')]},
{id:'everyday',name:'日常小镇',en:'HAPPY TOWN',icon:'🏡',tagline:'英语让每天更开心',color:'#ffd56d',questions:[q('Meet a friend!','挥挥手说你好','Hello',['Hello','Bye','Sleep'],'Hello'),q('Say thank you!','收到礼物要说什么？','Thank you',['Please','Thank you','Good night'],'Thank you'),q('Ask for a cookie nicely','请给我一块饼干…','Please',['Please','Sorry','Goodbye'],'Please'),q('Time for bed…','晚上睡觉前说','Good night',['Good morning','Good night','Hello'],'Good night'),q('Oops, I spilled it','不小心做错时说','Sorry',['Sorry','Yay','Please'],'Sorry')]}
];

// Expanded, curated question banks. Each prompt teaches one word or letter,
// keeps the correct choice visible in the options, and uses familiar pictures.
const more:Record<string,Question[]>={
 letters:[
  q('E is for…','Egg 的开头是字母 E。','Egg',['Egg','Fish','Grapes'],'Egg'),
  q('F is for…','小鱼 Fish 的开头字母','Fish',['House','Fish','Ice cream'],'Fish'),
  q('G is for…','葡萄 Grapes 的开头字母','Grapes',['Grapes','Kite','Lion'],'Grapes'),
  q('H is for…','房子 House 的开头字母','House',['Moon','House','Nest'],'House'),
  q('I is for…','冰淇淋 Ice cream 的开头字母','Ice cream',['Ice cream','Octopus','Penguin'],'Ice cream'),
  q('J is for…','果汁 Juice 的开头字母','Juice',['Queen','Juice','Rabbit'],'Juice'),
  q('K is for…','风筝 Kite 的开头字母','Kite',['Sun','Tiger','Kite'],'Kite'),
  q('L is for…','狮子 Lion 的开头字母','Lion',['Lion','Umbrella','Violin'],'Lion'),
  q('M is for…','月亮 Moon 的开头字母','Moon',['Whale','Moon','Yo-yo'],'Moon'),
  q('N is for…','鸟窝 Nest 的开头字母','Nest',['Zebra','Nest','Egg'],'Nest'),
  q('O is for…','章鱼 Octopus 的开头字母','Octopus',['Octopus','Penguin','Queen'],'Octopus'),
  q('P is for…','企鹅 Penguin 的开头字母','Penguin',['Penguin','Rabbit','Sun'],'Penguin'),
  q('Q is for…','皇冠 Queen 的开头字母','Queen',['Tiger','Queen','Violin'],'Queen'),
  q('R is for…','兔子 Rabbit 的开头字母','Rabbit',['Kite','Rabbit','Whale'],'Rabbit'),
  q('S is for…','太阳 Sun 的开头字母','Sun',['Sun','Yo-yo','Zebra'],'Sun'),
  q('T is for…','老虎 Tiger 的开头字母','Tiger',['Violin','Tiger','Egg'],'Tiger'),
  q('U is for…','雨伞 Umbrella 的开头字母','Umbrella',['Umbrella','Whale','Grapes'],'Umbrella'),
  q('V is for…','小提琴 Violin 的开头字母','Violin',['Octopus','Violin','House'],'Violin'),
  q('W is for…','鲸鱼 Whale 的开头字母','Whale',['Nest','Whale','Yo-yo'],'Whale'),
  q('X is for…','木琴 Xylophone 的开头字母','Xylophone',['Xylophone','Rabbit','Egg'],'Xylophone'),
  q('Y is for…','悠悠球 Yo-yo 的开头字母','Yo-yo',['Yo-yo','Sun','Lion'],'Yo-yo'),
  q('Z is for…','斑马 Zebra 的开头字母','Zebra',['Tiger','Zebra','Fish'],'Zebra')
 ],
 animals:[
  q('Find the monkey','猴子喜欢爬树','Monkey',['Monkey','Turtle','Cow'],'Monkey'),
  q('Who says quack?','嘎嘎叫的小鸭子','Duck',['Duck','Horse','Panda'],'Duck'),
  q('Find the rabbit','长长耳朵蹦蹦跳','Rabbit',['Rabbit','Elephant','Chicken'],'Rabbit'),
  q('Who has a shell?','背着硬硬小房子的动物','Turtle',['Fish','Turtle','Monkey'],'Turtle'),
  q('Find the big elephant','大大的鼻子会喷水','Elephant',['Elephant','Cat','Frog'],'Elephant'),
  q('Who swims in water?','小鱼在水里游呀游','Fish',['Horse','Fish','Duck'],'Fish'),
  q('Find the cow','奶牛说 moo～','Cow',['Cow','Monkey','Lion'],'Cow'),
  q('Who can gallop?','小马跑得快','Horse',['Turtle','Horse','Chicken'],'Horse'),
  q('Find the panda','黑白颜色的大熊猫','Panda',['Panda','Elephant','Cat'],'Panda'),
  q('Who lays eggs?','小母鸡会下蛋','Chicken',['Chicken','Dog','Frog'],'Chicken'),
  q('Find the sheep','绵羊身上软软的羊毛','Sheep',['Sheep','Cow','Monkey'],'Sheep'),
  q('Who is pink and curly-tailed?','小猪说 oink～','Pig',['Pig','Duck','Turtle'],'Pig')
 ],
 fruit:[
  q('Find the watermelon','大大的西瓜，里面红红的','Watermelon',['Watermelon','Pear','Lemon'],'Watermelon'),
  q('Touch the pear','梨子甜甜的','Pear',['Peach','Pear','Kiwi'],'Pear'),
  q('Which is a pineapple?','菠萝穿着小盔甲','Pineapple',['Pineapple','Cherry','Coconut'],'Pineapple'),
  q('Find the lemon','柠檬黄黄酸酸的','Lemon',['Mango','Lemon','Blueberry'],'Lemon'),
  q('Touch the peach','软软的桃子香香的','Peach',['Peach','Watermelon','Grapes'],'Peach'),
  q('Which one is a cherry?','小小圆圆的樱桃','Cherry',['Cherry','Kiwi','Pineapple'],'Cherry'),
  q('Find the mango','芒果里面黄黄甜甜的','Mango',['Coconut','Mango','Pear'],'Mango'),
  q('Which berries are blue?','蓝莓是蓝紫色的小果子','Blueberry',['Blueberry','Strawberry','Lemon'],'Blueberry'),
  q('Find the kiwi','猕猴桃切开是绿色的','Kiwi',['Orange','Kiwi','Cherry'],'Kiwi'),
  q('Which one is a coconut?','椰子里面有椰子水','Coconut',['Pineapple','Coconut','Peach'],'Coconut'),
  q('Find the melon','甜甜的蜜瓜','Melon',['Melon','Lemon','Apple'],'Melon'),
  q('Find the avocado','牛油果切开是浅绿色的','Avocado',['Avocado','Apple','Lemon'],'Avocado')
 ],
 colors:[
  q('Find something pink','像小兔子的脸颊一样粉粉的','Pink',['Pink','Brown','Black'],'Pink'),
  q('Touch the purple flower','像葡萄一样紫紫的','Purple',['Purple','Orange','White'],'Purple'),
  q('Which one is orange?','像橙子一样橙橙的','Orange',['Green','Orange','Black'],'Orange'),
  q('Find something brown','像小熊一样棕棕的','Brown',['Brown','Pink','Blue'],'Brown'),
  q('Touch the black star','夜空黑黑的颜色','Black',['Black','White','Yellow'],'Black'),
  q('What color is the sky?','晴天的天空蓝蓝的','Blue',['Purple','Blue','Brown'],'Blue'),
  q('Find the gray cloud','灰色的云朵','Gray',['Pink','Gray','Orange'],'Gray'),
  q('Touch the rainbow red','彩虹的红色在最外边','Red',['Red','Green','Purple'],'Red'),
  q('Which color is like grass?','小草绿油油','Green',['Green','Black','Orange'],'Green'),
  q('Find the golden sun','金灿灿的太阳','Gold',['Yellow','Gold','Blue'],'Gold'),
  q('What color is a strawberry?','草莓红红的','Red',['Brown','Red','Gray'],'Red'),
  q('Find a silver star','银色亮晶晶','Silver',['Gray','Silver','Purple'],'Silver')
 ],
 numbers:[
  q('Count six little stars','数数，一共有六颗','Six',['5','6','7'],'6'),
  q('Show me number seven','七只小鸭子','Seven',['6','7','8'],'7'),
  q('Count to eight','八颗星星闪呀闪','Eight',['7','8','9'],'8'),
  q('Find number nine','九个苹果排排坐','Nine',['8','9','10'],'9'),
  q('Count ten fingers','两只手有十根手指','Ten',['10','5','4'],'10'),
  q('What comes after four?','4 后面是几呢？','Five',['3','5','6'],'5'),
  q('What comes before seven?','7 前面是几呢？','Six',['5','6','8'],'6'),
  q('Show me number one','找到数字 1','One',['1','2','3'],'1'),
  q('Which number is bigger, 3 or 5?','看看哪个数字比较大','Five',['2','3','5'],'5'),
  q('Count four flowers','数数有几朵花','Four',['3','4','5'],'4')
 ],
 everyday:[
  q('Say good morning!','早上见到家人，可以说…','Good morning',['Good night','Good morning','Goodbye'],'Good morning'),
  q('How are you today?','我今天很开心','I am happy',['I am happy','I am sleepy','Apple'],'I am happy'),
  q('Say goodbye to your friend','挥挥手说再见','Goodbye',['Goodbye','Hello','Good night'],'Goodbye'),
  q('Your name is…','介绍自己可以说：My name is…','My name is…',['My name is…','Cookie','Cat'],'My name is…'),
  q('Answer: Are you okay?','你可以说 Yes!','Yes',['Yes','No','Please'],'Yes'),
  q('Say no gently','不想要时，可以说 No','No',['Yes','No','Thank you'],'No'),
  q('Tell your family: I love you','给家人一个爱的表达','I love you',['I love you','Rain','Goodbye'],'I love you'),
  q('Someone says thank you','听到谢谢，可以回答…','You are welcome',['You are welcome','Good night','Dog'],'You are welcome'),
  q('You meet a friend in the morning','早上好呀！','Good morning',['Good morning','Good night','Banana'],'Good morning'),
  q('Which phrase asks how a friend feels?','问问朋友今天怎么样','How are you?',['How are you?','Good night','Strawberry'],'How are you?'),
  q('You want some water','礼貌地说：我想要水','Water, please',['Water, please','Goodbye','Sleep'],'Water, please'),
  q('Say excuse me','轻轻地说：打扰一下','Excuse me',['Excuse me','Good night','Apple'],'Excuse me')
 ]
};
for(const island of ISLANDS) island.questions.push(...(more[island.id]||[]));
for(const island of ISLANDS) island.questions.push(...(EXTRA_QUESTIONS[island.id]||[]));
