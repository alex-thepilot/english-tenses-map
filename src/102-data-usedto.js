const USED_TO_LEVELS = [
  {n:1,ru:'Четыре истории',title:'Прежняя жизнь и новая привычка',code:'used to · be used to · get used to · be getting used to',
    txt:'Похожие слова могут рассказывать о прежнем занятии, привычном положении дел, приобретённой привычке или процессе привыкания. Сначала выбираем свою историю, потом собираем английскую фразу.'},
  {n:2,ru:'Сборка без путаницы',title:'Куда поставить помощника и окончание',code:'без изменений · окончание -ing · not · вопрос',
    txt:'Различаем «что делал раньше» и «к чему привык». Проверяем, какое слово показывает процесс, и строим вопросы и отрицания через уже знакомых помощников.'}
];

const USED_TO_STATIONS = [
  {
    id:'u-past',zone:'past',level:1,idx:1,short:'Прежняя жизнь',
    name:'Used to — часть моей прежней жизни',core:'I used to play football.',
    thesis:'Рассказываю, что занимало место в моей жизни раньше',
    lead:'Раньше у тебя были тренировки, матчи и команда. Сейчас — другие интересы. Чтобы собеседник понял это без длинного объяснения, говорим <b>I used to play football</b>. Это не просто сообщение об одном матче: футбол был частью твоей прежней жизни.',
    blocks:[
      {kind:'key',h:'Одна фраза вместо длинной предыстории',p:'<b>I used to play football.</b> — «Я раньше играл в футбол». Ты показываешь прежнее занятие, которое сейчас уже не является твоей обычной жизнью. Так можно рассказать и про прежнее место жительства: <b>I used to live in Berlin.</b> — раньше жил в Берлине.'},
      {kind:'plain',h:'Чем отличается I played football',p:'<b>I played football yesterday.</b> сообщает о вчерашней игре. Из этой фразы не ясно, продолжаешь ли ты заниматься футболом. Past Simple тоже бывает про регулярность: <b>I played football every Sunday when I was at school.</b> Но <b>used to</b> специально выделяет прежнюю привычку или ситуацию, которая изменилась.'},
      {kind:'trap',h:'Это не обещание «никогда больше»',p:'Used to говорит о разнице между прежней и нынешней жизнью. Оно не означает, что ты решил больше никогда не возвращаться к футболу. Если хочешь отдельно сказать «не планирую снова играть», это уже ещё одна мысль.'},
      {kind:'plain',h:'Если речь о человеке, изменилась именно названная ситуация',p:'<b>I used to work with him.</b> — раньше работал с ним. Можно и сейчас дружить, созваниваться или встречаться. Просто вместе вы больше не работаете. Не делаем из used to правило о полном прекращении любого общения.'},
      {kind:'plain',h:'Собираем без лишнего помощника',p:'Называем человека, ставим <b>used to</b>, затем глагол без изменений: <b>She used to live here.</b> В вопросе: <b>Did she use to live here?</b> В отрицании: <b>She didn’t use to live here.</b> После did или didn’t пишем <b>use to</b>, без последней d.'}
    ],
    forms:{p:'I <b>used to play</b> football.',n:'I <b>didn’t use to play</b> football.',q:'<b>Did</b> you <b>use to play</b> football?'},
    markers:['прежняя глава жизни','изменившаяся привычка','used to и глагол без изменений','did / didn’t use to'],
    ex:[
      {en:'I <i class="v">used to play</i> football.',ru:'Раньше я играл в футбол.',nb:'Это было частью моей жизни, а сейчас всё иначе.'},
      {en:'We <i class="v">used to live</i> near the sea.',ru:'Раньше мы жили у моря.',nb:'Прежняя ситуация, не обязательно повторяющееся действие.'},
      {en:'She <i class="v">used to work</i> with my brother.',ru:'Раньше она работала с моим братом.',nb:'Они могут общаться и сейчас, но вместе уже не работают.'}
    ]
  },
  {
    id:'u-state',zone:'present',level:1,idx:2,short:'Уже привычно',
    name:'Be used to — для меня это уже обычно',core:'I am used to working at night.',
    thesis:'Говорю о том, что мне привычно, а не о прежней главе жизни',
    lead:'Ночные смены давно стали для тебя обычным делом. Ты не рассказываешь, как привыкал, — ты сообщаешь о своём нынешнем положении: <b>I am used to working at night</b>. По-русски тоже получится «я привык работать по ночам».',
    blocks:[
      {kind:'key',h:'Мне уже знакомо, я к этому привык',p:'<b>I’m used to the noise.</b> — я привык к шуму. <b>She’s used to cold weather.</b> — она привыкла к холодной погоде. <b>We’re used to getting up early.</b> — мы привыкли рано вставать. Здесь рассказываем, что для нас уже обычно.'},
      {kind:'plain',h:'Что делать с be',p:'Be — общее название знакомого глагола. В настоящем с <b>I</b> ставим <b>am</b>, с <b>he, she, it</b> — <b>is</b>, с <b>you, we, they</b> — <b>are</b>. Получается <b>I am used to it</b>, <b>she is used to it</b>, <b>they are used to it</b>.'},
      {kind:'plain',h:'Можно рассказать о привычном и в прошлом',p:'<b>I was used to the noise.</b> — тогда этот шум был для меня привычным. <b>By next month, I’ll be used to the new schedule.</b> — к следующему месяцу новый график уже будет для меня привычным. Выбираем нужную форму be, а <b>used to</b> оставляем.'},
      {kind:'trap',h:'Привычно — не обязательно нравится',p:'Если человек привык к шуму или ночной работе, это не означает, что он их любит. <b>I’m used to it</b> сообщает, что это уже не новая и незнакомая для него ситуация.'}
    ],
    forms:{p:'I <b>am used to</b> working at night.',n:'I <b>am not used to</b> working at night.',q:'<b>Are</b> you <b>used to</b> working at night?'},
    markers:['уже привычно','am / is / are used to','was / were used to','will be used to'],
    ex:[
      {en:'I <i class="v">am used to</i> working at night.',ru:'Я привык работать по ночам.',nb:'Для меня это уже обычно.'},
      {en:'He <i class="v">isn’t used to</i> the cold.',ru:'Он не привык к холоду.'},
      {en:'<i class="v">Are</i> you <i class="v">used to</i> the new schedule?',ru:'Ты привык к новому графику?'}
    ]
  },
  {
    id:'u-get',zone:'past',level:1,idx:3,short:'Получаем привычку',
    name:'Get used to — приобретаем привычку',core:'I got used to working at night.',
    thesis:'Как будто получаю новую привычку: было непривычно, потом освоился',
    lead:'Ты устроился на ночную работу. Сначала тяжело: хочется спать, непривычный график. Постепенно организм перестраивается. Тут помогает наша подсказка: <b>get — получить</b>. Как будто получаем новую привычку. Целиком <b>get used to</b> означает «привыкнуть, освоиться».',
    blocks:[
      {kind:'key',h:'Привыкание произошло',p:'<b>I got used to working at night.</b> — я привык работать по ночам. <b>Got</b> — форма get для прошлого. Было непривычно, а затем я освоился. Здесь выделяем само изменение.'},
      {kind:'plain',h:'Почему по-русски обе фразы могут быть «я привык»',p:'<b>I got used to it.</b> — привыкание произошло. <b>I am used to it.</b> — сейчас это для меня обычно. Одна фраза выделяет изменение, другая — привычное положение дел. Поэтому русский перевод может совпадать, а акцент отличается.'},
      {kind:'plain',h:'Привыкну и обычно быстро привыкаю',p:'<b>You’ll get used to it.</b> — ты к этому привыкнешь. <b>I get used to new places quickly.</b> — я обычно быстро привыкаю к новым местам. Get used to можно менять по времени: это не только про прошлое.'},
      {kind:'trap',h:'Получаем привычку — подсказка для памяти',p:'Не нужно переводить get used to по одному слову. «Получаем привычку» помогает запомнить, что здесь речь об освоении нового. В обычном переводе говорим <b>«привыкнуть»</b>, а не «получить использованный».'}
    ],
    forms:{p:'I <b>got used to</b> working at night.',n:'I <b>didn’t get used to</b> working at night.',q:'<b>Did</b> you <b>get used to</b> working at night?'},
    markers:['get — получаем привычку','got used to — привык','will get used to — привыкну','didn’t get used to — не привык'],
    ex:[
      {en:'I <i class="v">got used to</i> working at night.',ru:'Я привык работать по ночам.',nb:'Освоился с новым графиком.'},
      {en:'She <i class="v">got used to</i> the noise after a few weeks.',ru:'Через несколько недель она привыкла к шуму.'},
      {en:'You <i class="v">will get used to</i> it.',ru:'Ты к этому привыкнешь.'}
    ]
  },
  {
    id:'u-process',zone:'future',level:1,idx:4,short:'Ещё привыкаю',
    name:'Be getting used to — привычку ещё получаю',core:'I am getting used to working at night.',
    thesis:'Getting показывает: привыкание сейчас идёт или шло в выбранный момент',
    lead:'Продолжаем нашу аналогию: <b>get — получаем привычку</b>. Если ставим <b>am, is или are</b> и превращаем get в <b>getting</b>, показываем процесс её приобретения. <b>I’m getting used to working at night.</b> — я привыкаю работать по ночам. Пока не всё удобно, но постепенно осваиваюсь.',
    blocks:[
      {kind:'key',h:'Getting — привыкание в процессе',p:'В <b>I’m getting used to it</b> слово <b>getting</b> показывает само привыкание. Из get получилось getting: добавили окончание -ing и удвоили t. Пока рассказываем о процессе, не объявляем привычку уже полностью приобретённой.'},
      {kind:'plain',h:'Привыкал тогда',p:'<b>I was getting used to the new schedule.</b> — я тогда привыкал к новому графику. Меняем am на <b>was</b> для I, he, she или it; для you, we, they берём <b>were</b>. Эта фраза сама по себе не обещает, что привыкание завершилось.'},
      {kind:'plain',h:'Привыкну и буду привыкать',p:'<b>I’ll get used to it.</b> — я привыкну, освоюсь. <b>During my first week, I’ll be getting used to the new schedule.</b> — первую неделю я буду привыкать к новому графику. Во втором случае показываем период, когда привыкание будет идти.'},
      {kind:'trap',h:'Два окончания -ing — две разные работы',p:'В <b>I am getting used to working at night</b> слово <b>getting</b> показывает, что привыкание идёт, а <b>working</b> объясняет, к чему привыкаем. В <b>I am used to working at night</b> getting нет: работа по ночам уже привычна. Нельзя увидеть любое окончание -ing и автоматически решить, что человек ещё привыкает.'}
    ],
    forms:{p:'I <b>am getting used to</b> it.<br>I <b>was getting used to</b> it.',n:'I <b>am not getting used to</b> it.<br>I <b>wasn’t getting used to</b> it.',q:'<b>Are</b> you <b>getting used to</b> it?<br><b>Were</b> you <b>getting used to</b> it?'},
    markers:['am / is / are getting used to','was / were getting used to','will be getting used to','привыкание ещё идёт'],
    ex:[
      {en:'I <i class="v">am getting used to</i> the new schedule.',ru:'Я привыкаю к новому графику.'},
      {en:'We <i class="v">were getting used to</i> living abroad.',ru:'Мы привыкали жить за границей.',nb:'Показываем процесс в тот период.'},
      {en:'During my first week, I <i class="v">will be getting used to</i> the new job.',ru:'Первую неделю я буду привыкать к новой работе.'}
    ]
  },
  {
    id:'u-ending',zone:'present',level:2,idx:5,short:'Что ставить дальше',
    name:'Что делал — и к чему привык',core:'used to work · am used to working · got used to it',
    thesis:'После рассказа о прежней жизни — глагол без изменений; после привыкания — к чему',
    lead:'Сначала выбери историю. Если рассказываем о прежней жизни, после <b>used to</b> берём глагол без изменений: <b>I used to work at night</b>. Если говорим о привычном или о привыкании, после <b>be used to</b> и <b>get used to</b> объясняем, <b>к чему</b> привыкли.',
    blocks:[
      {kind:'key',h:'Прежняя жизнь: used to и глагол без изменений',p:'<b>I used to play football.</b> · <b>She used to live here.</b> · <b>We used to be neighbours.</b> Глаголы play, live и be берём без изменений. Не добавляем к ним окончание -ing только из-за слов used to.'},
      {kind:'plain',h:'К шуму, к погоде, к этому человеку',p:'<b>I’m used to the noise.</b> — к шуму. <b>She got used to cold weather.</b> — к холодной погоде. <b>You’ll get used to him.</b> — к нему. Если называем вещь, ситуацию или человека, отдельного глагола после to может вообще не быть.'},
      {kind:'plain',h:'Если после to действие — добавляем окончание -ing',p:'<b>I’m used to working at night.</b> — привык к работе по ночам. <b>I got used to getting up early.</b> — привык к ранним подъёмам. <b>I’m getting used to living alone.</b> — привыкаю жить один. Здесь после to объясняем, к какому действию привыкли.'},
      {kind:'trap',h:'To не всегда означает «дальше глагол без изменений»',p:'<b>I used to work</b> и <b>I am used to working</b> — разные готовые связки. Не переносим правило одной на другую. Сначала определи, рассказываешь ли ты о прежней жизни или о привычном для тебя действии.'}
    ],
    forms:{p:'I <b>used to work</b> at night.<br>I <b>am used to working</b> at night.',n:'I <b>didn’t use to work</b> at night.<br>I <b>am not used to working</b> at night.',q:'<b>Did</b> you <b>use to work</b> at night?<br><b>Are</b> you <b>used to working</b> at night?'},
    markers:['что делал раньше?','к чему привык?','глагол без изменений','глагол с окончанием -ing','the noise / it / him'],
    ex:[
      {en:'I <i class="v">used to get up</i> early.',ru:'Раньше я рано вставал.',nb:'Прежний порядок жизни.'},
      {en:'I <i class="v">am used to getting up</i> early.',ru:'Я привык рано вставать.',nb:'Сейчас это для меня обычно.'},
      {en:'I <i class="v">am getting used to getting up</i> early.',ru:'Я привыкаю рано вставать.',nb:'Первое getting — привыкаю. Второе getting up — вставать.'}
    ]
  },
  {
    id:'u-forms',zone:'future',level:2,idx:6,short:'Вопрос и отрицание',
    name:'Раньше не делал, не привык или ещё привыкаешь?',core:'didn’t use to · am not used to · didn’t get used to',
    thesis:'Выбираем помощника для своей истории',
    lead:'Отрицание и вопрос зависят от того, какую историю ты уже выбрал. Для прежней жизни берём <b>did</b>. Если есть <b>am, is, are, was или were</b>, используем их. Если рассказываем, удалось ли привыкнуть в прошлом, ставим did перед <b>get</b>.',
    blocks:[
      {kind:'key',h:'Прежняя жизнь — did и use to',p:'<b>I didn’t use to drink coffee.</b> — раньше я не пил кофе. <b>Did you use to play football?</b> — ты раньше играл в футбол? После did или didn’t пишем <b>use to</b>, без последней d.'},
      {kind:'plain',h:'Уже привычно — используем am, is или are',p:'<b>I’m not used to the noise.</b> — я не привык к шуму. <b>Are you used to the noise?</b> — ты привык к шуму? Отрицание ставим после am, is или are, а в вопросе переставляем их вперёд. Do не добавляем.'},
      {kind:'plain',h:'Удалось ли освоиться — did get used to',p:'<b>I didn’t get used to the noise.</b> — я так и не привык к шуму. <b>Did you get used to the noise?</b> — ты привык к шуму? После did берём <b>get</b> без изменений. Слова <b>used to</b> здесь оставляем целиком: работу выполняет связка get used to.'},
      {kind:'plain',h:'Привыкание идёт или шло',p:'<b>I’m not getting used to it.</b> — я к этому не привыкаю. <b>Are you getting used to it?</b> — ты к этому привыкаешь? Про прошлый период: <b>Were you getting used to it?</b> — ты тогда привыкал к этому?'},
      {kind:'trap',h:'Будущее тоже спрашиваем без do',p:'<b>Will you get used to it?</b> — ты привыкнешь? <b>Will you be getting used to the new schedule during your first week?</b> — первую неделю ты будешь привыкать к новому графику? В отрицании: <b>I won’t get used to it</b> или <b>I won’t be getting used to it</b> — по нужному смыслу.'}
    ],
    forms:{p:'I <b>used to work</b> here.<br>I <b>got used to</b> the noise.',n:'I <b>didn’t use to work</b> here.<br>I <b>didn’t get used to</b> the noise.',q:'<b>Did</b> you <b>use to work</b> here?<br><b>Did</b> you <b>get used to</b> the noise?'},
    markers:['did / didn’t use to','am not / are you used to','did / didn’t get used to','are / were you getting used to','will / won’t'],
    ex:[
      {en:'I <i class="v">didn’t use to drink</i> coffee.',ru:'Раньше я не пил кофе.'},
      {en:'<i class="v">Did</i> you <i class="v">get used to</i> the noise?',ru:'Ты привык к шуму?'},
      {en:'<i class="v">Are</i> you <i class="v">getting used to</i> the new job?',ru:'Ты привыкаешь к новой работе?'}
    ]
  }
];

