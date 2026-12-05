const { addonBuilder, serveHTTP } = require('stremio-addon-sdk');

// ====================== HOLIDAY EPISODES ======================
// Organized by show; the catalog is sorted by show name, then by year.
// All IMDb IDs verified against imdb.com
const holidayShows = [
  {
    show: 'The Simpsons',
    episodes: [
      { id: 'tt0348034', name: 'Simpsons Roasting on an Open Fire', year: 1989 },
      { id: 'tt0701168', name: 'Marge Be Not Proud', year: 1995 },
      { id: 'tt0701176', name: 'Miracle on Evergreen Terrace', year: 1997 },
      { id: 'tt0701101', name: 'Grift of the Magi', year: 1999 },
      { id: 'tt0789632', name: "'Tis the Fifteenth Season", year: 2003 },
      { id: 'tt0782576', name: 'Simpsons Christmas Stories', year: 2005 },
      { id: 'tt1628667', name: 'The Fight Before Christmas', year: 2010 },
      { id: 'tt2107521', name: 'Holidays of Future Passed', year: 2011 },
      { id: 'tt0762498', name: "Skinner's Sense of Snow", year: 2000 },
      { id: 'tt2930952', name: 'White Christmas Blues', year: 2013 },
      { id: 'tt4130168', name: "I Won't Be Home for Christmas", year: 2014 },
      { id: 'tt8730968', name: "'Tis the 30th Season", year: 2018 },
      { id: 'tt13394880', name: 'A Springfield Summer Christmas for Christmas', year: 2020 }
    ]
  },
  {
    show: 'Futurama',
    episodes: [
      { id: 'tt0584465', name: 'Xmas Story', year: 1999 },
      { id: 'tt0584429', name: 'A Tale of Two Santas', year: 2001 }
    ]
  },
  {
    show: 'South Park',
    episodes: [
      { id: 'tt0705945', name: 'Mr. Hankey, the Christmas Poo', year: 1997 },
      { id: 'tt0705942', name: 'Merry Christmas Charlie Manson!', year: 1998 },
      { id: 'tt0705944', name: "Mr. Hankey's Christmas Classics", year: 1999 },
      { id: 'tt0705892', name: 'A Very Crappy Christmas', year: 2000 },
      { id: 'tt0766085', name: 'Red Sleigh Down', year: 2002 },
      { id: 'tt0705984', name: 'Woodland Critter Christmas', year: 2004 },
      { id: 'tt3959654', name: '#HappyHolograms', year: 2014 },
      { id: 'tt0705936', name: "It's Christmas in Canada", year: 2003 },
      { id: 'tt6647832', name: 'Christmas Snow', year: 2019 }
    ]
  },
  {
    show: 'Friends',
    episodes: [
      { id: 'tt0583630', name: 'The One with the Monkey', year: 1994 },
      { id: 'tt0583652', name: 'The One with All the Thanksgivings', year: 1998 },
      { id: 'tt0583613', name: 'The One with the Holiday Armadillo', year: 2000 },
      { id: 'tt0583518', name: 'The One with Christmas in Tulsa', year: 2002 },
      { id: 'tt0583594', name: "The One with Ross's Step Forward", year: 2001 }
    ]
  },
  {
    show: 'The Office',
    episodes: [
      { id: 'tt0664513', name: 'Christmas Party', year: 2005 },
      { id: 'tt0908674', name: 'A Benihana Christmas', year: 2006 },
      { id: 'tt1548747', name: 'Secret Santa', year: 2009 },
      { id: 'tt1752584', name: 'Classy Christmas', year: 2010 },
      { id: 'tt2514850', name: 'Dwight Christmas', year: 2012 },
      { id: 'tt1248733', name: 'Moroccan Christmas', year: 2008 },
      { id: 'tt2113519', name: 'Christmas Wishes', year: 2011 }
    ]
  },
  {
    show: 'Seinfeld',
    episodes: [
      { id: 'tt0697752', name: 'The Pick', year: 1992 },
      { id: 'tt0697790', name: 'The Strike (Festivus)', year: 1997 }
    ]
  },
  {
    show: 'How I Met Your Mother',
    episodes: [
      { id: 'tt0904645', name: 'How Lily Stole Christmas', year: 2006 },
      { id: 'tt1256172', name: 'Little Minnesota', year: 2008 },
      { id: 'tt2121966', name: 'Symphony of Illumination', year: 2011 },
      { id: 'tt1256174', name: 'Three Days of Snow', year: 2009 }
    ]
  },
  {
    show: 'Modern Family',
    episodes: [
      { id: 'tt1536241', name: 'Undeck the Halls', year: 2009 },
      { id: 'tt2096098', name: 'Express Christmas', year: 2011 },
      { id: 'tt3335562', name: 'The Old Man & the Tree', year: 2013 },
      { id: 'tt5209922', name: 'White Christmas', year: 2015 },
      { id: 'tt11248100', name: 'The Last Christmas', year: 2019 }
    ]
  },
  {
    show: 'Parks and Recreation',
    episodes: [
      { id: 'tt1545370', name: 'Christmas Scandal', year: 2009 },
      { id: 'tt2113422', name: 'Citizen Knope', year: 2011 },
      { id: 'tt2466936', name: 'Ron and Diane', year: 2012 }
    ]
  },
  {
    show: 'Community',
    episodes: [
      { id: 'tt1559103', name: 'Comparative Religion', year: 2009 },
      { id: 'tt1640854', name: "Abed's Uncontrollable Christmas", year: 2010 },
      { id: 'tt2105238', name: 'Regional Holiday Music', year: 2011 }
    ]
  },
  {
    show: 'Family Guy',
    episodes: [
      { id: 'tt0576913', name: "A Very Special Family Guy Freakin' Christmas", year: 2001 },
      { id: 'tt1710689', name: 'Road to the North Pole', year: 2010 },
      { id: 'tt2443942', name: 'Jesus, Mary and Joseph!', year: 2012 },
      { id: 'tt6019446', name: 'How the Griffin Stole Christmas', year: 2016 },
      { id: 'tt3358430', name: 'Christmas Guy', year: 2013 },
      { id: 'tt7480026', name: "Don't Be a Dickens At Christmas", year: 2017 },
      { id: 'tt11312594', name: 'Christmas Is Coming', year: 2019 },
      { id: 'tt16091638', name: 'Christmas Crime', year: 2021 }
    ]
  },
  {
    show: 'American Dad!',
    episodes: [
      { id: 'tt1555452', name: "Rapture's Delight", year: 2009 },
      { id: 'tt0920930', name: 'The Best Christmas Story Never Told', year: 2006 },
      { id: 'tt2543690', name: 'Minstrel Krampus', year: 2013 },
      { id: 'tt1156640', name: 'The Most Adequate Christmas Ever', year: 2007 },
      { id: 'tt4132636', name: 'Dreaming of a White Porsche Christmas', year: 2014 },
      { id: 'tt7786664', name: 'Santa, Schmanta', year: 2017 },
      { id: 'tt34821192', name: 'Nasty Christmas', year: 2024 }
    ]
  },
  {
    show: 'King of the Hill',
    episodes: [
      { id: 'tt0620291', name: 'Pretty, Pretty Dresses', year: 1998 },
      { id: 'tt0620188', name: "'Twas the Nut Before Christmas", year: 2000 }
    ]
  },
  {
    show: "Bob's Burgers",
    episodes: [
      { id: 'tt2531554', name: 'God Rest Ye Merry Gentle-Mannequins', year: 2012 },
      { id: 'tt7635808', name: 'The Bleakening', year: 2017 },
      { id: 'tt3379840', name: 'Christmas in the Car', year: 2013 },
      { id: 'tt11282118', name: 'Have Yourself a Maily Linda Christmas', year: 2019 },
      { id: 'tt16091568', name: "Gene's Christmas Break", year: 2021 },
      { id: 'tt23708680', name: 'The Plight Before Christmas', year: 2022 },
      { id: 'tt29804427', name: 'The Nightmare 2 Days Before Christmas', year: 2023 },
      { id: 'tt34791042', name: 'Dog Christmas Day After Afternoon', year: 2024 }
    ]
  },
  {
    show: "It's Always Sunny in Philadelphia",
    episodes: [
      { id: 'tt1478620', name: 'A Very Sunny Christmas', year: 2009 }
    ]
  },
  {
    show: '30 Rock',
    episodes: [
      { id: 'tt1001594', name: 'Ludachristmas', year: 2007 },
      { id: 'tt1248348', name: 'Christmas Special', year: 2008 },
      { id: 'tt1540153', name: 'Secret Santa', year: 2009 },
      { id: 'tt1635807', name: 'Christmas Attack Zone', year: 2010 }
    ]
  },
  {
    show: 'The Office (UK)',
    episodes: [
      { id: 'tt0664502', name: 'Christmas Special: Part 1', year: 2003 },
      { id: 'tt0664503', name: 'Christmas Special: Part 2', year: 2003 }
    ]
  },
  {
    show: 'MAS*H',
    episodes: [
      { id: 'tt0638290', name: 'Dear Sis', year: 1978 },
      { id: 'tt0638292', name: 'Death Takes a Holiday', year: 1980 },
      { id: 'tt0638236', name: "'Twas the Day After Christmas", year: 1981 }
    ]
  },
  {
    show: 'The West Wing',
    episodes: [
      { id: 'tt0745635', name: 'In Excelsis Deo', year: 1999 }
    ]
  },
  {
    show: 'Buffy the Vampire Slayer',
    episodes: [
      { id: 'tt0533387', name: 'Amends', year: 1998 }
    ]
  },
  {
    show: 'Frasier',
    episodes: [
      { id: 'tt0582453', name: 'Miracle on Third or Fourth Street', year: 1993 },
      { id: 'tt0582452', name: 'Merry Christmas, Mrs. Moskowitz', year: 1998 },
      { id: 'tt0582473', name: 'Perspectives on Christmas', year: 1997 },
      { id: 'tt0582526', name: 'The Fight Before Christmas', year: 1999 },
      { id: 'tt0582450', name: 'Mary Christmas', year: 2000 },
      { id: 'tt0582425', name: 'High Holidays', year: 2003 }
    ]
  },
  {
    show: 'Scrubs',
    episodes: [
      { id: 'tt0696619', name: 'My Own Personal Jesus', year: 2001 }
    ]
  },
  {
    show: 'Doctor Who',
    episodes: [
      { id: 'tt1672218', name: 'A Christmas Carol', year: 2010 },
      { id: 'tt0562994', name: 'The Christmas Invasion', year: 2005 },
      { id: 'tt1061123', name: 'Voyage of the Damned', year: 2007 },
      { id: 'tt2380513', name: 'The Snowmen', year: 2012 },
      { id: 'tt2986512', name: 'The Time of the Doctor', year: 2013 },
      { id: 'tt4050552', name: 'Last Christmas', year: 2014 },
      { id: 'tt6968542', name: 'Twice Upon a Time', year: 2017 },
      { id: 'tt28289422', name: 'The Church on Ruby Road', year: 2023 }
    ]
  },
  {
    show: 'The O.C.',
    episodes: [
      { id: 'tt0663865', name: 'The Best Chrismukkah Ever', year: 2003 }
    ]
  },
  {
    show: 'New Girl',
    episodes: [
      { id: 'tt2125218', name: 'The 23rd', year: 2011 },
      { id: 'tt2544546', name: 'Santa', year: 2012 },
      { id: 'tt4232492', name: 'LAXmas', year: 2014 },
      { id: 'tt6212520', name: 'Christmas Eve Eve', year: 2016 }
    ]
  },
  {
    show: 'Rugrats',
    episodes: [
      { id: 'tt1151694', name: 'The Santa Experience', year: 1992 },
      { id: 'tt1315163', name: 'Angelica Orders Out/Let It Snow', year: 1997 }
    ]
  },
  {
    show: 'Hey Arnold!',
    episodes: [
      { id: 'tt0600738', name: "Arnold's Christmas", year: 1996 }
    ]
  },
  {
    show: 'SpongeBob SquarePants',
    episodes: [
      { id: 'tt0707305', name: 'Christmas Who?', year: 2000 },
      { id: 'tt14514044', name: "SpongeBob's Road to Christmas", year: 2021 },
      { id: 'tt2476918', name: "It's a SpongeBob Christmas!", year: 2012 },
      { id: 'tt31227920', name: "Sandy's Country Christmas", year: 2024 }
    ]
  },
  {
    show: 'Brooklyn Nine-Nine',
    episodes: [
      { id: 'tt3277264', name: 'Christmas', year: 2013 },
      { id: 'tt4371314', name: 'Yippie Kayak', year: 2015 }
    ]
  },
  {
    show: 'The Big Bang Theory',
    episodes: [
      { id: 'tt1256021', name: 'The Bath Item Gift Hypothesis', year: 2008 },
      { id: 'tt2559784', name: 'The Santa Simulation', year: 2012 },
      { id: 'tt6320950', name: 'The Holiday Summation', year: 2017 }
    ]
  },
  {
    show: 'The X-Files',
    episodes: [
      { id: 'tt0751138', name: 'How the Ghosts Stole Christmas', year: 1998 },
      { id: 'tt0751090', name: 'Christmas Carol', year: 1997 }
    ]
  },
  {
    show: 'Married... with Children',
    episodes: [
      { id: 'tt0642303', name: "It's a Bundyful Life (Part 1)", year: 1989 },
      { id: 'tt0642304', name: "It's a Bundyful Life (Part 2)", year: 1989 },
      { id: 'tt0642248', name: 'Christmas', year: 1992 }
    ]
  }
];

