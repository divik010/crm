const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', element: 'Fire', ruler: 'Mars', dates: [[3, 21], [4, 19]] },
  { name: 'Taurus', symbol: '♉', element: 'Earth', ruler: 'Venus', dates: [[4, 20], [5, 20]] },
  { name: 'Gemini', symbol: '♊', element: 'Air', ruler: 'Mercury', dates: [[5, 21], [6, 20]] },
  { name: 'Cancer', symbol: '♋', element: 'Water', ruler: 'Moon', dates: [[6, 21], [7, 22]] },
  { name: 'Leo', symbol: '♌', element: 'Fire', ruler: 'Sun', dates: [[7, 23], [8, 22]] },
  { name: 'Virgo', symbol: '♍', element: 'Earth', ruler: 'Mercury', dates: [[8, 23], [9, 22]] },
  { name: 'Libra', symbol: '♎', element: 'Air', ruler: 'Venus', dates: [[9, 23], [10, 22]] },
  { name: 'Scorpio', symbol: '♏', element: 'Water', ruler: 'Mars', dates: [[10, 23], [11, 21]] },
  { name: 'Sagittarius', symbol: '♐', element: 'Fire', ruler: 'Jupiter', dates: [[11, 22], [12, 21]] },
  { name: 'Capricorn', symbol: '♑', element: 'Earth', ruler: 'Saturn', dates: [[12, 22], [1, 19]] },
  { name: 'Aquarius', symbol: '♒', element: 'Air', ruler: 'Saturn', dates: [[1, 20], [2, 18]] },
  { name: 'Pisces', symbol: '♓', element: 'Water', ruler: 'Jupiter', dates: [[2, 19], [3, 20]] },
];

const PLANET_GEMSTONES = {
  Sun: {
    primary: 'Ruby',
    benefits: 'Vitality, confidence, leadership, and success in authority roles.',
    color: '#E0115F',
    chakra: 'Solar Plexus',
  },
  Moon: {
    primary: 'Pearl',
    benefits: 'Emotional balance, intuition, calm mind, and nurturing energy.',
    color: '#F5F5F5',
    chakra: 'Sacral',
  },
  Mars: {
    primary: 'Red Coral',
    benefits: 'Courage, physical strength, ambition, and protection from negativity.',
    color: '#FF4040',
    chakra: 'Root',
  },
  Mercury: {
    primary: 'Emerald',
    benefits: 'Communication, intellect, business acumen, and creative expression.',
    color: '#50C878',
    chakra: 'Throat',
  },
  Jupiter: {
    primary: 'Yellow Sapphire',
    benefits: 'Wisdom, prosperity, spiritual growth, and good fortune.',
    color: '#FFD700',
    chakra: 'Third Eye',
  },
  Venus: {
    primary: 'Diamond',
    benefits: 'Love, luxury, artistic talent, and harmonious relationships.',
    color: '#B9F2FF',
    chakra: 'Heart',
  },
  Saturn: {
    primary: 'Blue Sapphire',
    benefits: 'Discipline, focus, karmic balance, and long-term stability.',
    color: '#0F52BA',
    chakra: 'Throat',
  },
  Rahu: {
    primary: 'Hessonite Garnet',
    benefits: 'Ambition, unconventional success, and breaking limiting patterns.',
    color: '#D2691E',
    chakra: 'Root',
  },
  Ketu: {
    primary: "Cat's Eye",
    benefits: 'Spiritual insight, detachment from material worries, and intuition.',
    color: '#8B7355',
    chakra: 'Crown',
  },
};

const SIGN_GEMSTONES = {
  Aries: ['Red Coral', 'Bloodstone', 'Carnelian'],
  Taurus: ['Diamond', 'Emerald', 'Rose Quartz'],
  Gemini: ['Emerald', 'Agate', 'Citrine'],
  Cancer: ['Pearl', 'Moonstone', 'Ruby'],
  Leo: ['Ruby', 'Peridot', 'Amber'],
  Virgo: ['Emerald', 'Sapphire', 'Jade'],
  Libra: ['Diamond', 'Opal', 'Lapis Lazuli'],
  Scorpio: ['Red Coral', 'Topaz', 'Obsidian'],
  Sagittarius: ['Yellow Sapphire', 'Turquoise', 'Amethyst'],
  Capricorn: ['Blue Sapphire', 'Garnet', 'Onyx'],
  Aquarius: ['Blue Sapphire', 'Amethyst', 'Aquamarine'],
  Pisces: ['Yellow Sapphire', 'Pearl', 'Amethyst'],
};

