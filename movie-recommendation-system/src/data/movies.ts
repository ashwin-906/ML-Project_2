export interface Movie {
  id: number;
  title: string;
  overview: string;
  genres: string[];
  keywords: string[];
  vote_average: number;
  vote_count: number;
  popularity: number;
  release_date: string;
  runtime: number;
  poster_url: string;
  cast: string[];
  director: string;
}

// Subset of TMDB 5000 dataset - top popular movies
export const movies: Movie[] = [
  {
    id: 19995, title: "Avatar", overview: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization.", genres: ["Action", "Adventure", "Fantasy", "Science Fiction"], keywords: ["culture clash", "future", "space war", "space colony", "society"], vote_average: 7.2, vote_count: 11800, popularity: 150.44, release_date: "2009-12-10", runtime: 162, poster_url: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg", cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"], director: "James Cameron"
  },
  {
    id: 285, title: "Pirates of the Caribbean: At World's End", overview: "Captain Barbossa, long believed to be dead, has come back to life and is headed to the edge of the Earth with Will Turner and Elizabeth Swann. But nothing is quite as it seems.", genres: ["Adventure", "Fantasy", "Action"], keywords: ["ocean", "drug abuse", "exotic island", "east india trading company", "love of one's life"], vote_average: 6.9, vote_count: 4500, popularity: 139.08, release_date: "2007-05-19", runtime: 169, poster_url: "https://image.tmdb.org/t/p/w500/2hMZGnxMGPJDIU5gDruFerQEkJr.jpg", cast: ["Johnny Depp", "Orlando Bloom", "Keira Knightley"], director: "Gore Verbinski"
  },
  {
    id: 206647, title: "Spectre", overview: "A cryptic message from Bond's past sends him on a trail to uncover a sinister organization. While M battles political forces to keep the secret service alive, Bond peels back the layers of deceit to reveal the terrible truth behind SPECTRE.", genres: ["Action", "Adventure", "Crime"], keywords: ["spy", "based on novel", "secret agent", "sequel", "mi6"], vote_average: 6.3, vote_count: 4466, popularity: 107.38, release_date: "2015-10-26", runtime: 148, poster_url: "https://image.tmdb.org/t/p/w500/hE24GYddaxB9MVZl1CaiI86M3kp.jpg", cast: ["Daniel Craig", "Christoph Waltz", "Léa Seydoux"], director: "Sam Mendes"
  },
  {
    id: 49026, title: "The Dark Knight Rises", overview: "Following the death of District Attorney Harvey Dent, Batman assumes responsibility for Dent's crimes to protect the late combatant's reputation and is combatted by a merciless combatant known as Bane.", genres: ["Action", "Crime", "Drama", "Thriller"], keywords: ["dc comics", "crime fighter", "terrorist", "secret identity", "vigilante"], vote_average: 7.6, vote_count: 9106, popularity: 112.31, release_date: "2012-07-16", runtime: 165, poster_url: "https://image.tmdb.org/t/p/w500/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg", cast: ["Christian Bale", "Tom Hardy", "Anne Hathaway"], director: "Christopher Nolan"
  },
  {
    id: 49529, title: "John Carter", overview: "John Carter is a war-weary, former military captain who's inexplicably transported to the mysterious and exotic planet of Barsoom (Mars).", genres: ["Action", "Adventure", "Science Fiction"], keywords: ["based on novel", "mars", "sword fight", "19th century"], vote_average: 6.1, vote_count: 2124, popularity: 43.93, release_date: "2012-03-07", runtime: 132, poster_url: "https://image.tmdb.org/t/p/w500/4QJFiJrgBzCmVk0kBkmy7GDjGBV.jpg", cast: ["Taylor Kitsch", "Lynn Collins", "Willem Dafoe"], director: "Andrew Stanton"
  },
  {
    id: 559, title: "Spider-Man 3", overview: "The seemingly invincible Spider-Man goes up against an all-new crop of villains—including the shape-shifting Sandman.", genres: ["Fantasy", "Action", "Adventure"], keywords: ["dual identity", "amnesia", "sandstorm", "villain"], vote_average: 5.9, vote_count: 3576, popularity: 115.70, release_date: "2007-05-01", runtime: 139, poster_url: "https://image.tmdb.org/t/p/w500/qFmwhVUoUSXjkKRmca5yGDEXBIj.jpg", cast: ["Tobey Maguire", "Kirsten Dunst", "Topher Grace"], director: "Sam Raimi"
  },
  {
    id: 99861, title: "Avengers: Age of Ultron", overview: "When Tony Stark tries to jumpstart a dormant peacekeeping program, things go awry and Earth's Mightiest Heroes are put to the ultimate test as the fate of the planet hangs in the balance.", genres: ["Action", "Adventure", "Science Fiction"], keywords: ["marvel comic", "sequel", "superhero", "vision"], vote_average: 7.3, vote_count: 6767, popularity: 134.28, release_date: "2015-04-22", runtime: 141, poster_url: "https://image.tmdb.org/t/p/w500/t90Y3G8UGQp0f0DrP60wRu9gfrH.jpg", cast: ["Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"], director: "Joss Whedon"
  },
  {
    id: 767, title: "Harry Potter and the Half-Blood Prince", overview: "As Harry begins his sixth year at Hogwarts, he discovers an old book marked as 'the property of the Half-Blood Prince' and begins to learn more about Lord Voldemort's dark past.", genres: ["Adventure", "Fantasy", "Family"], keywords: ["witch", "magic", "hogwarts", "school"], vote_average: 7.4, vote_count: 5293, popularity: 98.89, release_date: "2009-07-07", runtime: 153, poster_url: "https://image.tmdb.org/t/p/w500/fkzVEMsPMmaMYEnK5jLbrOCGUON.jpg", cast: ["Daniel Radcliffe", "Rupert Grint", "Emma Watson"], director: "David Yates"
  },
  {
    id: 209112, title: "Batman v Superman: Dawn of Justice", overview: "Fearing the actions of a god-like Super Hero left unchecked, Gotham City's own formidable vigilante takes on the Man of Steel.", genres: ["Action", "Adventure", "Fantasy"], keywords: ["dc comics", "superhero", "vigilante", "sequel"], vote_average: 5.7, vote_count: 7004, popularity: 155.79, release_date: "2016-03-23", runtime: 151, poster_url: "https://image.tmdb.org/t/p/w500/5UsK3grJvtQrtzEgqNlDljJW96w.jpg", cast: ["Ben Affleck", "Henry Cavill", "Gal Gadot"], director: "Zack Snyder"
  },
  {
    id: 24428, title: "The Avengers", overview: "When an unexpected enemy emerges and threatens global safety and security, Nick Fury assembles a team of superheroes to save the world from disaster.", genres: ["Science Fiction", "Action", "Adventure"], keywords: ["superhero", "marvel", "alien invasion", "shield"], vote_average: 7.7, vote_count: 12000, popularity: 144.45, release_date: "2012-04-25", runtime: 143, poster_url: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg", cast: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"], director: "Joss Whedon"
  },
  {
    id: 1865, title: "Pirates of the Caribbean: The Curse of the Black Pearl", overview: "Jack Sparrow, a freewheeling 17th-century pirate, quarrels with a rival pirate bent on pillaging Port Royal.", genres: ["Adventure", "Fantasy", "Action"], keywords: ["pirate", "curse", "gold", "ship"], vote_average: 7.7, vote_count: 8045, popularity: 120.57, release_date: "2003-07-09", runtime: 143, poster_url: "https://image.tmdb.org/t/p/w500/z8onk7LV9Mmw6zKz4hT6pzzvFUn.jpg", cast: ["Johnny Depp", "Geoffrey Rush", "Orlando Bloom"], director: "Gore Verbinski"
  },
  {
    id: 27205, title: "Inception", overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible.", genres: ["Action", "Thriller", "Science Fiction", "Mystery", "Adventure"], keywords: ["dream", "subconscious", "heist", "mind game"], vote_average: 8.1, vote_count: 14075, popularity: 130.20, release_date: "2010-07-15", runtime: 148, poster_url: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg", cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"], director: "Christopher Nolan"
  },
  {
    id: 155, title: "The Dark Knight", overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.", genres: ["Drama", "Action", "Crime", "Thriller"], keywords: ["dc comics", "crime fighter", "joker", "vigilante"], vote_average: 8.5, vote_count: 12269, popularity: 123.17, release_date: "2008-07-16", runtime: 152, poster_url: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911BTUgMe1nYCeI.jpg", cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"], director: "Christopher Nolan"
  },
  {
    id: 550, title: "Fight Club", overview: "A ticking-Loss insurance representative builds a clandestine fight club with soap salesman Tyler Durden, their world spiraling into obsession and anarchy.", genres: ["Drama"], keywords: ["underground", "nihilism", "fight", "identity crisis"], vote_average: 8.4, vote_count: 9678, popularity: 63.87, release_date: "1999-10-15", runtime: 139, poster_url: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", cast: ["Edward Norton", "Brad Pitt", "Helena Bonham Carter"], director: "David Fincher"
  },
  {
    id: 680, title: "Pulp Fiction", overview: "A burger-loving hit man, his philosophical partner, a drug-addled gangster's moll and a washed-up boxer converge in this wildly entertaining crime caper.", genres: ["Thriller", "Crime"], keywords: ["nonlinear timeline", "dark humor", "gangster", "redemption"], vote_average: 8.5, vote_count: 8670, popularity: 61.34, release_date: "1994-09-10", runtime: 154, poster_url: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg", cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"], director: "Quentin Tarantino"
  },
  {
    id: 278, title: "The Shawshank Redemption", overview: "Framed in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison.", genres: ["Drama", "Crime"], keywords: ["prison", "corruption", "hope", "friendship"], vote_average: 8.7, vote_count: 8358, popularity: 51.65, release_date: "1994-09-23", runtime: 142, poster_url: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg", cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"], director: "Frank Darabont"
  },
  {
    id: 238, title: "The Godfather", overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family.", genres: ["Drama", "Crime"], keywords: ["italy", "mafia", "patriarch", "family saga"], vote_average: 8.7, vote_count: 6024, popularity: 41.11, release_date: "1972-03-14", runtime: 175, poster_url: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", cast: ["Marlon Brando", "Al Pacino", "James Caan"], director: "Francis Ford Coppola"
  },
  {
    id: 13, title: "Forrest Gump", overview: "A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do.", genres: ["Comedy", "Drama", "Romance"], keywords: ["vietnam war", "hippie", "mentally disabled", "running"], vote_average: 8.5, vote_count: 8147, popularity: 48.32, release_date: "1994-07-06", runtime: 142, poster_url: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg", cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"], director: "Robert Zemeckis"
  },
  {
    id: 120, title: "The Lord of the Rings: The Fellowship of the Ring", overview: "Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home to keep it from falling into the hands of its evil creator.", genres: ["Adventure", "Fantasy", "Action"], keywords: ["elves", "hobbit", "middle earth", "quest"], vote_average: 8.0, vote_count: 8892, popularity: 32.07, release_date: "2001-12-18", runtime: 179, poster_url: "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg", cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"], director: "Peter Jackson"
  },
  {
    id: 603, title: "The Matrix", overview: "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground freedom fighters fighting the vast and powerful computers who now rule the earth.", genres: ["Action", "Science Fiction"], keywords: ["virtual reality", "cyberpunk", "artificial intelligence", "man vs machine"], vote_average: 8.2, vote_count: 9079, popularity: 43.90, release_date: "1999-03-30", runtime: 136, poster_url: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"], director: "Lana Wachowski"
  },
  {
    id: 11, title: "Star Wars", overview: "Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.", genres: ["Adventure", "Action", "Science Fiction"], keywords: ["android", "space opera", "galaxy", "jedi"], vote_average: 8.2, vote_count: 6778, popularity: 42.15, release_date: "1977-05-25", runtime: 121, poster_url: "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg", cast: ["Mark Hamill", "Harrison Ford", "Carrie Fisher"], director: "George Lucas"
  },
  {
    id: 157336, title: "Interstellar", overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.", genres: ["Adventure", "Drama", "Science Fiction"], keywords: ["space travel", "wormhole", "nasa", "time dilation"], vote_average: 8.3, vote_count: 11187, popularity: 32.21, release_date: "2014-11-05", runtime: 169, poster_url: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"], director: "Christopher Nolan"
  },
  {
    id: 807, title: "Se7en", overview: "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the seven deadly sins.", genres: ["Crime", "Mystery", "Thriller"], keywords: ["serial killer", "detective", "seven deadly sins", "dark"], vote_average: 8.3, vote_count: 5915, popularity: 18.46, release_date: "1995-09-22", runtime: 127, poster_url: "https://image.tmdb.org/t/p/w500/6yoghtyTpznpBik8EngEmJskVUO.jpg", cast: ["Brad Pitt", "Morgan Freeman", "Gwyneth Paltrow"], director: "David Fincher"
  },
  {
    id: 329, title: "Jurassic Park", overview: "A wealthy entrepreneur secretly creates a theme park featuring living dinosaurs drawn from prehistoric DNA. Before opening day, he invites a team of experts for a sneak peek. But the park's security system breaks down, turning the unthinkable into reality.", genres: ["Adventure", "Science Fiction", "Thriller"], keywords: ["dinosaur", "dna", "island", "theme park"], vote_average: 7.9, vote_count: 6253, popularity: 20.89, release_date: "1993-06-11", runtime: 127, poster_url: "https://image.tmdb.org/t/p/w500/b1H1xl1bLEMFi0LYaaFH5vwjOnH.jpg", cast: ["Sam Neill", "Laura Dern", "Jeff Goldblum"], director: "Steven Spielberg"
  },
  {
    id: 497, title: "The Green Mile", overview: "A supernatural tale set on death row in a Southern prison, where gentle giant John Coffey possesses the mysterious power to heal people's ailments.", genres: ["Fantasy", "Drama", "Crime"], keywords: ["prison", "death row", "healing", "supernatural"], vote_average: 8.5, vote_count: 4855, popularity: 16.82, release_date: "1999-12-10", runtime: 189, poster_url: "https://image.tmdb.org/t/p/w500/velWPhVMQeQKcxggNEU8YmIo52R.jpg", cast: ["Tom Hanks", "Michael Clarke Duncan", "David Morse"], director: "Frank Darabont"
  },
  {
    id: 122, title: "The Lord of the Rings: The Return of the King", overview: "Aragorn is revealed as the heir to the ancient kings as he, Gandalf and the other members of the broken fellowship struggle to save Gondor from Sauron's forces.", genres: ["Adventure", "Fantasy", "Action"], keywords: ["hobbit", "middle earth", "epic battle", "ring"], vote_average: 8.5, vote_count: 8064, popularity: 29.32, release_date: "2003-12-01", runtime: 201, poster_url: "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"], director: "Peter Jackson"
  },
  {
    id: 16869, title: "Inglourious Basterds", overview: "In Nazi-occupied France during World War II, a plan to assassinate Nazi leaders by a group of Jewish U.S. soldiers coincides with a theatre owner's vengeful plans for the same.", genres: ["Drama", "Thriller", "War"], keywords: ["world war ii", "nazi", "assassination", "revenge"], vote_average: 8.2, vote_count: 8271, popularity: 26.44, release_date: "2009-08-18", runtime: 153, poster_url: "https://image.tmdb.org/t/p/w500/7sfbEnaARXDDhKm0CZ7D7uc2sbo.jpg", cast: ["Brad Pitt", "Christoph Waltz", "Mélanie Laurent"], director: "Quentin Tarantino"
  },
  {
    id: 68718, title: "Django Unchained", overview: "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal Mississippi plantation owner.", genres: ["Drama", "Western", "Action"], keywords: ["slavery", "bounty hunter", "revenge", "american south"], vote_average: 8.1, vote_count: 10297, popularity: 35.78, release_date: "2012-12-25", runtime: 165, poster_url: "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg", cast: ["Jamie Foxx", "Christoph Waltz", "Leonardo DiCaprio"], director: "Quentin Tarantino"
  },
  {
    id: 372058, title: "Your Name.", overview: "High schoolers Mitsuha and Taki are complete strangers living separate lives. But one night, they suddenly switch places.", genres: ["Romance", "Animation", "Drama"], keywords: ["body swap", "comet", "time", "destiny"], vote_average: 8.5, vote_count: 3612, popularity: 28.23, release_date: "2016-08-26", runtime: 106, poster_url: "https://image.tmdb.org/t/p/w500/q719jXXEhI5qUsxocRAYKmPuV0t.jpg", cast: ["Ryunosuke Kamiki", "Mone Kamishiraishi"], director: "Makoto Shinkai"
  },
  {
    id: 862, title: "Toy Story", overview: "Led by Woody, Andy's toys live happily in his room until Andy's birthday brings Buzz Lightyear onto the scene.", genres: ["Animation", "Comedy", "Family"], keywords: ["toy", "friendship", "jealousy", "pixar"], vote_average: 7.9, vote_count: 5415, popularity: 28.00, release_date: "1995-10-30", runtime: 81, poster_url: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", cast: ["Tom Hanks", "Tim Allen", "Don Rickles"], director: "John Lasseter"
  },
  {
    id: 597, title: "Titanic", overview: "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic, 84 years later. A young Rose boards the ship with her mother and fiancé. Meanwhile, Jack Dawson and Fabrizio De Rossi win third-class tickets aboard the ship.", genres: ["Drama", "Romance"], keywords: ["ship", "iceberg", "love", "disaster"], vote_average: 7.7, vote_count: 7770, popularity: 26.89, release_date: "1997-11-18", runtime: 194, poster_url: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", cast: ["Leonardo DiCaprio", "Kate Winslet", "Billy Zane"], director: "James Cameron"
  },
  {
    id: 429, title: "The Good, the Bad and the Ugly", overview: "While the Civil War rages between the Union and the Confederacy, three men – a quiet loner, a ruthless hit man and a Mexican bandit – crisscross the deserts of the Southwest in search of a strongbox containing $200,000 in stolen gold.", genres: ["Western", "Action"], keywords: ["civil war", "gold", "desert", "bounty hunter"], vote_average: 8.5, vote_count: 3401, popularity: 18.59, release_date: "1966-12-23", runtime: 161, poster_url: "https://image.tmdb.org/t/p/w500/bX2xnavhMYjWDoZp1VM6VnU1xwe.jpg", cast: ["Clint Eastwood", "Lee Van Cleef", "Eli Wallach"], director: "Sergio Leone"
  },
  {
    id: 244786, title: "Whiplash", overview: "Under the direction of a ruthless instructor, a talented young drummer begins to pursue perfection at any cost, even his humanity.", genres: ["Drama", "Music"], keywords: ["music", "jazz", "obsession", "teacher student"], vote_average: 8.3, vote_count: 4254, popularity: 22.42, release_date: "2014-10-10", runtime: 105, poster_url: "https://image.tmdb.org/t/p/w500/oPxnRhyAIce1Yi2e90K9vVgSFuD.jpg", cast: ["Miles Teller", "J.K. Simmons", "Melissa Benoist"], director: "Damien Chazelle"
  },
  {
    id: 568, title: "Apollo 13", overview: "The true story of technical troubles that scuttle the Apollo 13 lunar mission in 1970, threatening the lives of three astronauts.", genres: ["Drama", "Adventure", "History"], keywords: ["space", "nasa", "survival", "moon"], vote_average: 7.4, vote_count: 2738, popularity: 15.62, release_date: "1995-06-30", runtime: 140, poster_url: "https://image.tmdb.org/t/p/w500/kOjDRHN00t1FaJKwbHGigqKQRhI.jpg", cast: ["Tom Hanks", "Bill Paxton", "Kevin Bacon"], director: "Ron Howard"
  },
  {
    id: 297762, title: "Wonder Woman", overview: "An Amazon princess comes to the world of Man in the grips of the First World War to confront the forces of evil and bring an end to human conflict.", genres: ["Action", "Adventure", "Fantasy", "War"], keywords: ["superhero", "dc comics", "world war i", "amazon"], vote_average: 7.3, vote_count: 8163, popularity: 45.32, release_date: "2017-05-30", runtime: 141, poster_url: "https://image.tmdb.org/t/p/w500/gfJGlDaHuWimTpCGhWREiVfaEYQ.jpg", cast: ["Gal Gadot", "Chris Pine", "Robin Wright"], director: "Patty Jenkins"
  },
  {
    id: 274, title: "The Silence of the Lambs", overview: "Clarice Starling is a top student at the FBI's training academy. Jack Crawford wants Clarice to interview Dr. Hannibal Lecter, a brilliant psychiatrist who is also a violent psychopath.", genres: ["Crime", "Drama", "Thriller"], keywords: ["serial killer", "fbi", "psychopath", "cannibal"], vote_average: 8.3, vote_count: 4578, popularity: 22.44, release_date: "1991-02-01", runtime: 118, poster_url: "https://image.tmdb.org/t/p/w500/rplLJ2hPcOQmkFhTqUte0MkEb9a.jpg", cast: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn"], director: "Jonathan Demme"
  },
  {
    id: 105, title: "Back to the Future", overview: "Eighties teenager Marty McFly is accidentally sent back in time to 1955, accidentally preventing his parents from meeting, and must repair the damage to history by ensuring his parents fall in love.", genres: ["Adventure", "Comedy", "Science Fiction", "Family"], keywords: ["time travel", "delorean", "1950s", "high school"], vote_average: 8.3, vote_count: 6967, popularity: 25.32, release_date: "1985-07-03", runtime: 116, poster_url: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg", cast: ["Michael J. Fox", "Christopher Lloyd", "Lea Thompson"], director: "Robert Zemeckis"
  },
  {
    id: 118340, title: "Guardians of the Galaxy", overview: "Light years from Earth, 26 years after being abducted, Peter Quill finds himself the prime target of a manhunt after discovering an orb wanted by Ronan the Accuser.", genres: ["Action", "Science Fiction", "Adventure"], keywords: ["marvel", "space", "alien", "raccoon"], vote_average: 7.9, vote_count: 9185, popularity: 53.68, release_date: "2014-07-30", runtime: 121, poster_url: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJp0Oz7VnveB.jpg", cast: ["Chris Pratt", "Zoe Saldana", "Dave Bautista"], director: "James Gunn"
  },
  {
    id: 271110, title: "Captain America: Civil War", overview: "Following the events of Age of Ultron, the collective governments of the world pass an act designed to regulate all superhuman activity. This polarizes opinion amongst the Avengers, causing two factions to side with Iron Man or Captain America.", genres: ["Adventure", "Action", "Science Fiction"], keywords: ["superhero", "marvel", "civil war", "avengers"], vote_average: 7.1, vote_count: 7462, popularity: 61.06, release_date: "2016-04-27", runtime: 147, poster_url: "https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg", cast: ["Chris Evans", "Robert Downey Jr.", "Scarlett Johansson"], director: "Anthony Russo"
  },
  {
    id: 578, title: "Jaws", overview: "An insatiable great white shark terrorizes the townspeople of Amity Island, the police chief, an oceanographer and a grizzled shark hunter seek to destroy the beast before it strikes again.", genres: ["Horror", "Thriller", "Adventure"], keywords: ["shark", "ocean", "summer", "blockbuster"], vote_average: 7.7, vote_count: 3731, popularity: 14.56, release_date: "1975-06-18", runtime: 124, poster_url: "https://image.tmdb.org/t/p/w500/lxM6kqilAdpdhqUl2biYp5frczw.jpg", cast: ["Roy Scheider", "Robert Shaw", "Richard Dreyfuss"], director: "Steven Spielberg"
  },
  {
    id: 18785, title: "The Hangover", overview: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing.", genres: ["Comedy"], keywords: ["las vegas", "bachelor party", "hangover", "missing person"], vote_average: 7.3, vote_count: 5343, popularity: 25.61, release_date: "2009-06-05", runtime: 100, poster_url: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg", cast: ["Bradley Cooper", "Ed Helms", "Zach Galifianakis"], director: "Todd Phillips"
  },
  {
    id: 121, title: "The Lord of the Rings: The Two Towers", overview: "Frodo and Sam are trekking to Mordor to destroy the One Ring of Power while Gimli, Legolas and Aragorn search for the hobbits.", genres: ["Adventure", "Fantasy", "Action"], keywords: ["hobbit", "middle earth", "battle", "ring"], vote_average: 8.1, vote_count: 7641, popularity: 28.55, release_date: "2002-12-18", runtime: 179, poster_url: "https://image.tmdb.org/t/p/w500/5VTN0pR8gcqV3EPUHHfMGnJYN9L.jpg", cast: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"], director: "Peter Jackson"
  },
  {
    id: 76341, title: "Mad Max: Fury Road", overview: "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life.", genres: ["Action", "Adventure", "Science Fiction", "Thriller"], keywords: ["desert", "post-apocalyptic", "chase", "feminist"], vote_average: 7.5, vote_count: 9427, popularity: 34.57, release_date: "2015-05-13", runtime: 120, poster_url: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg", cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"], director: "George Miller"
  },
  {
    id: 671, title: "Harry Potter and the Philosopher's Stone", overview: "Harry Potter has lived under the stairs at his aunt and uncle's house his whole life. But on his 11th birthday, he learns he's a powerful wizard.", genres: ["Adventure", "Fantasy", "Family"], keywords: ["witch", "magic", "hogwarts", "school"], vote_average: 7.6, vote_count: 6185, popularity: 33.53, release_date: "2001-11-16", runtime: 152, poster_url: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg", cast: ["Daniel Radcliffe", "Rupert Grint", "Emma Watson"], director: "Chris Columbus"
  },
  {
    id: 101, title: "Léon: The Professional", overview: "Léon, the top hit man in New York, becomes the unlikely guardian of a 12-year-old girl, after her family is wiped out by a corrupt DEA agent.", genres: ["Crime", "Drama", "Thriller"], keywords: ["hitman", "orphan", "corrupt cop", "revenge"], vote_average: 8.3, vote_count: 4293, popularity: 27.83, release_date: "1994-09-14", runtime: 110, poster_url: "https://image.tmdb.org/t/p/w500/yI6X2cCM5YPJtxMhUd3dPGqDAhw.jpg", cast: ["Jean Reno", "Gary Oldman", "Natalie Portman"], director: "Luc Besson"
  },
  {
    id: 500, title: "Reservoir Dogs", overview: "After a simple jewelry heist goes terribly wrong, the surviving criminals begin to suspect that one of them is a police informant.", genres: ["Crime", "Thriller"], keywords: ["heist", "undercover", "betrayal", "nonlinear"], vote_average: 8.1, vote_count: 3877, popularity: 15.67, release_date: "1992-09-02", runtime: 99, poster_url: "https://image.tmdb.org/t/p/w500/xi8Iu6qyTfyZVDVy60raIOYJJmk.jpg", cast: ["Harvey Keitel", "Tim Roth", "Steve Buscemi"], director: "Quentin Tarantino"
  },
  {
    id: 311, title: "Once Upon a Time in America", overview: "A former Prohibition-era Jewish gangster returns to the Lower East Side of Manhattan over thirty years later, where he once again must confront the ghosts and regrets of his old life.", genres: ["Drama", "Crime"], keywords: ["gangster", "prohibition", "nostalgia", "friendship"], vote_average: 8.2, vote_count: 1607, popularity: 12.34, release_date: "1984-05-23", runtime: 229, poster_url: "https://image.tmdb.org/t/p/w500/i0enkzsL5dPeneWnjl1fCWm6L7k.jpg", cast: ["Robert De Niro", "James Woods", "Elizabeth McGovern"], director: "Sergio Leone"
  },
  {
    id: 293660, title: "Deadpool", overview: "Based upon Marvel Comics' most unconventional anti-hero, DEADPOOL tells the origin story of former Special Forces operative turned mercenary Wade Wilson.", genres: ["Action", "Adventure", "Comedy"], keywords: ["marvel", "anti-hero", "mercenary", "fourth wall"], vote_average: 7.6, vote_count: 11444, popularity: 58.78, release_date: "2016-02-09", runtime: 108, poster_url: "https://image.tmdb.org/t/p/w500/fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg", cast: ["Ryan Reynolds", "Morena Baccarin", "Ed Skrein"], director: "Tim Miller"
  },
  {
    id: 424, title: "Schindler's List", overview: "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.", genres: ["Drama", "History", "War"], keywords: ["holocaust", "world war ii", "jews", "hope"], vote_average: 8.6, vote_count: 4436, popularity: 23.21, release_date: "1993-11-30", runtime: 195, poster_url: "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg", cast: ["Liam Neeson", "Ralph Fiennes", "Ben Kingsley"], director: "Steven Spielberg"
  },
  {
    id: 240, title: "The Godfather: Part II", overview: "In the continuing saga of the Corleone crime family, a young Vito Corleone grows up in Sicily and in 1910s New York. In the 1950s, Michael Corleone attempts to expand the family business into Las Vegas, Hollywood and Cuba.", genres: ["Drama", "Crime"], keywords: ["mafia", "cuba", "sicily", "sequel"], vote_average: 8.5, vote_count: 3338, popularity: 17.52, release_date: "1974-12-20", runtime: 200, poster_url: "https://image.tmdb.org/t/p/w500/hek3koDUyRQq7bkV3Xtb6CL65Sf.jpg", cast: ["Al Pacino", "Robert De Niro", "Robert Duvall"], director: "Francis Ford Coppola"
  },
];

export const ALL_GENRES = Array.from(
  new Set(movies.flatMap((m) => m.genres))
).sort();