function formatShowEpisodes(group) {
  return group.episodes
    .slice()
    .sort((a, b) => a.year - b.year)
    .map(e => ({
      id: e.id,
      name: `${group.show} - ${e.name}`,
      year: e.year,
      isEpisode: true
    }));
}

// Flat list: shows alphabetized, episodes within each show sorted by year
const holidayEpisodes = holidayShows
  .slice()
  .sort((a, b) => a.show.localeCompare(b.show))
  .flatMap(formatShowEpisodes);

// ====================== CHRISTMAS MOVIES ======================
const christmasMovies = [
  { id: 'tt0026972', name: 'Scrooge (1935)', year: 1935 },
  { id: 'tt0029992', name: 'A Christmas Carol (1938)', year: 1938 },
  { id: 'tt0032247', name: 'Beyond Christmas (Beyond Tomorrow)', year: 1940 },
  { id: 'tt0032981', name: 'Remember the Night', year: 1940 },
  { id: 'tt0033045', name: 'The Shop Around the Corner', year: 1940 },
  { id: 'tt0034862', name: 'Holiday Inn', year: 1942 },
  { id: 'tt0033874', name: 'The Man Who Came to Dinner', year: 1942 },
  { id: 'tt0037059', name: 'Meet Me in St. Louis', year: 1944 },
  { id: 'tt0037595', name: 'Christmas in Connecticut', year: 1945 },
  { id: 'tt0038650', name: "It's a Wonderful Life", year: 1946 },
  { id: 'tt0039502', name: 'It Happened on Fifth Avenue', year: 1947 },
  { id: 'tt0039628', name: 'Miracle on 34th Street', year: 1947 },
  { id: 'tt0039190', name: "The Bishop's Wife", year: 1947 },
  { id: 'tt0041257', name: 'Come to the Stable', year: 1949 },
  { id: 'tt0041473', name: 'Holiday Affair', year: 1949 },
  { id: 'tt0044008', name: 'Scrooge (1951)', year: 1951 },
  { id: 'tt0043733', name: 'The Lemon Drop Kid', year: 1951 },
  { id: 'tt0047673', name: 'White Christmas', year: 1954 },
  { id: 'tt0048801', name: "We're No Angels", year: 1955 },
  { id: 'tt0066344', name: 'Scrooge (1970)', year: 1970 },
  { id: 'tt0067209', name: 'The Homecoming: A Christmas Story', year: 1971 },
  { id: 'tt0068720', name: 'The House Without a Christmas Tree', year: 1972 },
  { id: 'tt0071222', name: 'Black Christmas', year: 1974 },
  { id: 'tt0085334', name: 'A Christmas Story', year: 1983 },
  { id: 'tt0086465', name: 'Trading Places', year: 1983 },
  { id: 'tt0087056', name: 'A Christmas Carol (1984)', year: 1984 },
  { id: 'tt0087363', name: 'Gremlins', year: 1984 },
  { id: 'tt0089731', name: 'One Magic Christmas', year: 1985 },
  { id: 'tt0089961', name: 'Santa Claus: The Movie', year: 1985 },
  { id: 'tt0090683', name: 'Babes in Toyland (1986)', year: 1986 },
  { id: 'tt0093409', name: 'Lethal Weapon', year: 1987 },
  { id: 'tt0095016', name: 'Die Hard', year: 1988 },
  { id: 'tt0095107', name: 'Ernest Saves Christmas', year: 1988 },
  { id: 'tt0096061', name: 'Scrooged', year: 1988 },
  { id: 'tt0097958', name: "National Lampoon's Christmas Vacation", year: 1989 },
  { id: 'tt0098115', name: 'Prancer', year: 1989 },
  { id: 'tt0099423', name: 'Die Hard 2', year: 1990 },
  { id: 'tt0099785', name: 'Home Alone', year: 1990 },
  { id: 'tt0101301', name: 'All I Want for Christmas', year: 1991 },
  { id: 'tt0103776', name: 'Batman Returns', year: 1992 },
  { id: 'tt0104431', name: 'Home Alone 2: Lost in New York', year: 1992 },
  { id: 'tt0104940', name: 'The Muppet Christmas Carol', year: 1992 },
  { id: 'tt0107688', name: 'The Nightmare Before Christmas', year: 1993 },
  { id: 'tt0110527', name: 'Miracle on 34th Street (1994)', year: 1994 },
  { id: 'tt0110538', name: 'Mixed Nuts', year: 1994 },
  { id: 'tt0110955', name: 'The Ref', year: 1994 },
  { id: 'tt0111070', name: 'The Santa Clause', year: 1994 },
  { id: 'tt0111477', name: 'Trapped in Paradise', year: 1994 },
  { id: 'tt0114924', name: 'While You Were Sleeping', year: 1995 },
  { id: 'tt0116705', name: 'Jingle All the Way', year: 1996 },
  { id: 'tt0116908', name: 'The Long Kiss Goodnight', year: 1996 },
  { id: 'tt0117372', name: "The Preacher's Wife", year: 1996 },
  { id: 'tt0155753', name: "I'll Be Home for Christmas", year: 1998 },
  { id: 'tt0141109', name: 'Jack Frost (1998)', year: 1998 },
  { id: 'tt0216621', name: 'A Christmas Carol (1999)', year: 1999 },
  { id: 'tt0170016', name: 'How the Grinch Stole Christmas', year: 2000 },
  { id: 'tt0218967', name: 'The Family Man', year: 2000 },
  { id: 'tt0304669', name: 'The Santa Clause 2', year: 2002 },
  { id: 'tt0307987', name: 'Bad Santa', year: 2003 },
  { id: 'tt0319343', name: 'Elf', year: 2003 },
  { id: 'tt0314331', name: 'Love Actually', year: 2003 },
  { id: 'tt0388419', name: 'Christmas with the Kranks', year: 2004 },
  { id: 'tt0252028', name: 'Surviving Christmas', year: 2004 },
  { id: 'tt0338348', name: 'The Polar Express', year: 2004 },
  { id: 'tt0433400', name: 'Just Friends', year: 2005 },
  { id: 'tt0373469', name: 'Kiss Kiss Bang Bang', year: 2005 },
  { id: 'tt0356680', name: 'The Family Stone', year: 2005 },
  { id: 'tt0790604', name: 'Deck the Halls', year: 2006 },
  { id: 'tt0457939', name: 'The Holiday', year: 2006 },
  { id: 'tt0762121', name: 'The Nativity Story', year: 2006 },
  { id: 'tt0452681', name: 'The Santa Clause 3: The Escape Clause', year: 2006 },
  { id: 'tt0488658', name: 'Unaccompanied Minors', year: 2006 },
  { id: 'tt0486583', name: 'Fred Claus', year: 2007 },
  { id: 'tt0937375', name: 'This Christmas', year: 2007 },
  { id: 'tt0993789', name: 'A Christmas Tale', year: 2008 },
  { id: 'tt0369436', name: 'Four Christmases', year: 2008 },
  { id: 'tt1151915', name: 'Nothing Like the Holidays', year: 2008 },
  { id: 'tt1067106', name: 'A Christmas Carol (2009)', year: 2009 },
  { id: 'tt1401143', name: 'Rare Exports: A Christmas Tale', year: 2010 },
  { id: 'tt1430607', name: 'Arthur Christmas', year: 2011 },
  { id: 'tt1446192', name: 'Rise of the Guardians', year: 2012 },
  { id: 'tt2083355', name: 'The Best Man Holiday', year: 2013 },
  { id: 'tt3688406', name: 'A Christmas Horror Story', year: 2015 },
  { id: 'tt2402927', name: 'Carol', year: 2015 },
  { id: 'tt3850590', name: 'Krampus', year: 2015 },
  { id: 'tt2279339', name: 'Love the Coopers', year: 2015 },
  { id: 'tt3530002', name: 'The Night Before', year: 2015 },
  { id: 'tt4649416', name: 'Almost Christmas', year: 2016 },
  { id: 'tt1798603', name: 'Bad Santa 2', year: 2016 },
  { id: 'tt4443658', name: 'Better Watch Out', year: 2016 },
  { id: 'tt1711525', name: 'Office Christmas Party', year: 2016 },
  { id: 'tt6359956', name: 'A Bad Moms Christmas', year: 2017 },
  { id: 'tt7608418', name: 'A Christmas Prince', year: 2017 },
  { id: 'tt6433880', name: 'Anna and the Apocalypse', year: 2017 },
  { id: 'tt5657846', name: "Daddy's Home 2", year: 2017 },
  { id: 'tt6225520', name: 'The Man Who Invented Christmas', year: 2017 },
  { id: 'tt4587656', name: 'The Star', year: 2017 },
  { id: 'tt8709036', name: 'A Christmas Prince: The Royal Wedding', year: 2018 },
  { id: 'tt2990140', name: 'The Christmas Chronicles', year: 2018 },
  { id: 'tt2709692', name: 'The Grinch', year: 2018 },
  { id: 'tt8954732', name: 'The Princess Switch', year: 2018 },
  { id: 'tt10006006', name: 'A Christmas Prince: The Royal Baby', year: 2019 },
  { id: 'tt8510488', name: 'Holiday in the Wild', year: 2019 },
  { id: 'tt4729430', name: 'Klaus', year: 2019 },
  { id: 'tt8623904', name: 'Last Christmas', year: 2019 },
  { id: 'tt1950235', name: 'Let It Snow', year: 2019 },
  { id: 'tt5097410', name: 'Noelle', year: 2019 },
  { id: 'tt10060094', name: 'The Knight Before Christmas', year: 2019 },
  { id: 'tt11681250', name: 'Godmothered', year: 2020 },
  { id: 'tt8522006', name: 'Happiest Season', year: 2020 },
  { id: 'tt9866072', name: 'Holidate', year: 2020 },
  { id: 'tt7736496', name: 'Jingle Jangle: A Christmas Journey', year: 2020 },
  { id: 'tt11057644', name: 'The Christmas Chronicles: Part Two', year: 2020 },
  { id: 'tt11199410', name: 'The Princess Switch: Switched Again', year: 2020 },
  { id: 'tt10310140', name: 'Fatman', year: 2020 },
  { id: 'tt11540284', name: '8-Bit Christmas', year: 2021 },
  { id: 'tt10187208', name: 'A Boy Called Christmas', year: 2021 },
  { id: 'tt13070602', name: 'A Castle for Christmas', year: 2021 },
  { id: 'tt11012066', name: 'Home Sweet Home Alone', year: 2021 },
  { id: 'tt10752004', name: 'Love Hard', year: 2021 },
  { id: 'tt11628854', name: 'Silent Night', year: 2021 },
  { id: 'tt14315756', name: 'Single All the Way', year: 2021 },
  { id: 'tt14731142', name: 'The Princess Switch 3: Romancing the Star', year: 2021 },
  { id: 'tt17220704', name: 'A Christmas Story Christmas', year: 2022 },
  { id: 'tt14715170', name: 'Falling for Christmas', year: 2022 },
  { id: 'tt20917338', name: 'Scrooge: A Christmas Carol', year: 2022 },
  { id: 'tt10999120', name: 'Spirited', year: 2022 },
  { id: 'tt12003946', name: 'Violent Night', year: 2022 },
  { id: 'tt7038762', name: 'Best. Christmas. Ever!', year: 2023 },
  { id: 'tt21328106', name: 'Candy Cane Lane', year: 2023 },
  { id: 'tt5608166', name: 'Dashing Through the Snow', year: 2023 },
  { id: 'tt14227048', name: 'Family Switch', year: 2023 },
  { id: 'tt24429218', name: 'Genie', year: 2023 },
  { id: 'tt14849194', name: 'The Holdovers', year: 2023 },
  { id: 'tt21382296', name: 'Carry-On', year: 2024 },
  { id: 'tt2396431', name: 'Dear Santa', year: 2024 },
  { id: 'tt32359447', name: 'Hot Frosty', year: 2024 },
  { id: 'tt20502488', name: 'Meet Me Next Christmas', year: 2024 },
  { id: 'tt31022050', name: 'Our Little Secret', year: 2024 },
  { id: 'tt14948432', name: 'Red One', year: 2024 },
  { id: 'tt2347285', name: 'The Best Christmas Pageant Ever', year: 2024 },
  { id: 'tt32368345', name: 'The Merry Gentlemen', year: 2024 },
  { id: 'tt14855468', name: 'That Christmas', year: 2024 },
  { id: 'tt34992378', name: 'A Merry Little Ex-Mas', year: 2025 },
  { id: 'tt31998881', name: 'Oh. What. Fun.', year: 2025 },
  { id: 'tt34276058', name: 'The Family Plan 2', year: 2025 }
];

