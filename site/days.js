const DAYS = [
  {
    "day": 1,
    "place": "布里斯班 Story Bridge 日落",
    "drink": "百香果芒果 Daiquiri",
    "scene": "小咪和袋熊挤在桥边一个小小的唱片试听间里，偷偷看对方",
    "film": "《爱在黎明破晓前》",
    "reason": "① 日落和初遇，适合开场 ② 边走边聊的城市漫游"
  },
  {
    "day": 2,
    "place": "South Bank 人工沙滩",
    "drink": "菠萝 Spritz",
    "scene": "一只笑翠鸟沿着海滨步道一路狂奔、跳跃、转圈",
    "film": "《弗兰西丝·哈》",
    "reason": "① 阳光、轻快，配气泡酒 ② 黑白美国独立片，街头狂奔那段配了一首摇滚老歌"
  },
  {
    "day": 3,
    "place": "昆士兰老木屋门廊",
    "drink": "冰茶 Highball",
    "scene": "蓝舌蜥把门口的信箱顶歪了，门廊台阶上放着一本诗集笔记本",
    "film": "《帕特森》",
    "reason": "① 安静的老房子和门廊 ② 和《完美的日子》一样拍一个普通人重复的日常"
  },
  {
    "day": 4,
    "place": "布里斯班河 CityCat 渡轮",
    "drink": "荔枝 Gin Fizz",
    "scene": "鹈鹕举着相机，在渡轮上一个个拍乘客的后脑勺",
    "film": "《一一》",
    "reason": "① 渡轮上观察陌生人 ② 用小孩的眼睛看城市和日常"
  },
  {
    "day": 5,
    "place": "Mt Coot-tha 夜景",
    "drink": "Negroni",
    "scene": "观景台上一只果蝠抱着一罐凤梨罐头，罐头印着“5 月 1 日到期”，背景霓虹模糊",
    "film": "《重庆森林》",
    "reason": "① 城市夜景和霓虹 ② 音乐感极强的城市电影"
  },
  {
    "day": 6,
    "place": "布里斯班的圣诞灯",
    "drink": "芒果冰沙",
    "scene": "考拉站在布里斯班河上挂满圣诞灯的铁路桥前，张开双臂",
    "film": "《薄荷糖》",
    "reason": "① 河边和铁路桥的怀旧感 ② 李沧东 ④ 告别他的第一座城市"
  },
  {
    "day": 7,
    "place": "悉尼歌剧院",
    "drink": "澳洲本土植物金酒 Tonic，配手指青柠",
    "scene": "雨夜，穿旗袍的海鸥拎着面食保温壶，慢动作走下歌剧院的台阶",
    "film": "《花样年华》",
    "reason": "① 精致、克制的一天，配一杯干净的金酒 ②"
  },
  {
    "day": 8,
    "place": "夜里的海港大桥",
    "drink": "Bondi Blue",
    "scene": "夜里，一辆摩托车飞驰过大桥：头上缠着绷带的葵花鹦鹉开车，后座是穿白色婚纱的另一只，头纱在风里飘",
    "film": "《天若有情》",
    "reason": "① 夜里飙车过桥，就是片中最出圈的婚纱摩托那一幕 ② 你点名要的；顺便把王家卫从 3 部减到 2 部"
  },
  {
    "day": 9,
    "place": "Bondi 海滩",
    "drink": "Paloma",
    "scene": "Bondi 海滩边，袋鼠和机器人穿着轮滑鞋坐在长椅旁，海豚在远处探头",
    "film": "《机器人之梦》",
    "reason": "① 海滩上的夏天 ④ 好朋友分开后的惦记"
  },
  {
    "day": 10,
    "place": "The Rocks 老街",
    "drink": "澳式肉派配啤酒",
    "scene": "老街小酒馆里放着爵士乐，袋鼠坐在吧台前吃一盘只有青椒、没有肉的青椒肉丝；窗外停着一艘剑鱼形状的小飞船",
    "film": "《星际牛仔》",
    "reason": "① 老街小酒馆配爵士乐，整部片就是一场爵士乐 ④ 他喜欢这类"
  },
  {
    "day": 11,
    "place": "雨中的 Manly 渡轮",
    "drink": "Aperol Spritz",
    "scene": "ibis 坐在渡轮上，慢慢滑过一座下着雨、挂满招牌的水上城市，橱窗里的假人模特静静地看着它",
    "film": "《攻壳机动队》",
    "reason": "① 片中最出圈的就是雨中坐船穿过城市的那段，配渡轮 ④ 他喜欢这类，和《银翼杀手》是一脉"
  },
  {
    "day": 12,
    "place": "蓝山三姐妹岩",
    "drink": "伯爵茶 Gin Sour",
    "scene": "蓝山的雾上方静静悬着一个巨大的深色椭圆形飞行器，琴鸟站在悬崖边仰头，学着它的声音叫",
    "film": "《降临》",
    "reason": "① 雾气弥漫的山谷上悬着飞行器，就是片中最出圈的画面；片子讲语言，配会学声音的琴鸟 ④ 他喜欢科幻，导演也拍了《银翼杀手 2049》"
  },
  {
    "day": 13,
    "place": "悉尼鱼市场",
    "drink": "烤虾配白葡萄酒",
    "scene": "小咪当主厨，在鱼市场旁的厨房里刀光剑影地做一桌菜",
    "film": "《饮食男女》",
    "reason": "① 海鲜和一桌好菜，接 Colin's 的主厨设定"
  },
  {
    "day": 14,
    "place": "墨尔本 Flinders Street 车站",
    "drink": "Espresso Martini",
    "scene": "黑白画面：长着翅膀、穿风衣的鸭嘴兽站在车站穹顶上俯瞰城市",
    "film": "《柏林苍穹下》",
    "reason": "① 俯瞰城市的一天 ② 文德斯"
  },
  {
    "day": 15,
    "place": "Hosier Lane 涂鸦巷",
    "drink": "「一天四季」四色分层鸡尾酒",
    "scene": "画面一分为二：左边棕色调的城市，针鼹在写信；右边灰色调的城市，信寄到了",
    "film": "《玛丽和马克思》",
    "reason": "① 涂鸦巷的手工感，配黏土动画 ④ 隔着半个地球的友情"
  },
  {
    "day": 16,
    "place": "叮叮电车",
    "drink": "Flat White 配 Lamington",
    "scene": "负鼠穿红衬衫、高腰裤，戴着耳机在电车上对着空气微笑",
    "film": "《Her》",
    "reason": "① 戴着耳机通勤的孤独 ② 和第 17 天连着放，两部片的导演曾是夫妻"
  },
  {
    "day": 17,
    "place": "屋顶酒吧",
    "drink": "Pimm's Cup",
    "scene": "粉红凤头鹦鹉戴粉色假发，坐在酒吧落地窗边俯瞰城市夜景",
    "film": "《迷失东京》",
    "reason": "① 顶楼酒吧和城市夜景 ② 异乡的漂浮感"
  },
  {
    "day": 18,
    "place": "Brighton 彩色海滩小屋",
    "drink": "西瓜 Margarita",
    "scene": "彩色海滩小屋中间突然立着一块黑色长方石碑，一群 quokka 围着它好奇地摸来摸去",
    "film": "《2001 太空漫游》",
    "reason": "① 一排整齐的彩色小屋里立一块黑色石碑，反差好笑，致敬「人类的黎明」那段 ④ 他喜欢的科幻的源头"
  },
  {
    "day": 19,
    "place": "St Kilda 栈桥黄昏",
    "drink": "Martini",
    "scene": "紫色黄昏，小企鹅绕着栈桥上的路灯杆转圈",
    "film": "《爱乐之城》",
    "reason": "① 黄昏栈桥就是片中最出圈的一段，画面直接对上 ② 音乐感最强的一部"
  },
  {
    "day": 20,
    "place": "大洋路十二门徒",
    "drink": "日落 Spritz",
    "scene": "戴红色棒球帽、穿西装外套的鸸鹋，一个人沿着公路走",
    "film": "《德州巴黎》",
    "reason": "① 公路和日落 ② 文德斯最经典的公路电影"
  },
  {
    "day": 21,
    "place": "霍巴特 MONA",
    "drink": "黑色 Negroni",
    "scene": "袋獾对着空气剥一个看不见的橘子",
    "film": "《燃烧》",
    "reason": "① 暗黑的一天配黑色 Negroni ② 李沧东"
  },
  {
    "day": 22,
    "place": "Wineglass Bay",
    "drink": "塔斯马尼亚起泡酒",
    "scene": "一辆红色老轿车沿海岸公路开，小袋鼠坐在后座，两只爪子从天窗伸出来",
    "film": "《驾驶我的车》",
    "reason": "① 海岸公路和长途开车 ② 和李沧东一样的文学气质"
  },
  {
    "day": 23,
    "place": "摇篮山小木屋",
    "drink": "热红酒",
    "scene": "袋熊站在雪地里，对着雪山大喊",
    "film": "《情书》",
    "reason": "① 雪山和冬天，配热红酒"
  },
  {
    "day": 24,
    "place": "平安夜的塔斯马尼亚",
    "drink": "塔斯马尼亚威士忌配苹果 Highball",
    "scene": "平安夜的雨夜屋顶，霓虹灯在雨里晕开，袋熊淋着雨坐着，小咪在旁边陪着，一只白鸽从他怀里飞起",
    "film": "《银翼杀手》",
    "reason": "① 雨夜和霓虹，在暖洋洋的平安夜里放一部冷色调的片 ④ 他喜欢这类，放在倒数第二天压轴"
  },
  {
    "day": 25,
    "place": "圣诞长桌宴 + 南极光",
    "drink": "Pavlova 和「Aurora」：蝶豆花金酒，点一下挤柠檬，从蓝变紫粉",
    "scene": "袋熊举着胶片相机，拍桉树叶缝里透下来的极光；所有客串动物在长桌边举杯，小咪坐在他旁边",
    "film": "《完美的日子》",
    "reason": "③ 给倒计时收尾 ② 文德斯 ④ 普通上班族每天的小确幸"
  }
];
// Home scenery is deliberately separate from the daily bar content.
const BACKDROP_DAYS = [
 ['brisbane','clear','袋熊','sandLeft','戴着耳机听歌','citycat','record','黑胶唱片'],
 ['brisbane','sunny','笑翠鸟','leftPalm','张嘴笑','citycat','towel','条纹沙滩毛巾'],
 ['brisbane','sunny','蓝舌蜥','poolEdge','晒太阳，吐蓝舌头',null,'book','小诗集'],
 ['brisbane','clear','鹈鹕','sandRight','举着相机','citycat','photo','拍立得照片'],
 ['brisbane','neon','果蝠','leftPalm','倒挂着抱罐头',null,'tin','凤梨罐头','night'],
 ['brisbane','xmasLights','考拉','rightPalm','抱着树干睡觉','train','mango','半个芒果','night'],
 ['sydney','drizzle','海鸥','sandLeft','拎着保温壶慢慢走','ferry','flask','红色保温壶'],
 ['sydney','clear','葵花鹦鹉','roofRight','站在招牌边',null,'veil','白色海风丝巾','night'],
 ['sydney','sunny','海豚','sea','从水里探头',null,'robot','小机器人玩偶'],
 ['sydney','clear','袋鼠','doorSide','站在大门旁','swordfishShip','jazz','爵士黑胶','dusk'],
 ['sydney','rain','白鹮','loungerLeft','在躺椅上躲雨','ferry','umbrella','雨伞'],
 ['sydney','fog','琴鸟','roofLeft','仰头看天空',null,'tea','伯爵茶'],
 ['sydney','sunny','小咪','poolEdge','戴着厨师帽','seaplane','chefhat','厨师帽'],
 ['melbourne','cloudy','鸭嘴兽','towerTop','展开翅膀','tram','feather','白色羽毛'],
 ['melbourne','fourSeasons','针鼹','doorSide','拿着信封','tram','letter','一封信'],
 ['melbourne','clear','负鼠','balcony','戴着耳机','tram','headphones','耳机'],
 ['melbourne','neon','粉红凤头鹦鹉','roofRight','戴粉色假发坐在伞下',null,'parasol','鸡尾酒小纸伞','night'],
 ['melbourne','sunny','两只 quokka','sandRight','围着小石碑',null,'beachhouse','彩色海滩小屋'],
 ['melbourne','clear','小企鹅','poolEdge','绕着路灯转圈',null,'score','乐谱','dusk','purple'],
 ['melbourne','clear','鸸鹋','sandLeft','戴红色棒球帽散步','redCar','redcap','红色棒球帽','dusk','orange'],
 ['tasmania','clear','袋獾','poolEdge','剥橘子',null,'peel','橘子皮','night'],
 ['tasmania','clear','小袋鼠','sandRight','坐在红车后座','redCar','toycar','红色玩具车'],
 ['tasmania','snowPeaks','袋熊','sandLeft','对着远山大喊',null,'scarf','围巾'],
 ['tasmania','rain','袋熊和小咪','roofLeft','坐在雨中，白鸽飞起',null,'dove','白鸽小摆件','night'],
 ['aurora','aurora','所有客人','poolEdge','围着泳池台',null,null,null,'night']
];
BACKDROP_DAYS.forEach((v,i)=>{const [region,weather,animal,spot,pose,vehicle,id,label,light,duskTone]=v;DAYS[i].guest={a:animal};DAYS[i].backdrop={region,weather,teaser:{animal,spot,pose},vehicle,souvenir:id?{id,label,slot:i+1}:null,...(light?{light}:{}),...(duskTone?{duskTone}:{})}});

