import { useState } from 'react'
import { useLang } from '@/LangContext'

interface Props {
  onContinue: () => void
  onBack: () => void
}

const categories = [
  {
    label: 'Self Love',
    icon: '♡',
    quotes: [
      { text: 'You yourself, as much as anybody in the entire universe, deserve your love and affection.', author: 'Buddha' },
      { text: 'To love oneself is the beginning of a lifelong romance.', author: 'Oscar Wilde' },
      { text: 'You are enough. You have always been enough.', author: '' },
      { text: 'Owning our story and loving ourselves through that process is the bravest thing that we will ever do.', author: 'Brené Brown' },
      { text: 'Talk to yourself like you would to someone you love.', author: 'Brené Brown' },
      { text: 'You deserve the love you keep trying to give everyone else.', author: '' },
      { text: 'Self-love is not selfish. You cannot truly love another until you know how to love yourself.', author: '' },
      { text: 'Be yourself. Everyone else is already taken.', author: 'Oscar Wilde' },
      { text: 'You are allowed to be both a masterpiece and a work in progress simultaneously.', author: 'Sophia Bush' },
      { text: 'The most powerful relationship you will ever have is the relationship with yourself.', author: 'Steve Maraboli' },
      { text: 'Loving yourself is not vanity. It is sanity.', author: 'Katrina Mayer' },
      { text: 'Do not shrink yourself for someone else\'s comfort. Take up space. You are allowed to be here.', author: '' },
      { text: 'You owe yourself the love that you so freely give to other people.', author: '' },
      { text: 'Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.', author: 'Max Ehrmann' },
      { text: 'Fall in love with taking care of yourself. Mind. Body. Spirit.', author: '' },
      { text: 'Your value does not decrease based on someone\'s inability to see your worth.', author: '' },
      { text: 'She remembered who she was and the game changed.', author: 'Lalah Delia' },
      { text: 'Accept yourself, love yourself, and keep moving forward. If you want to fly, you have to give up what weighs you down.', author: 'Roy T. Bennett' },
      { text: 'You are not behind. You are not too late. You are exactly where you are supposed to be.', author: '' },
      { text: 'One day I decided that I was beautiful, and so I carried out my life as if I was a beautiful girl.', author: 'Gabourey Sidibe' },
      { text: 'Love yourself first and everything else falls into line.', author: 'Lucille Ball' },
      { text: 'You are worthy of the very best that life has to offer. Do not settle.', author: '' },
      { text: 'The real difficulty is to overcome how you think about yourself.', author: 'Maya Angelou' },
      { text: 'Nothing can dim the light that shines from within.', author: 'Maya Angelou' },
      { text: 'You deserve to be the protagonist of your own beautiful life.', author: '' },
      { text: 'Be your own best friend first. Then watch how everything else blooms.', author: '' },
      { text: 'She was not looking for a knight. She was looking for a sword.', author: 'Atticus' },
      { text: 'Promise yourself to be so strong that nothing can disturb your peace of mind.', author: 'Christian D. Larson' },
      { text: 'How you love yourself is how you teach others to love you.', author: 'Rupi Kaur' },
      { text: 'There is nothing more rare, nor more beautiful, than a woman being unapologetically herself.', author: 'Steve Maraboli' },
    ],
  },
  {
    label: 'Growth',
    icon: '✦',
    quotes: [
      { text: 'She is not afraid of storms, for she is learning how to sail her ship.', author: 'Louisa May Alcott' },
      { text: 'The woman you are becoming will cost you people, relationships, spaces, and material things. Choose her over everything.', author: '' },
      { text: 'Every day she grows stronger. Every day she rises more fully into herself.', author: '' },
      { text: 'Growth is painful. Change is painful. But nothing is as painful as staying somewhere you do not belong.', author: 'Mandy Hale' },
      { text: 'You cannot go back and change the beginning, but you can start where you are and change the ending.', author: 'C.S. Lewis' },
      { text: 'She made broken look beautiful and strong look invincible. She walked with the universe on her shoulders and made it look like a pair of wings.', author: 'Ariana Dancu' },
      { text: 'The greatest thing you will ever learn is to love and be loved in return.', author: 'Eden Ahbez' },
      { text: 'Life is not about finding yourself. Life is about creating yourself.', author: 'George Bernard Shaw' },
      { text: 'Do not wait for things to get easier. Grow until they do.', author: '' },
      { text: 'What we do not start will never get done. Begin. The rest will follow.', author: '' },
      { text: 'Healing is not linear. Be patient with every version of yourself along the way.', author: '' },
      { text: 'You were given this life because you are strong enough to live it.', author: '' },
      { text: 'The only journey is the one within.', author: 'Rainer Maria Rilke' },
      { text: 'Sometimes the bravest thing you can do is let go of who you were and make room for who you are becoming.', author: '' },
      { text: 'Do not be ashamed of your story. It will inspire others.', author: '' },
      { text: 'She stood in the storm and when the wind did not blow her way, she adjusted her sails.', author: 'Elizabeth Edwards' },
      { text: 'Every experience, no matter how bad it seems, holds within it a blessing of some kind.', author: 'Buddha' },
      { text: 'I am not what happened to me. I am what I choose to become.', author: 'Carl Jung' },
      { text: 'Letting go does not mean forgetting. It means choosing your future over your past.', author: '' },
      { text: 'You are not starting over. You are starting with everything you have learned.', author: '' },
      { text: 'The secret of change is to focus all your energy not on fighting the old, but on building the new.', author: 'Socrates' },
      { text: 'Do not look back. You are not going that way.', author: '' },
      { text: 'Bloom where you are planted. Grow beyond where you were placed.', author: '' },
      { text: 'She decided every day to be a little braver than she felt.', author: '' },
      { text: 'Your current situation is not your final destination.', author: '' },
      { text: 'Becoming is better than being.', author: 'Carol S. Dweck' },
      { text: 'Pain is not permanent. But the person you are becoming through it is.', author: '' },
      { text: 'You cannot heal in the same environment that made you sick. Change is not betrayal, it is survival.', author: '' },
      { text: 'Scars are just evidence of where you refused to stay broken.', author: '' },
      { text: 'She turned her wounds into wisdom.', author: 'Oprah Winfrey' },
    ],
  },
  {
    label: 'Happiness',
    icon: '🌸',
    quotes: [
      { text: 'Find joy in the ordinary. There is magic in the everyday moments others rush past.', author: '' },
      { text: 'Happiness is not something you find. It is something you build with your own hands, one beautiful day at a time.', author: '' },
      { text: 'She decided to enjoy her life anyway.', author: '' },
      { text: 'Let yourself be happy. Not someday. Now.', author: '' },
      { text: 'Happiness is a warm cup of tea, a soft laugh, and someone who gets you completely.', author: '' },
      { text: 'The happiest people do not have the best of everything. They make the best of everything they have.', author: '' },
      { text: 'Enjoy the little things, for one day you may look back and realize they were the big things.', author: 'Robert Brault' },
      { text: 'Joy is not found in things. It is cultivated in moments.', author: '' },
      { text: 'She bloomed in the places she decided to call home.', author: '' },
      { text: 'Choose happiness today. Not because life is perfect, but because you deserve peace.', author: '' },
      { text: 'Count your blessings, not your problems. Count your joys, not your sorrows.', author: '' },
      { text: 'Peace is happiness at rest. Happiness is peace in motion.', author: 'Naval Ravikant' },
      { text: 'The more you celebrate life, the more there is in life to celebrate.', author: 'Oprah Winfrey' },
      { text: 'Be happy for this moment. This moment is your life.', author: 'Omar Khayyam' },
      { text: 'A gentle life, a soft morning, a warm heart. That is enough.', author: '' },
      { text: 'What if everything you needed for happiness was already inside you?', author: '' },
      { text: 'Let your joy be in your journey, not in some distant goal.', author: 'Tim Cook' },
      { text: 'Happiness is not a destination. It is a way of traveling.', author: '' },
      { text: 'There is always something to be thankful for.', author: '' },
      { text: 'Give yourself permission to be happy without needing a reason.', author: '' },
      { text: 'The art of being happy lies in the power of extracting happiness from common things.', author: 'Henry Ward Beecher' },
      { text: 'She was made of wildflowers and Sunday mornings and the kind of laughter that fills an entire room.', author: '' },
      { text: 'Smiling is the best way to face every problem, to crush every fear, and to hide every pain.', author: '' },
      { text: 'Happiness is letting go of what you think your life is supposed to look like and celebrating it for everything that it is.', author: 'Mandy Hale' },
      { text: 'Some days she has no idea how she will do it, but every single day it still gets done.', author: '' },
      { text: 'Live simply. Love deeply. Speak kindly. Leave the rest to God.', author: '' },
      { text: 'Joy shared is joy multiplied. Find your people.', author: '' },
      { text: 'You deserve a life that feels as good on the inside as it looks on the outside.', author: '' },
      { text: 'Happiness is found when you stop comparing yourself to other people.', author: '' },
      { text: 'The most beautiful people are those who have known defeat, known suffering, known struggle, and have found their way out of the depths.', author: 'Elisabeth Kübler-Ross' },
    ],
  },
  {
    label: 'Love',
    icon: '💗',
    quotes: [
      { text: 'The best love is the kind that awakens the soul and makes us reach for more, that plants a fire in our hearts and brings peace to our minds.', author: 'Nicholas Sparks' },
      { text: 'In you, I found the missing piece of myself I did not know I was searching for.', author: '' },
      { text: 'Real love is choosing someone every day, even when it is hard. Especially when it is hard.', author: '' },
      { text: 'I love her and that is the beginning and end of everything.', author: 'F. Scott Fitzgerald' },
      { text: 'You are my favorite notification.', author: '' },
      { text: 'Whatever our souls are made of, yours and mine are the same.', author: 'Emily Brontë' },
      { text: 'I choose you. And I will choose you over and over. Without pause, without a doubt, in a heartbeat. I will keep choosing you.', author: '' },
      { text: 'The most important thing in the world is to love and be loved.', author: '' },
      { text: 'You are the poem I never knew how to write and this life is the story I have always wanted to tell.', author: 'Tyler Knott Gregson' },
      { text: 'Love is not about how many days, months, or years you have been together. It is about how much you love each other every single day.', author: '' },
      { text: 'In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.', author: 'Maya Angelou' },
      { text: 'You make me want to be better simply by existing.', author: '' },
      { text: 'I fell in love the way you fall asleep. Slowly, and then all at once.', author: 'John Green' },
      { text: 'Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.', author: 'Lao Tzu' },
      { text: 'Love is not finding someone to live with. It is finding someone you cannot imagine living without.', author: 'Rafael Ortiz' },
      { text: 'The best thing to hold onto in life is each other.', author: 'Audrey Hepburn' },
      { text: 'To the world you may be one person, but to one person you may be the world.', author: 'Dr. Seuss' },
      { text: 'A great relationship is about two things: appreciating the similarities and respecting the differences.', author: '' },
      { text: 'Distance means so little when someone means so much.', author: '' },
      { text: 'True love is rare, and it is the only thing that gives life real meaning.', author: 'Nicholas Sparks' },
      { text: 'You are the first person who has ever made me feel completely understood.', author: '' },
      { text: 'Love is composed of a single soul inhabiting two bodies.', author: 'Aristotle' },
      { text: 'I love you not only for what you are, but for what I am when I am with you.', author: 'Roy Croft' },
      { text: 'When I saw you, I fell in love, and you smiled because you knew.', author: 'Arrigo Boito' },
      { text: 'Love is the bridge between two hearts.', author: '' },
      { text: 'The heart wants what it wants. There is no logic to these things.', author: 'Woody Allen' },
      { text: 'Grow old with me. The best is yet to be.', author: 'Robert Browning' },
      { text: 'Every love story is beautiful, but ours is my favorite.', author: '' },
      { text: 'You are my today and all of my tomorrows.', author: 'Leo Christopher' },
      { text: 'If I know what love is, it is because of you.', author: 'Hermann Hesse' },
    ],
  },
  {
    label: 'Encouragement',
    icon: '✿',
    quotes: [
      { text: 'You are braver than you believe, stronger than you seem, and smarter than you think.', author: 'A.A. Milne' },
      { text: 'On the days you feel like giving up, remember why you kept going.', author: '' },
      { text: 'You have survived 100% of your hardest days. That is not nothing. That is everything.', author: '' },
      { text: 'Darling, you are extraordinary. Do not forget that on the days the world makes you feel ordinary.', author: '' },
      { text: 'Believe you can and you are halfway there.', author: 'Theodore Roosevelt' },
      { text: 'The comeback is always stronger than the setback.', author: '' },
      { text: 'You are capable of more than you know.', author: '' },
      { text: 'Hard days are the best because that is when champions are made.', author: 'Gabby Douglas' },
      { text: 'One small crack does not mean that you are broken. It means that you were put to the test and you did not fall apart.', author: 'Linda Poindexter' },
      { text: 'Stars cannot shine without darkness.', author: '' },
      { text: 'Do not wait for someone to bring you flowers. Plant your own garden and decorate your own soul.', author: 'Luther Burbank' },
      { text: 'She is clothed in strength and dignity and she laughs without fear of the future.', author: 'Proverbs 31:25' },
      { text: 'You have been assigned this mountain to show others it can be moved.', author: '' },
      { text: 'Even the darkest night will end and the sun will rise.', author: 'Victor Hugo' },
      { text: 'It always seems impossible until it is done.', author: 'Nelson Mandela' },
      { text: 'The world needs who you were made to be.', author: '' },
      { text: 'She is water. Soft enough to offer life. Tough enough to drown your demons.', author: '' },
      { text: 'You do not always need a plan. Sometimes you just need to breathe, trust, let go, and see what happens.', author: 'Mandy Hale' },
      { text: 'Keep going. Everything you need will come to you at the perfect time.', author: '' },
      { text: 'Your life is worth more than your worst days.', author: '' },
      { text: 'There is no force more powerful than a woman determined to rise.', author: '' },
      { text: 'Be so good they cannot ignore you.', author: 'Steve Martin' },
      { text: 'Great things never came from comfort zones.', author: '' },
      { text: 'The moment you doubt whether you can fly, you cease forever to be able to do it.', author: 'J.M. Barrie' },
      { text: 'You have everything you need to build something far bigger than yourself.', author: '' },
      { text: 'When you feel like quitting, remember why you started.', author: '' },
      { text: 'Your dream does not have an expiration date. Take a deep breath and try again.', author: 'K.T. Witten' },
      { text: 'With the new day comes new strength and new thoughts.', author: 'Eleanor Roosevelt' },
      { text: 'You are not too much. The right people will never make you feel that way.', author: '' },
      { text: 'The Lord is my strength and my shield. My heart trusts in Him and He helps me.', author: 'Psalm 28:7' },
    ],
  },
]

