const ABILITY_LEVELS = [
  {n:1,ru:'Умею и могу',title:'Умение, возможность и конкретный успех',code:'can · be able to · could',
    txt:'Русское «могу» может сообщать об умении, свободном времени или о том, что удалось сделать. Сначала разберись со своей мыслью, затем выбирай английскую сборку.'},
  {n:2,ru:'Просим и предполагаем',title:'Можно мне, не могли бы вы и может быть',code:'could · may · might',
    txt:'Could помогает обратиться мягче, а may, might и could также бывают в предположениях. Смотрим на ситуацию: просим разрешение, просим человека что-то сделать или просто не уверены в событии.'}
];

const ABILITY_STATIONS = [
  {
    id:'b-can',zone:'present',level:1,idx:1,short:'Умею и есть возможность',
    name:'Can — умею или есть возможность',core:'I can swim. · I can meet you tomorrow.',
    thesis:'Есть умение, время или другая возможность сделать',
    lead:'<b>«Я могу плавать»</b> означает «умею». <b>«Я могу помочь сейчас»</b> — у меня есть возможность. Для обоих случаев подходит <b>can</b>. Это не обязательно обещание, что действие уже происходит: человек сообщает о своих возможностях.',
    blocks:[
      {kind:'key',h:'Умею — и могу в этой ситуации',p:'<b>I can swim.</b> — умею плавать. <b>I can help you now.</b> — могу помочь сейчас. В первом случае есть нужное умение, во втором — возможность помочь. По-русски оба смысла легко передать словом «могу».'},
      {kind:'plain',h:'Завтра тоже можно сказать через can',p:'<b>I can meet you tomorrow.</b> — я могу встретиться с тобой завтра. День ещё не наступил, но я уже знаю, что свободен. Не нужно считать, что любое tomorrow требует will. При этом <b>I will can</b> так не собирается.'},
      {kind:'plain',h:'Can бывает и про разрешение',p:'<b>Can I use your phone?</b> — можно воспользоваться твоим телефоном? <b>You can sit here.</b> — здесь можно сесть. Это обычные фразы: не нужно исправлять can на may только потому, что мы спрашиваем разрешение.'},
      {kind:'plain',h:'Вообще такое бывает',p:'<b>It can be cold here at night.</b> — здесь по ночам бывает холодно. Это рассказ об общей возможности, а не неуверенный прогноз на конкретную ночь. Для «возможно, завтра будет холодно» подойдут <b>may</b> или <b>might</b>: <b>It might be cold tomorrow.</b>'},
      {kind:'trap',h:'Can живёт самостоятельно',p:'<b>She can swim.</b> — не добавляем окончание -s ни к can, ни к swim. <b>She can’t swim.</b> — don’t и doesn’t не нужны. <b>Can she swim?</b> — can выходит вперёд. После can глагол оставляем без изменений и не добавляем to.'}
    ],
    forms:{p:'I <b>can swim</b>.<br>She <b>can help</b> tomorrow.',n:'I <b>can’t swim</b>.<br>She <b>cannot help</b> tomorrow.',q:'<b>Can</b> you <b>swim</b>?<br><b>Can</b> she <b>help</b> tomorrow?'},
    markers:['умею','есть возможность','can tomorrow тоже бывает','can / can’t / cannot'],
    ex:[
      {en:'I <i class="v">can swim</i>.',ru:'Я умею плавать.'},
      {en:'We <i class="v">can meet</i> you tomorrow.',ru:'Мы можем встретиться с тобой завтра.',nb:'Уже знаем, что у нас есть возможность.'},
      {en:'<i class="v">Can</i> I <i class="v">use</i> your phone?',ru:'Можно воспользоваться вашим телефоном?',nb:'Вопрос о разрешении.'}
    ]
  },
  {
    id:'b-able',zone:'future',level:1,idx:2,short:'Могу, смог, смогу',
    name:'Be able to — когда нужно перестроить «могу»',core:'I am able to help. · I will be able to help.',
    thesis:'Нужно сказать «смогу» или «хочу уметь» — пригодится able to',
    lead:'С can не получится собрать любую фразу. Нельзя <b>I will can</b> или <b>I want to can</b>. В таких местах помогает <b>be able to</b>: <b>I will be able to drive after the course</b> — после курса смогу водить. <b>I want to be able to speak English confidently</b> — хочу уметь уверенно говорить по-английски.',
    blocks:[
      {kind:'key',h:'Able to не оставляем без первой части',p:'Сейчас: <b>I am able to</b>, <b>she is able to</b>, <b>we are able to</b>. В прошлом: <b>I was able to</b>, <b>we were able to</b>. В будущем: <b>I will be able to</b>. Меняем знакомый be под нужное время и человека.'},
      {kind:'plain',h:'Дальше — глагол без изменений',p:'<b>I’ll be able to help.</b> — смогу помочь. <b>She was able to come.</b> — она смогла прийти. После able to берём <b>help</b> и <b>come</b> без изменений. В обычной короткой фразе про умение чаще достаточно <b>I can swim</b>, хотя <b>I am able to swim</b> тоже правильно.'},
      {kind:'plain',h:'Не только после will',p:'<b>I want to be able to travel alone.</b> — хочу иметь возможность путешествовать один. <b>I might be able to come.</b> — возможно, смогу прийти. Мы не склеиваем <b>might can</b>: для сочетания этих двух мыслей используем <b>might be able to</b>.'},
      {kind:'trap',h:'Не заменяем can во всех значениях подряд',p:'Be able to помогает говорить о способности или возможности сделать. Когда спрашиваем разрешение <b>Can I leave early?</b>, обычно не подставляем вместо этого <b>Am I able to…?</b>: такая замена может изменить вопрос на «есть ли у меня возможность», а не «разрешите ли вы».'},
      {kind:'plain',h:'Вопрос и отрицание — через уже имеющийся be',p:'<b>I’m not able to come.</b> — не могу прийти. <b>Are you able to come?</b> — можешь прийти? В будущем <b>Will you be able to come?</b> — сможешь прийти? Do и did к этим сборкам не добавляем.'}
    ],
    forms:{p:'I <b>am able to help</b>.<br>I <b>will be able to help</b>.',n:'I <b>am not able to help</b>.<br>I <b>won’t be able to help</b>.',q:'<b>Are</b> you <b>able to help</b>?<br><b>Will</b> you <b>be able to help</b>?'},
    markers:['могу / смог / смогу','am / is / are able to','was / were able to','will be able to','want to be able to'],
    ex:[
      {en:'I <i class="v">will be able to drive</i> after the course.',ru:'После курса я смогу водить.'},
      {en:'I want <i class="v">to be able to speak</i> English confidently.',ru:'Я хочу уметь уверенно говорить по-английски.'},
      {en:'I <i class="v">might be able to come</i> tomorrow.',ru:'Возможно, я смогу прийти завтра.',nb:'И неопределённость, и возможность прийти.'}
    ]
  },
  {
    id:'b-could',zone:'past',level:1,idx:3,short:'Умел и смог',
    name:'Could — тогда умел, но не только прошлое',core:'I could swim at five. · I was able to open the door.',
    thesis:'Различаем прежнее умение и конкретный удавшийся результат',
    lead:'<b>When I was five, I could swim.</b> — в пять лет я уже умел плавать. Здесь could рассказывает о прежнем умении. Но не будем запоминать его только как прошлое от can: оно ещё понадобится для уважительной просьбы, предложения варианта и предположения.',
    blocks:[
      {kind:'key',h:'Умел вообще',p:'<b>I could play the guitar when I was seven.</b> — в семь лет я умел играть на гитаре. <b>I couldn’t cook when I was a student.</b> — в студенчестве я не умел готовить. Рассказываем о возможностях в тот период.'},
      {kind:'plain',h:'Смог в конкретной ситуации',p:'<b>The door was stuck, but I was able to open it.</b> — дверь заклинило, но я смог её открыть. Здесь важен один удавшийся результат. Для таких случаев обычно выбираем <b>was able to</b> или <b>were able to</b>, а не просто could.'},
      {kind:'plain',h:'Если не получилось — couldn’t подходит',p:'<b>I couldn’t open the door.</b> — я не смог открыть дверь. Можно и <b>I wasn’t able to open the door</b>. Поэтому не делаем запрет на couldn’t для одной конкретной неудачной попытки.'},
      {kind:'plain',h:'Могли бы — тоже could',p:'<b>We could go to the park.</b> — мы могли бы сходить в парк. Это предложение варианта сейчас, а не рассказ о старой прогулке. <b>I could help you if I had more time.</b> — я мог бы помочь, если бы у меня было больше времени.'},
      {kind:'trap',h:'Сначала читаем ситуацию',p:'<b>Could you help me?</b> может быть просьбой помочь прямо сейчас. <b>She could be at home.</b> — возможно, она дома. Нельзя увидеть could и автоматически решить, что всё произошло в прошлом.'}
    ],
    forms:{p:'I <b>could swim</b> when I was five.<br>I <b>was able to open</b> the door.',n:'I <b>couldn’t open</b> the door.<br>I <b>wasn’t able to open</b> it.',q:'<b>Could</b> you <b>swim</b> when you were five?<br><b>Were</b> you <b>able to open</b> it?'},
    markers:['тогда умел','смог в конкретной ситуации','couldn’t — не смог','могли бы','could не всегда про прошлое'],
    ex:[
      {en:'When I was five, I <i class="v">could swim</i>.',ru:'В пять лет я уже умел плавать.'},
      {en:'The door was stuck, but I <i class="v">was able to open</i> it.',ru:'Дверь заклинило, но я смог её открыть.'},
      {en:'We <i class="v">could go</i> to the park.',ru:'Мы могли бы сходить в парк.',nb:'Предлагаем вариант, а не вспоминаем прошлую прогулку.'}
    ]
  },
  {
    id:'b-polite',zone:'present',level:2,idx:4,short:'Уважительная просьба',
    name:'Could — когда по-русски обратились бы на «вы»',core:'Could I have my coat? · Could you bring my coat?',
    thesis:'Не могли бы вы…? Можно мне…? Просим мягче, в том числе незнакомого человека',
    lead:'Представь гардероб театра. Ты обращаешься к незнакомому человеку на «вы»: <b>«Не могли бы вы принести моё пальто?»</b> По-английски естественно сказать <b>Could you bring my coat, please?</b> Could помогает сделать просьбу мягче и уважительнее.',
    blocks:[
      {kind:'key',h:'Could I have…? — можно мне…?',p:'<b>Could I have my coat, please?</b> — можно мне моё пальто, пожалуйста? <b>Could I have a glass of water, please?</b> — можно мне стакан воды? Называем то, что хотим получить. Это просьба сейчас, а не вопрос о том, мог ли я получить пальто в прошлом.'},
      {kind:'key',h:'Could you…? — не могли бы вы…?',p:'<b>Could you bring my coat, please?</b> — не могли бы вы принести моё пальто? <b>Could you show me the way, please?</b> — не могли бы вы показать дорогу? Просим другого человека что-то сделать. После could и человека берём глагол без изменений: bring, show, help.'},
      {kind:'plain',h:'Русское «вы» — подсказка к тону',p:'В английском <b>you</b> может соответствовать и «ты», и «вы». Отдельного уважительного you здесь не появится. Вежливость передаём всей фразой: could, please, спокойной интонацией. Поэтому русское «не могли бы вы…» — удобная подсказка, особенно с незнакомыми людьми.'},
      {kind:'plain',h:'С близкими так тоже можно',p:'Could не предназначено только для незнакомых. Можно мягко попросить друга, коллегу или близкого: <b>Could you help me for a minute?</b> Can you help me тоже правильно; could обычно звучит мягче. Одного слова недостаточно для вежливости, если произнести всё раздражённо.'},
      {kind:'trap',h:'Кто будет делать действие?',p:'<b>Could I have…?</b> — прошу что-то для себя. <b>Could you bring…?</b> — прошу тебя или вас принести. <b>May I come in?</b> — можно мне войти? Для обычной просьбы «помогите мне» не заменяем Could you help me на <b>May you help me?</b>.'},
      {kind:'plain',h:'Как ответить',p:'На <b>Could I have my coat, please?</b> естественно: <b>Of course. Here you are.</b> — конечно, вот, пожалуйста. Если спрашивают разрешение <b>Could I leave early?</b>, можно ответить <b>Yes, you can</b>. Не переносим could в ответ автоматически: оно смягчало саму просьбу.'}
    ],
    forms:{p:'I <b>can help</b> you.<br>You <b>can leave</b> early.',n:'I’m sorry, I <b>can’t help</b> right now.<br>You <b>can’t leave</b> yet.',q:'<b>Could I have</b> my coat, please?<br><b>Could you bring</b> my coat, please?'},
    markers:['не могли бы вы','можно мне','к незнакомому человеку','could + please','you — и ты, и вы'],
    ex:[
      {en:'<i class="v">Could I have</i> my coat, please?',ru:'Можно мне моё пальто, пожалуйста?',nb:'Например, обращаемся к сотруднику гардероба.'},
      {en:'<i class="v">Could you bring</i> my coat, please?',ru:'Не могли бы вы принести моё пальто?',nb:'По-русски обратились бы на «вы».'},
      {en:'<i class="v">Could you help</i> me for a minute?',ru:'Не мог бы ты помочь мне на минуту?',nb:'Could подходит и для мягкой просьбы к знакомому.'}
    ]
  },
  {
    id:'b-maybe',zone:'future',level:2,idx:5,short:'Можно или может быть',
    name:'May, might и could — разрешение и предположение',core:'May I come in? · I may come. · She might be busy.',
    thesis:'Просим разрешение — или просто не знаем наверняка',
    lead:'<b>May I use your phone?</b> — можно воспользоваться вашим телефоном? Здесь спрашиваем разрешение. А <b>I may come tomorrow</b> — возможно, я приду завтра. Никакого разрешения не просим: просто оставляем такой вариант открытым.',
    blocks:[
      {kind:'key',h:'May I…? — можно мне…?',p:'<b>May I come in?</b> — можно войти? <b>May I sit here?</b> — можно здесь сесть? Это более официальный или подчёркнуто вежливый способ спросить разрешение. <b>Can I…?</b> тоже правильно и обычно звучит повседневнее. <b>You may leave now.</b> — можете теперь идти.'},
      {kind:'plain',h:'May и might — возможно',p:'<b>I may come tomorrow.</b> · <b>I might come tomorrow.</b> — возможно, я приду завтра. <b>She might be busy.</b> — возможно, она занята. Мы не утверждаем, что событие точно состоится или что предположение верно.'},
      {kind:'plain',h:'Might часто звучит осторожнее',p:'Не учим проценты вроде «may — половина вероятности, might — четверть». Во многих предложениях подходят оба слова, а оттенок зависит от разговора и интонации. Might может относиться к настоящему и будущему: в <b>I might come tomorrow</b> речь о завтра, а не о прошлом.'},
      {kind:'plain',h:'Could тоже бывает предположением',p:'<b>She could be at home.</b> — возможно, она дома. Здесь could не означает «раньше умела». May, might и could могут подходить для предположения об одной ситуации. В упражнениях всегда смотрим, какой смысл явно задан, и не объявляем may ошибкой только из-за того, что автор выбрал might.'},
      {kind:'trap',h:'Могу прийти — и, возможно, приду',p:'<b>I can come tomorrow.</b> — есть возможность прийти. <b>I might come tomorrow.</b> — возможно, приду. А <b>I might be able to come tomorrow.</b> — возможно, смогу прийти. В последней фразе две мысли: might — «возможно», be able to — «смогу».'}
    ],
    forms:{p:'I <b>may come</b> tomorrow.<br>She <b>might be</b> busy.',n:'I <b>may not come</b> tomorrow.<br>She <b>might not be</b> busy.',q:'<b>May I use</b> your phone?<br><b>Could she be</b> at home?'},
    markers:['may — можно или возможно','might — возможно','could be — тоже возможно','не фиксированные проценты','might be able to'],
    ex:[
      {en:'<i class="v">May I use</i> your phone?',ru:'Можно воспользоваться вашим телефоном?',nb:'Спрашиваем разрешение.'},
      {en:'I <i class="v">may come</i> tomorrow.',ru:'Возможно, я приду завтра.',nb:'Не утверждаю, что точно приду.'},
      {en:'She <i class="v">could be</i> at home.',ru:'Возможно, она дома.',nb:'Предположение, а не прошлое умение.'}
    ]
  },
  {
    id:'b-build',zone:'present',level:2,idx:6,short:'Сборка и отрицание',
    name:'Живут сами по себе — и не всегда одинаково переводятся',core:'can’t · couldn’t · may not · might not · not able to',
    thesis:'После can, could, may и might глагол не меняем; отрицание и вопрос строим через них',
    lead:'Твоя общая подсказка сохраняется: <b>can, could, may и might живут сами по себе</b>. Для отрицания добавляем not, для вопроса переставляем само слово вперёд. Дополнительные do, does или did им не нужны. Be able to собираем через уже имеющийся be.',
    blocks:[
      {kind:'key',h:'Без to и окончания -s',p:'<b>She can swim.</b> · <b>She could help.</b> · <b>She may come.</b> · <b>She might call.</b> Глаголы swim, help, come и call оставляем без изменений. Не говорим <b>She cans swims</b> или <b>She can to swim</b>. Но в <b>be able to swim</b> слово to уже входит в связку.'},
      {kind:'plain',h:'Отрицание сразу после нужного слова',p:'<b>Can’t</b> или <b>cannot</b>, <b>couldn’t</b> или <b>could not</b>, <b>may not</b>, <b>might not</b>. Для can полную форму обычно пишем слитно: cannot. В be able to используем <b>I am not able to…</b>, <b>I wasn’t able to…</b> или <b>I won’t be able to…</b>.'},
      {kind:'plain',h:'Не могу — и, возможно, не приду',p:'<b>I can’t come.</b> — я не могу прийти. <b>I may not come.</b> или <b>I might not come.</b> — возможно, я не приду. Не переводим may not всегда как запрет. Но в ситуации правила <b>You may not enter</b> может означать «вам нельзя входить».'},
      {kind:'plain',h:'В вопросе нужное слово выходит вперёд',p:'<b>Can you swim?</b> · <b>Could you help me?</b> · <b>May I come in?</b> Вопрос <b>Might I ask a question?</b> тоже существует, но звучит очень вежливо и официально. Для обычной просьбы чаще пригодятся Can I…? или Could I…?'},
      {kind:'trap',h:'Не склеиваем can с will или might',p:'Не <b>I will can come</b>, а <b>I will be able to come</b>. Не <b>I might can come</b>, а <b>I might be able to come</b>. Сначала выбери, хочешь ли сообщить о возможности, попросить, предположить или выразить уважение к собеседнику.'}
    ],
    forms:{p:'I <b>can come</b>.<br>I <b>might be able to come</b>.',n:'I <b>can’t come</b>.<br>I <b>might not come</b>.',q:'<b>Can</b> you <b>come</b>?<br><b>Will</b> you <b>be able to come</b>?'},
    markers:['без do / does / did','глагол без изменений','cannot слитно','may not — зависит от смысла','will be able to'],
    ex:[
      {en:'I <i class="v">can’t come</i>.',ru:'Я не могу прийти.'},
      {en:'I <i class="v">might not come</i>.',ru:'Возможно, я не приду.'},
      {en:'You <i class="v">may not enter</i>.',ru:'Вам нельзя входить.',nb:'В ситуации запрета или правила.'}
    ]
  }
];