// Character names and image focal points for the closing credits.
const CREDIT_ROLES=[
 ['杰熊','《爱在黎明破晓前》杰西'],['弗兰西丝·哈哈哈','《弗兰西丝·哈》弗兰西丝'],['帕特蜥','《帕特森》帕特森'],['鹈洋洋','《一一》洋洋'],['何志蝠，编号 223','《重庆森林》何志武'],['金永嚎','《薄荷糖》金永浩'],['苏丽鸥','《花样年华》苏丽珍'],['华鹉 & 啾啾 JoJo','《天若有情》华弟、JoJo'],['汪豚','《机器人之梦》狗狗'],['鼠派克','《星际牛仔》斯派克'],['草薙鹮子','《攻壳机动队》草薙素子'],['露易琴','《降临》露易丝'],['咪师傅','《饮食男女》朱师傅'],['达米鸭','《柏林苍穹下》达米尔'],['玛丽·丁刺尔','《玛丽和马克思》玛丽·丁克尔'],['西奥鼠','《Her》西奥多'],['夏洛凤','《迷失东京》夏洛特'],['望月袋和亲戚们','《2001太空漫游》望月者'],['塞巴鹅蒂安','《爱乐之城》塞巴斯蒂安'],['特拉鹋斯','《德州巴黎》特拉维斯'],['申惠獾','《燃烧》申惠美'],['家福袋介','《驾驶我的车》家福悠介'],['渡边博熊','《情书》渡边博子'],['罗伊·袋蒂','《银翼杀手》罗伊·巴蒂'],['平山熊','《完美的日子》平山']
];
const CREDIT_AVATARS=[[38,67,30],[39,52,28],[36,66,28],[37,55,29],[36,60,28],[38,62,27],[37,58,29],[40,53,28],[36,65,30],[38,62,29],[38,60,29],[36,63,28],[48,58,30],[39,57,29],[36,62,28],[39,58,29],[39,57,28],[42,60,29],[39,61,29],[37,60,28],[42,60,29],[40,60,28],[38,60,28],[38,59,28],[50,59,30]];
DAYS.forEach((day,i)=>{const [x,y,size]=CREDIT_AVATARS[i];day.credit={as:CREDIT_ROLES[i][0],orig:CREDIT_ROLES[i][1],avatar:{x,y,size}}});
DAYS[8].extraCredits=[{animal:'小机器人',as:'机器人',orig:'本色出演',avatar:{x:36,y:65,size:30}}];
DAYS[23].extraCredits=[{animal:'白鸽',as:'白鸽',orig:'原片里也是它',avatar:{x:63,y:43,size:22}}];

