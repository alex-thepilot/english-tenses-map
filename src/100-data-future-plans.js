const FUTURE_PLAN_LEVELS = [
  {n:1,ru:'Один будущий день',title:'Про завтра можно сказать по-разному',code:'will · am / is / are · will be',
    txt:'Событие одно, но рассказать о нём можно с разным смыслом: принять решение, сообщить о готовом плане или представить себя внутри действия. Не ищем единственное «правильное будущее» — выбираем, что хотим передать.'},
  {n:2,ru:'Собираем и проверяем',title:'План понятен — осталось собрать фразу',code:'утверждение · отрицание · вопрос',
    txt:'Учимся говорить, что запланировано, что отменилось и какие планы у собеседника. Потом отделяем личные договорённости от прогнозов, намерений и расписания.'}
];

const FUTURE_PLAN_STATIONS = [
  {
    id:'f-plan',zone:'present',level:1,idx:1,short:'Готовый план',
    name:'Завтра я лечу — почти как по-русски',core:'I am flying to Moscow tomorrow.',
    thesis:'По форме настоящее, по смыслу — уже подготовленное будущее',
    lead:'Как бы странно это ни звучало, о будущем можно рассказать через настоящее время. Но мы и по-русски так говорим: <b>«Я завтра лечу»</b>, <b>«Мы вечером встречаемся»</b>, <b>«В субботу иду к врачу»</b>. Сейчас ты можешь сидеть дома. Ты просто сообщаешь, что у тебя уже запланировано.',
    blocks:[
      {kind:'key',h:'Это уже можно записать в календарь',p:'Не просто «хорошо бы слетать в Москву»: поездку уже подготовили. Например, билет куплен. Не просто «надо бы увидеть Анну»: вы уже договорились. Тогда естественно сказать <b>I’m flying to Moscow tomorrow</b> или <b>I’m meeting Anna tomorrow</b>.'},
      {kind:'plain',h:'Никакого нового времени учить не нужно',p:'Берём знакомый Present Continuous: <b>am, is или are</b>, затем глагол с <b>окончанием -ing</b>. Будущий смысл подсказывают слова вроде <b>tomorrow</b>, <b>next week</b> или сам разговор. «Настоящее в будущем» — удобное название этого способа говорить, а не ещё одно время.'},
      {kind:'plain',h:'Сейчас лечу или завтра лечу?',p:'<b>I’m flying to Moscow now.</b> — я сейчас в самолёте. <b>I’m flying to Moscow tomorrow.</b> — поездка ещё впереди. Сборка одинаковая, но вторая фраза сообщает о плане, а не показывает полёт прямо сейчас.'},
      {kind:'trap',h:'Билет — пример, а не обязательный документ',p:'Не нужно доказывать каждый план билетом или бронью. Важно, что ты представляешь его как уже решённое дело. <b>I’m working tomorrow</b> тоже подходит: например, ты знаешь свой рабочий график.'}
    ],
    forms:{p:'I <b>am flying</b> tomorrow.<br>She <b>is leaving</b> on Friday.',n:'I <b>am not flying</b> tomorrow.<br>We <b>aren’t meeting</b> tonight.',q:'<b>Are</b> you <b>flying</b> tomorrow?<br>When <b>is</b> she <b>leaving</b>?'},
    markers:['tomorrow','tonight','next week','уже договорились','поездка подготовлена'],
    ex:[
      {en:'I <i class="v">am flying</i> to Moscow tomorrow.',ru:'Я завтра лечу в Москву.',nb:'Сообщаю о подготовленной поездке.'},
      {en:'We <i class="v">are meeting</i> Anna after work.',ru:'После работы мы встречаемся с Анной.',nb:'Уже договорились.'},
      {en:'He <i class="v">is seeing</i> the dentist on Monday.',ru:'В понедельник он идёт к стоматологу.',nb:'Здесь seeing — идёт на приём, а не просто видит.'}
    ]
  },
  {
    id:'f-two-ways',zone:'future',level:1,idx:2,short:'Два способа',
    name:'И will, и Present Continuous могут быть правильными',core:'I will fly tomorrow. · I am flying tomorrow.',
    thesis:'Одна поездка, два способа о ней рассказать',
    lead:'Фразы <b>I will fly to Moscow tomorrow</b> и <b>I am flying to Moscow tomorrow</b> обе могут быть правильными. В обоих случаях полёт завтра. Но говорящий по-разному подаёт эту поездку: просто сообщает о будущем, выражает решение или подчёркивает уже готовый план.',
    blocks:[
      {kind:'key',h:'Не меняем событие — меняем подачу',p:'Представь одну и ту же поездку. Ты только что выбрал день: <b>All right, I’ll fly tomorrow.</b> — «Хорошо, тогда полечу завтра». Позже рассказываешь о поездке, когда всё устроено: <b>I’m flying tomorrow.</b> — «Я завтра лечу». Will не делает поездку неправильной, а Present Continuous не переносит её в сегодняшний день.'},
      {kind:'plain',h:'Will — не только решение в эту секунду',p:'Через <b>will</b> можно сообщать о будущем, обещать, предлагать помощь и выражать уверенность. <b>I’ll meet you at the station tomorrow.</b> может звучать как обещание встретить. <b>I’m meeting you at the station tomorrow.</b> напоминает об уже согласованной встрече. Человек, место и день могут совпадать.'},
      {kind:'plain',h:'Не нужно запрещать себе Future Simple',p:'Если ты сказал <b>I’ll fly to Moscow tomorrow</b>, это не ошибка только потому, что есть вариант <b>I’m flying</b>. Сначала посмотри на разговор. Для сообщения об уже организованной поездке Present Continuous обычно естественнее. Для решения или обещания часто лучше подходит will.'},
      {kind:'trap',h:'Правильная форма не означает тот же смысл',p:'Обе сборки существуют, но не любую фразу с will можно механически переделать. <b>I’ll help you</b> может быть предложением помощи прямо сейчас. <b>I’m helping you tomorrow</b> уже звучит как план на завтра. Более уверенное владение языком помогает заметить эту разницу и выбрать подходящий вариант.'},
      {kind:'key',h:'Следующий шаг после базовых времён',p:'Сначала удобно держаться знакомой опоры: «говорю о будущем — ставлю will». Поэтому <b>I’m flying tomorrow</b> поначалу может казаться ошибкой: почему настоящее, если полёт завтра? А потом ты понимаешь: <b>по форме — настоящее, по смыслу — будущий план</b>, и спокойно используешь эту фразу в разговоре.<br>Вот что здесь означает более продвинутый уровень: у тебя уже несколько способов сказать о будущем, и ты выбираешь нужный без страха перепутать времена. Фраза с will при этом тоже остаётся правильной, когда подходит к смыслу.'}
    ],
    forms:{p:'I <b>will fly</b> tomorrow.<br>I <b>am flying</b> tomorrow.',n:'I <b>won’t fly</b> tomorrow.<br>I <b>am not flying</b> tomorrow.',q:'<b>Will</b> you <b>fly</b> tomorrow?<br><b>Are</b> you <b>flying</b> tomorrow?'},
    markers:['оба варианта возможны','контекст','решение','обещание','готовый план'],
    ex:[
      {en:'All right, I <i class="v">will fly</i> tomorrow.',ru:'Хорошо, тогда полечу завтра.',nb:'Принимаю решение в этом разговоре.'},
      {en:'My ticket is booked. I <i class="v">am flying</i> tomorrow.',ru:'Билет забронирован. Я завтра лечу.',nb:'Сообщаю о готовом плане.'},
      {en:'I <i class="v">will meet</i> you at the station tomorrow.',ru:'Я встречу тебя завтра на вокзале.',nb:'Например, обещаю встретить. В той же ситуации можно обсуждать встречу через I’m meeting you, если она уже согласована.'}
    ]
  },
  {
    id:'f-process',zone:'future',level:1,idx:3,short:'План и процесс',
    name:'Завтра лечу или в десять буду в воздухе?',core:'I am flying tomorrow. · At ten, I will be flying.',
    thesis:'План на день и момент внутри действия — разные взгляды на будущее',
    lead:'<b>«Я завтра лечу в Москву»</b> сообщает о поездке. <b>«Завтра в десять я буду лететь в Москву»</b> предлагает представить определённый момент: самолёт уже в воздухе, а полёт ещё идёт. Вот здесь особенно хорошо видно различие с Future Continuous.',
    blocks:[
      {kind:'key',h:'Мысленно поставь завтра на паузу',p:'Что будет в десять утра? Ты уже будешь в самолёте. <b>At ten tomorrow, I’ll be flying to Moscow.</b> Для такого взгляда ставим <b>will be</b>, а к глаголу добавляем <b>окончание -ing</b>: fly → flying.'},
      {kind:'plain',h:'Все три фразы могут относиться к одному полёту',p:'<b>I’ll fly tomorrow.</b> — например, решил полететь завтра. <b>I’m flying tomorrow.</b> — поездка подготовлена. <b>I’ll be flying at ten tomorrow.</b> — в десять полёт будет идти. Это не три разных самолёта и не три степени правильности. Мы выделили разные детали одного события.'},
      {kind:'plain',h:'У Future Continuous тоже бывают планы',p:'Фраза <b>I’ll be flying to Moscow tomorrow</b> тоже может сообщать о предстоящей поездке. Поэтому не вводим запрет «о плане можно только через Present Continuous». Сравнение с десятью часами нужно, чтобы ясно увидеть смысл процесса, а не объявить единственно допустимый вариант.'},
      {kind:'trap',h:'Не выбирай время только по русскому «буду»',p:'«Я завтра буду встречаться с Анной» может просто сообщать о договорённости. По-английски вполне подойдёт <b>I’m meeting Anna tomorrow</b>. Сначала разберись, хочешь ли сообщить о плане или показать, чем человек будет занят в определённый момент.'}
    ],
    forms:{p:'I <b>will be flying</b> at ten tomorrow.',n:'I <b>won’t be flying</b> at ten tomorrow.',q:'<b>Will</b> you <b>be flying</b> at ten tomorrow?'},
    markers:['at ten tomorrow','this time tomorrow','в этот момент','полёт будет идти'],
    ex:[
      {en:'We <i class="v">are having</i> dinner with Anna tomorrow.',ru:'Мы завтра ужинаем с Анной.',nb:'Встреча запланирована.'},
      {en:'At eight tomorrow, we <i class="v">will be having</i> dinner.',ru:'Завтра в восемь мы будем ужинать.',nb:'В этот момент ужин будет идти.'},
      {en:'I <i class="v">won’t be working</i> at noon tomorrow.',ru:'Завтра в полдень я не буду работать.',nb:'Сообщаю, чем не буду занят в определённый момент.'}
    ]
  },
  {
    id:'f-forms',zone:'present',level:2,idx:4,short:'Собираем фразу',
    name:'Говорим, отрицаем, спрашиваем',core:'She is leaving. · She isn’t leaving. · Is she leaving?',
    thesis:'Помощник уже есть — do и will добавлять не нужно',
    lead:'Для готового плана используем ту же сборку, что и для «делаю сейчас»: называем, кто что делает, ставим <b>am, is или are</b> и добавляем к основному глаголу <b>окончание -ing</b>. Будущий смысл от этого не исчезает.',
    blocks:[
      {kind:'key',h:'Сначала выбираем am, is или are',p:'С <b>I</b> берём <b>am</b>. С <b>he, she, it</b> — <b>is</b>. С <b>you, we, they</b> — <b>are</b>. Затем глагол с окончанием -ing: <b>I am working tomorrow.</b> · <b>She is leaving on Friday.</b> · <b>They are coming tonight.</b>'},
      {kind:'plain',h:'Не — сразу после помощника',p:'<b>She is not leaving tomorrow.</b> Или короче: <b>She isn’t leaving tomorrow.</b> Никакого <b>doesn’t</b> не нужно. С I говорим <b>I’m not</b>, а не <b>I amn’t</b>.'},
      {kind:'plain',h:'В вопросе помощник идёт вперёд',p:'<b>You are flying tomorrow.</b> → <b>Are you flying tomorrow?</b> Если спрашиваем «когда» или «куда», ставим это слово ещё раньше: <b>When are you leaving?</b> · <b>Where are you going tonight?</b>'},
      {kind:'trap',h:'Не собираем две системы в одну',p:'Можно <b>I will fly tomorrow</b>. Можно <b>I am flying tomorrow</b>. Но не <b>I will am flying</b> и не <b>I am fly</b>. Выбрал will — дальше глагол без изменений. Выбрал am — здесь нужен flying с окончанием -ing.'}
    ],
    forms:{p:'She <b>is leaving</b> tomorrow.',n:'She <b>is not leaving</b> tomorrow.<br>She <b>isn’t leaving</b> tomorrow.',q:'<b>Is</b> she <b>leaving</b> tomorrow?<br>When <b>is</b> she <b>leaving</b>?'},
    markers:['am / is / are','not после помощника','в вопросе помощник вперёд','окончание -ing'],
    ex:[
      {en:'They <i class="v">are coming</i> on Sunday.',ru:'Они приезжают в воскресенье.'},
      {en:'We <i class="v">aren’t meeting</i> on Friday.',ru:'Мы не встречаемся в пятницу.'},
      {en:'What <i class="v">are</i> you <i class="v">doing</i> this weekend?',ru:'Что ты делаешь в эти выходные?',nb:'Обычный вопрос о планах.'}
    ]
  },
  {
    id:'f-context',zone:'future',level:2,idx:5,short:'Когда подходит',
    name:'Не только завтра — но и не любое будущее',core:'We are getting married next year.',
    thesis:'Смотрим на готовность плана, а не на расстояние до него',
    lead:'Часто мы обсуждаем ближайшие дни, но у этой формы нет правила «только ближайшее будущее». Свадьба может быть через год. Если она уже запланирована, можно сказать <b>We are getting married next year</b>.',
    blocks:[
      {kind:'key',h:'Через год — тоже можно',p:'<b>We’re moving to London next summer.</b> — мы следующим летом переезжаем в Лондон. Например, уже договорились с работодателем. Не дата выбирает форму, а то, как ты представляешь план.'},
      {kind:'plain',h:'Слово tomorrow помогает, но не обязательно',p:'<b>— What are you doing tomorrow?</b><br><b>— I’m meeting Anna.</b><br>Во втором предложении нет tomorrow, но вопрос уже задал завтрашний день. Повторять его каждый раз не нужно.'},
      {kind:'trap',h:'С дождём мы не договаривались',p:'Не делаем обычный прогноз через <b>It’s raining tomorrow</b>. Для «думаю, завтра будет дождь» подходит <b>I think it will rain tomorrow</b>. Если видны тучи, можно <b>It’s going to rain</b>. Само слово tomorrow не превращает любое предложение в подходящий план.'},
      {kind:'plain',h:'Надежда — ещё не готовый план',p:'«Надеюсь когда-нибудь пожить в Лондоне» не равно «следующим летом переезжаю». Если пока только мечтаешь, так и скажи: <b>I hope to live in London one day.</b> Present Continuous для будущего представляет действие как план, а не просто желание.'}
    ],
    forms:{p:'We <b>are moving</b> next summer.',n:'We <b>aren’t moving</b> next summer.',q:'<b>Are</b> you <b>moving</b> next summer?'},
    markers:['next year','next summer','понятно из разговора','план, а не прогноз'],
    ex:[
      {en:'We <i class="v">are getting</i> married next year.',ru:'Мы женимся в следующем году.',nb:'Свадьба запланирована.'},
      {en:'— What are you doing tomorrow? — I<i class="v">’m meeting</i> Anna.',ru:'— Что ты делаешь завтра? — Встречаюсь с Анной.',nb:'Завтрашний день понятен из вопроса.'},
      {en:'I think it <i class="v">will rain</i> tomorrow.',ru:'Думаю, завтра пойдёт дождь.',nb:'Прогноз: используем will.'}
    ]
  },
  {
    id:'f-neighbours',zone:'present',level:2,idx:6,short:'Соседние варианты',
    name:'Собираюсь, договорился или смотрю расписание?',core:'I’m going to travel. · I’m flying. · The flight leaves.',
    thesis:'Будущее одно, но иногда полезно уточнить, что именно уже решено',
    lead:'Рядом есть ещё два знакомых способа говорить о будущем: <b>going to</b> для намерения и <b>Present Simple</b> для расписания. Это подсказки для выбора смысла, а не запрет рассказывать об одном событии разными способами.',
    blocks:[
      {kind:'key',h:'Собираюсь — и уже организовал',p:'<b>I’m going to visit Anna.</b> — собираюсь навестить Анну: решение уже есть. <b>I’m visiting Anna on Saturday.</b> — в субботу иду к Анне: представляю это как готовый план. Going to тоже подходит к организованным планам, поэтому граница не железная. Present Continuous просто особенно удобно подчёркивает договорённость.'},
      {kind:'plain',h:'Я лечу — а рейс вылетает',p:'<b>I’m flying to Moscow tomorrow.</b> — мой план. <b>My flight leaves at nine tomorrow.</b> — расписание рейса. Это может быть одна и та же поездка. Для времени отправления по расписанию обычно используем Present Simple.'},
      {kind:'plain',h:'Will остаётся полноценным вариантом',p:'<b>The flight will leave at nine.</b> тоже может правильно сообщать о будущем вылете. А <b>The flight leaves at nine</b> естественно подаёт его как пункт расписания. В английском важна не только дата события, но и то, с какой стороны ты о нём рассказываешь.'},
      {kind:'trap',h:'Не превращаем подсказки в запреты',p:'Не нужно учить «есть билет — will запрещён» или «есть tomorrow — только Present Continuous». Спроси себя: <b>я обещаю, сообщаю о плане, показываю момент внутри действия или смотрю расписание?</b> Ответ подскажет подходящую сборку.'}
    ],
    forms:{p:'I <b>am flying</b> tomorrow.<br>My flight <b>leaves</b> at nine.',n:'I <b>am not flying</b> tomorrow.<br>My flight <b>doesn’t leave</b> at nine.',q:'<b>Are</b> you <b>flying</b> tomorrow?<br>What time <b>does</b> your flight <b>leave</b>?'},
    markers:['going to — собираюсь','Present Continuous — готовый план','Present Simple — расписание','will — решение, обещание, будущее'],
    ex:[
      {en:'I <i class="v">am going to visit</i> Anna this weekend.',ru:'Я собираюсь навестить Анну в эти выходные.'},
      {en:'I <i class="v">am visiting</i> Anna on Saturday.',ru:'В субботу я иду к Анне.',nb:'Сообщаю о подготовленном плане.'},
      {en:'The train <i class="v">leaves</i> at seven tomorrow.',ru:'Поезд отправляется завтра в семь.',nb:'Говорю по расписанию.'}
    ]
  }
];

