type LocaleCopy = [string, string, string];
type MatchSketch = {
  id: string;
  name: LocaleCopy;
  work: LocaleCopy;
  medium: LocaleCopy;
  profile: Record<"O" | "C" | "E" | "A" | "N", number>;
};

// Editorial sketches of fictional portrayals, not measured scores or official character facts.
export const mediaSketches: MatchSketch[] = [
  {id:"hermione",name:["Hermione Granger","Гермиона Грейнджер","Гермиона Грейнджер"],work:["Harry Potter","Гарри Поттер","Гарри Поттер"],medium:["Books and films","Книги и фильмы","Кітаптар мен фильмдер"],profile:{O:76,C:91,E:58,A:69,N:38}},
  {id:"mulan",name:["Mulan","Мулан","Мулан"],work:["Mulan","Мулан","Мулан"],medium:["Animation","Мультфильм","Анимация"],profile:{O:76,C:75,E:68,A:77,N:49}},
  {id:"moana",name:["Moana","Моана","Моана"],work:["Moana","Моана","Моана"],medium:["Animation","Мультфильм","Анимация"],profile:{O:86,C:71,E:74,A:81,N:43}},
  {id:"spiderman",name:["Peter Parker","Питер Паркер","Питер Паркер"],work:["Spider-Man","Человек-паук","Өрмекші адам"],medium:["Comics and films","Комиксы и фильмы","Комикстер мен фильмдер"],profile:{O:72,C:58,E:82,A:88,N:64}},
  {id:"wednesday",name:["Wednesday Addams","Уэнсдэй Аддамс","Уэнсдэй Аддамс"],work:["The Addams Family","Семейка Аддамс","Аддамдар әулеті"],medium:["Series and films","Сериалы и фильмы","Сериалдар мен фильмдер"],profile:{O:68,C:72,E:28,A:31,N:39}},
  {id:"aang",name:["Aang","Аанг","Аанг"],work:["Avatar: The Last Airbender","Аватар: Легенда об Аанге","Аватар: Аанг туралы аңыз"],medium:["Animation","Мультсериал","Анимациялық сериал"],profile:{O:78,C:57,E:86,A:88,N:38}},
  {id:"tanjiro",name:["Tanjiro Kamado","Тандзиро Камадо","Тандзиро Камадо"],work:["Demon Slayer","Клинок, рассекающий демонов","Жын өлтіруші"],medium:["Anime and manga","Аниме и манга","Аниме мен манга"],profile:{O:56,C:72,E:72,A:95,N:53}},
  {id:"naruto",name:["Naruto Uzumaki","Наруто Узумаки","Наруто Узумаки"],work:["Naruto","Наруто","Наруто"],medium:["Anime and manga","Аниме и манга","Аниме мен манга"],profile:{O:69,C:57,E:95,A:84,N:62}},
  {id:"luffy",name:["Monkey D. Luffy","Монки Д. Луффи","Монки Д. Луффи"],work:["One Piece","Ван-Пис","One Piece"],medium:["Anime and manga","Аниме и манга","Аниме мен манга"],profile:{O:83,C:43,E:97,A:73,N:31}},
  {id:"chihiro",name:["Chihiro Ogino","Тихиро Огино","Тихиро Огино"],work:["Spirited Away","Унесённые призраками","Унесенные рухтар"],medium:["Animation","Аниме-фильм","Аниме-фильм"],profile:{O:65,C:64,E:43,A:78,N:53}},
  {id:"katniss",name:["Katniss Everdeen","Китнисс Эвердин","Китнисс Эвердин"],work:["The Hunger Games","Голодные игры","Аш ойындары"],medium:["Books and films","Книги и фильмы","Кітаптар мен фильмдер"],profile:{O:53,C:71,E:34,A:72,N:66}},
  {id:"lara",name:["Lara Croft","Лара Крофт","Лара Крофт"],work:["Tomb Raider","Расхитительница гробниц","Tomb Raider"],medium:["Video games and films","Игры и фильмы","Ойындар мен фильмдер"],profile:{O:79,C:75,E:70,A:56,N:42}},
  {id:"aloy",name:["Aloy","Элой","Элой"],work:["Horizon","Horizon","Horizon"],medium:["Video games","Видеоигры","Бейнеойындар"],profile:{O:82,C:72,E:49,A:65,N:49}},
  {id:"link",name:["Link","Линк","Линк"],work:["The Legend of Zelda","The Legend of Zelda","The Legend of Zelda"],medium:["Video games","Видеоигры","Бейнеойындар"],profile:{O:77,C:74,E:48,A:72,N:40}},
  {id:"sherlock",name:["Sherlock Holmes","Шерлок Холмс","Шерлок Холмс"],work:["Sherlock Holmes","Шерлок Холмс","Шерлок Холмс"],medium:["Books and screen adaptations","Книги и экранизации","Кітаптар мен экрандық нұсқалар"],profile:{O:93,C:76,E:44,A:34,N:34}},
  {id:"tony",name:["Tony Stark","Тони Старк","Тони Старк"],work:["Marvel","Marvel","Marvel"],medium:["Comics and films","Комиксы и фильмы","Комикстер мен фильмдер"],profile:{O:91,C:62,E:86,A:45,N:56}},
  {id:"elsa",name:["Elsa","Эльза","Эльза"],work:["Frozen","Холодное сердце","Мұзды өлке"],medium:["Animation","Мультфильм","Анимация"],profile:{O:75,C:79,E:34,A:70,N:70}},
  {id:"judy",name:["Judy Hopps","Джуди Хопс","Джуди Хопс"],work:["Zootopia","Зверополис","Зоотрополис"],medium:["Animation","Мультфильм","Анимация"],profile:{O:67,C:78,E:78,A:87,N:56}},
  {id:"rapunzel",name:["Rapunzel","Рапунцель","Рапунцель"],work:["Tangled","Рапунцель: Запутанная история","Шатасқан Рапунцель"],medium:["Animation","Мультфильм","Анимация"],profile:{O:85,C:57,E:78,A:83,N:40}},
  {id:"bilbo",name:["Bilbo Baggins","Бильбо Бэггинс","Бильбо Бэггинс"],work:["The Hobbit","Хоббит","Хоббит"],medium:["Books and films","Книги и фильмы","Кітаптар мен фильмдер"],profile:{O:65,C:68,E:48,A:78,N:48}},
  {id:"baymax",name:["Baymax","Бэймакс","Бэймакс"],work:["Big Hero 6","Город героев","Батырлар қаласы"],medium:["Animation","Мультфильм","Анимация"],profile:{O:44,C:82,E:34,A:98,N:21}},
  {id:"lisa",name:["Lisa Simpson","Лиза Симпсон","Лиза Симпсон"],work:["The Simpsons","Симпсоны","Симпсондар"],medium:["Animation","Мультсериал","Анимациялық сериал"],profile:{O:84,C:82,E:44,A:74,N:48}},
  {id:"mario",name:["Mario","Марио","Марио"],work:["Super Mario","Super Mario","Super Mario"],medium:["Video games","Видеоигры","Бейнеойындар"],profile:{O:54,C:64,E:82,A:83,N:31}},
  {id:"sokka",name:["Sokka","Сокка","Сокка"],work:["Avatar: The Last Airbender","Аватар: Легенда об Аанге","Аватар: Аанг туралы аңыз"],medium:["Animation","Мультсериал","Анимациялық сериал"],profile:{O:70,C:73,E:70,A:75,N:55}},
];

export const mediaMatchCopy = {
  title:["Fictional characters with a similar profile","Персонажи со схожим профилем","Бейіні ұқсас ойдан шығарылған кейіпкерлер"] as LocaleCopy,
  intro:["The closest parallels in a small, hand-picked sample:","Ближайшие параллели в небольшой подборке:","Шағын таңдамадағы жақын ұқсастықтар:"] as LocaleCopy,
  why:["Closest overlaps in your domain profile","Больше всего совпадают домены","Бейін салаларындағы жақын тұстар"] as LocaleCopy,
  note:["For fun, not a psychological result: these are editorial guesses about fictional portrayals, not measured scores for the characters. The list is limited, and only your own questionnaire answers were measured.","Это сравнение для интереса, а не психологический результат: оценки персонажей — редакторские предположения по их образам, а не измеренные баллы. Подборка ограничена; тест проходили только вы.","Бұл — қызық үшін жасалған салыстыру, психологиялық қорытынды емес: кейіпкерлерге берілген сипаттар — олардың бейнесіне қатысты редакторлық жорамал, өлшенген балл емес. Таңдама шектеулі, сауалнаманы тек сіз тапсырдыңыз."] as LocaleCopy,
};