// ====================== CHRISTMAS SPECIALS ======================
const christmasSpecials = [
  { id: 'tt0123179', name: "Mister Magoo's Christmas Carol", year: 1962 },
  { id: 'tt0059026', name: 'A Charlie Brown Christmas', year: 1965 },
  { id: 'tt0060345', name: 'How the Grinch Stole Christmas!', year: 1966 },
  { id: 'tt0068373', name: 'A Christmas Carol (1971)', year: 1971 },
  { id: 'tt1587526', name: 'Festival of Family Classics: A Christmas Tree', year: 1972 },
  { id: 'tt0297017', name: 'The Bear Who Slept Through Christmas', year: 1973 },
  { id: 'tt0182015', name: 'A Cosmic Christmas', year: 1977 },
  { id: 'tt0075988', name: "Emmet Otter's Jug-Band Christmas", year: 1977 },
  { id: 'tt0193163', name: 'A Flintstone Christmas', year: 1977 },
  { id: 'tt0331217', name: 'Christmas Eve on Sesame Street', year: 1978 },
  { id: 'tt0078281', name: 'The Small One', year: 1978 },
  { id: 'tt1146433', name: 'A Chipmunk Christmas', year: 1981 },
  { id: 'tt0084701', name: 'The Snowman', year: 1982 },
  { id: 'tt0085936', name: "Mickey's Christmas Carol", year: 1983 },
  { id: 'tt0276016', name: 'He-Man and She-Ra: A Christmas Special', year: 1985 },
  { id: 'tt0099263', name: "Jim Henson's The Christmas Toy", year: 1986 },
  { id: 'tt0302596', name: 'A Garfield Christmas Special', year: 1987 },
  { id: 'tt0251282', name: 'A Muppet Family Christmas', year: 1987 },
  { id: 'tt0272045', name: 'Claymation Christmas Celebration', year: 1987 },
  { id: 'tt0094754', name: "Blackadder's Christmas Carol", year: 1988 },
  { id: 'tt0251640', name: "Christmas at Pee-wee's Playhouse", year: 1988 },
  { id: 'tt0103272', name: 'A Wish for Wings That Work', year: 1991 },
  { id: 'tt0180691', name: 'Father Christmas', year: 1991 },
  { id: 'tt0220159', name: 'Winnie the Pooh and Christmas Too', year: 1991 },
  { id: 'tt0106973', name: 'Frosty Returns', year: 1992 },
  { id: 'tt0104534', name: "It's Christmastime Again, Charlie Brown", year: 1992 },
  { id: 'tt0356140', name: 'The Town Santa Forgot', year: 1993 },
  { id: 'tt0116189', name: 'Elmo Saves Christmas', year: 1996 },
  { id: 'tt0133372', name: "Annabelle's Wish", year: 1997 },
  { id: 'tt0118692', name: 'Beauty and the Beast: The Enchanted Christmas', year: 1997 },
  { id: 'tt0219086', name: 'Robbie the Reindeer: Hooves of Fire', year: 1999 },
  { id: 'tt0238414', name: "Mickey's Once Upon a Christmas", year: 1999 },
  { id: 'tt0227173', name: 'Olive, the Other Reindeer', year: 1999 },
  { id: 'tt0268948', name: "Arthur's Perfect Christmas", year: 2000 },
  { id: 'tt0267536', name: 'Grandma Got Run Over by a Reindeer', year: 2000 },
  { id: 'tt0300195', name: "Mickey's Magical Christmas: Snowed in at the House of Mouse", year: 2001 },
  { id: 'tt0293913', name: 'Rudolph the Red-Nosed Reindeer and the Island of Misfit Toys', year: 2001 },
  { id: 'tt0358103', name: 'Santa, Baby!', year: 2001 },
  { id: 'tt0387301', name: 'I Want a Dog for Christmas, Charlie Brown', year: 2003 },
  { id: 'tt0347394', name: 'Robbie the Reindeer: Legend of the Lost Tribe', year: 2002 },
  { id: 'tt0424279', name: "Mickey's Twice Upon a Christmas", year: 2004 },
  { id: 'tt0488147', name: 'The Legend of Frosty the Snowman', year: 2005 },
  { id: 'tt0897387', name: 'Shrek the Halls', year: 2007 },
  { id: 'tt1332026', name: "A Miser Brothers' Christmas", year: 2008 },
  { id: 'tt1292569', name: 'A Muppets Christmas: Letters to Santa', year: 2008 },
  { id: 'tt1474311', name: 'Prep & Landing', year: 2009 },
  { id: 'tt2100546', name: 'Ice Age: A Mammoth Christmas', year: 2011 },
  { id: 'tt2069885', name: 'Prep & Landing: Naughty vs. Nice', year: 2011 },
  { id: 'tt2560206', name: 'The Snowman and the Snowdog', year: 2012 },
  { id: 'tt3473654', name: 'Toy Story That Time Forgot', year: 2014 },
  { id: 'tt4537842', name: 'A Very Murray Christmas', year: 2015 },
  { id: 'tt5452780', name: "Olaf's Frozen Adventure", year: 2017 },
  { id: 'tt33427273', name: 'A Nonsense Christmas with Sabrina Carpenter', year: 2024 }
];