const ABILITY_DUELS = [
  {q:'К незнакомому человеку: попросить для себя или попросить действие',
    a:{z:'present',n:'Можно мне…?',en:'<b>Could I have</b> my coat, please?',ru:'Можно мне моё пальто, пожалуйста?',why:'Например, обращаемся к сотруднику гардероба и просим выдать пальто.'},
    b:{z:'future',n:'Не могли бы вы…?',en:'<b>Could you bring</b> my coat, please?',ru:'Не могли бы вы принести моё пальто?',why:'Просим собеседника принести вещь. В обоих случаях просьба относится к сейчас, а could помогает обратиться уважительнее.'},
    r:'Русское обращение на «вы» — подсказка к тону просьбы. Английское you подходит и для «ты», и для «вы»; could можно использовать и со знакомыми.'},
  {q:'Умел вообще — и смог в конкретной ситуации',
    a:{z:'past',n:'Прежнее умение',en:'I <b>could swim</b> when I was five.',ru:'В пять лет я умел плавать.',why:'Рассказываем о возможностях в тот период.'},
    b:{z:'future',n:'Получилось сделать',en:'The door was stuck, but I <b>was able to open</b> it.',ru:'Дверь заклинило, но я смог её открыть.',why:'Для одного удавшегося результата обычно выбираем was able to. Для неудачной попытки подойдут и couldn’t, и wasn’t able to.'},
    r:'Could не означает прошлое во всех фразах, но в рассказе о прежнем умении оно очень удобно.'},
  {q:'Есть возможность прийти — и, возможно, приду',
    a:{z:'present',n:'Могу',en:'I <b>can come</b> tomorrow.',ru:'Я могу прийти завтра.',why:'Уже знаю, что есть возможность прийти.'},
    b:{z:'future',n:'Может быть',en:'I <b>might come</b> tomorrow.',ru:'Возможно, я приду завтра.',why:'Не утверждаю, что приход точно состоится. May также может подойти для такого предположения.'},
    r:'Если пока неизвестно, получится ли прийти: I might be able to come tomorrow — возможно, я смогу прийти завтра.'}
];