const FUTURE_PLAN_DUELS = [
  {q:'Один полёт: решение и готовый план',
    a:{z:'future',n:'Future Simple · тоже правильно',en:'All right, I <b>will fly</b> to Moscow tomorrow.',ru:'Хорошо, тогда завтра полечу в Москву.',why:'В этом разговоре выбираю день. Will здесь подходит.'},
    b:{z:'present',n:'Present Continuous · тоже правильно',en:'I <b>am flying</b> to Moscow tomorrow. My ticket is booked.',ru:'Я завтра лечу в Москву. Билет забронирован.',why:'Сообщаю о готовом плане. Будущее событие можно описать и так.'},
    r:'Обе фразы могут быть верными. С will и с am flying мы по-разному представляем будущую поездку.'},
  {q:'Одна встреча: обещание и договорённость',
    a:{z:'future',n:'Я тебя встречу',en:'Don’t worry. I <b>will meet</b> you at the station tomorrow.',ru:'Не волнуйся. Я встречу тебя завтра на вокзале.',why:'Успокаиваю и обещаю встретить.'},
    b:{z:'present',n:'Мы уже договорились',en:'I <b>am meeting</b> you at the station tomorrow, as we agreed.',ru:'Я встречаю тебя завтра на вокзале, как мы договорились.',why:'Напоминаю о согласованном плане. Человек, место и день могут быть теми же.'},
    r:'Мы не исправили ошибку — выбрали другой смысл для той же будущей встречи.'},
  {q:'План на завтра и завтрашний момент внутри него',
    a:{z:'present',n:'Сообщаю о поездке',en:'I <b>am flying</b> tomorrow.',ru:'Я завтра лечу.',why:'Поездка стоит в моих планах.'},
    b:{z:'future',n:'Представляю десять утра',en:'At ten tomorrow, I <b>will be flying</b>.',ru:'Завтра в десять я буду лететь.',why:'В этот момент полёт будет идти. Без такого акцента Future Continuous тоже может сообщать о планах.'},
    r:'Сначала выбери, что хочешь показать. Русское слово «буду» само по себе не выбирает английское время.'}
];