// ====================== RANKIN/BASS CLASSICS ======================
// The official 18 Rankin/Bass holiday specials (Rudolph, Frosty, Santa Claus Is Comin' to Town, etc.)
const rankinBassSpecials = [
  { id: 'tt0058536', name: 'Rudolph the Red-Nosed Reindeer', year: 1964 },
  { id: 'tt0387954', name: 'The Cricket on the Hearth', year: 1967 },
  { id: 'tt0063230', name: 'The Little Drummer Boy', year: 1968 },
  { id: 'tt0064349', name: 'Frosty the Snowman', year: 1969 },
  { id: 'tt0066327', name: "Santa Claus Is Comin' to Town", year: 1970 },
  { id: 'tt0208654', name: "'Twas the Night Before Christmas", year: 1974 },
  { id: 'tt0072424', name: 'The Year Without a Santa Claus', year: 1974 },
  { id: 'tt0073751', name: 'The First Christmas: The Story of the First Christmas Snow', year: 1975 },
  { id: 'tt0134661', name: "Frosty's Winter Wonderland", year: 1976 },
  { id: 'tt0073640', name: "Rudolph's Shiny New Year", year: 1976 },
  { id: 'tt0074805', name: 'The Little Drummer Boy, Book II', year: 1976 },
  { id: 'tt0076448', name: 'Nestor, the Long-Eared Christmas Donkey', year: 1977 },
  { id: 'tt0227562', name: 'The Stingiest Man in Town', year: 1978 },
  { id: 'tt0079357', name: 'Jack Frost', year: 1979 },
  { id: 'tt0079828', name: "Rudolph and Frosty's Christmas in July", year: 1979 },
  { id: 'tt0081340', name: "Pinocchio's Christmas", year: 1980 },
  { id: 'tt0223634', name: "The Leprechauns' Christmas Gold", year: 1981 },
  { id: 'tt0089488', name: 'The Life and Adventures of Santa Claus', year: 1985 }
];