export default function PageQuotes({ onContinue, onBack }: Props) {
  const { t } = useLang()
  const q = t.quotes
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="page-bg min-h-screen relative">
      <button className="back-btn" onClick={onBack}>
        <span style={{ fontSize: '1.1rem' }}>←</span>
        <span>{t.back}</span>
      </button>

      <div className="max-w-2xl mx-auto px-4 py-20 pb-16">
        <div className="text-center mb-10 animate-fade-in-up">
          <span className="petal-ornament">🌸 🌸 🌸</span>
          <p style={{ color: '#d4698a', fontSize: '0.88rem', letterSpacing: '0.16em', textTransform: 'uppercase', fontFamily: 'Lato, sans-serif', fontWeight: 700, marginTop: '0.75rem', marginBottom: '0.5rem' }}>
            {q.sectionLabel}
          </p>
          <h2 className="font-display" style={{ color: '#3d1220', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 400 }}>
            {q.heading}
          </h2>
          <div className="rose-divider w-32 mx-auto mt-5" />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-9">
          {categories.map((cat, i) => (
            <button
              key={cat.label}
              onClick={() => setActiveTab(i)}
              style={{
                padding: '0.6rem 1.1rem',
                minHeight: '44px',
                borderRadius: '999px',
                border: '1.5px solid',
                borderColor: activeTab === i ? '#d4698a' : 'rgba(212,105,138,0.2)',
                background: activeTab === i ? '#d4698a' : '#fff',
                color: activeTab === i ? '#fff' : 'rgba(61,18,32,0.5)',
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '0.92rem',
                letterSpacing: '0.06em',
                cursor: 'pointer',
                transition: 'all 0.28s',
                boxShadow: activeTab === i ? '0 3px 14px rgba(212,105,138,0.28)' : 'none',
              }}
            >
              {cat.icon} {q.tabs[i]}
            </button>
          ))}
        </div>

        <div className="grid gap-4">
          {categories[activeTab].quotes.map((q, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl animate-fade-in-up soft-card"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              <div className="flex gap-3 items-start">
                <span className="font-display flex-shrink-0 mt-0.5" style={{ color: 'rgba(212,105,138,0.4)', fontSize: '2.2rem', lineHeight: 1 }}>
                  "
                </span>
                <div>
                  <p style={{ color: '#3d1220', fontSize: '1.05rem', fontWeight: 400, lineHeight: 1.72, fontFamily: 'Lato, sans-serif', marginBottom: '0.4rem' }}>
                    {q.text}
                  </p>
                  {q.author && (
                    <p style={{ color: '#9a5068', fontSize: '0.85rem', fontFamily: 'Lato, sans-serif', fontWeight: 700, letterSpacing: '0.04em' }}>
                      {q.author}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            onClick={onContinue}
            style={{
              background: 'linear-gradient(135deg, #d4698a 0%, #e88faa 100%)',
              border: 'none',
              color: '#fff',
              padding: '0.9rem 3rem',
              borderRadius: '999px',
              fontFamily: 'Lato, sans-serif',
              fontSize: '0.82rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(212,105,138,0.3)',
              minHeight: '48px',
            }}
          >
            {t.continue}
          </button>
        </div>
      </div>
    </div>
  )
}