const USED_TO_DUELS = [
  {q:'Прежняя работа и привычная работа',
    a:{z:'past',n:'Прежняя глава жизни',en:'I <b>used to work</b> at night.',ru:'Раньше я работал по ночам.',why:'Рассказываю о прежнем порядке жизни. Сейчас он изменился.'},
    b:{z:'present',n:'Сейчас уже привычно',en:'I <b>am used to working</b> at night.',ru:'Я привык работать по ночам.',why:'Для меня это уже обычно. Не сообщаю, что перестал работать по ночам.'},
    r:'Used to work — что было раньше. Am used to working — что сейчас привычно.'},
  {q:'Привыкание произошло — или рассказываем о привычном',
    a:{z:'past',n:'Освоился',en:'I <b>got used to</b> the noise.',ru:'Я привык к шуму.',why:'Было непривычно, затем я освоился. Выделяю изменение.'},
    b:{z:'present',n:'Для меня уже обычно',en:'I <b>am used to</b> the noise.',ru:'Я привык к шуму.',why:'Сообщаю о своём нынешнем положении. Перевод может совпадать, а акцент отличается.'},
    r:'Не ищем разницу только в русском переводе: в обоих случаях может получиться «я привык».'},
  {q:'Уже привык — или ещё привыкаю',
    a:{z:'present',n:'Привычно',en:'I <b>am used to working</b> at night.',ru:'Я привык работать по ночам.',why:'Working объясняет, к чему привык. Самого процесса привыкания здесь не показываем.'},
    b:{z:'future',n:'Привычку ещё получаю',en:'I <b>am getting used to working</b> at night.',ru:'Я привыкаю работать по ночам.',why:'Getting показывает процесс привыкания. Working по-прежнему объясняет, к чему привыкаю.'},
    r:'Смотри на getting, а не на любое окончание -ing в предложении.'}
];