// Index all titles once by ID for O(1) meta lookups
const allTitlesMap = new Map();
for (const item of [
  ...christmasMovies,
  ...christmasSpecials,
  ...rankinBassSpecials
]) {
  if (!allTitlesMap.has(item.id)) {
    allTitlesMap.set(item.id, item);
  }
}

const searchExtra = [{ name: 'search', isRequired: false }];
const showNames = holidayShows.map(s => s.show).sort((a, b) => a.localeCompare(b));

const builder = new addonBuilder({
  id: 'org.christmas.catalog',
  version: '2.17.0',
  name: 'Christmas Movies & Specials',
  description: 'Christmas Movies, Classic Specials, and Holiday Episodes',
  logo: 'https://christmas-addon.pplx.app/santa-hat.png',
  stremioAddonsConfig: {
    issuer: 'https://stremio-addons.net',
    signature: 'eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2In0..CPyVkkunVOqc6iBZJk0NFA.DYTfnMWoHVi432MMExagbqF4TO_vEb5WyIRJiMz4vS2yM38F1cF9cfA67tbCtCGFVJh7ek9t64FdxzhHt2Fz33nnYxhSAe1D-Lnx7Q_zrb37y_RKq1EffQbe9dCGfWST.6HlAPWPHLaxbLwcsRW4HSQ'
  },
  resources: ['catalog', 'meta'],
  types: ['movie', 'series'],
  catalogs: [
    {
      type: 'movie',
      id: 'christmas-movies',
      name: 'Christmas Movies',
      extra: searchExtra
    },
    {
      type: 'movie',
      id: 'christmas-specials',
      name: 'Christmas Specials',
      extra: searchExtra
    },
    {
      type: 'movie',
      id: 'rankin-bass',
      name: 'Rankin/Bass Classics',
      extra: searchExtra
    },
    {
      type: 'series',
      id: 'holiday-episodes',
      name: 'Holiday Episodes',
      extra: [
        { name: 'genre', isRequired: false, options: showNames },
        { name: 'search', isRequired: false }
      ]
    }
  ]
});