// Editable daily skies, independent of real weather.
const SKY_DAYS = [{"top":"#4B4F86","mid":"#E39A9A","horizon":"#F6C79A","orb":{"type":"sun","color":"#F7D69E","size":0.23,"height":0.66},"clouds":{"amount":0.4,"color":"#f2c4be","speed":40,"direction":1,"style":"streak"},"effect":"duskToDawn","effectParams":{"night":false},"stars":0},{"top":"#9FA5AA","mid":"#D5D7D6","horizon":"#F1EFE9","orb":{"type":"sun","color":"#FFFFFF","size":0.09,"height":0.28},"clouds":{"amount":0.75,"color":"#eaf0eb","speed":4,"direction":1,"style":"puff"},"effect":"monoRun","effectParams":{"night":false},"stars":0},{"top":"#BFD5D6","mid":"#E8E4D6","horizon":"#F5E9D4","orb":{"type":"sun","color":"#F9EDCE","size":0.13,"height":0.32},"clouds":{"amount":0.2,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"ruledWisps","effectParams":{"night":false},"stars":0},{"top":"#8FA7A8","mid":"#C9D3CB","horizon":"#EBE2CF","orb":{"type":"sun","color":"#F9EAD1","size":0.13,"height":0.34},"clouds":{"amount":0.55,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"shutter","effectParams":{"night":false},"stars":0},{"top":"#0E2A3A","mid":"#2E4A5E","horizon":"#C2507A","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0,"color":"#eaf0eb","speed":40,"direction":1,"style":"none"},"effect":"neonSmear","effectParams":{"night":true},"stars":0.12},{"top":"#2C4A5A","mid":"#7FBFB0","horizon":"#D8EDE2","orb":{"type":"moon","color":"#D9F2DC","size":0.1,"height":0.29},"clouds":{"amount":0.25,"color":"#eaf0eb","speed":40,"direction":-1,"style":"wisp"},"effect":"rewind","effectParams":{"night":true},"stars":0.08},{"top":"#2A1620","mid":"#6E2A35","horizon":"#C2683E","orb":{"type":"sun","color":"#FFD28B","size":0.13,"height":0.4},"clouds":{"amount":0,"color":"#eaf0eb","speed":40,"direction":1,"style":"none"},"effect":"slowRain","effectParams":{"night":true},"stars":0},{"top":"#0B1430","mid":"#1E2C5C","horizon":"#3F4F86","orb":{"type":"moon","color":"#FFF7DD","size":0.07,"height":0.26},"clouds":{"amount":0.5,"color":"#eaf0eb","speed":4,"direction":1,"style":"streak"},"effect":"veilWind","effectParams":{"night":true},"stars":0.35},{"top":"#5FB3E0","mid":"#A9DDEB","horizon":"#F6E9B8","orb":{"type":"sun","color":"#FFF0AD","size":0.18,"height":0.29},"clouds":{"amount":0.65,"color":"#eaf0eb","speed":40,"direction":1,"style":"puff"},"effect":"lonelyBalloon","effectParams":{"night":false},"stars":0},{"top":"#2B2A4A","mid":"#C2703E","horizon":"#F2B25E","orb":{"type":"sun","color":"#F8C77C","size":0.22,"height":0.6},"clouds":{"amount":0.3,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"shootingStars","effectParams":{"night":false},"stars":0.3},{"top":"#1E2E2E","mid":"#3E5A55","horizon":"#7F9A8A","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0.75,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"dataRain","effectParams":{"night":false},"stars":0},{"top":"#8E9AA0","mid":"#C8CDCB","horizon":"#E6E6E0","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0.8,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"inkRing","effectParams":{"night":false},"stars":0},{"top":"#F2C38A","mid":"#F6D9A8","horizon":"#FBEBD0","orb":{"type":"sun","color":"#FFF1C8","size":0.16,"height":0.25},"clouds":{"amount":0.15,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"steam","effectParams":{"night":false},"stars":0},{"top":"#3E3E42","mid":"#8A8A8C","horizon":"#CFCFCB","orb":{"type":"sun","color":"#EDEDE4","size":0.12,"height":0.3},"clouds":{"amount":0.5,"color":"#eaf0eb","speed":40,"direction":1,"style":"puff"},"effect":"colorBloom","effectParams":{"night":false},"stars":0},{"top":"#7A5A3E","mid":"#B08A62","horizon":"#D9BC92","orb":{"type":"multi","color":"#F6D6A3","size":0.09,"height":0.31},"clouds":{"amount":0.35,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"splitSky","effectParams":{"night":false,"right":["#6E7276","#A7ABAE","#D3D5D5"]},"stars":0},{"top":"#E7A08E","mid":"#F2C2AE","horizon":"#FBE3D2","orb":{"type":"sun","color":"#FFF0D7","size":0.16,"height":0.3},"clouds":{"amount":0.25,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"bokeh","effectParams":{"night":false},"stars":0},{"top":"#1A1E3E","mid":"#4A3E6E","horizon":"#D88AB0","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0.45,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"neonHaze","effectParams":{"night":true},"stars":0.08},{"top":"#3E5E9A","mid":"#9AC0DA","horizon":"#F2E2C2","orb":{"type":"multi","color":"#FFEEBD","size":0.12,"height":0.32},"clouds":{"amount":0.15,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"alignment","effectParams":{"night":false},"stars":0},{"top":"#2A1E5A","mid":"#7A4FA6","horizon":"#E89AB8","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0.3,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"waltzStars","effectParams":{"night":true},"stars":0.8},{"top":"#1E4A5A","mid":"#E05A3A","horizon":"#F6A04A","orb":{"type":"sun","color":"#FFAA6E","size":0.28,"height":0.6},"clouds":{"amount":0,"color":"#eaf0eb","speed":40,"direction":1,"style":"none"},"effect":"heatHaze","effectParams":{"night":false},"stars":0},{"top":"#1A2040","mid":"#3E4A7A","horizon":"#D88A5A","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0,"color":"#eaf0eb","speed":40,"direction":1,"style":"none"},"effect":"blueHour","effectParams":{"night":true},"stars":0.08},{"top":"#6FA6C8","mid":"#B9D6E2","horizon":"#EEE8DC","orb":{"type":"sun","color":"#F7F2DC","size":0.13,"height":0.31},"clouds":{"amount":0.35,"color":"#eaf0eb","speed":40,"direction":1,"style":"streak"},"effect":"longDrive","effectParams":{"night":false},"stars":0},{"top":"#B8CBDA","mid":"#DCE6EC","horizon":"#F4F6F6","orb":{"type":"sun","color":"#FBFAEE","size":0.12,"height":0.53},"clouds":{"amount":0.3,"color":"#eaf0eb","speed":40,"direction":1,"style":"wisp"},"effect":"farSnow","effectParams":{"night":false},"stars":0},{"top":"#0B1A22","mid":"#1E3A44","horizon":"#C27A3E","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0.65,"color":"#eaf0eb","speed":40,"direction":1,"style":"mist"},"effect":"searchBeams","effectParams":{"night":true},"stars":0},{"top":"#0B1530","mid":"#1E2A5A","horizon":"#2A4A6A","orb":{"type":"none","color":"#FFFFFF","size":0,"height":0.4},"clouds":{"amount":0,"color":"#eaf0eb","speed":40,"direction":1,"style":"none"},"effect":"auroraLeaves","effectParams":{"night":true},"stars":0.35}];
SKY_DAYS.forEach((sky,i)=>{DAYS[i].sky=sky});

// Canonical display titles, without book-title brackets.
DAYS.forEach((d,i)=>{d.film={zh:i===15?"她":d.film.replace(/[《》]/g,"")}});

// Reference drink recipes for the order slips. The original DAYS drink names stay intact.
const DRINK_RECIPES = [
  '白朗姆 45ml · 百香果汁 25ml · 芒果泥 25ml · 青柠汁 15ml',
  '起泡酒 90ml · 菠萝汁 45ml · 苏打水 30ml',
  '红茶 90ml · 威士忌 40ml · 柠檬汁 15ml · 蜂蜜糖浆 15ml',
  '金酒 45ml · 荔枝汁 45ml · 柠檬汁 20ml · 苏打水 60ml',
  '金酒 30ml · 金巴利 30ml · 甜味美思 30ml',
  '芒果泥 90ml · 椰奶 60ml · 青柠汁 15ml · 冰水 30ml',
  '澳洲本土植物金酒 45ml · 通宁水 120ml · 手指青柠汁 10ml',
  '蝶豆花金酒 45ml · 蓝柑利口酒 15ml · 柠檬汁 20ml · 苏打水 80ml',
  '龙舌兰 45ml · 葡萄柚汁 75ml · 青柠汁 15ml · 苏打水 45ml',
  '啤酒 330ml',
  'Aperol 60ml · 起泡酒 90ml · 苏打水 30ml',
  '金酒 45ml · 伯爵茶 60ml · 柠檬汁 20ml · 糖浆 15ml',
  '白葡萄酒 150ml',
  '伏特加 45ml · 咖啡利口酒 30ml · 浓缩咖啡 30ml · 糖浆 10ml',
  '金酒 30ml · 蝶豆花茶 30ml · 橙汁 30ml · 石榴糖浆 15ml',
  '浓缩咖啡 30ml · 牛奶 150ml',
  "Pimm's 利口酒 60ml · 柠檬汽水 120ml · 黄瓜汁 20ml",
  '龙舌兰 45ml · 君度利口酒 20ml · 西瓜汁 80ml · 青柠汁 20ml',
  '金酒 60ml · 干味美思 10ml',
  '起泡酒 90ml · Aperol 45ml · 橙汁 45ml · 苏打水 30ml',
  '金酒 30ml · 金巴利 30ml · 甜味美思 30ml · 黑莓汁 25ml',
  '塔斯马尼亚起泡酒 150ml',
  '红葡萄酒 150ml · 橙汁 30ml · 蜂蜜糖浆 15ml',
  '塔斯马尼亚威士忌 45ml · 苹果汁 90ml · 苏打水 60ml',
  '蝶豆花金酒 45ml · 蝶豆花茶 60ml · 柠檬汁 20ml · 糖浆 15ml'
];
