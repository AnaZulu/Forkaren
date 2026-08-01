export type Lang = 'en' | 'es'

export const translations = {
  en: {
    back: 'Back',
    continue: 'Continue',
    continueStory: 'Continue our story',

    // PageQuestion
    question: {
      label: 'A message for',
      ask: 'Will you be my girlfriend?',
      yes: '💗 Yes, always',
      no: 'No',
      accepted: 'I knew my heart chose the right person.',
      tooMany: 'I think my heart already knows your answer.',
    },

    // PagePasscode
    passcode: {
      secret: 'A secret awaits you',
      enter: 'Enter the code',
      hint: 'Hint: a date close to your heart',
      tryAgain: 'Try again, my love ❤️',
      unlocking: 'A world made just for you opens now...',
    },

    // PageMeeting
    meeting: {
      label: 'The beginning of us',
      month: 'April',
      sub: 'The day everything changed',
      heading: 'The Day We Met',
    },

    // PageFacetime
    facetime: {
      sectionLabel: 'Before we were us',
      heading: 'Our FaceTime Memories',
      intro: 'We have not yet held hands or sat in the same room. But through a screen, we have already lived a love story worth remembering.',
      closing: 'Distance is just a detail when two people choose each other every single day.',
    },

    // PageReasons
    reasons: {
      sectionLabel: 'A love letter',
      heading: '20 Reasons I Love You',
      sub: 'Tap each card to discover what lives inside',
      tapHint: 'tap to open',
      opened: (n: number, total: number) => `${n} of ${total} opened`,
      openAll: 'Open all cards to continue',
    },

    // PageMemories
    memories: {
      sectionLabel: 'Our story in pictures',
      heading: 'Our Memories',
      intro: 'This is where we will put all of our future shared memories, photos, and adventures. I cannot wait to see many places with you.',
      count: (n: number, total: number) => `${n} of ${total} added — tap any frame to add yours`,
      modalLabel: (n: string) => `Memory ${n}`,
      addPhoto: 'Add a photo',
      date: 'Date',
      time: 'Time',
      location: 'Location',
      locationPlaceholder: 'Where were you?',
      description: 'Description',
      descPlaceholder: 'What made this moment special...',
      save: 'Save memory',
      remove: 'Remove',
    },

    // PageQuotes
    quotes: {
      sectionLabel: 'Words for your soul',
      heading: 'Love Notes & Quotes',
      tabs: ['Self Love', 'Growth', 'Happiness', 'Love', 'Encouragement'],
    },

    // PageFamily
    family: {
      sectionLabel: 'The ones who complete us',
      heading: 'Our Little Family',
      sub: 'Every great love story has its characters. Meet ours.',
      galleryLabel: 'Their moments',
      count: (n: number, total: number) => `${n} of ${total} added — tap any frame to add a photo or video`,
      closing: 'They are loved beyond measure. 🐾',
    },

    // PageSongs
    songs: {
      sectionLabel: 'A playlist for you',
      heading: 'Songs That Remind Me of You',
      sub: 'Five songs. Five pieces of you in music.',
      finalChapter: 'The final chapter',
      notes: [
        'This one plays every time I think of you.',
        'The words say everything I feel.',
        'It finds me every time I miss you.',
        'This is what being with you feels like.',
        'A reminder of how far we have come.',
      ],
    },

    // PageFinal
    final: {
      date: 'August 1, 2026',
      badge: 'Happy Girlfriend Day 💗',
      heading: 'Te amo, Karen.',
      message: 'Thank you for being part of my life, my happiness, my growth, and my story. I cannot wait for all the memories, adventures, and moments we still have ahead of us.',
      restart: 'Would you like to begin again?',
      restartBtn: 'From the beginning',
    },
  },

  es: {
    back: 'Atrás',
    continue: 'Continuar',
    continueStory: 'Continuar nuestra historia',

    // PageQuestion
    question: {
      label: 'Un mensaje para',
      ask: '¿Quieres ser mi novia?',
      yes: '💗 Sí, siempre',
      no: 'No',
      accepted: 'Sabía que mi corazón eligió a la persona correcta.',
      tooMany: 'Creo que mi corazón ya conoce tu respuesta.',
    },

    // PagePasscode
    passcode: {
      secret: 'Un secreto te espera',
      enter: 'Ingresa el código',
      hint: 'Pista: una fecha cercana a tu corazón',
      tryAgain: 'Intenta de nuevo, mi amor ❤️',
      unlocking: 'Un mundo hecho solo para ti se abre ahora...',
    },

    // PageMeeting
    meeting: {
      label: 'El comienzo de nosotros',
      month: 'Abril',
      sub: 'El día que todo cambió',
      heading: 'El Día Que Nos Conocimos',
    },

    // PageFacetime
    facetime: {
      sectionLabel: 'Antes de ser nosotros',
      heading: 'Nuestros Recuerdos por FaceTime',
      intro: 'Todavía no hemos tomado de la mano ni estado en el mismo cuarto. Pero a través de una pantalla, ya hemos vivido una historia de amor que vale la pena recordar.',
      closing: 'La distancia es solo un detalle cuando dos personas se eligen el uno al otro cada día.',
    },

    // PageReasons
    reasons: {
      sectionLabel: 'Una carta de amor',
      heading: '20 Razones Por Las Que Te Amo',
      sub: 'Toca cada tarjeta para descubrir lo que hay dentro',
      tapHint: 'toca para abrir',
      opened: (n: number, total: number) => `${n} de ${total} abiertas`,
      openAll: 'Abre todas las tarjetas para continuar',
    },

    // PageMemories
    memories: {
      sectionLabel: 'Nuestra historia en fotos',
      heading: 'Nuestros Recuerdos',
      intro: 'Aquí es donde pondremos todos nuestros recuerdos, fotos y aventuras compartidas en el futuro. No puedo esperar para ver muchos lugares contigo.',
      count: (n: number, total: number) => `${n} de ${total} agregados — toca cualquier marco para añadir el tuyo`,
      modalLabel: (n: string) => `Recuerdo ${n}`,
      addPhoto: 'Agregar una foto',
      date: 'Fecha',
      time: 'Hora',
      location: 'Lugar',
      locationPlaceholder: '¿Dónde estaban?',
      description: 'Descripción',
      descPlaceholder: 'Lo que hizo este momento especial...',
      save: 'Guardar recuerdo',
      remove: 'Eliminar',
    },

    // PageQuotes
    quotes: {
      sectionLabel: 'Palabras para tu alma',
      heading: 'Notas de Amor y Citas',
      tabs: ['Amor Propio', 'Crecimiento', 'Felicidad', 'Amor', 'Aliento'],
    },

    // PageFamily
    family: {
      sectionLabel: 'Los que nos completan',
      heading: 'Nuestra Pequeña Familia',
      sub: 'Toda gran historia de amor tiene sus personajes. Conoce los nuestros.',
      galleryLabel: 'Sus momentos',
      count: (n: number, total: number) => `${n} de ${total} agregados — toca cualquier marco para añadir una foto o video`,
      closing: 'Son amados más allá de lo imaginable. 🐾',
    },

    // PageSongs
    songs: {
      sectionLabel: 'Una playlist para ti',
      heading: 'Canciones Que Me Recuerdan a Ti',
      sub: 'Cinco canciones. Cinco pedazos de ti en música.',
      finalChapter: 'El capítulo final',
      notes: [
        'Esta suena cada vez que pienso en ti.',
        'Las palabras dicen todo lo que siento.',
        'Me encuentra cada vez que te extraño.',
        'Así es como se siente estar contigo.',
        'Un recordatorio de lo lejos que hemos llegado.',
      ],
    },

    // PageFinal
    final: {
      date: '1 de agosto de 2026',
      badge: 'Feliz Día de Novia 💗',
      heading: 'Te amo, Karen.',
      message: 'Gracias por ser parte de mi vida, de mi felicidad, de mi crecimiento y de mi historia. No puedo esperar por todos los recuerdos, aventuras y momentos que todavía nos esperan.',
      restart: '¿Te gustaría empezar de nuevo?',
      restartBtn: 'Desde el principio',
    },
  },
}