function toMetas(list, extra = {}) {
  const seen = new Set();
  const query = extra.search ? extra.search.trim().toLowerCase() : '';

  return list
    .filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      if (query && !item.name.toLowerCase().includes(query)) return false;
      return true;
    })
    .map(item => ({
      id: item.id,
      type: 'movie',
      name: item.name,
      poster: `https://images.metahub.space/poster/medium/${item.id}/img`,
      releaseInfo: item.year ? String(item.year) : ''
    }));
}

// Catalog Handler
builder.defineCatalogHandler(async ({ type, id, extra = {} }) => {
  if (type === 'series' && id === 'holiday-episodes') {
    const query = extra.search ? extra.search.trim().toLowerCase() : '';
    let eps = await getAllEpisodes();
    if (extra.genre) eps = eps.filter(e => e.show === extra.genre);
    return {
      metas: eps
        .filter(e => !query || e.name.toLowerCase().includes(query))
        .map(e => ({
          id: e.id,
          type: 'series',
          name: e.name,
          poster: e.poster,
          releaseInfo: String(e.year),
          behaviorHints: { defaultVideoId: e.videoId }
        }))
    };
  }

  if (type !== 'movie') {
    return Promise.resolve({ metas: [] });
  }

  switch (id) {
    case 'christmas-movies':
      return Promise.resolve({ metas: toMetas(christmasMovies, extra) });

    case 'christmas-specials':
      return Promise.resolve({ metas: toMetas(christmasSpecials, extra) });

    case 'rankin-bass':
      return Promise.resolve({ metas: toMetas(rankinBassSpecials, extra) });

    default:
      return Promise.resolve({ metas: [] });
  }
});

