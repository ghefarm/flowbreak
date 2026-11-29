import type { Locale } from './i18n'

// Name and steps per UI language. Record<Locale, …> makes a missing
// translation a type error. Focus labels live in the i18n dictionaries
// (`movement.focus.<focus>`).
type Localized<T> = Record<Locale, T>

export type MovementFocus = 'shoulders' | 'neck' | 'upper-back' | 'chest' | 'full-body'

export type Movement = {
  id: string
  name: Localized<string>
  focus: MovementFocus
  durationSeconds: number
  steps: Localized<string[]>
  videoUrl?: string
}

export const MOVEMENTS: Movement[] = [
  {
    id: 'shoulder-rolls',
    name: {
      en: 'Shoulder rolls',
      de: 'Schulterkreisen',
      ar: 'تدوير الكتفين',
    },
    focus: 'shoulders',
    durationSeconds: 30,
    steps: {
      en: [
        'Sit or stand tall, arms relaxed at your sides.',
        'Roll both shoulders slowly backward in a large circle.',
        'Do 10 rolls backward, then 10 rolls forward.',
      ],
      de: [
        'Sitz oder steh aufrecht, die Arme hängen locker an den Seiten.',
        'Kreise beide Schultern langsam in einem großen Bogen nach hinten.',
        'Mach 10 Kreise nach hinten, dann 10 nach vorne.',
      ],
      ar: [
        'اجلس أو قف باستقامة، مع إرخاء ذراعيك إلى جانبيك.',
        'دوِّر كتفيك ببطء إلى الخلف في دائرة واسعة.',
        'قم بـ 10 دورات إلى الخلف، ثم 10 دورات إلى الأمام.',
      ],
    },
    videoUrl: './movements/shoulder-rolls.mp4?v=1',
  },
  {
    id: 'neck-tilts',
    name: {
      en: 'Gentle neck tilts',
      de: 'Kopf sanft zur Seite neigen',
      ar: 'إمالة الرأس بلطف',
    },
    focus: 'neck',
    durationSeconds: 45,
    steps: {
      en: [
        'Drop your right ear slowly toward your right shoulder.',
        'Hold for 15 seconds, breathing steadily.',
        'Return to center, then repeat on the left side.',
      ],
      de: [
        'Senke dein rechtes Ohr langsam in Richtung rechte Schulter.',
        'Halte die Position 15 Sekunden und atme ruhig weiter.',
        'Komm zurück zur Mitte und wiederhole es auf der linken Seite.',
      ],
      ar: [
        'أنزل أذنك اليمنى ببطء نحو كتفك الأيمن.',
        'اثبت 15 ثانية مع تنفس هادئ ومنتظم.',
        'عُد إلى المنتصف، ثم كرر على الجانب الأيسر.',
      ],
    },
    videoUrl: './movements/neck-stretch.mp4?v=1',
  },
  {
    id: 'chest-opener',
    name: {
      en: 'Hands-behind-back chest opener',
      de: 'Brustöffner mit Händen hinter dem Rücken',
      ar: 'فتح الصدر واليدان خلف الظهر',
    },
    focus: 'chest',
    durationSeconds: 45,
    steps: {
      en: [
        'Sit or stand tall. Interlace your fingers behind your lower back, palms toward you.',
        'Straighten your arms, draw your shoulder blades down and together, lift your chest.',
        'Hold 20 seconds with slow breaths. Release, shake arms out, repeat once.',
      ],
      de: [
        'Sitz oder steh aufrecht. Verschränke die Finger hinter dem unteren Rücken, die Handflächen zeigen zu dir.',
        'Streck die Arme, zieh die Schulterblätter nach unten und zusammen und heb die Brust.',
        'Halte 20 Sekunden mit ruhigem Atem. Lös die Haltung, schüttle die Arme aus und wiederhole einmal.',
      ],
      ar: [
        'اجلس أو قف باستقامة. شبّك أصابعك خلف أسفل ظهرك، وراحتا يديك نحوك.',
        'افرد ذراعيك، واسحب لوحي كتفيك إلى الأسفل ونحو بعضهما، وارفع صدرك.',
        'اثبت 20 ثانية مع أنفاس بطيئة. ثم استرخِ وانفض ذراعيك، وكرر مرة واحدة.',
      ],
    },
    videoUrl: './movements/chest-opener.mp4?v=1',
  },
  {
    id: 'upper-trap',
    name: {
      en: 'Upper trapezius stretch',
      de: 'Dehnung des oberen Trapezmuskels',
      ar: 'تمديد العضلة شبه المنحرفة العلوية',
    },
    focus: 'neck',
    durationSeconds: 60,
    steps: {
      en: [
        'Sit tall. Reach your right hand over your head to your left ear.',
        'Gently guide your head toward your right shoulder.',
        'Hold 30 seconds per side — no forcing.',
      ],
      de: [
        'Setz dich aufrecht hin. Führe die rechte Hand über den Kopf zum linken Ohr.',
        'Zieh den Kopf sanft in Richtung rechte Schulter.',
        'Halte 30 Sekunden pro Seite – ohne Druck.',
      ],
      ar: [
        'اجلس باستقامة. مدّ يدك اليمنى فوق رأسك حتى أذنك اليسرى.',
        'وجّه رأسك بلطف نحو كتفك الأيمن.',
        'اثبت 30 ثانية لكل جانب، دون ضغط.',
      ],
    },
    videoUrl: './movements/upper-trap.mp4?v=1',
  },
  {
    id: 'overhead-side-stretch',
    name: {
      en: 'Overhead side stretch',
      de: 'Seitdehnung über Kopf',
      ar: 'تمديد جانبي فوق الرأس',
    },
    focus: 'upper-back',
    durationSeconds: 45,
    steps: {
      en: [
        'Stand or sit tall. Reach your right arm straight overhead, palm facing left.',
        'Lean gently to the left until you feel a stretch along your right side and upper back.',
        'Hold 20 seconds, return to center, then repeat on the other side.',
      ],
      de: [
        'Steh oder sitz aufrecht. Streck den rechten Arm gerade nach oben, die Handfläche zeigt nach links.',
        'Neig dich sanft nach links, bis du eine Dehnung entlang der rechten Seite und im oberen Rücken spürst.',
        'Halte 20 Sekunden, komm zurück zur Mitte und wiederhole es auf der anderen Seite.',
      ],
      ar: [
        'قف أو اجلس باستقامة. مدّ ذراعك اليمنى مستقيمة فوق رأسك، وراحة يدك نحو اليسار.',
        'مِل بلطف إلى اليسار حتى تشعر بتمدد على طول جانبك الأيمن وأعلى ظهرك.',
        'اثبت 20 ثانية، ثم عُد إلى المنتصف وكرر على الجانب الآخر.',
      ],
    },
    videoUrl: './movements/overhead-side-stretch.mp4?v=1',
  },
  {
    id: 'seated-twist',
    name: {
      en: 'Seated spinal twist',
      de: 'Wirbelsäulendrehung im Sitzen',
      ar: 'لفّ العمود الفقري جالسًا',
    },
    focus: 'upper-back',
    durationSeconds: 60,
    steps: {
      en: [
        'Sit tall with feet flat. Place right hand on the outside of your left knee.',
        'Inhale to lengthen, exhale to twist gently to the left.',
        'Hold 30 seconds, then switch sides.',
      ],
      de: [
        'Setz dich aufrecht hin, die Füße flach auf dem Boden. Leg die rechte Hand außen an dein linkes Knie.',
        'Einatmend richtest du dich auf, ausatmend drehst du dich sanft nach links.',
        'Halte 30 Sekunden, dann wechsle die Seite.',
      ],
      ar: [
        'اجلس باستقامة وقدماك مسطحتان على الأرض. ضع يدك اليمنى على الجهة الخارجية لركبتك اليسرى.',
        'مع الشهيق استطِل، ومع الزفير التفّ بلطف نحو اليسار.',
        'اثبت 30 ثانية، ثم بدّل الجانب.',
      ],
    },
    videoUrl: './movements/seated-twist.mp4?v=1',
  },
  {
    id: 'cross-body-shoulder',
    name: {
      en: 'Cross-body shoulder stretch',
      de: 'Schulterdehnung quer vor dem Körper',
      ar: 'تمديد الكتف عبر الجسم',
    },
    focus: 'shoulders',
    durationSeconds: 45,
    steps: {
      en: [
        'Bring your right arm straight across your chest at shoulder height.',
        'Use your left hand to gently press your right arm closer to your body.',
        'Hold 20 seconds, release, then repeat on the other side.',
      ],
      de: [
        'Führe den rechten Arm gestreckt auf Schulterhöhe quer vor die Brust.',
        'Drück den rechten Arm mit der linken Hand sanft näher an den Körper.',
        'Halte 20 Sekunden, lös die Dehnung und wiederhole es auf der anderen Seite.',
      ],
      ar: [
        'مدّ ذراعك اليمنى مستقيمة عبر صدرك على مستوى الكتف.',
        'استخدم يدك اليسرى لتضغط ذراعك اليمنى بلطف نحو جسمك.',
        'اثبت 20 ثانية، ثم استرخِ وكرر على الجانب الآخر.',
      ],
    },
    videoUrl: './movements/cross-body-shoulder.mp4?v=1',
  },
  {
    id: 'forward-fold',
    name: {
      en: 'Standing forward fold',
      de: 'Vorbeuge im Stehen',
      ar: 'الانحناء للأمام وقوفًا',
    },
    focus: 'full-body',
    durationSeconds: 45,
    steps: {
      en: [
        'Stand tall, feet hip-width apart, with a slight bend in your knees.',
        'Hinge from the hips and fold forward, letting your head and arms hang heavy.',
        'Hold 30 seconds, breathing into your lower back. Roll up slowly to stand.',
      ],
      de: [
        'Steh aufrecht, die Füße hüftbreit auseinander, die Knie leicht gebeugt.',
        'Beug dich aus der Hüfte nach vorne und lass Kopf und Arme schwer hängen.',
        'Halte 30 Sekunden und atme in den unteren Rücken. Roll dich langsam wieder auf.',
      ],
      ar: [
        'قف باستقامة، وقدماك بعرض الوركين، مع ثني ركبتيك قليلًا.',
        'انحنِ من الوركين إلى الأمام، واترك رأسك وذراعيك يتدليان بثقلهما.',
        'اثبت 30 ثانية مع التنفس نحو أسفل ظهرك. ثم ارفع جسمك ببطء حتى تقف.',
      ],
    },
    videoUrl: './movements/forward-fold.mp4?v=1',
  },
  {
    id: 'arm-swings',
    name: {
      en: 'Full arm swings',
      de: 'Armkreisen',
      ar: 'تدوير الذراعين بالكامل',
    },
    focus: 'shoulders',
    durationSeconds: 40,
    steps: {
      en: [
        'Stand tall with both arms relaxed at your sides.',
        'Swing both arms forward and up overhead, then continue back and down behind you in one smooth circle.',
        'Do 10 circles forward, then reverse direction for 10 backward.',
      ],
      de: [
        'Steh aufrecht, beide Arme hängen locker an den Seiten.',
        'Schwing beide Arme nach vorne und über den Kopf, dann weiter nach hinten und unten – in einem fließenden Kreis.',
        'Mach 10 Kreise nach vorne, dann wechsle die Richtung für 10 Kreise nach hinten.',
      ],
      ar: [
        'قف باستقامة وذراعاك مرتخيتان إلى جانبيك.',
        'أرجح ذراعيك إلى الأمام ثم إلى الأعلى فوق رأسك، وتابع إلى الخلف والأسفل في دائرة واحدة سلسة.',
        'قم بـ 10 دوائر إلى الأمام، ثم اعكس الاتجاه لـ 10 دوائر إلى الخلف.',
      ],
    },
    videoUrl: './movements/arm-swing.mp4?v=1',
  },
]

export function pickMovement(seed = Date.now()): Movement {
  const i = Math.abs(Math.floor(seed)) % MOVEMENTS.length
  return MOVEMENTS[i]
}