const ABILITY_SCENES=[
  {label:'Умею',hint:'есть навык',ru:'Я умею плавать.',
    row:[['subj','I'],['aux','can'],['verb','swim'],['end','.']],
    note:'Can сообщает об умении. После него swim без изменений. Can не получает окончание -s и не требует do.'},
  {label:'Смогу',hint:'будущая возможность',ru:'После курса я смогу водить.',
    row:[['subj','I'],['aux','will'],['aux','be'],['rest','able to'],['verb','drive'],['rest','after the course'],['end','.']],
    note:'Will be able to помогает сказать «смогу». Will can так не собирается. При этом can тоже может говорить о завтрашней возможности: I can meet you tomorrow.'},
  {label:'Тогда умел',hint:'возможности в прошлом',ru:'В пять лет я уже умел плавать.',
    row:[['subj','I'],['aux','could'],['verb','swim'],['rest','when I was five'],['end','.']],
    note:'Could здесь сообщает о прежнем умении. Но не в каждой фразе could означает прошлое: в уважительной просьбе оно может относиться к сейчас.'},
  {label:'Получилось',hint:'одна удачная попытка',ru:'Я смог открыть дверь.',
    row:[['subj','I'],['aux','was'],['rest','able to'],['verb','open'],['rest','the door'],['end','.']],
    note:'Представь: дверь заклинило, но её удалось открыть. Для такого конкретного успеха обычно выбираем was able to. Для одной неудачной попытки подойдут и couldn’t, и wasn’t able to.'},
  {label:'Можно мне…?',hint:'прошу выдать пальто',ru:'Можно мне моё пальто, пожалуйста?',
    row:[['aux','Could'],['subj','I'],['verb','have'],['rest','my coat,'],['rest','please'],['end','?']],
    note:'В гардеробе уважительно просим выдать пальто: Could I have…? Это текущая просьба, а не вопрос о прошлом. Можно ответить: Of course. Here you are.'},
  {label:'Не могли бы вы…?',hint:'прошу принести пальто',ru:'Не могли бы вы принести моё пальто, пожалуйста?',
    row:[['aux','Could'],['subj','you'],['verb','bring'],['rest','my coat,'],['rest','please'],['end','?']],
    note:'Could you bring my coat, please? — уважительная просьба, например к незнакомому человеку. Русское «вы» помогает понять тон. Английское you подходит и для «ты», и для «вы»; со знакомыми could тоже можно.'},
  {label:'Возможно',hint:'вариант с may',ru:'Возможно, я приду завтра.',
    row:[['subj','I'],['aux','may'],['verb','come'],['rest','tomorrow'],['end','.']],
    note:'Здесь may — предположение. Я не утверждаю, что точно приду, и не спрашиваю разрешение. В подходящем разговоре might тоже возможно.'},
  {label:'Возможно',hint:'вариант с might',ru:'Возможно, я приду завтра.',
    row:[['subj','I'],['aux','might'],['verb','come'],['rest','tomorrow'],['end','.']],
    note:'Might часто помогает звучать осторожнее. Оно может относиться к будущему. Между may и might нет универсальной разницы в фиксированных процентах.'},
  {label:'Возможно, смогу',hint:'две мысли вместе',ru:'Возможно, я смогу прийти завтра.',
    row:[['subj','I'],['aux','might'],['aux','be'],['rest','able to'],['verb','come'],['rest','tomorrow'],['end','.']],
    note:'Might передаёт «возможно», а be able to come — «смогу прийти». Не объединяем might и can в одну такую сборку.'}
];