// ====================== CINEMETA ENRICHMENT ======================
const CINEMETA_BASE = 'https://v3-cinemeta.strem.io';
const metaCache = new Map();
const META_CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// ====================== EPISODE RESOLVER ======================
const SHOW_IMDB_OVERRIDES = {
  'The Office': 'tt0386676',
  'The Office (UK)': 'tt0290978',
  'MAS*H': 'tt0068098',
  "It's Always Sunny in Philadelphia": 'tt0472954',
  "Bob's Burgers": 'tt1561755'
};
const EP_PREFIX = 'xmasep:';

const norm = s =>
  String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function findShowId(name) {
  const q = name.replace(/\s*\(UK\)\s*/i, '').replace('MAS*H', 'M*A*S*H');
  const data = await getJson(
    `${CINEMETA_BASE}/catalog/series/top/search=${encodeURIComponent(q)}.json`
  );
  const metas = data.metas || [];
  const exact = metas.find(m => norm(m.name) === norm(q));
  return (exact || metas[0] || {}).id || null;
}

function pickVideo(videos, ep, used) {
  const n = norm(ep.name);
  let c = videos.filter(v => !used.has(v.id) && norm(v.name || v.title) === n);
  if (!c.length) {
    c = videos.filter(v => {
      const vn = norm(v.name || v.title);
      return !used.has(v.id) && vn && (vn.includes(n) || n.includes(vn));
    });
  }
  if (!c.length) return null;
  const yr = v => (v.released ? new Date(v.released).getUTCFullYear() : 0);
  c.sort((a, b) => Math.abs(yr(a) - ep.year) - Math.abs(yr(b) - ep.year));
  return c[0];
}