const ELEMENT_GEMSTONES = {
  Fire: ['Ruby', 'Carnelian', 'Red Jasper'],
  Earth: ['Emerald', 'Jade', 'Smoky Quartz'],
  Air: ['Diamond', 'Citrine', 'Blue Lace Agate'],
  Water: ['Pearl', 'Moonstone', 'Aquamarine'],
};

const LIFE_PATH_GEMSTONES = {
  1: { stone: 'Ruby', trait: 'Leadership and independence' },
  2: { stone: 'Pearl', trait: 'Harmony and cooperation' },
  3: { stone: 'Yellow Sapphire', trait: 'Creativity and joy' },
  4: { stone: 'Blue Sapphire', trait: 'Stability and discipline' },
  5: { stone: 'Emerald', trait: 'Freedom and adaptability' },
  6: { stone: 'Diamond', trait: 'Love and responsibility' },
  7: { stone: "Cat's Eye", trait: 'Spirituality and introspection' },
  8: { stone: 'Blue Sapphire', trait: 'Power and achievement' },
  9: { stone: 'Red Coral', trait: 'Compassion and humanitarianism' },
  11: { stone: 'Moonstone', trait: 'Intuition and inspiration' },
  22: { stone: 'Yellow Sapphire', trait: 'Master builder energy' },
  33: { stone: 'Pearl', trait: 'Healing and teaching' },
};

function reduceNumber(num) {
  while (num > 9 && num !== 11 && num !== 22 && num !== 33) {
    num = String(num)
      .split('')
      .reduce((sum, digit) => sum + Number(digit), 0);
  }
  return num;
}

function getSunSign(month, day) {
  for (const sign of ZODIAC_SIGNS) {
    const [[startMonth, startDay], [endMonth, endDay]] = sign.dates;
    if (startMonth === endMonth) {
      if (month === startMonth && day >= startDay && day <= endDay) return sign;
    } else if (startMonth > endMonth) {
      if (
        (month === startMonth && day >= startDay) ||
        (month === endMonth && day <= endDay)
      ) {
        return sign;
      }
    } else if (
      (month === startMonth && day >= startDay) ||
      (month === endMonth && day <= endDay) ||
      (month > startMonth && month < endMonth)
    ) {
      return sign;
    }
  }
  return ZODIAC_SIGNS[0];
}

function getLifePathNumber(year, month, day) {
  const total = reduceNumber(
    reduceNumber(year) + reduceNumber(month) + reduceNumber(day)
  );
  return total;
}

function getBirthDayNumber(day) {
  return reduceNumber(day);
}

function parseTime(timeStr) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return { hours: hours || 0, minutes: minutes || 0 };
}

function getAscendantSign(sunSign, hours, minutes, longitudeOffset = 0) {
  const signIndex = ZODIAC_SIGNS.findIndex((s) => s.name === sunSign.name);
  const totalMinutes = hours * 60 + minutes + longitudeOffset * 4;
  const signOffset = Math.floor(totalMinutes / 120) % 12;
  const ascIndex = (signIndex + signOffset) % 12;
  return ZODIAC_SIGNS[ascIndex];
}

function estimateLongitude(place) {
  const cities = {
    mumbai: 72.8,
    delhi: 77.2,
    bangalore: 77.6,
    chennai: 80.3,
    kolkata: 88.4,
    hyderabad: 78.5,
    pune: 73.9,
    jaipur: 75.8,
    london: -0.1,
    'new york': -74.0,
    'los angeles': -118.2,
    chicago: -87.6,
    toronto: -79.4,
    sydney: 151.2,
    melbourne: 144.9,
    dubai: 55.3,
    singapore: 103.8,
    tokyo: 139.7,
    paris: 2.3,
    berlin: 13.4,
  };

  const normalized = place.toLowerCase().trim();
  for (const [city, lon] of Object.entries(cities)) {
    if (normalized.includes(city)) return lon;
  }

  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash + normalized.charCodeAt(i) * (i + 1)) % 360;
  }
  return hash - 180;
}

function getMoonSign(sunSign, day, month) {
  const signIndex = ZODIAC_SIGNS.findIndex((s) => s.name === sunSign.name);
  const offset = (day + month) % 12;
  return ZODIAC_SIGNS[(signIndex + offset) % 12];
}

