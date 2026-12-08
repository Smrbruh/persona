import { nameOf, type Locale } from "@/lib/locale";
import { estimatePersonalityType, type PersonalityLetter } from "@/lib/personality-type";

const copy={
  title:["Your four-letter type","Ваш четырёхбуквенный тип","Төрт әріптік типіңіз"],
  kicker:["Approximate 16-type style","Примерный тип в системе 16 типов","16 тип үлгісі бойынша шамамен нәтиже"],
  intro:["The closest code from your Big Five profile is","По вашему профилю Big Five ближе всего код","Big Five бейініңізге ең жақын код"],
  portrait:["In everyday language","Простыми словами","Қарапайым тілмен"],
  close:["Your answers sit close to the midpoint on this scale, so this letter is a weak preference and could change with another set of answers.","Ваш результат близок к середине шкалы: это слабое предпочтение, и при других ответах буква может измениться.","Жауаптарыңыз шкаланың ортасына жақын. Бұл — әлсіз бейім; басқа жауаптарда әріп өзгеруі мүмкін."],
  note:["This is an approximate mapping from IPIP Big Five scores, not an official MBTI result. The four-letter systems divide continuous traits into either-or labels, and those cut-offs are not population norms. N here means Intuition; it is different from Big Five Neuroticism. The code is a reflection prompt, not a fixed definition of you.","Это примерное сопоставление результатов IPIP Big Five, а не официальный результат MBTI. Четырёхбуквенная система делит непрерывные шкалы на пары противоположных вариантов; эти границы не являются нормами для населения. N здесь означает интуицию и не связано с нейротизмом Big Five. Код — повод для размышления, а не неизменное описание вас.","Бұл — IPIP Big Five нәтижелерінің шамамен сәйкестендірілуі, ресми MBTI нәтижесі емес. Төрт әріптік жүйе үздіксіз қасиеттерді қарама-қарсы жұптарға бөледі; бұл шектер популяциялық норма емес. Мұндағы N интуицияны білдіреді, Big Five-тегі нейротизмді емес. Код — ойлануға арналған нұсқа, сізді толық анықтайтын тұрақты сипат емес."],
  axisName:{
    E:["Social energy","Общительность","Қарым-қатынасқа бейімдік"],
    O:["Ideas and experience","Идеи и опыт","Идеялар мен тәжірибе"],
    A:["Decision focus","Основа решений","Шешім қабылдау бағыты"],
    C:["Planning style","Стиль планирования","Жоспарлау мәнері"],
  } as Record<string,[string,string,string]>,
  letters:{
    I:["Introversion","Интроверсия","Интроверсия"],E:["Extraversion","Экстраверсия","Экстраверсия"],
    S:["Sensing","Практическая конкретика","Нақты дерекке сүйену"],N:["Intuition","Интуиция и возможности","Интуиция мен мүмкіндіктер"],
    T:["Thinking","Анализ и логика","Талдау мен логика"],F:["Feeling","Ценности и люди","Құндылықтар мен адамдар"],
    P:["Perceiving","Гибкость","Икемділік"],J:["Judging","Структура","Құрылым"],
  } as Record<PersonalityLetter,[string,string,string]>,
  style:{
    I:["a reflective, inward-focused social rhythm","спокойный, обращённый внутрь ритм общения","сабырлы, ішкі ойға бағытталған араласу мәнері"],
    E:["an outward, interaction-led social rhythm","открытый, ориентированный на общение ритм","сыртқы ортамен белсенді араласу мәнері"],
    S:["attention to concrete details and familiar experience","внимание к конкретным деталям и знакомому опыту","нақты дерек пен таныс тәжірибеге назар аудару"],
    N:["interest in patterns, possibilities, and abstract connections","интерес к закономерностям, возможностям и абстрактным связям","заңдылықтарға, мүмкіндіктерге және абстрактілі байланыстарға қызығу"],
    T:["a preference for consistent, impersonal criteria when deciding","склонность опираться на последовательные и беспристрастные критерии","шешімде дәйекті әрі бейтарап өлшемдерге сүйену"],
    F:["attention to values and how choices affect people","внимание к ценностям и влиянию решений на людей","құндылықтар мен шешімнің адамдарға әсерін ескеру"],
    P:["a flexible approach that keeps options open","гибкость и готовность оставить варианты открытыми","икемділік пен таңдауды ашық қалдыруға бейімдік"],
    J:["a preference for structure, plans, and clear closure","предпочтение структуры, планов и ясного завершения","құрылым, жоспар және істі нақты аяқтауды қалау"],
  } as Record<PersonalityLetter,[string,string,string]>,
};

export function TypePortrait({domains,facets,locale}:{domains:Record<string,number>;facets:Record<string,number>;locale:Locale}) {
  const index=locale==="en"?0:locale==="ru"?1:2;
  const result=estimatePersonalityType(domains,facets);
  const style=result.code.split("").map(letter=>copy.style[letter as PersonalityLetter][index]).join(locale==="en"?", ":", ");
  return <section className="panel report-block type-portrait">
    <p className="kicker">{copy.kicker[index]}</p><h2>{copy.title[index]}</h2>
    <p>{copy.intro[index]}</p><p className="type-code">{result.code}</p>
    <h3>{copy.portrait[index]}</h3>
    <p>{style}.</p>
    <div className="type-axis-grid">{result.axes.map(axis=>{
      const letterLabel=copy.letters[axis.letter][index];
      return <article className="type-axis" key={axis.dimension}>
        <b>{axis.letter} · {letterLabel}</b>
        <span>{copy.axisName[axis.dimension][index]} · {nameOf(locale,axis.dimension)} {new Intl.NumberFormat(locale,{maximumFractionDigits:1}).format(axis.score)}</span>
        {axis.distanceFromCenter<=5 && <small>{copy.close[index]}</small>}
      </article>;
    })}</div>
    <p className="muted type-note">{copy.note[index]}</p>
  </section>;
}