async function resolveShow(group) {
  const imdbId = SHOW_IMDB_OVERRIDES[group.show] || (await findShowId(group.show));
  if (!imdbId) throw new Error(`No Cinemeta match for show "${group.show}"`);

  const { meta } = await getJson(`${CINEMETA_BASE}/meta/series/${imdbId}.json`);
  const videos = (meta && meta.videos) || [];
  const used = new Set();
  const out = [];

  for (const ep of group.episodes) {
    const v = pickVideo(videos, ep, used);
    if (!v) {
      console.warn(`[${group.show}] no match for "${ep.name}" (${ep.year})`);
      continue;
    }
    used.add(v.id);
    out.push({
      id: EP_PREFIX + v.id,
      videoId: v.id,
      show: group.show,
      showImdb: imdbId,
      name: `${group.show} - ${ep.name}`,
      year: ep.year,
      season: v.season,
      episode: v.episode,
      released: v.released,
      overview: v.overview || v.description,
      thumbnail: v.thumbnail,
      poster: (meta && meta.poster) || `https://images.metahub.space/poster/medium/${imdbId}/img`,
      background: meta && meta.background
    });
  }
  return out;
}

const showPromises = new Map();
function getResolvedShow(group) {
  if (!showPromises.has(group.show)) {
    const p = resolveShow(group).catch(err => {
      console.warn(`Resolve failed for ${group.show}:`, err.message);
      showPromises.delete(group.show);
      return [];
    });
    showPromises.set(group.show, p);
  }
  return showPromises.get(group.show);
}

async function getAllEpisodes() {
  const groups = holidayShows.slice().sort((a, b) => a.show.localeCompare(b.show));
  const lists = await Promise.all(groups.map(getResolvedShow));
  return lists.map(l => l.slice().sort((a, b) => a.year - b.year)).flat();
}

getAllEpisodes().then(e => console.log(`Resolved ${e.length} holiday episodes`));

function buildLocalFallbackMeta(item) {
  const releaseInfo = item.year ? String(item.year) : '';
  return {
    id: item.id,
    type: 'movie',
    name: item.name,
    poster: `https://images.metahub.space/poster/medium/${item.id}/img`,
    background: `https://images.metahub.space/background/medium/${item.id}/img`,
    releaseInfo,
    genres: item.isEpisode ? ['Holiday', 'TV Episode'] : ['Holiday'],
    description: item.year ? `${item.name} (${item.year})` : item.name
  };
}

async function fetchCinemetaMeta(id) {
  const url = `${CINEMETA_BASE}/meta/movie/${encodeURIComponent(id)}.json`;
  const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
  if (!res.ok) return null;

  const data = await res.json();
  return data && data.meta ? data.meta : null;
}

// Meta Handler (Cinemeta plot + genres with local fallback)
builder.defineMetaHandler(async ({ type, id }) => {
  if (type === 'series') {
    if (!id.startsWith(EP_PREFIX)) return { meta: null };
    const eps = await getAllEpisodes();
    const e = eps.find(x => x.id === id);
    if (!e) return { meta: null };
    return {
      meta: {
        id: e.id,
        type: 'series',
        name: e.name,
        poster: e.poster,
        background: e.background,
        releaseInfo: String(e.year),
        genres: ['Holiday', 'TV Episode'],
        description: e.overview || `${e.name} (${e.year})`,
        behaviorHints: { defaultVideoId: e.videoId },
        videos: [{
          id: e.videoId,
          title: e.name,
          season: e.season,
          episode: e.episode,
          released: e.released || new Date(e.year, 0, 1).toISOString(),
          thumbnail: e.thumbnail,
          overview: e.overview
        }]
      },
      cacheMaxAge: 86400
    };
  }

  if (type !== 'movie') {
    return { meta: null };
  }

  const item = allTitlesMap.get(id);
  if (!item) {
    return { meta: null };
  }

  const cached = metaCache.get(id);
  if (cached && Date.now() - cached.timestamp < META_CACHE_TTL_MS) {
    return { meta: cached.meta, cacheMaxAge: 86400 };
  }

  const fallback = buildLocalFallbackMeta(item);

  try {
    const remote = await fetchCinemetaMeta(id);
    if (!remote) {
      return { meta: fallback, cacheMaxAge: 3600 };
    }

    const enrichedMeta = {
      ...fallback,
      // Keep local formatted name for TV episodes ("Show - Episode"), otherwise prefer Cinemeta
      name: item.isEpisode ? item.name : remote.name || fallback.name,
      description: remote.description || fallback.description,
      genres: Array.isArray(remote.genres) && remote.genres.length > 0 ? remote.genres : fallback.genres,
      poster: remote.poster || fallback.poster,
      background: remote.background || fallback.background,
      logo: remote.logo || undefined,
      releaseInfo: remote.releaseInfo || fallback.releaseInfo,
      runtime: remote.runtime || undefined,
      imdbRating: remote.imdbRating || undefined,
      cast: Array.isArray(remote.cast) ? remote.cast : undefined,
      director: Array.isArray(remote.director) ? remote.director : undefined,
      links: Array.isArray(remote.links) ? remote.links : undefined
    };

    metaCache.set(id, { meta: enrichedMeta, timestamp: Date.now() });
    return { meta: enrichedMeta, cacheMaxAge: 86400 };
  } catch (err) {
    console.warn(`Cinemeta lookup failed for ${id}, using local fallback:`, err.message);
    return { meta: fallback, cacheMaxAge: 3600 };
  }
});

const port = process.env.PORT || 7000;
serveHTTP(builder.getInterface(), { port });
console.log(`Christmas addon is running on port ${port}!`);