function buildGemstoneRecommendation(entry, weight, reason) {
  let planetInfo = null;
  let stoneName = entry;

  if (typeof entry === 'string') {
    planetInfo = Object.values(PLANET_GEMSTONES).find((p) => p.primary === entry) || null;
    stoneName = entry;
  } else if (entry && typeof entry === 'object') {
    planetInfo = entry;
    stoneName = entry.primary;
  }

  const benefits =
    planetInfo?.benefits || 'Supports balance and positive energy aligned with your chart.';

  return {
    name: stoneName,
    weight,
    reason,
    benefits,
    color: planetInfo?.color || '#888888',
    chakra: planetInfo?.chakra || 'Heart',
  };
}

function dedupeRecommendations(recommendations) {
  const seen = new Set();
  return recommendations.filter((rec) => {
    if (seen.has(rec.name)) return false;
    seen.add(rec.name);
    return true;
  });
}

export function generateBirthChart({ dateOfBirth, timeOfBirth, placeOfBirth, name }) {
  const [year, month, day] = dateOfBirth.split('-').map(Number);
  const { hours, minutes } = parseTime(timeOfBirth);
  const longitude = estimateLongitude(placeOfBirth);

  const sunSign = getSunSign(month, day);
  const moonSign = getMoonSign(sunSign, day, month);
  const ascendant = getAscendantSign(sunSign, hours, minutes, longitude);
  const lifePath = getLifePathNumber(year, month, day);
  const birthDay = getBirthDayNumber(day);

  const lifePathInfo = LIFE_PATH_GEMSTONES[lifePath] || LIFE_PATH_GEMSTONES[reduceNumber(lifePath)];

  const recommendations = dedupeRecommendations([
    buildGemstoneRecommendation(
      PLANET_GEMSTONES[sunSign.ruler],
      'Primary',
      `Ruling planet of your Sun sign (${sunSign.name})`
    ),
    buildGemstoneRecommendation(
      PLANET_GEMSTONES[moonSign.ruler],
      'Primary',
      `Ruling planet of your Moon sign (${moonSign.name})`
    ),
    buildGemstoneRecommendation(
      PLANET_GEMSTONES[ascendant.ruler],
      'Secondary',
      `Ruling planet of your Ascendant (${ascendant.name})`
    ),
    buildGemstoneRecommendation(
      { ...PLANET_GEMSTONES[sunSign.ruler], primary: SIGN_GEMSTONES[sunSign.name][0] },
      'Secondary',
      `Traditional gemstone for ${sunSign.name}`
    ),
    buildGemstoneRecommendation(
      SIGN_GEMSTONES[sunSign.name][1],
      'Supportive',
      `Secondary sign stone for ${sunSign.name}`
    ),
    buildGemstoneRecommendation(
      ELEMENT_GEMSTONES[sunSign.element][0],
      'Supportive',
      `Element stone for ${sunSign.element} signs`
    ),
    buildGemstoneRecommendation(
      lifePathInfo.stone,
      'Numerology',
      `Life Path ${lifePath}: ${lifePathInfo.trait}`
    ),
    buildGemstoneRecommendation(
      PLANET_GEMSTONES[sunSign.ruler].primary,
      'Birth Day',
      `Birth day number ${birthDay} resonance`
    ),
  ]).slice(0, 6);

  return {
    name: name || 'Seeker',
    birthDetails: {
      dateOfBirth,
      timeOfBirth,
      placeOfBirth,
      longitude: Math.round(longitude * 10) / 10,
    },
    chart: {
      sunSign: { ...sunSign, type: 'Sun' },
      moonSign: { ...moonSign, type: 'Moon' },
      ascendant: { ...ascendant, type: 'Ascendant' },
      lifePathNumber: lifePath,
      birthDayNumber: birthDay,
      element: sunSign.element,
    },
    recommendations,
    summary: `Based on your birth chart, ${name ? `${name} is` : 'you are'} a ${sunSign.name} Sun with ${moonSign.name} Moon and ${ascendant.name} rising. Your Life Path number is ${lifePath}. The gemstones below are selected to harmonize with your planetary rulers, zodiac element, and numerological profile.`,
  };
}

export { ZODIAC_SIGNS, PLANET_GEMSTONES };
