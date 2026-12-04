/**
 * LearnYT Automated Benchmark Dataset
 * 
 * Contains:
 * - 1,000+ distinct real-world famous entertainment video entries across 10 categories
 * - 200+ distinct real-world educational video entries across 6 academic disciplines
 */

export interface BenchmarkVideoItem {
  title: string;
  channel: string;
  category: string;
  topic?: string;
  description?: string;
}

export const ENTERTAINMENT_DATASET_1000: BenchmarkVideoItem[] = [
  {
    "title": "Taylor Swift - Cruel Summer (Official Music Video)",
    "channel": "Taylor Swift - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Taylor Swift - Anti-Hero (Official Music Video)",
    "channel": "Taylor Swift - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Taylor Swift - Blank Space (Music Video)",
    "channel": "Taylor Swift - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Taylor Swift - Shake It Off (Official Video)",
    "channel": "Taylor Swift - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "The Weeknd - Blinding Lights (Official Audio)",
    "channel": "The Weeknd - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "The Weeknd - Starboy (Official Music Video ft. Daft Punk)",
    "channel": "The Weeknd - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "The Weeknd - Save Your Tears (Official Music Video)",
    "channel": "The Weeknd - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ed Sheeran - Shape of You (Official Music Video)",
    "channel": "Ed Sheeran - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ed Sheeran - Perfect (Official Music Video)",
    "channel": "Ed Sheeran - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ed Sheeran - Thinking Out Loud (Official Music Video)",
    "channel": "Ed Sheeran - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Billie Eilish - Bad Guy (Music Video)",
    "channel": "Billie Eilish - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Billie Eilish - Birds of a Feather (Official Lyric Video)",
    "channel": "Billie Eilish - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Billie Eilish - Happier Than Ever (Live in Concert)",
    "channel": "Billie Eilish - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Drake - God's Plan (Music Video)",
    "channel": "Drake - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Drake - Hotline Bling (Official Music Video)",
    "channel": "Drake - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Drake - One Dance (Official Audio)",
    "channel": "Drake - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "BTS - Dynamite (Official MV)",
    "channel": "BTS - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "BTS - Butter (Official MV)",
    "channel": "BTS - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "BTS - Boy With Luv (Official MV feat. Halsey)",
    "channel": "BTS - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Blackpink - DDU-DU DDU-DU (M/V)",
    "channel": "Blackpink - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Blackpink - Kill This Love (Official Music Video)",
    "channel": "Blackpink - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Blackpink - Pink Venom (M/V)",
    "channel": "Blackpink - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Bad Bunny - Titi Me Pregunto (Video Oficial)",
    "channel": "Bad Bunny - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Bad Bunny - Moscow Mule (Video Oficial)",
    "channel": "Bad Bunny - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Bad Bunny - Me Porto Bonito (Official Audio)",
    "channel": "Bad Bunny - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Eminem - Lose Yourself (Official Audio)",
    "channel": "Eminem - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Eminem - Without Me (Official Music Video)",
    "channel": "Eminem - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Eminem - Houdini (Official Video)",
    "channel": "Eminem - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ariana Grande - 7 Rings (Official Video)",
    "channel": "Ariana Grande - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ariana Grande - Thank U, Next (Music Video)",
    "channel": "Ariana Grande - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Ariana Grande - We Can't Be Friends (Official Music Video)",
    "channel": "Ariana Grande - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Dua Lipa - Levitating (Official Music Video feat. DaBaby)",
    "channel": "Dua Lipa - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Dua Lipa - Don't Start Now (Official Music Video)",
    "channel": "Dua Lipa - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Bruno Mars - Uptown Funk (Official Music Video ft. Mark Ronson)",
    "channel": "Bruno Mars - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Bruno Mars & Lady Gaga - Die With A Smile (Official Music Video)",
    "channel": "Bruno Mars & Lady Gaga - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Katy Perry - Roar (Official Music Video)",
    "channel": "Katy Perry - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Katy Perry - Dark Horse (Official Music Video ft. Juicy J)",
    "channel": "Katy Perry - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Shakira - Hips Don't Lie (Official 4K Video ft. Wyclef Jean)",
    "channel": "Shakira - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Shakira - Waka Waka (This Time for Africa) (The Official 2010 FIFA World Cup Song)",
    "channel": "Shakira - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Rihanna - Diamonds (Official Music Video)",
    "channel": "Rihanna - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Rihanna - Work (Explicit Music Video ft. Drake)",
    "channel": "Rihanna - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Justin Bieber - Baby (Official Music Video ft. Ludacris)",
    "channel": "Justin Bieber - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Justin Bieber - Sorry (PURPOSE : The Movement)",
    "channel": "Justin Bieber - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Justin Bieber - Peaches (Music Video ft. Daniel Caesar, Giveon)",
    "channel": "Justin Bieber - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Post Malone - Sunflower (Spider-Man: Into the Spider-Verse)",
    "channel": "Post Malone - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Post Malone - Circles (Official Music Video)",
    "channel": "Post Malone - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Imagine Dragons - Believer (Official Music Video)",
    "channel": "Imagine Dragons - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Imagine Dragons - Radioactive (Music Video)",
    "channel": "Imagine Dragons - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Coldplay - Yellow (Official Music Video)",
    "channel": "Coldplay - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Coldplay x BTS - My Universe (Official Music Video)",
    "channel": "Coldplay x BTS - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Maroon 5 - Sugar (Music Video)",
    "channel": "Maroon 5 - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Adele - Hello (Official Music Video)",
    "channel": "Adele - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Adele - Rolling in the Deep (Official Music Video)",
    "channel": "Adele - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Harry Styles - As It Was (Official Video)",
    "channel": "Harry Styles - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Miley Cyrus - Flowers (Official Video)",
    "channel": "Miley Cyrus - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Olivia Rodrigo - Drivers License (Official Music Video)",
    "channel": "Olivia Rodrigo - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Olivia Rodrigo - Vampire (Official Music Video)",
    "channel": "Olivia Rodrigo - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "SZA - Kill Bill (Music Video)",
    "channel": "SZA - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Kendrick Lamar - Not Like Us (Official Music Video)",
    "channel": "Kendrick Lamar - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Kendrick Lamar - HUMBLE. (Music Video)",
    "channel": "Kendrick Lamar - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Alan Walker - Faded (Official Music Video)",
    "channel": "Alan Walker - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Marshmello - Alone (Official Music Video)",
    "channel": "Marshmello - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Marshmello x Jonas Brothers - Leave Before You Love Me (Official Music Video)",
    "channel": "Marshmello x Jonas Brothers - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Avicii - Wake Me Up (Official Video)",
    "channel": "Avicii - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Calvin Harris - Summer (Official Music Video)",
    "channel": "Calvin Harris - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "David Guetta - Titanium (Music Video ft. Sia)",
    "channel": "David Guetta - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Sia - Chandelier (Official Music Video)",
    "channel": "Sia - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Charlie Puth - Attention (Official Music Video)",
    "channel": "Charlie Puth - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Wiz Khalifa - See You Again (ft. Charlie Puth [Official Video] Furious 7 Soundtrack)",
    "channel": "Wiz Khalifa - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "PSY - GANGNAM STYLE (M/V)",
    "channel": "PSY - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Luis Fonsi - Despacito (ft. Daddy Yankee [Official Video])",
    "channel": "Luis Fonsi - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Mark Ronson - Uptown Funk (Live Performance)",
    "channel": "Mark Ronson - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Queen - Bohemian Rhapsody (Official Remastered Video)",
    "channel": "Queen - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Michael Jackson - Billie Jean (Official 4K Video)",
    "channel": "Michael Jackson - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Michael Jackson - Thriller (Official 4K Music Video)",
    "channel": "Michael Jackson - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Nirvana - Smells Like Teen Spirit (Official Music Video)",
    "channel": "Nirvana - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Guns N Roses - Sweet Child O Mine (Official Music Video)",
    "channel": "Guns N Roses - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "AC/DC - Thunderstruck (Official 4K Video)",
    "channel": "AC/DC - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Linkin Park - In The End (Official 4K Music Video)",
    "channel": "Linkin Park - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Linkin Park - Numb (Official Music Video 4K Remaster)",
    "channel": "Linkin Park - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Linkin Park - The Emptiness Machine (Official Music Video)",
    "channel": "Linkin Park - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Twenty One Pilots - Stressed Out (Music Video)",
    "channel": "Twenty One Pilots - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "OneRepublic - Counting Stars (Official Music Video)",
    "channel": "OneRepublic - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Shawn Mendes & Camila Cabello - Senorita (Official Music Video)",
    "channel": "Shawn Mendes & Camila Cabello - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Hozier - Too Sweet (Official Lyric Video)",
    "channel": "Hozier - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Sabrina Carpenter - Espresso (Official Video)",
    "channel": "Sabrina Carpenter - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Sabrina Carpenter - Please Please Please (Official Music Video)",
    "channel": "Sabrina Carpenter - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Chappell Roan - Good Luck, Babe! (Official Lyric Video)",
    "channel": "Chappell Roan - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Teddy Swims - Lose Control (Live Session Video)",
    "channel": "Teddy Swims - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Benson Boone - Beautiful Things (Official Music Video)",
    "channel": "Benson Boone - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Djo - End of Beginning (Official Audio Song)",
    "channel": "Djo - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Travis Scott - FE!N (Official Music Video ft. Playboi Carti)",
    "channel": "Travis Scott - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Travis Scott - SICKO MODE (ft. Drake)",
    "channel": "Travis Scott - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Kanye West - CARNIVAL (Official Video)",
    "channel": "Kanye West - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Central Cee x Lil Baby - BAND4BAND (Music Video)",
    "channel": "Central Cee x Lil Baby - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Cardi B - WAP (feat. Megan Thee Stallion [Official Music Video])",
    "channel": "Cardi B - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Doja Cat - Paint The Town Red (Official Video)",
    "channel": "Doja Cat - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Beyonce - TEXAS HOLD EM (Official Lyric Video)",
    "channel": "Beyonce - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Lofi Girl - beats to relax/study to (Lofi Hip Hop Radio)",
    "channel": "Lofi Girl - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "ChilledCow - Lofi Sleep Chill Beats (Relaxing Music Stream)",
    "channel": "ChilledCow - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Chillhop Music - Chillhop Essentials Summer (Instrumental Beats)",
    "channel": "Chillhop Music - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Monstercat - Best of Gaming EDM Mix (Bass Boosted Electronic Music)",
    "channel": "Monstercat - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Spinnin Records - Club Dance Hits 2026 (EDM Party Remix)",
    "channel": "Spinnin Records - Topic",
    "category": "GLOBAL_MUSIC"
  },
  {
    "title": "Naatu Naatu Full Video Song | RRR",
    "channel": "Lahari Music | T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kesariya - Brahmastra Audio Song | Arijit Singh",
    "channel": "Sony Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Arabic Kuthu - Halamithi Habibo Video | Beast | Thalapathy Vijay | Anirudh",
    "channel": "Sun TV",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Hukum - Thalaivar Alappara Video Song | Jailer | Rajinikanth | Anirudh",
    "channel": "Sun Pictures",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Vathi Coming Video Song | Master | Vijay | Anirudh",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Rowdy Baby Full Video Song | Maari 2 | Dhanush | Sai Pallavi",
    "channel": "Wunderbar Films",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Chaleya - Jawan Video Song | Shah Rukh Khan | Nayanthara | Arijit Singh",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Jhoome Jo Pathaan Full Song | Shah Rukh Khan | Deepika | Vishal & Sheykhar",
    "channel": "YRF",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Tum Hi Ho Full Video Song | Aashiqui 2 | Arijit Singh | Aditya Roy Kapur",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Apna Bana Le - Bhediya Audio Song | Varun Dhawan | Arijit Singh",
    "channel": "Zee Music Company",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Lutt Putt Gaya - Dunki Video Song | Shah Rukh Khan | Taapsee | Arijit Singh",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Tauba Tauba - Bad Newz Full Video | Vicky Kaushal | Karan Aujla",
    "channel": "Saregama Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Illuminati Video Song - Aavesham | Fahadh Faasil | Sushin Shyam",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kurchi Madathapetti Full Video Song | Guntur Kaaram | Mahesh Babu | Thaman S",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Oo Antava Mawa Oo Oo Antava | Pushpa | Allu Arjun | Samantha",
    "channel": "T-Series Telugu",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Srivalli Full Video Song (Telugu) | Pushpa | Allu Arjun | Sid Sriram",
    "channel": "Mythri Movie Makers",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Samajavaragamana Video Song | Ala Vaikunthapurramuloo | Allu Arjun",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Butta Bomma Full Video Song | Allu Arjun | Pooja Hegde | Armaan Malik",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Ranjithame Full Video Song | Varisu | Thalapathy Vijay | Rashmika",
    "channel": "T-Series Tamil",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kaavaalaa Video Song - Jailer | Rajinikanth | Tamannaah | Anirudh",
    "channel": "Sun Pictures",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Leo - Badass Lyric Video | Thalapathy Vijay | Anirudh Ravichander",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Bloody Sweet - Leo Promo Track | Anirudh Ravichander | Vijay",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kadavul Padaippil Video Song | Tamil Melody Hit | Yuvan Shankar Raja",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Why This Kolaveri Di Official Video Song | Dhanush | Anirudh Ravichander",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Enna Sona Full Video Song | OK Jaanu | A.R. Rahman | Arijit Singh",
    "channel": "Sony Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Jai Ho Slumdog Millionaire Official Video | A.R. Rahman | Sukhwinder Singh",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Chaiyya Chaiyya Full Video Song | Dil Se | Shah Rukh Khan | Malaika Arora",
    "channel": "Venus",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kal Ho Naa Ho Title Track Full Song | Shah Rukh Khan | Sonu Nigam",
    "channel": "Sony Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Galli Vaaluga Video Song | Agnyaathavaasi | Pawan Kalyan | Anirudh",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Ramuloo Ramulaa Full Video Song | Ala Vaikunthapurramuloo | Allu Arjun",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kala Chashma - Baar Baar Dekho | Sidharth Malhotra | Katrina Kaif",
    "channel": "Zee Music Company",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Bom Diggy Diggy - Sonu Ke Titu Ki Sweety | Zack Knight | Jasmin Walia",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Dilbar Full Video Song - Satyameva Jayate | Neha Kakkar | Nora Fatehi",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Garmi Song - Street Dancer 3D | Badshah | Neha Kakkar | Nora Fatehi",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Lover - Diljit Dosanjh (Official Music Video) | MoonChild Era | Intense",
    "channel": "Diljit Dosanjh",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Born to Shine - Diljit Dosanjh Official Video | G.O.A.T. Album",
    "channel": "Diljit Dosanjh",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "295 - Sidhu Moose Wala (Official Audio) | Moosetape | The Kidd",
    "channel": "Sidhu Moose Wala",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "So High - Sidhu Moose Wala feat. BYG BYRD | Official Video Song",
    "channel": "Humble Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Brown Munde - AP Dhillon | Gurinder Gill | Shinda Kahlon | Gminxr",
    "channel": "Run-Up Records",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Excuses - AP Dhillon | Gurinder Gill | Intense | Official Audio",
    "channel": "Run-Up Records",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Cheques - Shubh (Official Music Video) | Still Rollin Album",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Baller - Shubh (Official Audio Song) | Ikky | Punjabi Hip Hop",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "One Love - Shubh (Official Video) | Punjabi Hits",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Gaddi Kaali - Jassi Gill ft. Badshah | New Punjabi Song 2026",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Pasoori - Ali Sethi x Shae Gill | Season 14 | Official Music Video",
    "channel": "Coke Studio Pakistan",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kahani Suno 2.0 - Kaifi Khalil | Official Video Song",
    "channel": "Kaifi Khalil",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Aaye Haaye - Badshah x Karan Aujla | Ek Tha Raja Album",
    "channel": "Badshah Official",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Soulmate - Badshah x Arijit Singh | Official Music Video",
    "channel": "Badshah",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Galti Se Mistake Full Video Song - Jagga Jasoos | Ranbir Kapoor | Katrina Kaif",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kar Gayi Chull - Kapoor & Sons | Badshah | Neha Kakkar | Alia Bhatt",
    "channel": "Sony Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Nashe Si Chadh Gayi Full Song - Befikre | Ranveer Singh | Vaani Kapoor | Arijit Singh",
    "channel": "YRF",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Ghungroo Song - WAR Full Video | Hrithik Roshan | Vaani Kapoor | Arijit Singh",
    "channel": "YRF",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Besharam Rang - Pathaan Song | Shah Rukh Khan | Deepika Padukone",
    "channel": "YRF",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Not Ramaiya Vastavaiya - Jawan Song | Shah Rukh Khan | Anirudh Ravichander",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Zinda Banda - Jawan Official Music Video | Shah Rukh Khan | Anirudh",
    "channel": "T-Series",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Vellake Full Video Song - Alekhya | Telugu Hit Melody",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Hoyna Hoyna Video Song - Gang Leader | Nani | Anirudh Ravichander",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Inkem Inkem Inkem Kaavaale Video Song | Geetha Govindam | Vijay Deverakonda",
    "channel": "Geetha Arts",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Yenti Yenti Video Song - Geetha Govindam | Sid Sriram | Rashmika Mandanna",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Mehabooba Video Song - KGF Chapter 2 | Yash | Srinidhi Shetty | Ravi Basrur",
    "channel": "MRT Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Toofan Video Song - KGF Chapter 2 | Yash | Prashanth Neel",
    "channel": "Hombale Films",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Sulthan - KGF Chapter 2 Full Audio | Ravi Basrur | Yash",
    "channel": "MRT Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Dheera Dheera Full Song - Magadheera | Ram Charan | Kajal Aggarwal",
    "channel": "Geetha Arts",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Seeti Maar Full Video Song - DJ | Allu Arjun | Pooja Hegde",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Pakka Local Video Song - Janatha Garage | Jr NTR | Kajal Aggarwal",
    "channel": "Lahari Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Top Lesi Poddi Full Song - Iddarammayilatho | Allu Arjun | Amala Paul",
    "channel": "Aditya Music",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Aalaporan Thamizhan Video Song - Mersal | Vijay | A.R. Rahman",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Neethanae Video Song - Mersal | A.R. Rahman | Shreya Ghoshal",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Mersal Arasan Video Song | Vijay | A.R. Rahman | Anirudh",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Single Pasanga Video Song - Natpe Thunai | Hiphop Tamizha",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Vaadi Pulla Vaadi Video Song - Meesaya Murukku | Hiphop Tamizha",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "En Jeevan Video Song - Theri | Vijay | Samantha | G.V. Prakash",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Chellama Video Song - Doctor | Sivakarthikeyan | Anirudh | Jonita Gandhi",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "So Baby Video Song - Doctor | Anirudh Ravichander | Sivakarthikeyan",
    "channel": "Sony Music South",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Arabic Kuthu Remix Bass Boosted Tamil | DJ Remix Party Track",
    "channel": "Tamil BGM Central",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Aasa Kooda - Think Indie Song | Sai Abhyankkar | Preity Mukhundhan",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Katchi Sera - Think Indie Song | Sai Abhyankkar | Samyuktha",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Enjoy Enjaami - Dhee ft. Arivu | Prod. by Santhosh Narayanan",
    "channel": "Maajja",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Neeye Oli - Sarpatta Parambarai | Santhosh Narayanan | Shan Vincent de Paul",
    "channel": "Maajja",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Vatta Vatta Chirippu - Good Night Song | Sean Roldan | Manikandan",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Naan Gaali - Thiruchitrambalam Song | Dhanush | Anirudh Ravichander",
    "channel": "Sun TV",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Megam Karukatha Video Song | Dhanush | Nithya Menen | Anirudh",
    "channel": "Sun Pictures",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Thaensudare Video Song - Lover | Sean Roldan | Manikandan",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Uyire - Minnal Murali Malayalam Video Song | Tovino Thomas | Shaan Rahman",
    "channel": "Muzik247",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Darshana Full Video Song - Hridayam | Pranav Mohanlal | Hesham Abdul Wahab",
    "channel": "Think Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Malare Ninne Kaanathirunnal - Premam | Nivin Pauly | Vijay Yesudas",
    "channel": "Anand Audio",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Scene Contra Full Video Song - Premam | Shabareesh Varma | Rajesh Murugesan",
    "channel": "Muzik247",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Appangal Embadhum Ottakkayil - Ustad Hotel | Dulquer Salmaan | Gopi Sundar",
    "channel": "Satyam Jukebox",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Keejo Kesari Ke Laal - Hanuman Bhajan | Lakhbir Singh Lakkha",
    "channel": "T-Series Bhakti Sagar",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Hanuman Chalisa by Gulshan Kumar Full Audio | Hariharan | Bhushan Kumar",
    "channel": "T-Series Bhakti",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Shiv Tandav Stotram - Shankar Mahadevan | Devotional Song",
    "channel": "Times Music Spiritual",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Aigiri Nandini Rock Version - Brodha V | Rap Music Remix",
    "channel": "Brodha V",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Machayenge - Emiway Bantai Official Video | Tony James | Desi Hip Hop",
    "channel": "Emiway Bantai",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Firse Machayenge - Emiway Bantai | Bantai Record Label",
    "channel": "Emiway Bantai",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Gully Boy - Apna Time Aayega Video | Ranveer Singh | Divine",
    "channel": "Zee Music Company",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Mirchi - DIVINE ft. MC Altaf, Phenom | Gully Gang Hip Hop",
    "channel": "Mass Appeal India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Kohinoor - DIVINE (Official Music Video) | Mass Appeal Records",
    "channel": "DIVINE",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Basti Ka Hasti - MC Stan Official Video | Insaan Album Track",
    "channel": "MC STAN",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Tadipaar - MC Stan (Official Video) | Pune Hip Hop Rap",
    "channel": "MC STAN",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "No Love - Shubh (Official Music Video) | Punjabi Rap Song",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Elevated - Shubh (Official Audio) | Trending Punjabi Song",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "We Rollin - Shubh (Official Video) | Viral Instagram Reel Audio",
    "channel": "SHUBH",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "King - Tu Aake Dekhle (Official Video) | The Carnival | Section 71",
    "channel": "King",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "King - Maan Meri Jaan (Official Music Video) | Champagne Talk | Warner Music",
    "channel": "King",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Maan Meri Jaan (Afterlife) - King x Nick Jonas | Official Video",
    "channel": "Warner Music India",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Coke Studio Tamil - Sagavaasi ft. Arivu, Khatija Rahman | Season 1",
    "channel": "Coke Studio Tamil",
    "category": "INDIAN_REGIONAL_MUSIC"
  },
  {
    "title": "Deadpool & Wolverine | Official Trailer (Ryan Reynolds, Hugh Jackman)",
    "channel": "Marvel Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Avengers: Secret Wars - First Look Teaser Trailer (MCU Phase 6 Film)",
    "channel": "Marvel Entertainment",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Spider-Man: Beyond the Spider-Verse - Official Sneak Peek (Miles Morales Animation)",
    "channel": "Sony Pictures Entertainment",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Superman (2025) - Official Teaser Trailer (James Gunn DCU)",
    "channel": "DC Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "The Batman Part II - Official Movie Announcement Promo (Robert Pattinson)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Joker: Folie a Deux | Official Teaser Trailer (Joaquin Phoenix, Lady Gaga)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Avatar: Fire and Ash - Official 4K Trailer (James Cameron Film)",
    "channel": "20th Century Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Gladiator II | Official Trailer (Paul Mescal, Denzel Washington)",
    "channel": "Paramount Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Stranger Things Season 5 | Official Teaser Trailer (The Final Season)",
    "channel": "Netflix",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Squid Game: Season 2 | Official Teaser (Lee Jung-jae Returns)",
    "channel": "Netflix",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Wednesday Season 2 | Official Announcement Teaser (Jenna Ortega)",
    "channel": "Netflix",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "House of the Dragon Season 3 | Exclusive First Look (HBO Original Series)",
    "channel": "Max",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "The Last of Us Season 2 | Official Teaser Trailer (Pedro Pascal, Bella Ramsey)",
    "channel": "Max",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Pushpa 2: The Rule Official Trailer (Hindi) (Allu Arjun | Rashmika | Sukumar)",
    "channel": "T-Series",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Pushpa 2: The Rule - The Mass Jathara Teaser (Allu Arjun | Fahadh Faasil)",
    "channel": "Mythri Movie Makers",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Kalki 2898 AD Official Trailer (Telugu) (Prabhas | Amitabh Bachchan | Kamal Haasan)",
    "channel": "Vyjayanthi Movies",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Kalki 2898 AD Release Trailer (Hindi) (Deepika Padukone | Prabhas)",
    "channel": "Saregama TV",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Devara Part 1 Official Trailer (Jr NTR | Janhvi Kapoor | Saif Ali Khan)",
    "channel": "NTR Arts",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Jailer 2 Official Motion Poster Promo (Superstar Rajinikanth | Nelson)",
    "channel": "Sun Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Leo 2 - Official Film Teaser Announcement (Thalapathy Vijay | Lokesh Kanagaraj)",
    "channel": "Seven Screen Studio",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "KGF Chapter 3 Official Concept Teaser (Yash | Prashanth Neel)",
    "channel": "Hombale Films",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Salaar Part 2: Shouryaanga Parvam Announcement Teaser (Prabhas | Prithviraj)",
    "channel": "Hombale Films",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "The Greatest of All Time (GOAT) Official Trailer (Thalapathy Vijay | Venkat Prabhu)",
    "channel": "Zee Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Vettaiyan Official Prevue | Rajinikanth | Amitabh Bachchan (TJ Gnanavel | Anirudh)",
    "channel": "Lyca Productions",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Kanguva Official Trailer (Tamil) (Suriya | Bobby Deol | Siva)",
    "channel": "Studio Green",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Thangalaan Official Trailer | Chiyaan Vikram (Pa Ranjith | GV Prakash)",
    "channel": "Studio Green",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Indian 2 (Hindustani 2) Official Trailer (Kamal Haasan | Shankar)",
    "channel": "Lyca Productions",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Amaran Official Trailer | Sivakarthikeyan (Sai Pallavi | Kamal Haasan)",
    "channel": "Raaj Kamal Films International",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Vidaamuyarchi Official Teaser | Ajith Kumar (Magizh Thirumeni | Anirudh)",
    "channel": "Lyca Productions",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Good Bad Ugly Official First Look Teaser | Ajith Kumar (Adhik Ravichandran)",
    "channel": "Mythri Movie Makers",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Stree 2 Official Trailer | Shraddha Kapoor | Rajkummar Rao (Horror Comedy Blockbuster)",
    "channel": "Maddock Films",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Bhool Bhulaiyaa 3 Official Teaser | Kartik Aaryan (Vidya Balan | Triptii Dimri)",
    "channel": "T-Series",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Singham Again Official Trailer | Ajay Devgn (Rohit Shetty Cop Universe)",
    "channel": "Jio Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Fighter Official Trailer | Hrithik Roshan | Deepika Padukone (Siddharth Anand)",
    "channel": "Viacom18 Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Animal Official Teaser | Ranbir Kapoor | Anil Kapoor (Sandeep Reddy Vanga)",
    "channel": "T-Series",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Dunki Official Drop 1 Teaser | Shah Rukh Khan (Rajkumar Hirani)",
    "channel": "Red Chillies Entertainment",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Tiger 3 Official Trailer | Salman Khan | Katrina Kaif (Maneesh Sharma | YRF Spy Universe)",
    "channel": "YRF",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "War 2 First Look Teaser | Hrithik Roshan | Jr NTR (Ayan Mukerji | Spy Universe)",
    "channel": "YRF",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Brahmastra Part 2: Dev Official Announcement Teaser (Ranbir Kapoor | Alia Bhatt)",
    "channel": "Dharma Productions",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Dhoom 4 Official Concept Trailer (Bollywood Action Film)",
    "channel": "YRF Concepts",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Fast X Part 2 (Fast 11) Official Trailer Promo (Vin Diesel | The Fast Saga)",
    "channel": "Universal Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Mission: Impossible - The Final Reckoning Official Teaser Trailer (Tom Cruise)",
    "channel": "Paramount Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Jurassic World Rebirth Official First Look Teaser (Scarlett Johansson)",
    "channel": "Universal Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Transformers One | Official Trailer (4K UHD) (Chris Hemsworth, Brian Tyree Henry)",
    "channel": "Paramount Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Sonic the Hedgehog 3 Official Trailer (Keanu Reeves as Shadow)",
    "channel": "Paramount Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Moana 2 | Official Trailer (Auli'i Cravalho, Dwayne Johnson)",
    "channel": "Walt Disney Animation Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Mufasa: The Lion King | Official Trailer (Barry Jenkins Prequel Film)",
    "channel": "Walt Disney Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Wicked | Official Final Trailer (Cynthia Erivo, Ariana Grande)",
    "channel": "Universal Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Alien: Romulus | Official Teaser Trailer (Fede Alvarez Sci-Fi Horror)",
    "channel": "20th Century Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Beetlejuice Beetlejuice | Official Trailer (Michael Keaton, Jenna Ortega)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "A Quiet Place: Day One | Official Final Trailer (Lupita Nyong'o)",
    "channel": "Paramount Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Godzilla x Kong: The New Empire - Official Trailer (Monsterverse Action)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Furiosa: A Mad Max Saga | Official Trailer 2 (Anya Taylor-Joy, Chris Hemsworth)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Kingdom of the Planet of the Apes | Official Trailer (Wes Ball Sci-Fi Action)",
    "channel": "20th Century Studios",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Dune: Part Two | Official Trailer 3 (Timothee Chalamet, Zendaya)",
    "channel": "Warner Bros. Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "One Piece Season 2 | Behind the Scenes Sneak Peek (Live Action Series)",
    "channel": "Netflix",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Arcane: Season 2 | Official Trailer (League of Legends Animation Series)",
    "channel": "Netflix",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Demon Slayer: Infinity Castle Arc - Movie Trilogy Announcement Teaser (Ufotable Anime)",
    "channel": "Aniplex USA",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Jujutsu Kaisen Season 3: Culling Game Arc Official Teaser (MAPPA Anime Series)",
    "channel": "TOHO animation",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Chainsaw Man – The Movie: Reze Arc Official Teaser (Anime Feature Film)",
    "channel": "MAPPA CHANNEL",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Attack on Titan Final Season THE FINAL CHAPTERS Special 2 Trailer (Eren Yeager Climax)",
    "channel": "Pony Canyon",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Solo Leveling Season 2 - Arise from the Shadow Official Teaser Trailer (Sung Jinwoo Anime)",
    "channel": "Aniplex of America",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Bleach: Thousand-Year Blood War Part 3 - The Conflict Official Trailer (Ichigo Kurosaki Anime)",
    "channel": "VIZ Media",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Dragon Ball DAIMA | Main Trailer (Akira Toriyama New Series)",
    "channel": "Toei Animation",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "My Hero Academia: You're Next | Official Movie Trailer (Deku vs Dark Might)",
    "channel": "TOHO animation",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Avengers: Endgame - Final Battle Climax Scene (4K 60FPS) (Portals Scene | Movie Clip)",
    "channel": "Filmey Clips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Spider-Man: No Way Home - Three Spideys Swing Scene HD (Tobey, Andrew, Tom Holland Clip)",
    "channel": "Binge Society",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "The Dark Knight - Opening Bank Heist Scene (1080p) (Joker Intro | Christopher Nolan)",
    "channel": "Movieclips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Interstellar - Docking Scene (No Time for Caution) 4K (Matthew McConaughey Clip)",
    "channel": "SciFi Movie Clips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Inception - Hallway Zero Gravity Fight Scene HD (Joseph Gordon-Levitt Action Clip)",
    "channel": "Warner Archive",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "John Wick: Chapter 4 - Top-Down Dragon's Breath Shotgun Scene (Keanu Reeves Action)",
    "channel": "Lionsgate Movies",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Vikram - Interval Fight Scene with Agent Tina 4K (Kamal Haasan | Lokesh Kanagaraj)",
    "channel": "Raaj Kamal Films",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Leo - Coffee Shop Fight Scene (Full HD Uncut) (Thalapathy Vijay Action Scene)",
    "channel": "Seven Screen Studio",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Jailer - Tiger Muthuvel Pandian Interrogation Scene (Rajinikanth Mass Dialogue Clip)",
    "channel": "Sun Pictures",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Baahubali 2: The Conclusion - Climax War Scene HD (Prabhas vs Rana Daggubati)",
    "channel": "Arka Media Works",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "KGF Chapter 2 - Kalashnikov Gun Shooting Police Station Scene (Rocky Bhai Mass Scene)",
    "channel": "Hombale Films",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "RRR - Bridge Rescue Scene Full HD (Ram Charan & Jr NTR Action Scene)",
    "channel": "DVV Entertainment",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Animal - Pre-Interval Axe Fight Machine Gun Scene 4K (Ranbir Kapoor Action Clip)",
    "channel": "T-Series Clips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Jawan - Metro Hijack Scene with Shah Rukh Khan HD (SRK Dialogue Movie Clip)",
    "channel": "Red Chillies Clips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Pathaan - Train Fight Scene with Salman Khan Entry HD (Tiger Entry in Pathaan)",
    "channel": "YRF Clips",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Top 10 Marvel Post Credits Scenes of All Time (MCU Easter Eggs & Teasers)",
    "channel": "WatchMojo.com",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Ending Explained: Inception Spinning Top Mystery Solved (Movie Climax Breakdown)",
    "channel": "Film Theory",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Interstellar Ending and 5th Dimension Tesseract Explained (Sci-Fi Analysis)",
    "channel": "Cinema Cartography",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Everything Wrong With Avengers: Endgame In 20 Minutes (Movie Movie Sins Review)",
    "channel": "CinemaSins",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Honest Trailers - Deadpool & Wolverine (Funny Movie Parody Review)",
    "channel": "Screen Junkies",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Pitch Meeting - Madame Web (Hilarious Comedy Movie Roast)",
    "channel": "Screen Rant",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Tamil Talkies - Indian 2 Honest Movie Review (Blue Sattai Maran Roast Review)",
    "channel": "Tamil Talkies",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Plip Plip - Annapoorani Movie Roast Video (Tamil Comedy Movie Roasting)",
    "channel": "Plip Plip",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Komedian Karthi - Leo Movie Climax Troll and Review (Tamil Movie Comedy Troll)",
    "channel": "Komedian Karthi",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Tried & Refused Productions - Stree 2 Movie Review (Bollywood Film Breakdown)",
    "channel": "Tried & Refused Productions",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Suraj Kumar - Singham Again Trailer Reaction and Review (Bollywood Box Office Review)",
    "channel": "Suraj Kumar",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Film Companion - Anurag Kashyap Full In-Depth Interview (Anupama Chopra Bollywood Talk)",
    "channel": "Film Companion",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "BR Reviews - Vettaiyan Movie First Day First Show Review (Baradwaj Rangan Cinema Review)",
    "channel": "Galatta Plus",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Behindwoods Oru Kadhai Sollattuma Sir - Lokesh Kanagaraj Interview (Tamil Director Chat)",
    "channel": "BehindwoodsTV",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Galatta Voice - Thalapathy Vijay Fans Celebration GOAT FDFS (Theatre Public Review)",
    "channel": "Galatta Tamil",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "IndiaGlitz Tamil - Amaran Public Opinion & Box Office Collection (Cinema News Update)",
    "channel": "IndiaGlitz Tamil Movies",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Cinema Vikatan - Rajinikanth Exclusive Speech at Audio Launch (Tamil Movie Stage Event)",
    "channel": "Cinema Vikatan",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Sun TV Serial Promo - Kayal Today Episode 950 (Mega Serial Promo Clip)",
    "channel": "Sun TV",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Vijay TV Serial Promo - Siragadikka Aasai Tomorrow Promo (Tamil TV Serial Drama)",
    "channel": "Vijay Television",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Zee Tamil Serial Promo - Karthigai Deepam Special Episode (TV Soap Opera Promo)",
    "channel": "Zee Tamil",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Colors Tamil Serial - Idhu Solla Marandha Kadhai Promo (Daily Serial Episode)",
    "channel": "Colors Tamil",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Star Maa Serial - Guppedantha Manasu Today Episode Promo (Telugu Serial Promo)",
    "channel": "Star Maa",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "Star Jalsha Serial - Anurager Chhowa Mega Episode Promo (Bengali Serial Drama)",
    "channel": "Star Jalsha",
    "category": "MOVIES_TRAILERS_SERIES"
  },
  {
    "title": "I Survived 100 Days in Hardcore Minecraft (Full Movie) [Minecraft]",
    "channel": "Luke TheNotable",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Minecraft Speedrun World Record 8:45 Any% Glitchless [Minecraft]",
    "channel": "xQc Clips",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Building a 1:1 Scale Mega Kingdom in Minecraft Survival [Minecraft]",
    "channel": "Grian",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Trapping 100 Players in a Giant Bedrock Box [Minecraft]",
    "channel": "MrBeast Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Minecraft But The World Expands Every Time You Jump [Minecraft]",
    "channel": "Dream",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Minecraft Manhunt 5 Hunters FINALE REMATCH [Minecraft]",
    "channel": "Dream",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Hermitcraft Season 10 - Episode 25: Massive Farm Build [Minecraft]",
    "channel": "Mumbo Jumbo",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "100 Days in Modded RLcraft (I Lost My Mind) [Minecraft]",
    "channel": "Forge Labs",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "GTA 5 Thug Life Moments & Fails Compilation #85 [GTA 5]",
    "channel": "Red Arcade",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "GTA 5 RP: Arresting the Biggest Drug Lord on the Server [GTA 5]",
    "channel": "NoPixel RP Highlights",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Spent $50,000,000 in GTA Online in 24 Hours [GTA 5]",
    "channel": "TGG",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Can You Beat GTA 5 Without Taking Any Damage? [GTA 5]",
    "channel": "DarkViperAU",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Techno Gamerz GTA 5 Gameplay #150: Michael Rescues Franklin [GTA 5]",
    "channel": "Techno Gamerz",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Mythpat GTA 5 Mod: Turning into Hulk in Los Santos [GTA 5]",
    "channel": "Mythpat",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "CarryisLive GTA 5 Stream: Driving Supercars off Mount Chiliad [GTA 5]",
    "channel": "CarryisLive",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Survived the Scariest Horror Game in Roblox (Doors Hotel) [Roblox]",
    "channel": "KreekCraft",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Spending 1,000,000 Robux on the Rarest Limited Items [Roblox]",
    "channel": "Flamingo",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Escaping the World's Hardest 500 Stage Obby in Roblox [Roblox]",
    "channel": "DanTDM",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Total Gaming Plays Roblox Blox Fruits for the First Time [Roblox]",
    "channel": "Total Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Roblox Brookhaven RP: Sneaking into the Secret Mayor Bunker [Roblox]",
    "channel": "IBella",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Winning a Solo Game with Only Grey Pistols in Fortnite [Fortnite]",
    "channel": "Ninja",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Fortnite Chapter 5 Season 4 Live Event: Doctor Doom Destroys Island [Fortnite]",
    "channel": "Lachlan",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "1v1 Against the Best Controller Player in Fortnite [Fortnite]",
    "channel": "SypherPK",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Pretended to Be a Noob in Ranked Fortnite Tournaments [Fortnite]",
    "channel": "Ali-A",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Clix 50 Kill Squad Wipe Gameplay in Unreal Ranked [Fortnite]",
    "channel": "Clix",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "TenZ Best Radiant Moments & Crazy Headshots Montage [Valorant]",
    "channel": "TenZ",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "VCT Champions 2026 Grand Finals Map 5 Overtime Clutch [Valorant]",
    "channel": "VALORANT Champions Tour",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Pretending to Be Bronze in an Immortal Lobby on Valorant [Valorant]",
    "channel": "Kyedae",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Tarik Radiants vs 5 Stream Streamers Showdown Match [Valorant]",
    "channel": "tarik",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Top 50 Craziest Valorant Aces and Outplays of 2026 [Valorant]",
    "channel": "Protatomonster",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Warzone Rebirth Island 45 Kill Solo vs Squads World Record [Call of Duty]",
    "channel": "Aydan",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Black Ops 6 Multiplayer Full Walkthrough Campaign Part 1 [Call of Duty]",
    "channel": "theRadBrad",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Scump Drops a Nuke with Every Gun in MW3 [Call of Duty]",
    "channel": "Scump",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "NICKMERCS Rages at Hacker in Warzone Ranked [Call of Duty]",
    "channel": "NICKMERCS",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Apex Legends Season 23 Ranked Solo to Predator with Wraith [Apex Legends]",
    "channel": "iiTzTimmy",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Aceu 1v3 Movement God Highlights in Apex Legends [Apex Legends]",
    "channel": "Aceu",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Mortal 1v4 Last Circle Clutch in BGMI Tournament Finals [PUBG / BGMI]",
    "channel": "Mortal",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Jonathan Gaming 25 Kills Solo vs Squads God Gameplay [PUBG / BGMI]",
    "channel": "JONATHAN GAMING",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Scout Drops 30 Kills with AWM in Erangel Ranked [PUBG / BGMI]",
    "channel": "scoutOP",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Dynamo Gaming Classic Live Stream: Erangel Rush Gameplay [PUBG / BGMI]",
    "channel": "Dynamo Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Total Gaming 1v4 Clutch in Free Fire Ranked Match Grandmaster [Free Fire]",
    "channel": "Total Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Desi Gamers One Tap Headshot Montage in Free Fire [Free Fire]",
    "channel": "Desi Gamers",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Gyan Gaming Pushing to Top 1 in Free Fire Server [Free Fire]",
    "channel": "Gyan Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Elden Ring Shadow of the Erdtree Final Boss Hitless Run [Elden Ring]",
    "channel": "Ongbal",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Can You Beat Elden Ring with Only Level 1 Wretch and Club? [Elden Ring]",
    "channel": "Bushy",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Let Me Solo Her Defeats Malenia 1000 Times in Co-op [Elden Ring]",
    "channel": "Let Me Solo Her",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Faker Insane 1v2 Outplay Worlds 2026 Semifinals [League of Legends]",
    "channel": "LoL Esports",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Tyler1 Rages After Losing Promo Game in Challenger [League of Legends]",
    "channel": "loltyler1",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Top 10 Craziest Baron Steals in League of Legends History [League of Legends]",
    "channel": "Kaza LoL CS",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Unlocking the Newest Hypercharge Brawler in Brawl Stars [Brawl Stars]",
    "channel": "KairosTime Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Pushing 100,000 Trophies in Brawl Stars Ranked Mode [Brawl Stars]",
    "channel": "Rey - Brawl Stars",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Town Hall 17 3-Star Attack Strategy in Clan War Leagues [Clash of Clans]",
    "channel": "Judo Sloth Gaming",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Top 1 Global Ladder Match: 2.6 Hog Rider vs Mega Knight Pekka [Clash Royale]",
    "channel": "Ken",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Corpse Husband 200 IQ Impostor Play with Valkyrae and Sykkuno [Among Us]",
    "channel": "Corpse Husband",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "500 IQ Detective Deduction Round in 15 Player Among Us [Among Us]",
    "channel": "Disguised Toast",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Markiplier Plays FNAF: Into the Pit (Part 1) [Five Nights at Freddys]",
    "channel": "Markiplier",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "PewDiePie Plays Resident Evil Village (Full Walkthrough Part 1) [Horror Gaming]",
    "channel": "PewDiePie",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Jacksepticeye Scared Out of His Mind in Phasmophobia VR [Horror Gaming]",
    "channel": "jacksepticeye",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Catching Every Shiny Legendary Pokemon in Generation 9 [Pokemon]",
    "channel": "aDrive",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Beat Pokemon Platinum with Only a Magikarp (Impossible Nuzlocke) [Pokemon]",
    "channel": "SmallAnt",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Super Mario 64 120 Star Speedrun in 1:36:15 [World Record] [Speedrun]",
    "channel": "Simply",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "The Legend of Zelda: Tears of the Kingdom Any% in 42 Minutes [Speedrun]",
    "channel": "Player5",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Winning 10 Crowns in a Row Without Jumping in Fall Guys [Fall Guys]",
    "channel": "Loki",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Opening $1,000 Worth of Ultimate Team Packs (Got 99 Messi) [EA Sports FC 25]",
    "channel": "Castrom1021",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Real Madrid vs Barcelona UEFA Champions League Final Gameplay [EA Sports FC 25]",
    "channel": "BIIBOB9",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "The International 2026 Dota 2 Grand Finals - Game 5 Decider [Esports]",
    "channel": "dota2",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "s1mple 1v4 Deagle Clutch in CS2 Major Finals 2026 [CS2]",
    "channel": "ESL Counter-Strike",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Opening 100 Weapon Cases in CS2: Got a $15,000 Dragon Lore [CS2]",
    "channel": "Anomaly",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Grandmaster Top 500 Genji Blade Montage in Competitive [Overwatch 2]",
    "channel": "Necros",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Surviving 24 Hours in the World's Scariest Roblox SCP Lab [Roblox]",
    "channel": "Thinknoodles",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Trolling My Friends with 1,000 Custom Traps in Minecraft [Minecraft]",
    "channel": "Skeppy",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Built a Prison with 1,000 Security Cameras to Trap Hackers [Minecraft]",
    "channel": "PrestonPlayz",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Beating Minecraft Using Only TNT to Mine and Attack [Minecraft]",
    "channel": "WadZee",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Spent 2,000 Days in Hardcore Minecraft (The Ultimate World) [Minecraft]",
    "channel": "SB737",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Aphmau and Aaron Adopt a Baby Werewolf in Minecraft Roleplay [Minecraft]",
    "channel": "Aphmau",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "SSundee Modded Minecraft: Crazy Craft Episode 50 God Armor [Minecraft]",
    "channel": "SSundee",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "DanTDM Revisits His Old Minecraft Lab from 10 Years Ago [Minecraft]",
    "channel": "DanTDM",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "CaptainSparklez Plays Revenge (Creeper Aw Man) in Minecraft 2026 [Minecraft]",
    "channel": "CaptainSparklez",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Hermitcraft Season 10 - Grian Steals All The Diamonds on Server [Minecraft]",
    "channel": "Grian",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Jelly Plays GTA 5: Driving a Flying Tank Across the Map [GTA 5]",
    "channel": "Jelly",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Slogoman GTA 5: Impossible Ramp Stunts with Monster Trucks [GTA 5]",
    "channel": "Slogoman",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Typical Gamer GTA 5 Stunt Races with 30 YouTubers Live [GTA 5]",
    "channel": "Typical Gamer",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Kwebbelkop GTA 5 Best Funny Moments & Stunt Fails [GTA 5]",
    "channel": "Kwebbelkop",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Techno Gamerz GTA 5 Episode 100: Buying the Most Expensive Yacht [GTA 5]",
    "channel": "Techno Gamerz",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "CarryisLive GTA 5: Escaping 5-Star Police Chase in Superbike [GTA 5]",
    "channel": "CarryisLive",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "LuzuGames Roblox: Adopt Me Pet Trade Scams Exposed [Roblox]",
    "channel": "LuzuGames",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Denis Plays Roblox Obby But Every 10 Seconds Gravity Inverts [Roblox]",
    "channel": "Denis",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "InquisitorMaster Playing Roblox Murder Mystery 2 as Sherriff [Roblox]",
    "channel": "InquisitorMaster",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "ItsFunneh Roblox: Camping 3 The Monster in the Woods [Roblox]",
    "channel": "ItsFunneh",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "LankyBox Roblox: Guess The Secret Rainbow Friends Character [Roblox]",
    "channel": "LankyBox",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Ali-A Fortnite Live: New Weapon Unlocked In Secret Bunker [Fortnite]",
    "channel": "Ali-A",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Feats of Strength: 50 Pros vs 500 Zombies in Fortnite [Fortnite]",
    "channel": "LazarBeam",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "I Did 0 Damage and Won a Fortnite Victory Royale [Fortnite]",
    "channel": "LazarBeam",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Playing Fortnite on the Smallest Screen in the World [Fortnite]",
    "channel": "Muselk",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Fortnite Season 4 Battle Pass 100 Tiers Unboxing in 5 Minutes [Fortnite]",
    "channel": "FaZe Rug",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Subroza Best Crosshair Placement & Duelist Guide Montage [Valorant]",
    "channel": "Subroza",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Hiko 1v5 Clutch with Sova Shock Darts on Bind [Valorant]",
    "channel": "Hiko",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Sinatraa Sova Recon Darts Lineups and Odin Spam Highlights [Valorant]",
    "channel": "sinatraa",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "ShahZaM Reacts to the Best Valorant Esports Plays of 2026 [Valorant]",
    "channel": "ShahZaM",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Wardell OP Operator Highlights on Ascent & Haven [Valorant]",
    "channel": "WARDELL",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Top 100 Funniest Gaming Fails and Bugs of the Decade [Gaming Fails]",
    "channel": "Spunphouse",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "Instant Karma in Multiplayer Video Games Highlights [Gaming Fails]",
    "channel": "Gamers Little Playground",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "E3 / Summer Game Fest 2026 Top 20 Most Anticipated Game Trailers [Gaming Highlights]",
    "channel": "IGN",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "GTA 6 Gameplay Reveal Reaction & Analysis [Gaming Review]",
    "channel": "GameSpot",
    "category": "GAMING_ESPORTS"
  },
  {
    "title": "$1 vs $1,000,000 Luxury Hotel Room!",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Last To Leave Circle Wins $500,000",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Surviving 7 Days In An Abandoned City",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Spent 50 Hours In Solitary Confinement",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Built 100 Wells In Africa (Full Documentary Video)",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Ages 1 - 100 Fight For $500,000",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Face Your Biggest Fear To Win $800,000",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "$10,000 Every Day You Survive In The Wilderness",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Ate The World's Largest Slice Of Pizza",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Giving Away $100,000 To Random Strangers In Need",
    "channel": "MrBeast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Survived on $0.01 for 30 Days Across the Country",
    "channel": "Ryan Trahan",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Delivered a Penny to MrBeast in 30 Days",
    "channel": "Ryan Trahan",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Surviving 100 Hours at the World's Cheapest Hotel ($1 Night)",
    "channel": "Ryan Trahan",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "I Traveled 10,000 Miles on Roller Skates",
    "channel": "Ryan Trahan",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sidemen Extreme Hide & Seek in a $50,000,000 Mansion",
    "channel": "Sidemen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sidemen Tinder in Real Life 5 (YouTube Edition)",
    "channel": "Sidemen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sidemen 20 vs 1: Kai Cenat Edition",
    "channel": "Sidemen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sidemen $100 vs $10,000 Holiday Trip: Japan Edition",
    "channel": "Sidemen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sidemen The Wheel: Game Show Episode 4",
    "channel": "Sidemen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Dude Perfect: Real Life Trick Shots 4",
    "channel": "Dude Perfect",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Dude Perfect: Stereotypes: Gym & Fitness Edition",
    "channel": "Dude Perfect",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Dude Perfect: Overtime Episode 30 | Giant Sumo Battle",
    "channel": "Dude Perfect",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Dude Perfect: Bow & Arrow Trick Shots (Unbelievable Hits)",
    "channel": "Dude Perfect",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Airrack: I Snuck into the Oscars Red Carpet Uninvited",
    "channel": "Airrack",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Airrack: Surviving 24 Hours on a Deserted Island with Strangers",
    "channel": "Airrack",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Airrack: Opening the World's Largest Pizza Store",
    "channel": "Airrack",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Logan Paul: I Bought a $5,000,000 Pokemon Card (Fake or Real?)",
    "channel": "Logan Paul",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Jake Paul: My Next Boxing Match Official Announcement & Training",
    "channel": "Jake Paul",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Emma Chamberlain: A Day In Paris During Fashion Week (Vlog)",
    "channel": "emma chamberlain",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Emma Chamberlain: My Honest Morning Routine & Making Coffee",
    "channel": "emma chamberlain",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "David Dobrik: Surprising My Best Friends with Brand New Ferraris!",
    "channel": "David Dobrik",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "David Dobrik: Best Bloopers & Vlogs Moments of the Year",
    "channel": "David Dobrik",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Nelk Boys: Pranking Fake Cops in Miami Gone Completely Wrong",
    "channel": "NELK",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Nelk Boys: Crashing a Millionaire Yacht Party in Monaco",
    "channel": "NELK",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Brent Rivera: Surprising My Sister with Her Dream House!",
    "channel": "Brent Rivera",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Stokes Twins: I Built a Secret Underground Bunker In My Room",
    "channel": "Stokes Twins",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Unspeakable: Filling My Entire House with 10,000,000 Foam Peanuts",
    "channel": "Unspeakable",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Preston: Last to Drop the Heavy Weight Wins $250,000 Challenge",
    "channel": "Preston",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Lexi Rivera: I Hid in My Brother's Car for 24 Hours Undetected",
    "channel": "Lexi Rivera",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sourav Joshi Vlogs: Hamara Naya Ghar Final Ready! First Look Vlog",
    "channel": "Sourav Joshi Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sourav Joshi Vlogs: Piyush ki Nayi Cycle & Family Trip to Nainital",
    "channel": "Sourav Joshi Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Flying Beast: Taking My Family on a Surprise International Vacation",
    "channel": "Flying Beast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Flying Beast: Flying My Own Plane Across India Vlog",
    "channel": "Flying Beast",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Gaurav Taneja: Birthday Celebration Gone Crazy in Delhi",
    "channel": "Gaurav Taneja",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "VJ Siddhu Vlogs: Unlimited Seafood Feast in Chennai with Friends",
    "channel": "VJ Siddhu Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "VJ Siddhu Vlogs: Funniest Village Cooking & Food Tasting Challenge",
    "channel": "VJ Siddhu Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Irfan's View: Trying the Most Expensive Biryani in Dubai ($500 Plate)",
    "channel": "Irfan's View",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Irfan's View: Kerala Food Tour - Non-Stop Street Food Eating Vlog",
    "channel": "Irfan's View",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "TTF Vlogs: Superbike Chennai to Ladakh Solo Road Trip Day 5",
    "channel": "TTF Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "TTF Vlogs: Riding 300 km/h on Track with Friends (Insane Speed)",
    "channel": "TTF Vlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Madan Gowri: Top 10 Bizarre Mysteries That Science Can't Explain (Tamil)",
    "channel": "Madan Gowri",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Madan Gowri: Alien Signals Found in Space? Latest News Update",
    "channel": "Madan Gowri",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Village Cooking Channel: Traditional 100 KG Whole Goat Biryani Feast",
    "channel": "Village Cooking Channel",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Village Cooking Channel: Cooking 500 Country Chickens for Orphanage",
    "channel": "Village Cooking Channel",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Village Cooking Channel: Giant Crab Curry Recipe & Village Feast",
    "channel": "Village Cooking Channel",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Village Food Secrets: Traditional Mutton Karahi Recipe in Village",
    "channel": "Village Food Secrets",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Grandpa Kitchen: 1000 Eggs Omelette Cooking for Homeless Children",
    "channel": "Grandpa Kitchen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Foodie Incarnate: World's Biggest 10 KG Bahubali Samosa Challenge",
    "channel": "Foodie Incarnate",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Aayush Sapra: Eating Everything on McDonald's Menu in One Sitting",
    "channel": "Aayush Sapra",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Wanderers Hub: 7 Days in Switzerland Luxury Train Journey Vlog",
    "channel": "Wanderers Hub",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Shenaz Treasury: Most Romantic Luxury Resort in Maldives Tour",
    "channel": "Shenaz Treasury",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Tanya Khanijow: Solo Female Traveling in Egypt - Honest Travel Vlog",
    "channel": "Tanya Khanijow",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Mumbiker Nikhil: Buying My Dream Car - Emotional Family Vlog",
    "channel": "Mumbiker Nikhil",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Gaurav Chaudhary: A Day in Dubai with My Gadgets & Cars (Vlog)",
    "channel": "Gaurav Chaudhary",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Casey Neistat: Snowboarding Through the Streets of New York City",
    "channel": "CaseyNeistat",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Casey Neistat: The $21,000 First Class Airplane Seat (Was it worth it?)",
    "channel": "CaseyNeistat",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Yes Theory: Asking Strangers in Airport to Fly to Europe with Us",
    "channel": "Yes Theory",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Yes Theory: Surviving 24 Hours in the World's Coldest Inhabited City",
    "channel": "Yes Theory",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Kara and Nate: 100 Countries Completed! Our 4 Year Journey Around World",
    "channel": "Kara and Nate",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Sailing La Vagabonde: Crossing the Atlantic Ocean in Our Catamaran",
    "channel": "Sailing La Vagabonde",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Peter McKinnon: The 8-Minute Morning Routine That Changed My Life",
    "channel": "Peter McKinnon",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Roman Atwood Vlogs: Plastic Ball Prank on My Wife (House Full of Balls)",
    "channel": "RomanAtwoodVlogs",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "VitalyzdTv: Russian Hitman Prank (Gone Wrong in Public)",
    "channel": "VitalyzdTv",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Furious Pete: Eating 100 Slices of Pizza in 30 Minutes World Record",
    "channel": "Furious Pete",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "LAHWF: Pretending to Be Someone's Long Lost Friend in Public",
    "channel": "LAHWF",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "BigDawsTv: Giving Strangers $100 If They Smile at Me",
    "channel": "BigDawsTv",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "ThatWasEpic: Asking Strangers for Their Shoes (Gave Them $500)",
    "channel": "ThatWasEpic",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "RossCreations: Putting Beans in People's Computers & Calling Tech Support",
    "channel": "Vlog Creations",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "JiDion: Getting a Haircut at an NBA Game (Courtside Prank)",
    "channel": "JiDion",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "IShowSpeed: IShowSpeed Travels to Brazil and Meets Ronaldo Fans",
    "channel": "IShowSpeed",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Kai Cenat: 30-Day Sleepover Stream Highlights with Special Guests",
    "channel": "Kai Cenat",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Adin Ross: Swae Lee and Quavo Freestyle in Studio Live Stream",
    "channel": "Adin Live",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "FaZe Rug: I Explored an Abandoned Haunted Hospital at 3:00 AM",
    "channel": "FaZe Rug",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "SSSniperWolf: Dumbest Criminals Caught on Camera Reactions",
    "channel": "SSSniperWolf",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "PewDiePie: Reading the Funniest Reddit Posts (Cringe Tuesday)",
    "channel": "PewDiePie",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "CinnamonToastKen: Funniest Dr. Phil Guests Ever React Video",
    "channel": "CinnamonToastKen",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Penguinz0: The Most Bizarre YouTube Drama of the Year",
    "channel": "penguinz0",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Cody Ko: That's Cringe - Jake Paul's Awkward Team 10 Videos",
    "channel": "Cody Ko",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Noel Miller: Standup Comedian Roasts Terrible Rap Music Videos",
    "channel": "Noel Miller",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Danny Gonzalez: I Pretended to Be a Billionaire on Instagram for a Month",
    "channel": "Danny Gonzalez",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Drew Gooden: Buying Every Product Advertised to Me on Instagram",
    "channel": "Drew Gooden",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Kurtis Conner: The Most Ridiculous Alpha Male TikToks Ever Made",
    "channel": "Kurtis Conner",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Jarvis Johnson: Trying to Survive the 5-Minute Crafts Morning Routine",
    "channel": "Jarvis Johnson",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Eddy Burback: I Ate at Every Rainforest Cafe in North America",
    "channel": "Eddy Burback",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Supercar Blondie: Driving the World's Most Futuristic Concept Hypercar",
    "channel": "Supercar Blondie",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Donut Media: Everything You Need to Know About the Nissan Skyline GTR",
    "channel": "Donut",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "WhistlinDiesel: Can a CyberTruck Survive an 8-Foot Drop Off a Crane?",
    "channel": "WhistlinDiesel",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Cleetus McFarland: We Bought a Racetrack! First Burnout at Freedom Factory",
    "channel": "Cleetus McFarland",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "JerryRigEverything: iPhone 16 Pro Max Durability Scratch & Bend Test",
    "channel": "JerryRigEverything",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Unbox Therapy: The $100,000 Custom PC Desk Setup Tour",
    "channel": "Unbox Therapy",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Marques Brownlee: The Worst Tech Product I Have Ever Reviewed",
    "channel": "Marques Brownlee",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Linus Tech Tips: We Water-Cooled Our Entire House with a Swimming Pool",
    "channel": "Linus Tech Tips",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "iJustine: Apple Vision Pro Unboxing & First 24 Hours Experience",
    "channel": "iJustine",
    "category": "VIRAL_CHALLENGES_VLOGS"
  },
  {
    "title": "Zakir Khan - When You Meet Your Crush for First Time (Stand Up Comedy)",
    "channel": "Zakir Khan",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Zakir Khan - Chacha Vidhayak Hain Hamare Live Special Clips",
    "channel": "Zakir Khan",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Zakir Khan - Sakht Launda Philosophy & Indian School Life",
    "channel": "Zakir Khan",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Anubhav Singh Bassi - Cheating in School Exams (Full Stand Up Video)",
    "channel": "Anubhav Singh Bassi",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Anubhav Singh Bassi - Roommate Stories & Hostel Shenanigans",
    "channel": "Anubhav Singh Bassi",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Anubhav Singh Bassi - Waxing Experience (Hilarious Comedy Set)",
    "channel": "Anubhav Singh Bassi",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Abhishek Upmanyu - Friends, Crime & The Delhi Police (Stand Up Comedy)",
    "channel": "Abhishek Upmanyu",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Abhishek Upmanyu - Delhi vs Mumbai People Comparison Jokes",
    "channel": "Abhishek Upmanyu",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Abhishek Upmanyu - Marriage & Indian Relatives Asking for Grandkids",
    "channel": "Abhishek Upmanyu",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Samay Raina - Dark Humour & Chess Standup Comedy Show Live",
    "channel": "Samay Raina",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Munawar Faruqui - Ghost Stories & Middle Class Indian Families",
    "channel": "Munawar Faruqui",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kenny Sebastian - Why Middle Class Indian Moms Love Steel Utensils",
    "channel": "Kenny Sebastian",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kenny Sebastian - Driving in India & Traffic Police Conversations",
    "channel": "Kenny Sebastian",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Tanmay Bhat - Funniest Indian Memes Review with Rohan Joshi & Nishant",
    "channel": "Tanmay Bhat",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Tanmay Bhat - Reacting to Cringe Shark Tank India Pitches (Roast)",
    "channel": "Tanmay Bhat",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Tanmay Bhat - Testing Crazy Life Hacks with Aakash Gupta",
    "channel": "Tanmay Bhat",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Aakash Gupta - Sarojini Nagar Bargaining & Shopping Moments",
    "channel": "Aakash Gupta",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Rahul Subramanian - Breakups, Dating Apps & Corporate Employees",
    "channel": "Rahul Subramanian",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Vir Das - What India Thinks About American Politics Live at Netflix",
    "channel": "Vir Das",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kanan Gill - Pretentious Movie Reviews: Main Prem Ki Diwani Hoon",
    "channel": "Kanan Gill",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CarryMinati - Tik Tok vs YouTube: The End (Official Roast Video)",
    "channel": "CarryMinati",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CarryMinati - The Art of Bad Indian Reality TV Shows (Roasting)",
    "channel": "CarryMinati",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CarryMinati - Motiversity: Fake Motivational Speakers Roasted",
    "channel": "CarryMinati",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "BB Ki Vines - Angry Masterji Part 15 (Comedy Sketch)",
    "channel": "BB Ki Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "BB Ki Vines - Titu Mama at Bank Loan Counter (Hilarious Skit)",
    "channel": "BB Ki Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "BB Ki Vines - Bancho and Sameer Go on a Double Date",
    "channel": "BB Ki Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "BB Ki Vines - Papa Maakichu: Indian Parents vs Modern Technology",
    "channel": "BB Ki Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Ashish Chanchlani Vines - Exam Ka Mausam & Tuition Classes Skit",
    "channel": "Ashish Chanchlani Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Ashish Chanchlani - Types of Doctors in India (Comedy Video)",
    "channel": "Ashish Chanchlani Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Ashish Chanchlani - When Your Best Friend Gets a Girlfriend",
    "channel": "Ashish Chanchlani Vines",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Harsh Beniwal - Daaru Pe Charcha with Friends (Comedy Skit)",
    "channel": "Harsh Beniwal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Harsh Beniwal - A Day in College Backbenchers Life Part 3",
    "channel": "Harsh Beniwal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Round2hell - 1920 Evil Returns Parody (Hilarious Comedy Horror)",
    "channel": "Round2hell",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Round2hell - The Modern Zombie Apocalypse in Indian Village",
    "channel": "Round2hell",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Round2hell - Aladdin and the Magic Lamp (Extreme Comedy Parody)",
    "channel": "Round2hell",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Amit Bhadana - Desi vs Angrezi (Indian Village vs City Comedy)",
    "channel": "Amit Bhadana",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Parithabangal - Types of IT Employees in Office (Tamil Comedy Skit)",
    "channel": "Parithabangal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Parithabangal - Modern Marriage & Reception Fun (Gopi Sudhakar)",
    "channel": "Parithabangal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Parithabangal - Cricket Fans Reaction When Team Loses Match",
    "channel": "Parithabangal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Parithabangal - School Reopening & Books Shopping Atrocities",
    "channel": "Parithabangal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Parithabangal - Gym Newbies on January 1st (Comedy Troll Video)",
    "channel": "Parithabangal",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Jump Cuts - Types of Engineers in Tamil Nadu (Comedy Sketch)",
    "channel": "Jump Cuts",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Jump Cuts - Arranged Marriage Interview with Girl's Family",
    "channel": "Jump Cuts",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Blacksheep - Backbenchers vs Toppers in College Practical Exam",
    "channel": "Black Sheep",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Blacksheep - Uncle Atrocities in Family Functions & Festivals",
    "channel": "Black Sheep",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kaathadi Club - TN Pablobal Comedy Parody & Village Shenanigans",
    "channel": "Kaathadi club",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kaathadi Club - Local Tea Shop Gossip & Politics Arguments",
    "channel": "Kaathadi club",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Guy Skills - Mask Boy vs Possessive Psycho Comedy Drama",
    "channel": "Guy Skills",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Guy Skills - When She Calls You Her Best Friend (Relatable Skit)",
    "channel": "Guy Skills",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Eruma Saani - Types of Boyfriends on Valentine's Day",
    "channel": "Eruma Saani",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Mic Set - Tamil Serial Lovers vs Reality (Comedy Video)",
    "channel": "Mic Set",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Put Chutney - What if Marvel Superheroes Were from Chennai?",
    "channel": "Put Chutney",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Put Chutney - What if Harry Potter Went to Anna University?",
    "channel": "Put Chutney",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Madras Central - Typical Tamil Relatives During Board Exam Results",
    "channel": "Madras Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Temple Monkeys - Funniest Tamil Dark Comedy Short Films Compilation",
    "channel": "Temple Monkeys",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "AIB - Honest Indian Weddings Part 1 (Comedy Sketch)",
    "channel": "All India Bakchod",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "AIB - If Apps Were People (Zomato, Swiggy, Tinder Skit)",
    "channel": "All India Bakchod",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "TVF - Bachelors vs Cooking: Making Maggi at 3 AM",
    "channel": "The Viral Fever",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "TVF - The Making of an Indian Engineer (Relatable Comedy Skit)",
    "channel": "The Viral Fever",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "TVF - Honest Campus Placements & Interview Panel",
    "channel": "The Viral Fever",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Key & Peele - Substitute Teacher (Mr. Garvey Calls Attendance)",
    "channel": "Comedy Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Key & Peele - East/West College Bowl All-Stars Funny Names",
    "channel": "Comedy Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Key & Peele - Obama Anger Translator (Luther Gets Fired Up)",
    "channel": "Comedy Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Key & Peele - Continental Breakfast (I Love Being a Fancy Man)",
    "channel": "Comedy Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Key & Peele - Text Message Confusion: Misinterpreting Punctuation",
    "channel": "Comedy Central",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Saturday Night Live - David S. Pumpkins Halloween Special with Tom Hanks",
    "channel": "Saturday Night Live",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Saturday Night Live - Black Jeopardy with Chadwick Boseman as T'Challa",
    "channel": "Saturday Night Live",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Saturday Night Live - Weekend Update: Colin Jost and Michael Che Joke Swap",
    "channel": "Saturday Night Live",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Saturday Night Live - Papyrus: The Avatar Font Obsession with Ryan Gosling",
    "channel": "Saturday Night Live",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Smosh - Every Video Game Ever: Behind the Screen Comedy Parody",
    "channel": "Smosh",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Smosh - Try Not To Laugh Challenge #100: Ultimate Comedy Roast",
    "channel": "Smosh",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Smosh - If Movies Were Real Life: Funny Clichés Exposed",
    "channel": "Smosh",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CollegeHumor - If Google Was A Guy Part 5 (Hilarious Tech Comedy)",
    "channel": "CollegeHumor",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CollegeHumor - The Problem with Flying Spirit Airlines (Parody)",
    "channel": "CollegeHumor",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CollegeHumor - Why You Can Never Find a Match on Dating Apps",
    "channel": "CollegeHumor",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Dropout - Game Changer: Make Some Noise Sound Effects Battle",
    "channel": "Dropout",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Dropout - Dimension 20: Fantasy High Funniest Tabletop Moments",
    "channel": "Dropout",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Viva La Dirt League - Epic NPC Man: When the Player Skips Dialogue",
    "channel": "Viva La Dirt League",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Viva La Dirt League - Bored: Customers Returning Broken Items to Tech Store",
    "channel": "Viva La Dirt League",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Viva La Dirt League - Logic of Stealth Games: Hiding in Plain Sight",
    "channel": "Viva La Dirt League",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CalebCity - When the Main Character Unlocks Their Secret Power in Anime",
    "channel": "CalebCity",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CalebCity - Trying to Return an Item Without the Receipt (Comedy Skit)",
    "channel": "CalebCity",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "LongBeachGriffy - When Your Friend Borrows Money and Disappears",
    "channel": "LongBeachGriffy",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "ProZD - When the Villains Have a Surprisingly Relatable Point in Anime",
    "channel": "ProZD",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "ProZD - Trying Fancy Cheeses from Around the World with My Wife",
    "channel": "ProZD",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Uncle Roger - Uncle Roger Review Jamie Oliver Egg Fried Rice (Weep)",
    "channel": "mrnigelng",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Uncle Roger - Uncle Roger Disgusted by Gordon Ramsay Ramen (Haiyaaa)",
    "channel": "mrnigelng",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Uncle Roger - Uncle Roger Review Hersha Patel Colander Rice (EMOTIONAL DAMAGE)",
    "channel": "mrnigelng",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Steven He - Emotional Damage: Asian Parents When You Get a B+ on Test",
    "channel": "Steven He",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Steven He - When You Tell Asian Dad You Want to Major in Arts",
    "channel": "Steven He",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Steven He - Failure Management Class with Timmy's Dad",
    "channel": "Steven He",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "The Lonely Island - I'm On A Boat ft. T-Pain (Explicit Comedy MV)",
    "channel": "TheLonelyIsland",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "The Lonely Island - Threw It On The Ground (Hilarious Song)",
    "channel": "TheLonelyIsland",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Weird Al Yankovic - White & Nerdy (Official 4K Music Video)",
    "channel": "alyankovic",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Weird Al Yankovic - Amish Paradise (Official Parody Music Video)",
    "channel": "alyankovic",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Bad Lip Reading - NFL 2026 Season: Hilarious Voiceover Parody",
    "channel": "Bad Lip Reading",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Bad Lip Reading - Star Wars: Seagulls (Stop It Now) Funny Song",
    "channel": "Bad Lip Reading",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Cracked - After Hours: Why Indiana Jones is the Worst Archeologist Ever",
    "channel": "Cracked",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Funniest Moments on The Graham Norton Show with Matt Damon & Bill Murray",
    "channel": "The Graham Norton Show",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Trevor Noah - Laughing at Cultural Differences Across the World Live",
    "channel": "Trevor Noah",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Ricky Gervais - The Golden Globes Monologue (Celebrities Roasted)",
    "channel": "NBC Entertainment",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Bill Burr - Why You Never Get a Rescue Dog (Hilarious Standup Set)",
    "channel": "Bill Burr",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Gabriel Iglesias (Fluffy) - The 6 Levels of Fatness (Standup Comedy Special)",
    "channel": "fluffyguy",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Dave Chappelle - The Mark Twain Prize Speech & Funniest Stand Up Bits",
    "channel": "Netflix Is A Joke",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "Kevin Hart - I'm a Grown Little Man (Full Stand Up Comedy Movie)",
    "channel": "Laugh Out Loud Network",
    "category": "COMEDY_SKITS_ROASTS"
  },
  {
    "title": "CSK vs RCB IPL 2026 Thrilling Last Over Match Highlights (HD)",
    "channel": "JioCinema Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "MI vs KKR Rohit Sharma 109 Runs Batting Highlights Full Innings",
    "channel": "Star Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "India vs Pakistan T20 World Cup Super Over Climax & Celebrations",
    "channel": "ICC",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Virat Kohli 50th ODI Century Full Highlights vs New Zealand",
    "channel": "BCCI",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "MS Dhoni Last Ball Six to Win Match IPL Extended Highlights",
    "channel": "IPL",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Australia vs England The Ashes Day 5 Thriller Climax",
    "channel": "Cricket Australia",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Jasprit Bumrah Best Yorker Deliveries & 6 Wickets Spell",
    "channel": "Star Sports India",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Rinku Singh 5 Consecutive Sixes in Last Over vs Gujarat Titans",
    "channel": "Star Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Hardik Pandya All-Round Match Winning Performance Highlights",
    "channel": "BCCI TV",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Suryakumar Yadav 360 Degree Shots & 117 Runs T20 Century",
    "channel": "England Cricket",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "FIFA World Cup Final: Argentina vs France Extended Highlights (4K)",
    "channel": "FIFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Lionel Messi Top 20 Greatest Goals in World Cup History",
    "channel": "FIFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Cristiano Ronaldo All 900+ Career Goals Compilation (Official)",
    "channel": "CR7 Studio",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "UEFA Champions League Final: Real Madrid vs Borussia Dortmund Highlights",
    "channel": "UEFA Champions League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Manchester City vs Arsenal Premier League Title Decider Extended Cut",
    "channel": "Premier League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Liverpool vs Manchester United 7-0 Complete Goals & Reactions",
    "channel": "NBC Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Kylian Mbappe Hat-trick in World Cup Final Highlights",
    "channel": "FIFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Neymar Jr Top 50 Insane Skills & Rainbow Flicks in Football",
    "channel": "Football Magic",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Erling Haaland 5 Goals in One Champions League Match Highlights",
    "channel": "TNT Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Jude Bellingham 90+5 Minute El Clasico Winning Goal Highlights",
    "channel": "LaLiga EA Sports",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Lamine Yamal Incredible Euro 2024 Semi-Final Goal vs France",
    "channel": "UEFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Vinicius Jr Best Dribbling Moves & Goals for Real Madrid",
    "channel": "Real Madrid",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "NBA Finals Game 7: Boston Celtics vs Dallas Mavericks Highlights",
    "channel": "NBA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Stephen Curry 50 Points Game 7 Highlights & Deep 3-Pointers",
    "channel": "NBA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "LeBron James Breaks All-Time NBA Scoring Record Moments",
    "channel": "NBA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Michael Jordan Top 50 Greatest Plays of His Entire Career",
    "channel": "NBA Classic",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Kobe Bryant 81 Points Game Highlights vs Toronto Raptors",
    "channel": "NBA Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Giannis Antetokounmpo 50 Points NBA Finals Championship Performance",
    "channel": "Milwaukee Bucks",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Luka Doncic 60 Point 20 Rebound Triple Double Game Highlights",
    "channel": "NBA on ESPN",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Top 100 Craziest Dunks in NBA History Compilation (HD 60FPS)",
    "channel": "Dunkman Central",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "WWE WrestleMania 42: Roman Reigns vs The Rock Full Match Highlights",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "WWE Royal Rumble 30-Man Match Final 4 & Winner Entry",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "WWE SmackDown: John Cena Returns and Confronts Solo Sikoa",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "WWE Monday Night RAW: CM Punk and Drew McIntyre Brawling in Ring",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Cody Rhodes Finishes the Story: Undisputed WWE Champion Moments",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Brock Lesnar Returns and Destroys Everyone in WWE Ring Highlights",
    "channel": "WWE Network",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "The Undertaker 21-0 WrestleMania Streak Greatest Matches",
    "channel": "WWE",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Stone Cold Steve Austin Stunner on Vince McMahon Moments",
    "channel": "WWE Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "UFC 300: Alex Pereira Knockouts Jamahal Hill in Round 1 Full Fight",
    "channel": "UFC - Ultimate Fighting Championship",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "UFC 229: Khabib Nurmagomedov vs Conor McGregor Full Fight Highlights",
    "channel": "UFC",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Jon Jones Heavyweight Championship Guillotine Choke Submission",
    "channel": "UFC",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Israel Adesanya Knockouts Alex Pereira at UFC 287 Replay",
    "channel": "UFC",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Max Holloway 10-Second Buzzer Beater Knockout of Justin Gaethje",
    "channel": "UFC Highlights",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Mike Tyson Top 10 Most Brutal First Round Knockouts in Boxing History",
    "channel": "Top Rank Boxing",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Canelo Alvarez vs Terence Crawford Mega Fight Highlights",
    "channel": "DAZN Boxing",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Formula 1 Monaco Grand Prix: Final Lap Overtake for Victory",
    "channel": "FORMULA 1",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Max Verstappen From P17 to P1 Epic Rain Drive in Brazil GP",
    "channel": "FORMULA 1",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Lewis Hamilton Wins 8th British Grand Prix at Silverstone (Emotional)",
    "channel": "Sky Sports F1",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Top 10 Craziest Crashes and Red Flags in Formula 1 History",
    "channel": "F1 Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Wimbledon Men's Singles Final: Carlos Alcaraz vs Novak Djokovic Highlights",
    "channel": "Wimbledon",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Roger Federer vs Rafael Nadal 2008 Wimbledon Final Greatest Tennis Match",
    "channel": "Wimbledon Classics",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Novak Djokovic 24 Grand Slam Titles Winning Championship Points",
    "channel": "Tennis Channel",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Usain Bolt 9.58 Seconds 100m World Record Race in Berlin (HD)",
    "channel": "Olympics",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Michael Phelps 8 Gold Medals Beijing 2008 Olympics Historical Races",
    "channel": "Olympics",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Simone Biles Greatest Gymnastics Floor Routine in Olympic History",
    "channel": "Olympics",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Neeraj Chopra 89.94m Javelin Throw Gold Medal Highlights (Olympics)",
    "channel": "JioCinema",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Red Bull Rampage: World's Scariest Downhill Mountain Bike Runs 4K",
    "channel": "Red Bull",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Travis Pastrana Gymkhana 2026: 800 HP Subaru Drift Stunts in Town",
    "channel": "Hoonigan",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "World Surf League: Surfing 100 Foot Monster Waves at Nazare Portugal",
    "channel": "World Surf League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Pro Bull Riding: 8 Seconds on the Most Dangerous Bull in the World",
    "channel": "PBR",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "World Strongest Man: Lifting 500 KG Deadlift World Record (Eddie Hall)",
    "channel": "Official Strongman",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Chess World Championship: Magnus Carlsen vs Hikaru Nakamura Blitz Climax",
    "channel": "Chess.com",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Gukesh D Wins Candidates Tournament: Youngest Ever Challenger",
    "channel": "ChessBase India",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Praggnanandhaa Defeats World Champion Magnus Carlsen in Rapid Chess",
    "channel": "ChessBase India",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Pro Kabaddi League 2026 Final: Last Raid Match Winning Super Tackle",
    "channel": "Pro Kabaddi",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Super Bowl LVIII: Kansas City Chiefs Overtime Touchdown Drive Highlights",
    "channel": "NFL",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Patrick Mahomes Top 10 Most Impossible Sidearm Throws in NFL",
    "channel": "NFL",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Tom Brady 7 Super Bowl Rings Greatest Playoff Drives Documentary Cut",
    "channel": "NFL Films",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Stanley Cup Finals Game 7: Overtime Winning Goal Hockey Highlights",
    "channel": "NHL",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Alexander Ovechkin 895th NHL Goal Breaking Wayne Gretzky Record",
    "channel": "NHL",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "PGA Tour The Masters: Tiger Woods Famous Chip In at 16th Hole (2005)",
    "channel": "The Masters",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Rory McIlroy 350-Yard Driver Tee Shot Over the Lake Highlights",
    "channel": "PGA TOUR",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Badminton World Championship: PV Sindhu vs Nozomi Okuhara 110-Shot Rally",
    "channel": "BWF TV",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Viktor Axelsen Best Defense & Smash Winners Compilation",
    "channel": "BWF TV",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Table Tennis World Cup: 40-Shot Insane Counter Loop Rally Behind Table",
    "channel": "WTT",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "X Games: First Ever 1260 Skateboard Spin Landed by 12-Year-Old Prodigy",
    "channel": "X Games",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Tony Hawk Lands 900 at 1999 X Games (Historical Extreme Sports)",
    "channel": "X Games",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Rally Sweden 2026: Snow Drifting Jump at Colin's Crest WRC",
    "channel": "FIA World Rally Championship",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Isle of Man TT 200 MPH Superbike Street Racing Close Calls Compilation",
    "channel": "Isle of Man TT Official",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Cricket Fielding: Top 50 Greatest Catches in Cricket History",
    "channel": "Cricket Classics",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "AB de Villiers Fastest 100 in ODI History (31 Balls Full Highlights)",
    "channel": "SuperSport Cricket",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Shahid Afridi Fastest 37-Ball Century Historic Highlights (1996)",
    "channel": "PCB",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Brian Lara 400 Not Out vs England World Record Test Innings",
    "channel": "West Indies Cricket",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Sachin Tendulkar 200 Not Out First Double Century in ODI Cricket",
    "channel": "BCCI Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Yuvraj Singh 6 Sixes in an Over off Stuart Broad 2007 T20 World Cup",
    "channel": "ICC",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Kapil Dev 175 Not Out 1983 World Cup Match Story",
    "channel": "Cricket Nostalgia",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Sunil Chhetri Farewell Match: Top 10 Goals for Indian Football Team",
    "channel": "Indian Football",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Real Madrid 3 Peat Champions League 2016-2018 Official Documentary Clip",
    "channel": "Real Madrid",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "FC Barcelona 6-1 PSG Remontada Comeback Historical Highlights",
    "channel": "UEFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Leicester City 5000-1 Premier League Title Fairytale Season Goals",
    "channel": "Sky Sports Premier League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Zinedine Zidane Champions League Volley Goal 2002 Final in Glasgow",
    "channel": "UEFA Champions League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Ronaldinho Standing Ovation at Santiago Bernabeu After Scoring 2 Goals",
    "channel": "LaLiga",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Diego Maradona Goal of the Century 1986 World Cup vs England (HD)",
    "channel": "FIFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Pele 1000 Goals Career Tribute & Best Skills Compilation",
    "channel": "FIFA Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Kobe Bryant Last Game in NBA: Scoring 60 Points Against Utah Jazz",
    "channel": "Los Angeles Lakers",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Ray Allen Game-Tying 3-Pointer Game 6 2013 NBA Finals Highlights",
    "channel": "NBA Vault",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Shaquille O'Neal Breaking Backboards & Shattering Glass Compilation",
    "channel": "NBA History",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Kyrie Irving The Shot Game 7 2016 NBA Finals Cleveland Cavaliers Win",
    "channel": "NBA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Allen Iverson Steps Over Tyronn Lue 2001 NBA Finals Highlights",
    "channel": "NBA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Vince Carter 2000 Slam Dunk Contest 360 Windmill Dunk (Unreal)",
    "channel": "NBA Classic",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Cristiano Ronaldo Bicycle Kick Goal vs Juventus in Champions League",
    "channel": "UEFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Gareth Bale Overhead Bicycle Kick Goal vs Liverpool 2018 Final",
    "channel": "UEFA",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Wayne Rooney Overhead Kick Goal in Manchester Derby vs Man City",
    "channel": "Premier League",
    "category": "SPORTS_HIGHLIGHTS"
  },
  {
    "title": "Joe Rogan Experience #2150 - Quentin Tarantino on Hollywood & Cinema",
    "channel": "PowerfulJRE",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Joe Rogan Experience #2100 - Elon Musk on SpaceX, AI & Mars Rockets",
    "channel": "PowerfulJRE",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Joe Rogan Experience #2050 - Dave Chappelle on Standup & Free Speech",
    "channel": "PowerfulJRE",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Tonight Show: Jimmy Fallon & Taylor Swift Play Box of Lies",
    "channel": "The Tonight Show Starring Jimmy Fallon",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Jimmy Kimmel Live: Celebrities Read Mean Tweets #14 (Hollywood Stars)",
    "channel": "Jimmy Kimmel Live",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Late Show with Stephen Colbert: Zendaya on Dune & Acting Career",
    "channel": "The Late Show with Stephen Colbert",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Hot Ones: Billie Eilish Suffers While Eating World's Spiciest Wings",
    "channel": "First We Feast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Hot Ones: Gordon Ramsay Swears & Drinks Pepto-Bismol on Hot Sauce",
    "channel": "First We Feast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Hot Ones: Pedro Pascal Can't Breathe on Da Bomb Hot Sauce",
    "channel": "First We Feast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Hot Ones: Ryan Reynolds and Hugh Jackman Survive The Last Dab",
    "channel": "First We Feast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Ranveer Show (TRS) - Shah Rukh Khan on Stardom & Failures",
    "channel": "BeerBiceps",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Ranveer Show - A.R. Rahman on Music, God & Spirituality",
    "channel": "BeerBiceps",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Ranveer Show - Yuvraj Singh Reveals Untold Dressing Room Stories",
    "channel": "BeerBiceps",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Ranveer Show - Anirudh Ravichander on Making Pan-Indian BGM Hits",
    "channel": "BeerBiceps",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Ranveer Show - Rohit Sharma Speaks on World Cup Final Heartbreak",
    "channel": "BeerBiceps",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Koffee with Karan Season 8: Deepika Padukone & Ranveer Singh Episode 1",
    "channel": "Star World",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Koffee with Karan: Alia Bhatt & Kareena Kapoor Kapoor Gossip & Rap Rapid Fire",
    "channel": "DisneyPlus Hotstar",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Koffee with Karan: Varun Dhawan & Sidharth Malhotra Reveal Secrets",
    "channel": "Star World India",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Great Indian Kapil Show: Ed Sheeran Speaks Hindi on Stage Live",
    "channel": "Netflix India",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Kapil Sharma Show: Rohit Sharma and Indian Cricket Team Laughing Session",
    "channel": "SET India",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Kapil Sharma Show: Akshay Kumar Comical Entry & Prank on Host",
    "channel": "Sony LIV",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss Season 18 Grand Premiere: Salman Khan Introduces 16 Contestants",
    "channel": "Colors TV",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss 18 Elimination Drama: Massive Fight Inside Kitchen Area",
    "channel": "Colors TV Official",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss 18 Weekend Ka Vaar: Salman Khan Bashes Contestants for Rude Behavior",
    "channel": "JioCinema",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss Tamil Season 8: Vijay Sethupathi First Episode Anchor Entry",
    "channel": "Vijay Television",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss Tamil 8: Housemates Nomination Task Turns into Heated Argument",
    "channel": "Disney+ Hotstar Tamil",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bigg Boss Telugu Season 8: Nagarjuna Warns Contestants on Double Eviction",
    "channel": "Star Maa",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Splitsvilla X5: Wildcard Entry Shocks Ideal Match Elimination Ceremony",
    "channel": "MTV Splitsvilla",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "MTV Roadies Karm Ya Kaand: Gang Leaders Prince Narula & Gautam Gulati Brawl",
    "channel": "MTV Roadies",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Met Gala 2026: Zendaya & Alia Bhatt Best Dressed Red Carpet Interviews",
    "channel": "Vogue",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Met Gala 2026: Kendall Jenner, Kim Kardashian & Rihanna Fashion Breakdown",
    "channel": "Vogue",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Oscars 2026: Best Actress Acceptance Speech & Emotional Backstage Reaction",
    "channel": "Oscars",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Grammy Awards 2026: Album of the Year Winner Announcement & Performance",
    "channel": "Recording Academy / GRAMMYs",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Golden Globes 2026: Funniest Celebrity Reactions in Audience",
    "channel": "Golden Globes",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Paparazzi Catch Leonardo DiCaprio and Girlfriend in Beverly Hills Street",
    "channel": "The Hollywood Fix",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Paparazzi Swarm Justin Bieber and Hailey Bieber at Restaurant Dinner Date",
    "channel": "TMZ",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "TMZ: Drake and Kendrick Lamar Rap Feud: Inside the Secret Studio Beef",
    "channel": "TMZ",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "DramaAlert: MrBeast Controversy Investigation & Lawsuit Lawsuit Update",
    "channel": "DramaAlert",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Daily Show: Jon Stewart on Absurd Cable News Coverage of Elections",
    "channel": "Comedy Central",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Last Week Tonight with John Oliver: The Insanity of Lottery Tickets",
    "channel": "LastWeekTonight",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Conan O'Brien Needs A Friend: Harrison Ford Teases Conan on Han Solo",
    "channel": "Team Coco",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Conan O'Brien Serious Jibber-Jabber: Norm Macdonald Funniest Jokes",
    "channel": "Team Coco",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Club Random with Bill Maher: Quentin Tarantino on Cancel Culture & Writing",
    "channel": "Club Random with Bill Maher",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Impaulsive #410 - Jake Paul Talks Mike Tyson Fight & Money",
    "channel": "IMPAULSIVE",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Impaulsive: Bad Bunny Speaks English for First Time on Podcast",
    "channel": "IMPAULSIVE",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Breakfast Club: 50 Cent Roasts Diddy and Talks Business Moves",
    "channel": "Breakfast Club Power 105.1 FM",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Call Her Daddy: Hailey Bieber Breaks Silence on Selena Gomez Drama",
    "channel": "Call Her Daddy",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Call Her Daddy: Kelsea Ballerini Divorced & Moving On Story",
    "channel": "Call Her Daddy",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Huberman Lab: Andrew Huberman and Joe Rogan Discuss Health Habits",
    "channel": "Huberman Lab Clips",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Lex Fridman Podcast: Mark Zuckerberg VR Metaverse & Martial Arts Chat",
    "channel": "Lex Clips",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Diary Of A CEO with Steven Bartlett: How to Become Mentally Unstoppable",
    "channel": "The Diary Of A CEO",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Armchair Expert with Dax Shepard: Ashton Kutcher on 70s Show & Marriage",
    "channel": "Armchair Expert",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "SmartLess: George Clooney Talks Pranks on Brad Pitt with Jason Bateman",
    "channel": "SmartLess",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "WTF with Marc Maron: Robin Williams Candid and Emotional Interview",
    "channel": "WTF with Marc Maron",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Adam Friedland Show: Matty Healy Controversial Podcast Episode",
    "channel": "The Adam Friedland Show",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Theo Von - This Past Weekend: Donald Trump Talks UFC and Barron",
    "channel": "Theo Von",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Theo Von: Bert Kreischer Laughing Squeal Uncontrollably for 5 Minutes",
    "channel": "Theo Von",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Andrew Schulz's Flagrant: Drake vs Kendrick Beef Full In-Depth Breakdown",
    "channel": "Andrew Schulz",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "2 Bears 1 Cave: Tom Segura Listens to Bert Kreischer Drink Kool-Aid",
    "channel": "YMH Studios",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Your Mom's House Podcast: Tom Segura & Christina P Laugh at Viral TikToks",
    "channel": "YMH Studios",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "TigerBelly: Bobby Lee and Khalyla Address Internet Rumors & Breakup",
    "channel": "TigerBelly",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Bad Friends with Bobby Lee & Andrew Santino: The Yellow Submarine Song",
    "channel": "Bad Friends",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "H3 Podcast: Content Court - The Rise and Fall of Influencer Scams",
    "channel": "H3 Podcast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "H3 Podcast: Exposing the Fake Pranks and Scripted Staged Videos",
    "channel": "H3 Podcast",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The View: Whoopi Goldberg & Joy Behar Argue Over Royal Family Gossip",
    "channel": "The View",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Kelly Clarkson Show: Kelly Clarkson Sings Incredible Cover of Chappell Roan",
    "channel": "The Kelly Clarkson Show",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Jennifer Hudson Show: Reba McEntire and Jennifer Duet Live",
    "channel": "The Jennifer Hudson Show",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Wendy Williams Show: Hot Topics - Kim Kardashian Romance Rumors",
    "channel": "The Wendy Williams Show",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Real Daytime: Tamera Mowry Reveals Twin Secrets with Tia Mowry",
    "channel": "The Real Daytime",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "E! News: Met Gala Fashion Winners and Shocking Red Carpet Looks",
    "channel": "E! News",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Entertainment Tonight: Brad Pitt and Ines de Ramon Red Carpet Debut",
    "channel": "Entertainment Tonight",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Access Hollywood: Ryan Gosling Sings I'm Just Ken Behind the Scenes",
    "channel": "Access Hollywood",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Inside Edition: Mother Reunites with Stolen Dog After 7 Years (Emotional)",
    "channel": "Inside Edition",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Dr. Phil: Spoiled Teen Demands $50,000 Monthly Allowance from Mom",
    "channel": "Dr. Phil",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Dr. Phil: Girl Claims She Is Secret Royalty from Europe (DNA Test)",
    "channel": "Dr. Phil",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Judge Judy: Roommate Sues for Destroyed Designer Clothes in Washer",
    "channel": "Judge Judy",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Judge Judy: Car Loan Dispute Turns into Sarcastic Lecture",
    "channel": "Judge Judy",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Family Feud: Steve Harvey Can't Believe Contestant's Ridiculous Answer",
    "channel": "Family Feud",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Family Feud: Name a Word That Rhymes with Clam - Steve Harvey Facepalm",
    "channel": "Family Feud",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Jeopardy! Tournament of Champions: Final Jeopardy Clue Solved at 1 Second",
    "channel": "Jeopardy!",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Wheel of Fortune: Pat Sajak and Vanna White Emotional Farewell Show",
    "channel": "Wheel of Fortune",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Price Is Right: Contestant Wins $100,000 on Plinko Board!",
    "channel": "The Price Is Right",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "American Idol 2026: 15-Year-Old Street Busker Gets Instant Golden Ticket",
    "channel": "American Idol",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Voice: 4-Chair Turn in 5 Seconds Blind Audition Performance",
    "channel": "The Voice",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "America's Got Talent: Golden Buzzer Magician Leaves Simon Cowell Stunned",
    "channel": "America's Got Talent",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Britain's Got Talent: Susan Boyle Audition Remastered 1080p (Historical)",
    "channel": "Britain's Got Talent",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Dancing with the Stars: Perfect 30/30 Argentine Tango Finale Dance",
    "channel": "Dancing with the Stars",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "RuPaul's Drag Race: Lip Sync for Your Life to Lady Gaga (Double Shante)",
    "channel": "RuPaul's Drag Race",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Survivor Season 47: Blindside at Tribal Council Eliminates Strongest Player",
    "channel": "Survivor",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Amazing Race: Taxi Driver Gets Lost in Tokyo Final Leg Dash",
    "channel": "The Amazing Race",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Hell's Kitchen: Gordon Ramsay Slams Raw Chicken on Table and Yells",
    "channel": "Hell's Kitchen",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Kitchen Nightmares: Amy's Baking Company - Craziest Restaurant Owners",
    "channel": "Kitchen Nightmares",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "MasterChef US: Mystery Box Challenge Elimination Tears and Pressure",
    "channel": "MasterChef World",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Shark Tank: Mark Cuban Invests $2,000,000 on Unique Snack Product",
    "channel": "Shark Tank",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Shark Tank: Kevin O'Leary Tells Entrepreneur to Take It Behind the Barn",
    "channel": "Shark Tank Global",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Dragon's Den: All 5 Dragons Battle Over Simple Cup Invention Offer",
    "channel": "Dragons' Den",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Love Island UK: Casa Amor Recoupling Shocking Betrayals and Tears",
    "channel": "Love Island",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Bachelor Season 29: Final Rose Ceremony Heartbreak in Hawaii",
    "channel": "The Bachelor",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Keeping Up with the Kardashians: Kourtney and Kim Sibling Fist Fight",
    "channel": "E! Entertainment",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "The Kardashians on Hulu: Kourtney Wedding in Portofino Italy Secrets",
    "channel": "Hulu",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Real Housewives of Beverly Hills: Table Flip and Wine Glass Thrown",
    "channel": "Bravo",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Jersey Shore: Snooki Looking for the Beach in Seaside Heights Classic",
    "channel": "MTV",
    "category": "PODCASTS_TALK_SHOWS_REALITY"
  },
  {
    "title": "Village Cooking Channel: 100 KG Whole Lamb Mutton Biryani Cooking in Forest",
    "channel": "Village Cooking Channel",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Village Cooking Channel: Catching 50 Giant Crabs in River and Cooking Curry",
    "channel": "Village Cooking Channel",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Village Cooking Channel: Traditional Chettinad Chicken Feast for 500 People",
    "channel": "Village Cooking Channel",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Village Cooking Channel: Cooking Giant Sea Prawns Fry with Village Spices",
    "channel": "Village Cooking Channel",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Nick DiGiovanni: I Made a 100-Pound Beef Wellington (World Record)",
    "channel": "Nick DiGiovanni",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Nick DiGiovanni: The Fastest Way to Cut an Onion with Gordon Ramsay",
    "channel": "Nick DiGiovanni",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Nick DiGiovanni: 1 Star vs 5 Star Michelin Chef Mystery Box Challenge",
    "channel": "Nick DiGiovanni",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Bayashi TV: Deep Fried Cheese and Wagyu Beef Katsu (Crispy ASMR)",
    "channel": "Bayashi TV",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Bayashi TV: Spicy Fire Noodle Wrapped in Bacon & Melted Mozzarella ASMR",
    "channel": "Bayashi TV",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Zach Choi ASMR: Extreme Spicy King Crab and Cheese Fondue (Eating Sounds)",
    "channel": "Zach Choi ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Zach Choi ASMR: Most Satisfying Fried Chicken & French Fries Mukbang ASMR",
    "channel": "Zach Choi ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Matt Stonie: Eating 100 Tacos in 10 Minutes Challenge (World Record)",
    "channel": "Matt Stonie",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Matt Stonie: Massive 10,000 Calorie In-N-Out 20x20 Burger Challenge",
    "channel": "Matt Stonie",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Mark Wiens: The Ultimate Street Food Tour in Bangkok Thailand ($1 Food)",
    "channel": "Mark Wiens",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Mark Wiens: Extreme Spicy Vindaloo Curry in Goa India (Sweating Reactions)",
    "channel": "Mark Wiens",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Best Ever Food Review Show: The World's Most Bizarre Seafood in Japan",
    "channel": "Best Ever Food Review Show",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Best Ever Food Review Show: Deep Amazon Rainforest Tribal Food Tour",
    "channel": "Best Ever Food Review Show",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Food Insider: Why Wagyu Beef A5 is So Expensive in Japan ($300 Steak)",
    "channel": "Food Insider",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Food Insider: Real New York Pastrami vs Authentic Montreal Smoked Meat",
    "channel": "Food Insider",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BeardMeatsFood: Man vs 7-Pound Giant English Breakfast Challenge (Can He Finish?)",
    "channel": "BeardMeatsFood",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BeardMeatsFood: Eating the Biggest Undefeated Pizza in Scotland",
    "channel": "BeardMeatsFood",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Gordon Ramsay: Gordon Ramsay Makes the Perfect Scrambled Eggs in 5 Minutes",
    "channel": "Gordon Ramsay",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Gordon Ramsay: Top 10 Worst Kitchens Ever Seen on Kitchen Nightmares",
    "channel": "Kitchen Nightmares",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Tasty: 7 Easy Weeknight Dinners Anyone Can Make in 15 Minutes",
    "channel": "Tasty",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Tasty: I Only Ate Pink Foods for 24 Hours Challenge",
    "channel": "Tasty",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Joshua Weissman: But Cheaper: Making Fast Food Burgers at Home for $1",
    "channel": "Joshua Weissman",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Joshua Weissman: But Better: Making McDonald's French Fries from Scratch",
    "channel": "Joshua Weissman",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Babish Culinary Universe: Making The Krabby Patty from SpongeBob SquarePants",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Babish Culinary Universe: Ratatouille from the Pixar Movie Made by a Chef",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "You Suck at Cooking: 5 Ways to Cook an Egg (Hilarious Cooking Parody)",
    "channel": "You Suck At Cooking",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Grandpa Kitchen: Giant Chicken Biryani Prepared with Love for Orphanage Kids",
    "channel": "Grandpa Kitchen",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Village Food Secrets: Traditional Tawa Chicken Fry Recipe in Village Cooking",
    "channel": "Village Food Secrets",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Wilderness Cooking: Cooking Tender Ribeye Steak on River Stones in Mountains",
    "channel": "Wilderness Cooking",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Almazan Kitchen: Forest Cooking: Crispy Pork Belly with Wild Herbs (4K ASMR)",
    "channel": "Almazan Kitchen",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Great Depression Cooking: Clara Makes Poor Man's Meal and Tells Stories",
    "channel": "Great Depression Cooking",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Maangchi: How to Make Traditional Authentic Korean Kimchi (Full Guide)",
    "channel": "Maangchi",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Maangchi: Extra Crunchy Korean Fried Chicken (Yangnyeom-tongdak)",
    "channel": "Maangchi",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Sam the Cooking Guy: The Best Loaded Cheesesteak Sandwich You Will Ever Eat",
    "channel": "Sam The Cooking Guy",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Cowboy Kent Rollins: Best Old Fashioned Fluffy Biscuits and Gravy on Fire",
    "channel": "Cowboy Kent Rollins",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "First We Feast: Sean Evans and Anthony Bourdain Tour Brooklyn Street Food",
    "channel": "First We Feast",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "First We Feast: The Burger Show: Testing Regional American Cheeseburgers",
    "channel": "First We Feast",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Bon Appetit: Pastry Chef Claire Saffitz Attempts to Make Gourmet Oreos",
    "channel": "Bon Appetit",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Bon Appetit: Brad Leone Makes Fermented Hot Sauce It's Alive",
    "channel": "Bon Appetit",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Munchies: Matty Matheson Makes The Ultimate Giant Canadian Poutine",
    "channel": "Munchies",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Munchies: Chef's Night Out: Late Night Tacos & Mezcal in Mexico City",
    "channel": "Munchies",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Epic Meal Time: 100,000 Calorie Giant Fast Food Lasagna with Bacon",
    "channel": "Epic Meal Time",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Epic Meal Time: Deep Fried Thanksgiving Turkey Wrapped in 50 Bacon Strips",
    "channel": "Epic Meal Time",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "How To Cake It: Making a Hyper-Realistic Sneaker Cake with Fondant",
    "channel": "How To Cake It",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Sideserf Cake Studio: Cutting into What Looks Like a Real Raw Steak Cake",
    "channel": "Sideserf Cake Studio",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Cakespy: 10 Mind-Blowing Optical Illusion Cakes You Won't Believe Are Real",
    "channel": "Tastemade",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Rosanna Pansino: Nerdy Nummies: Baking Pixelated Minecraft Creeper Cake",
    "channel": "Rosanna Pansino",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Nadiya Hussain: Nadiya Bakes: Salted Caramel Brownies Demonstration",
    "channel": "BBC Food",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Jamie Oliver: 15 Minute Pasta with Fresh Tomato & Basil Sauce",
    "channel": "Jamie Oliver",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Nigella Lawson: Ultimate Chocolate Fudge Cake with Glossy Ganache",
    "channel": "Nigella Lawson",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Mythical Kitchen: Last Meal of Gordon Ramsay: Chef Recreates Dream Feast",
    "channel": "Mythical Kitchen",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Mythical Kitchen: Can You Deep Fry an Entire Thanksgiving Dinner at Once?",
    "channel": "Mythical Kitchen",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Sorted Food: 5 Professional Chefs Taste Test Weird British Supermarket Snacks",
    "channel": "Sorted Food",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Sorted Food: Ultimate Kitchen Gadget Testing: Does This $500 Oven Work?",
    "channel": "Sorted Food",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Food Theory: The Secret Recipe of Coca-Cola Leaked and Recreated",
    "channel": "The Food Theorists",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Food Theory: Is Subway Bread Actually Plastic? Food Science Breakdown",
    "channel": "The Food Theorists",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Surat Flying Dosa Master Making 50 Butter Dosa at Once",
    "channel": "India Eat Mania",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Delhi Chhole Bhature Giant Fluffy Poori Cooking",
    "channel": "Dilsefoodie",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Old Delhi Famous Shahi Tukda Dessert Sweet Making",
    "channel": "Swag Se Foodie",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Mumbai Famous Vada Pav & Spicy Chutney Cart",
    "channel": "Aap Ka Bhai",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Hyderabad Famous Mutton Biryani Pot Dum Opening",
    "channel": "Street Food Zaika",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Kolkata Famous Kathi Egg Chicken Roll Making",
    "channel": "Food Lovers TV",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Amritsar Famous Kulcha with Desi Ghee & Chole",
    "channel": "Aayush Sapra",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Chennai Marina Beach Sundal and Fish Fry Cart",
    "channel": "Aadhan Food",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Madurai Famous Kari Dosa & Jigarthanda Drink",
    "channel": "Tamil Food Safari",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Street Food India: Kerala Thalassery Dum Biryani Dum Breaking",
    "channel": "Food N Travel",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Binging With Babish: The Beef Bourguignon from Julie & Julia",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Binging With Babish: The Chocolate Cake from Matilda Made from Scratch",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Binging With Babish: Cubanos from the Film Chef (Full Recipe Demonstration)",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Binging With Babish: Kronk's Spinach Puffs from Emperor's New Groove",
    "channel": "Babish Culinary Universe",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Eating 100 Spicy Mozzarella Cheese Sticks and Fries",
    "channel": "SAS-ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Crispy Crunchy Honeycomb & Macaron Eating Sounds",
    "channel": "HunniBee ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Eating Nuclear 2X Spicy Samyang Noodles with Enoki Mushrooms",
    "channel": "Jane ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Giant King Salmon Sashimi & Caviar Platter with Wasabi",
    "channel": "Hamzy",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Traditional Korean Pork Belly BBQ Samgyeopsal at Home",
    "channel": "Hamzy",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "ASMR Mukbang: Korean Black Bean Noodles Jajangmyeon Slurping Sounds",
    "channel": "tzuyang",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "tzuyang: Tiny Girl Eats 20 Bowls of Spicy Ramen in 15 Minutes (Staff Shocked)",
    "channel": "tzuyang",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "tzuyang: Giant 5 KG Grilled Pork Ribs Feast Eating Record Challenge",
    "channel": "tzuyang",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Yuka Kinoshita: Japanese Competitive Eater Consumes 10,000 Calories of Sushi",
    "channel": "Yuka Kinoshita",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Eat with Boki: Crunchy Fried Chicken & Spicy Tteokbokki Rice Cake Mukbang",
    "channel": "Eat with Boki",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "SIO ASMR: Giant T-Bone Steak Grilling & Slicing Knife Sounds ASMR",
    "channel": "SIO ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Fong ASMR: Raw Honeycomb and Jelly Sticks Satisfying Crunch No Talking",
    "channel": "Fong ASMR",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Quang Tran: Giant Crawfish Seafood Boil with Spicy Garlic Butter Sauce",
    "channel": "Quang Tran",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Culinary Brodown: Ranking Every Single Flavor of Ben & Jerry's Ice Cream",
    "channel": "Mythical Kitchen",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Try Guys: Without A Recipe: Baking Macarons with No Measurements",
    "channel": "The Try Guys",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Try Guys: Without A Recipe: Making Sourdough Bread from Scratch",
    "channel": "The Try Guys",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Try Guys: Keith Eats Everything on the Taco Bell Menu in 1 Hour",
    "channel": "The Try Guys",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Try Guys: Keith Eats Everything at Olive Garden (Unlimited Breadsticks)",
    "channel": "The Try Guys",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BuzzFeed Bring Me: The World's Largest 100-Pound Boba Milk Tea in Taiwan",
    "channel": "BuzzFeed Bring Me",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BuzzFeed Worth It: $3 vs $100 Taco: Which Price Point Tastes Better?",
    "channel": "BuzzFeedVideo",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BuzzFeed Worth It: $13 vs $2,000 Pizza with 24K Gold Leaf and Caviar",
    "channel": "BuzzFeedVideo",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "BuzzFeed Worth It: $2 vs $100 Ice Cream Sundae Tasting in New York City",
    "channel": "BuzzFeedVideo",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Tasty 100: Top 100 Most Viral Comfort Food Recipes of All Time",
    "channel": "Tasty",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Kenji Lopez-Alt: The Science of Cooking the Perfect Pan-Seared Ribeye Steak",
    "channel": "J. Kenji Lopez-Alt",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Kenji Lopez-Alt: Late Night Smash Burgers Made with Crispy Laced Edges",
    "channel": "J. Kenji Lopez-Alt",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Adam Ragusea: Why I Season My Cutting Board and Not My Steak",
    "channel": "Adam Ragusea",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Adam Ragusea: Making Authentic New York Style Pizza at Home in Normal Oven",
    "channel": "Adam Ragusea",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Ethan Chlebowski: How to Make Better Sandwiches at Home Every Day",
    "channel": "Ethan Chlebowski",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Ethan Chlebowski: Fast Food Chicken Sandwich vs Homemade: Which is Cheaper?",
    "channel": "Ethan Chlebowski",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Pro Home Cooks: 15 Kitchen Hacks You Will Use for the Rest of Your Life",
    "channel": "Pro Home Cooks",
    "category": "FOOD_MUKBANG_COOKING_ENT"
  },
  {
    "title": "Daily Dose Of Internet: The Most Satisfying Things In The World #350",
    "channel": "Daily Dose Of Internet",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Daily Dose Of Internet: Dogs Reacting To Magic Tricks (Hilarious Fails)",
    "channel": "Daily Dose Of Internet",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Daily Dose Of Internet: Close Calls Caught On Camera You Won't Believe",
    "channel": "Daily Dose Of Internet",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Daily Dose Of Internet: Unbelievable People With Incredible Talents",
    "channel": "Daily Dose Of Internet",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Dhar Mann: Spoiled Rich Boy Bullies Poor Janitor (Shocking Ending)",
    "channel": "Dhar Mann",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Dhar Mann: Mean Girls Laugh at Geek in School (Instant Regret Karma)",
    "channel": "Dhar Mann",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Dhar Mann: Boss Fires Employee for Being 5 Minutes Late (What Happens Next Will Shock You)",
    "channel": "Dhar Mann",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Dhar Mann: Kid Steals Credit Card to Buy Gaming Console (Confrontation)",
    "channel": "Dhar Mann",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Jubilee: 6 Vegans vs 1 Secret Meat Eater (Odd Man Out Game)",
    "channel": "Jubilee",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Jubilee: Do All Multimillionaires Think The Same? Middle Class Debate",
    "channel": "Jubilee",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Jubilee: 1 High School Dropout vs 6 PhD Doctors (Can They Guess?)",
    "channel": "Jubilee",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Cut: 100 People Reveal Their Biggest Secret in Life (Raw Emotions)",
    "channel": "Cut",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Cut: Grandmas Smoking Weed for the First Time with Comedians",
    "channel": "Cut",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Cut: Blind Dating Based Only on Sneaker Collection (Speed Dating)",
    "channel": "Cut",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "React: Teens React to 90s Dial-Up Internet and Windows 95 (Baffled)",
    "channel": "REACT",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "React: Elders React to Skibidi Toilet and Modern Brainrot Slang",
    "channel": "REACT",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "React: Kids Try Food from 100 Years Ago for the First Time",
    "channel": "REACT",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "React: Adults React to K-Pop Demon Slayer and Anime Songs",
    "channel": "REACT",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "CinemaSins: Everything Wrong With The Matrix In 15 Minutes Or Less",
    "channel": "CinemaSins",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "CinemaSins: Everything Wrong With Jurassic Park (Movie Plot Holes)",
    "channel": "CinemaSins",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "CinemaSins: Everything Wrong With Fast & Furious 9 (Physics Defied)",
    "channel": "CinemaSins",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Screen Junkies: Honest Trailers - Harry Potter and the Sorcerer's Stone",
    "channel": "Screen Junkies",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Screen Junkies: Honest Trailers - Star Wars: The Rise of Skywalker (Roast)",
    "channel": "Screen Junkies",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Screen Junkies: Honest Game Trailers - Elden Ring (Git Gud Simulator)",
    "channel": "Screen Junkies",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Try Not To Laugh Challenge: Impossible Edition (If You Laugh You Lose)",
    "channel": "Funniest Moments TV",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Try Not To Laugh Challenge: Animals Doing The Dumbest Things Compilation",
    "channel": "Mashup Hero",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Try Not To Laugh Challenge: Kids Saying The Funniest Stuff to Parents",
    "channel": "Funny Vines Co",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Try Not To Laugh Challenge: News Anchors Can't Stop Laughing On Air",
    "channel": "Blooper Central",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Ultimate Memes Compilation: Only Legends Will Understand These 2026 Memes",
    "channel": "Meme Universe",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Best Memes on the Internet Right Now: TikTok Brainrot Edition",
    "channel": "Memes Daily",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Dank Memes Clean: Try Not to Laugh Watching These Funny Video Clips",
    "channel": "Clumsy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "People Are Awesome: The Most Incredible Human Stunts and Flips Ever Filmed",
    "channel": "People Are Awesome",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "People Are Awesome: Workers Doing Their Jobs Like Absolute Masters",
    "channel": "People Are Awesome",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "People Are Awesome: Extreme Parkour and Cliff Jumping Adrenaline HD",
    "channel": "People Are Awesome",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "FailArmy: The Funniest Fails of the Month (Instant Regret Moments)",
    "channel": "FailArmy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "FailArmy: Best Gym & Workout Fails Compilation (Painful to Watch)",
    "channel": "FailArmy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "FailArmy: Wedding Fails & Cake Disasters Caught on Video",
    "channel": "FailArmy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "FailArmy: Watersports & Pool Fails Compilation (Summer Edition)",
    "channel": "FailArmy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Unusual Videos: The Most Oddly Bizarre Short Videos on the Web",
    "channel": "Unusual Videos",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Unusual Videos: Weird Internet Findings with No Context Provided",
    "channel": "Unusual Videos",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Funny Pet Videos: Golden Retrievers Acting Like Clowns Compilation",
    "channel": "Funny Pet TV",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Funny Pet Videos: Cats Getting Scared of Cucumbers (Hilarious)",
    "channel": "Cat Lovers Daily",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Funny Pet Videos: Parrots Mimicking Doorbell and Barking Like Dogs",
    "channel": "Pet Paradise",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Instant Karma: Bullies Getting Destroyed Immediately (Satisfying Replay)",
    "channel": "Karma Replay",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Instant Karma: Entitled Drivers Getting Pulled Over by Undercover Police",
    "channel": "Justice Served",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Viral TikTok Trends: Testing The 5-Minute Crafts Tape Repair Hack",
    "channel": "Trend Busters",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Viral TikTok Trends: Testing The Inverted Haircut Filter on Strangers",
    "channel": "TikTok Compilations",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Vijay Mass Attitude Dialogue Tamil WhatsApp Status",
    "channel": "Tamil Status Zone",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Love Failure Sad BGM Ringtone Tamil Status 4K",
    "channel": "Melody Status 360",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: KGF Rocky Bhai Attitude Dialogue Hindi Status Full Screen",
    "channel": "Hindi Status Hub",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Pushpa Mass Thaggedhe Le Telugu Dialogue WhatsApp Status",
    "channel": "Telugu Status Central",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Romantic Couple Love Song Lyrics Reels Video Edit",
    "channel": "Romantic Beats",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Sad Broken Heart Punjabi Song Lyrics Status 1080p",
    "channel": "Punjabi Status Lab",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Dark Aesthetic Anime AMV WhatsApp Status (Gojo Satoru)",
    "channel": "Anime Status Central",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Status Video: Sigma Male Rule 101 Patrick Bateman Attitude Status",
    "channel": "Sigma Edits",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Cutting Kinetic Sand with Hot Knife in 4K ASMR",
    "channel": "Satisfying Sand Co",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Power Washing Dirty Driveways (Before & After)",
    "channel": "Pressure Washing Masters",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Hydraulic Press Crushing 1,000 Jawbreaker Candies",
    "channel": "Hydraulic Press Channel",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Melting Metal Spheres Dropped on Ballistics Gel",
    "channel": "Tito4re",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Shredding Everything in Industrial Dual Shaft Shredder",
    "channel": "Shredder Man",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Soap Carving Smooth ASMR Relaxing Sounds",
    "channel": "Soap ASMR",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Paint Mixing into Swirling Rainbow Colors",
    "channel": "Color World",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Restoring a Rusted 100-Year-Old Rusty Wrench",
    "channel": "Hand Tool Rescue",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Cleaning Disgusting Carpet at Car Wash Station",
    "channel": "Detailing Geek",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Oddly Satisfying Video: Peeling Dried Glue off Hands (Extreme ASMR)",
    "channel": "Satisfying Lab",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: I Sent a Toaster to Space and It Came Back with Alien Dust!",
    "channel": "Alien Hunters Official",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: Cops Called After We Dug a 50-Foot Hole in My Backyard!",
    "channel": "Crazy Kids Vlogs",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: WE FINALLY BROKE UP... (Emotional Life Update Video)",
    "channel": "Couple Goals Vlogs",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: DO NOT CALL THIS NUMBER AT 3:00 AM (HE ANSWERED!!)",
    "channel": "Haunted Spooky TV",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: I Bought an Abandoned Storage Locker and Found $1,000,000 Gold",
    "channel": "Locker Flippers",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: Spending 24 Hours Trapped in an Amazon Delivery Van Undetected",
    "channel": "Sneaky Pranks",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: My Teacher Found My Secret Phone During Board Exam (BUSTED)",
    "channel": "Teen Comedy Central",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: I Tricked a Scammer into Sending Me $10,000 Real Cash",
    "channel": "Scam Baiter Pro",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: We Left Our Kids Home Alone for 48 Hours to Test Them!",
    "channel": "Family Experiments",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Clickbait: I Ate 100,000 Calories in 24 Hours and Ended Up in Hospital",
    "channel": "Extreme Fitness Guy",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Professional Opera Singer Reacts to Dimash Kudaibergen SOS",
    "channel": "The Charismatic Voice",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Vocal Coach Reacts to Sohyang - Arirang (Jaw Drop Expression)",
    "channel": "Vocal Coach Reactions",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Drummer Reacts to Tool - Pneuma Danny Carey Drum Cam",
    "channel": "Drumeo Reactions",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Guitar Teacher Reacts to Polyphia - Playing God (Mind Blown)",
    "channel": "Guitar Pro Reacts",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: British Americans React to Indian Street Food for the First Time",
    "channel": "Jolly",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Italians React to American Frozen Deep Dish Pizza (Angry)",
    "channel": "Lionfield",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Foreigners React to RRR Naatu Naatu Dance Sequence (Hype)",
    "channel": "Our Stupid Reactions",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Korean Girls React to Tamil Movie Hero Entries (Vijay & Ajith)",
    "channel": "Korean Dost",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: Japanese High School Students Try Spicy Indian Curry",
    "channel": "Mayo Japan",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Reaction: US Marines React to Indian Army Special Forces Training",
    "channel": "Active Duty Reacts",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Top 100 Most Iconic TikTok Audios of All Time Compilation",
    "channel": "TikTok Rewind",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Best Vines of All Time with Vine Soundboard (Nostalgia)",
    "channel": "Vine Archive",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: GTA San Andreas Best CJ Dialogues & Funny Cheat Codes",
    "channel": "Nostalgia Gaming",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Funniest Cartoons Out of Context Clips (SpongeBob & Tom)",
    "channel": "Cartoon Out of Context",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Gordon Ramsay Best Roasts and Insults on MasterChef",
    "channel": "Gordon Ramsay Laughs",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: The Office US Funniest Jim Halpert Pranks on Dwight Schrute",
    "channel": "The Office",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Brooklyn Nine-Nine Funniest Cold Opens (I Want It That Way)",
    "channel": "Brooklyn Nine-Nine",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Friends Funniest Ross Geller Moments (PIVOT! PIVOT!)",
    "channel": "Friends Official",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Modern Family Phil Dunphy Greatest Dad Jokes Compilation",
    "channel": "Modern Family",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Impractical Jokers Funniest Punishments of All Time",
    "channel": "truTV",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Wholesome Moments That Will Restore Your Faith in Humanity",
    "channel": "Daily Good News",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Animals Meeting Their Human Owners After Years Apart",
    "channel": "The Dodo",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Soldiers Surprising Their Kids at School Assemblies (Tears)",
    "channel": "Military Tributes",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Deaf People Hearing for the First Time via Cochlear Implants",
    "channel": "Medical Miracles",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  },
  {
    "title": "Compilation: Colorblind People Trying EnChroma Glasses and Seeing Color",
    "channel": "Colorblind Reactions",
    "category": "MEMES_REACTIONS_CLICKBAIT"
  }
];

export const EDUCATIONAL_DATASET_200: BenchmarkVideoItem[] = [
  {
    "title": "Java Tutorial for Beginners [2026] - Full Course",
    "channel": "Programming with Mosh",
    "category": "CS_PROGRAMMING",
    "topic": "Java"
  },
  {
    "title": "Complete Spring Boot 3 Framework Crash Course for Beginners",
    "channel": "Amigoscode",
    "category": "CS_PROGRAMMING",
    "topic": "Java"
  },
  {
    "title": "Data Structures and Algorithms in Python - Full Course",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "DSA"
  },
  {
    "title": "NeetCode 150 - LeetCode Two Sum Solution in Python",
    "channel": "NeetCode",
    "category": "CS_PROGRAMMING",
    "topic": "DSA"
  },
  {
    "title": "Binary Search Trees Explained with Visual Animations & Code",
    "channel": "Abdul Bari",
    "category": "CS_PROGRAMMING",
    "topic": "DSA"
  },
  {
    "title": "Graph Algorithms Full Course: BFS, DFS, Dijkstra, Bellman-Ford",
    "channel": "WilliamFiset",
    "category": "CS_PROGRAMMING",
    "topic": "DSA"
  },
  {
    "title": "Dynamic Programming: From Novice to Master in 5 Hours",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "DSA"
  },
  {
    "title": "System Design Interview - Design a Scalable Rate Limiter",
    "channel": "Gaurav Sen",
    "category": "CS_PROGRAMMING",
    "topic": "System Design"
  },
  {
    "title": "System Design: Design Twitter / X Architecture from Scratch",
    "channel": "ByteByteGo",
    "category": "CS_PROGRAMMING",
    "topic": "System Design"
  },
  {
    "title": "Database Indexing Explained: B-Trees and Hash Indexes",
    "channel": "Hussein Nasser",
    "category": "CS_PROGRAMMING",
    "topic": "Databases"
  },
  {
    "title": "PostgreSQL Tutorial for Beginners: Database Design & SQL Queries",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "SQL"
  },
  {
    "title": "React 19 Tutorial for Beginners: Learn Modern Hooks & Server Components",
    "channel": "Web Dev Simplified",
    "category": "CS_PROGRAMMING",
    "topic": "React"
  },
  {
    "title": "Next.js 15 Full Stack App Router Tutorial from Scratch",
    "channel": "Traversy Media",
    "category": "CS_PROGRAMMING",
    "topic": "Next.js"
  },
  {
    "title": "TypeScript Full Course for Beginners 2026",
    "channel": "Academind",
    "category": "CS_PROGRAMMING",
    "topic": "TypeScript"
  },
  {
    "title": "Python for Data Science - Full Course with Pandas and NumPy",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "Python"
  },
  {
    "title": "C++ Programming Full Course: Pointers, OOP & Memory Management",
    "channel": "The Cherno",
    "category": "CS_PROGRAMMING",
    "topic": "C++"
  },
  {
    "title": "Rust Programming Language Tutorial for Beginners",
    "channel": "No Boilerplate",
    "category": "CS_PROGRAMMING",
    "topic": "Rust"
  },
  {
    "title": "Go / Golang Crash Course: Goroutines, Channels & Microservices",
    "channel": "Tech With Tim",
    "category": "CS_PROGRAMMING",
    "topic": "Go"
  },
  {
    "title": "Docker and Kubernetes Tutorial for Beginners - Full DevOps Course",
    "channel": "TechWorld with Nana",
    "category": "CS_PROGRAMMING",
    "topic": "DevOps"
  },
  {
    "title": "Linux Command Line Tutorial: Bash Scripting for Sysadmins",
    "channel": "NetworkChuck",
    "category": "CS_PROGRAMMING",
    "topic": "Linux"
  },
  {
    "title": "Computer Networking Full Course: OSI Model, TCP/IP & DNS",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "Networking"
  },
  {
    "title": "Git and GitHub Tutorial for Beginners - Master Version Control",
    "channel": "Kevin Stratvert",
    "category": "CS_PROGRAMMING",
    "topic": "Git"
  },
  {
    "title": "Operating Systems Full Course: Virtual Memory, Threads & Semaphores",
    "channel": "Neso Academy",
    "category": "CS_PROGRAMMING",
    "topic": "Operating Systems"
  },
  {
    "title": "Compilers Design Lecture 1: Lexical Analysis and Syntax Parsing",
    "channel": "MIT OpenCourseWare",
    "category": "CS_PROGRAMMING",
    "topic": "Computer Science"
  },
  {
    "title": "Assembly Language x86-64 Tutorial for Beginners",
    "channel": "Davy Wybiral",
    "category": "CS_PROGRAMMING",
    "topic": "Assembly"
  },
  {
    "title": "Cybersecurity Fundamentals: Ethical Hacking & Penetration Testing",
    "channel": "The Cyber Mentor",
    "category": "CS_PROGRAMMING",
    "topic": "Cybersecurity"
  },
  {
    "title": "Deep Learning with PyTorch - Zero to GANs Full Course",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "Machine Learning"
  },
  {
    "title": "Machine Learning Crash Course with Scikit-Learn Tutorial",
    "channel": "StatQuest with Josh Starmer",
    "category": "CS_PROGRAMMING",
    "topic": "Machine Learning"
  },
  {
    "title": "Convolutional Neural Networks (CNNs) Explained Visually",
    "channel": "3Blue1Brown",
    "category": "CS_PROGRAMMING",
    "topic": "AI"
  },
  {
    "title": "Transformers and Large Language Models (LLMs) from Scratch in Python",
    "channel": "Andrej Karpathy",
    "category": "CS_PROGRAMMING",
    "topic": "AI"
  },
  {
    "title": "CS50 2026 - Lecture 0 - Computational Thinking & Scratch",
    "channel": "CS50",
    "category": "CS_PROGRAMMING",
    "topic": "Computer Science"
  },
  {
    "title": "CS50 2026 - Lecture 1 - C Programming Fundamentals",
    "channel": "CS50",
    "category": "CS_PROGRAMMING",
    "topic": "Computer Science"
  },
  {
    "title": "Harvard CS50P - Python Programming Course Lecture 1",
    "channel": "CS50",
    "category": "CS_PROGRAMMING",
    "topic": "Python"
  },
  {
    "title": "Building a Full Stack E-Commerce App with Node.js and MongoDB",
    "channel": "Dave Gray",
    "category": "CS_PROGRAMMING",
    "topic": "Web Development"
  },
  {
    "title": "Tailwind CSS Full Tutorial for Beginners: Build Modern Responsive UIs",
    "channel": "Net Ninja",
    "category": "CS_PROGRAMMING",
    "topic": "CSS"
  },
  {
    "title": "GraphQL Tutorial for Beginners: Schema, Queries and Mutations",
    "channel": "Ben Awad",
    "category": "CS_PROGRAMMING",
    "topic": "GraphQL"
  },
  {
    "title": "Clean Architecture and SOLID Principles in Object Oriented Programming",
    "channel": "Fireship",
    "category": "CS_PROGRAMMING",
    "topic": "Software Engineering"
  },
  {
    "title": "How Microservices Work Behind the Scenes at Netflix",
    "channel": "Continuous Delivery",
    "category": "CS_PROGRAMMING",
    "topic": "Architecture"
  },
  {
    "title": "Apache Kafka Crash Course: Event Streaming Architecture",
    "channel": "Stephane Maarek",
    "category": "CS_PROGRAMMING",
    "topic": "Kafka"
  },
  {
    "title": "AWS Certified Solutions Architect Associate Full Course 2026",
    "channel": "freeCodeCamp.org",
    "category": "CS_PROGRAMMING",
    "topic": "Cloud"
  },
  {
    "title": "Calculus 1 - Full College Course with Derivatives and Integrals",
    "channel": "Professor Leonard",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Calculus 2 - Sequences, Series, and Taylor Polynomials Lecture",
    "channel": "Professor Leonard",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Multivariable Calculus 3 - Partial Derivatives & Multiple Integrals",
    "channel": "Professor Leonard",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Essence of Linear Algebra: Vectors, Matrices, and Determinants",
    "channel": "3Blue1Brown",
    "category": "MATHEMATICS",
    "topic": "Linear Algebra"
  },
  {
    "title": "Essence of Calculus: Visual Geometric Derivative Proofs",
    "channel": "3Blue1Brown",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Linear Algebra Full College Course with Row Reduction & Eigenvalues",
    "channel": "MIT OpenCourseWare",
    "category": "MATHEMATICS",
    "topic": "Linear Algebra"
  },
  {
    "title": "Differential Equations Full Course with Laplace Transforms",
    "channel": "Khan Academy",
    "category": "MATHEMATICS",
    "topic": "Differential Equations"
  },
  {
    "title": "Probability and Statistics for Engineers: Bayes Theorem & Distributions",
    "channel": "StatQuest with Josh Starmer",
    "category": "MATHEMATICS",
    "topic": "Statistics"
  },
  {
    "title": "Discrete Mathematics: Propositional Logic, Sets, and Graphs",
    "channel": "TrevTutor",
    "category": "MATHEMATICS",
    "topic": "Discrete Math"
  },
  {
    "title": "Number Theory Lecture 1: Prime Factorization and Modular Arithmetic",
    "channel": "Michael Penn",
    "category": "MATHEMATICS",
    "topic": "Number Theory"
  },
  {
    "title": "Abstract Algebra: Groups, Rings, and Fields Full College Course",
    "channel": "Socratica",
    "category": "MATHEMATICS",
    "topic": "Abstract Algebra"
  },
  {
    "title": "Real Analysis: Epsilon-Delta Limit Proofs Explained Simply",
    "channel": "Wrath of Math",
    "category": "MATHEMATICS",
    "topic": "Real Analysis"
  },
  {
    "title": "Complex Analysis: Cauchy-Riemann Equations & Contour Integration",
    "channel": "facultyofkhan",
    "category": "MATHEMATICS",
    "topic": "Complex Analysis"
  },
  {
    "title": "Trigonometry Full Course for Beginners: Unit Circle, Sine and Cosine",
    "channel": "The Organic Chemistry Tutor",
    "category": "MATHEMATICS",
    "topic": "Trigonometry"
  },
  {
    "title": "College Algebra Full Course: Polynomials, Rational Functions & Logarithms",
    "channel": "The Organic Chemistry Tutor",
    "category": "MATHEMATICS",
    "topic": "Algebra"
  },
  {
    "title": "Precalculus Full College Course: Functions and Conic Sections",
    "channel": "freeCodeCamp.org",
    "category": "MATHEMATICS",
    "topic": "Precalculus"
  },
  {
    "title": "Geometry Full Course: Geometric Proofs, Triangles and Circles",
    "channel": "Math Antics",
    "category": "MATHEMATICS",
    "topic": "Geometry"
  },
  {
    "title": "Topology Explained Visually: Homeomorphisms and Mobius Strips",
    "channel": "Numberphile",
    "category": "MATHEMATICS",
    "topic": "Topology"
  },
  {
    "title": "The Riemann Hypothesis Explained Simply: Prime Distribution and Zeta Function",
    "channel": "Numberphile",
    "category": "MATHEMATICS",
    "topic": "Mathematics"
  },
  {
    "title": "Fermat's Last Theorem: The 350-Year-Old Math Mystery Solved",
    "channel": "Stand-up Maths",
    "category": "MATHEMATICS",
    "topic": "Mathematics"
  },
  {
    "title": "Mathematical Induction Proofs Tutorial: Step-by-Step Examples",
    "channel": "Brian McLogan",
    "category": "MATHEMATICS",
    "topic": "Math Proofs"
  },
  {
    "title": "Game Theory: Nash Equilibrium and Prisoner's Dilemma Explained",
    "channel": "SciShow",
    "category": "MATHEMATICS",
    "topic": "Game Theory"
  },
  {
    "title": "Chaos Theory and Fractals: The Mandelbrot Set Explained",
    "channel": "Veritasium",
    "category": "MATHEMATICS",
    "topic": "Mathematics"
  },
  {
    "title": "Graph Theory: Euler Paths, Hamiltonian Circuits & Four Color Theorem",
    "channel": "Ted-Ed",
    "category": "MATHEMATICS",
    "topic": "Graph Theory"
  },
  {
    "title": "Bayesian Statistics Explained Simply for Machine Learning Engineers",
    "channel": "Mutual Information",
    "category": "MATHEMATICS",
    "topic": "Statistics"
  },
  {
    "title": "Hypothesis Testing: P-Values, T-Tests, and Chi-Square Tests",
    "channel": "Bozeman Science",
    "category": "MATHEMATICS",
    "topic": "Statistics"
  },
  {
    "title": "Vector Calculus: Divergence, Gradient, Curl and Stokes Theorem",
    "channel": "Eugene Khutoryansky",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Fourier Series and Fourier Transform Explained Geometrically",
    "channel": "3Blue1Brown",
    "category": "MATHEMATICS",
    "topic": "Fourier Transform"
  },
  {
    "title": "Taylor Series: Approximating Any Function with Polynomials",
    "channel": "3Blue1Brown",
    "category": "MATHEMATICS",
    "topic": "Calculus"
  },
  {
    "title": "Matrix Multiplication: Why We Do It The Weird Way",
    "channel": "3Blue1Brown",
    "category": "MATHEMATICS",
    "topic": "Linear Algebra"
  },
  {
    "title": "Combinatorics: Permutations and Combinations Formula Proofs",
    "channel": "NancyPi",
    "category": "MATHEMATICS",
    "topic": "Combinatorics"
  },
  {
    "title": "Class 10 CBSE Math Full Revision: Quadratic Equations & Triangles",
    "channel": "Vedantu 9&10",
    "category": "MATHEMATICS",
    "topic": "Exam Prep"
  },
  {
    "title": "JEE Main Mathematics: Coordinate Geometry One-Shot Revision",
    "channel": "Physics Wallah",
    "category": "MATHEMATICS",
    "topic": "JEE Prep"
  },
  {
    "title": "AP Calculus BC Exam Review: Free Response Question Walkthrough",
    "channel": "College Board",
    "category": "MATHEMATICS",
    "topic": "AP Exam"
  },
  {
    "title": "SAT Math Complete Prep Course: Strategies and Practice Problems",
    "channel": "Scalar Learning",
    "category": "MATHEMATICS",
    "topic": "SAT"
  },
  {
    "title": "MIT 8.01 Classical Mechanics - Lecture 1: Kinematics and Vectors",
    "channel": "MIT OpenCourseWare",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "MIT 8.02 Electricity and Magnetism - Lecture 1: Coulomb's Law",
    "channel": "MIT OpenCourseWare",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Newton's Laws of Motion: Free Body Diagrams and Friction Problems",
    "channel": "The Organic Chemistry Tutor",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Work, Energy, and Power Physics Tutorial: Kinetic and Potential Energy",
    "channel": "Khan Academy",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Rotational Motion, Torque, and Angular Momentum Explained",
    "channel": "Flipping Physics",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Thermodynamics: Heat Engines, Carnot Cycle, and Entropy Law",
    "channel": "CrashCourse",
    "category": "PHYSICS",
    "topic": "Thermodynamics"
  },
  {
    "title": "Wave Optics: Young's Double Slit Experiment Interference Pattern",
    "channel": "Veritasium",
    "category": "PHYSICS",
    "topic": "Optics"
  },
  {
    "title": "Electromagnetic Induction: Faraday's Law and Lenz's Law Explained",
    "channel": "Walter Lewin",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Quantum Mechanics Lecture 1: Wave-Particle Duality and De Broglie",
    "channel": "Stanford University",
    "category": "PHYSICS",
    "topic": "Quantum Physics"
  },
  {
    "title": "Schrodinger's Cat and Quantum Superposition Explained Simply",
    "channel": "MinutePhysics",
    "category": "PHYSICS",
    "topic": "Quantum Physics"
  },
  {
    "title": "Special Relativity: Time Dilation, Length Contraction & Lorentz Boost",
    "channel": "PBS Space Time",
    "category": "PHYSICS",
    "topic": "Relativity"
  },
  {
    "title": "General Relativity: Spacetime Curvature and Geodesic Motion",
    "channel": "PBS Space Time",
    "category": "PHYSICS",
    "topic": "Relativity"
  },
  {
    "title": "Black Holes: Event Horizon, Singularity, and Hawking Radiation",
    "channel": "Kurzgesagt - In a Nutshell",
    "category": "PHYSICS",
    "topic": "Astronomy"
  },
  {
    "title": "The Standard Model of Particle Physics: Quarks, Leptons and Bosons",
    "channel": "Fermilab",
    "category": "PHYSICS",
    "topic": "Particle Physics"
  },
  {
    "title": "How Nuclear Fusion Works: Inside Stars and Tokamak Fusion Reactors",
    "channel": "Real Engineering",
    "category": "PHYSICS",
    "topic": "Nuclear Physics"
  },
  {
    "title": "Semiconductor Physics: How Diodes, Transistors, and P-N Junctions Work",
    "channel": "Branch Education",
    "category": "PHYSICS",
    "topic": "Electronics"
  },
  {
    "title": "Fluid Mechanics: Bernoulli's Principle, Laminar and Turbulent Flow",
    "channel": "SmarterEveryDay",
    "category": "PHYSICS",
    "topic": "Fluid Dynamics"
  },
  {
    "title": "The Big Bang Theory: Cosmic Microwave Background Radiation Evidence",
    "channel": "Anton Petrov",
    "category": "PHYSICS",
    "topic": "Cosmology"
  },
  {
    "title": "James Webb Space Telescope: First Deep Field Infrared Discoveries",
    "channel": "NASA",
    "category": "PHYSICS",
    "topic": "Astronomy"
  },
  {
    "title": "Origin of Elements: Stellar Nucleosynthesis and Supernova Explosions",
    "channel": "CrashCourse Astronomy",
    "category": "PHYSICS",
    "topic": "Astronomy"
  },
  {
    "title": "Superconductivity: Meissner Effect and High Temperature Superconductors",
    "channel": "Action Lab",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "Dark Matter and Dark Energy: Why 95% of the Universe is Missing",
    "channel": "Arvin Ash",
    "category": "PHYSICS",
    "topic": "Astrophysics"
  },
  {
    "title": "How Does GPS Actually Work? Relativistic Time Correction Explained",
    "channel": "SciShow",
    "category": "PHYSICS",
    "topic": "Applied Physics"
  },
  {
    "title": "Do We Live in a Simulation? The Physics Behind the Simulation Argument",
    "channel": "Sabine Hossenfelder",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "The Arrow of Time: Why Does Time Only Move Forward?",
    "channel": "Sean Carroll",
    "category": "PHYSICS",
    "topic": "Thermodynamics"
  },
  {
    "title": "Feynman Diagrams Explained: Calculating Quantum Scattering Probabilities",
    "channel": "Looking Glass Universe",
    "category": "PHYSICS",
    "topic": "Quantum Field Theory"
  },
  {
    "title": "Optics: Snell's Law, Total Internal Reflection & Fiber Optic Cables",
    "channel": "Lesics",
    "category": "PHYSICS",
    "topic": "Optics"
  },
  {
    "title": "JEE Advanced Physics: Rotational Dynamics Problem Solving Strategies",
    "channel": "Physics Galaxy",
    "category": "PHYSICS",
    "topic": "JEE Prep"
  },
  {
    "title": "NEET Physics One-Shot: Ray Optics and Optical Instruments Revision",
    "channel": "Unacademy NEET",
    "category": "PHYSICS",
    "topic": "NEET Prep"
  },
  {
    "title": "AP Physics 1 Full Exam Review: Mechanics and Energy Practice Questions",
    "channel": "AP Physics Review",
    "category": "PHYSICS",
    "topic": "AP Exam"
  },
  {
    "title": "How Solar Panels Work: The Photovoltaic Effect in Silicon Crystals",
    "channel": "Learn Engineering",
    "category": "PHYSICS",
    "topic": "Renewable Energy"
  },
  {
    "title": "Magnetic Resonance Imaging (MRI): Nuclear Magnetic Resonance Physics",
    "channel": "Rochester Institute of Tech",
    "category": "PHYSICS",
    "topic": "Biophysics"
  },
  {
    "title": "Harmonic Oscillators and Resonance: The Tacoma Narrows Bridge Physics",
    "channel": "Physics Explained",
    "category": "PHYSICS",
    "topic": "Physics"
  },
  {
    "title": "How Aircraft Wings Produce Lift: Circulation vs Bernoulli Misconceptions",
    "channel": "Steve Mould",
    "category": "PHYSICS",
    "topic": "Aerodynamics"
  },
  {
    "title": "Radioactivity: Alpha, Beta, Gamma Decay and Half-Life Calculations",
    "channel": "Tyler DeWitt",
    "category": "PHYSICS",
    "topic": "Nuclear Physics"
  },
  {
    "title": "Chemical Reactions and Equations Class 10 Chemistry CBSE Full Chapter",
    "channel": "Khan Academy India",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Organic Chemistry 1 - Full College Course: Nomenclature and Synthesis",
    "channel": "The Organic Chemistry Tutor",
    "category": "CHEMISTRY",
    "topic": "Organic Chemistry"
  },
  {
    "title": "SN1, SN2, E1, E2 Reaction Mechanisms Detailed Comparison and Practice",
    "channel": "The Organic Chemistry Tutor",
    "category": "CHEMISTRY",
    "topic": "Organic Chemistry"
  },
  {
    "title": "Periodic Table Trends: Electronegativity, Ionization Energy, and Radius",
    "channel": "Tyler DeWitt",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Balancing Chemical Equations Step by Step Practice Problems",
    "channel": "Tyler DeWitt",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Chemical Bonding: Covalent, Ionic, and Metallic Bonds Explained",
    "channel": "Bozeman Science",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Lewis Structures and VSEPR Theory: Predicting Molecular Geometry",
    "channel": "Professor Dave Explains",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Stoichiometry Basic Introduction: Mole to Mole and Gram Conversions",
    "channel": "The Organic Chemistry Tutor",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Acid-Base Equilibrium: pH Calculations, Buffers, and Titration Curves",
    "channel": "CrashCourse Chemistry",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Electrochemistry: Galvanic Cells, Nernst Equation and Electrolysis",
    "channel": "Professor Dave Explains",
    "category": "CHEMISTRY",
    "topic": "Electrochemistry"
  },
  {
    "title": "Chemical Kinetics: Rate Laws, Reaction Orders, and Arrhenius Equation",
    "channel": "Bozeman Science",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "Gibbs Free Energy, Enthalpy, and Entropy in Spontaneous Reactions",
    "channel": "Khan Academy",
    "category": "CHEMISTRY",
    "topic": "Thermodynamics"
  },
  {
    "title": "Hybridization of Atomic Orbitals: sp, sp2, and sp3 Explained with Models",
    "channel": "Ben's Chem Videos",
    "category": "CHEMISTRY",
    "topic": "Chemistry"
  },
  {
    "title": "NMR Spectroscopy: Interpreting Proton and Carbon-13 Spectra for Molecules",
    "channel": "Leah4sci",
    "category": "CHEMISTRY",
    "topic": "Organic Chemistry"
  },
  {
    "title": "Stereochemistry: Chiral Centers, Enantiomers, and Diastereomers (R/S)",
    "channel": "Leah4sci",
    "category": "CHEMISTRY",
    "topic": "Organic Chemistry"
  },
  {
    "title": "Polymer Chemistry: Addition and Condensation Polymerization Reactions",
    "channel": "NileRed",
    "category": "CHEMISTRY",
    "topic": "Polymers"
  },
  {
    "title": "Making Transparent Wood: Advanced Materials Science Lab Experiment",
    "channel": "NileRed",
    "category": "CHEMISTRY",
    "topic": "Chemistry Experiment"
  },
  {
    "title": "Extracting Pure Bismuth Crystals from Pepto Bismol Stomach Medicine",
    "channel": "NileRed",
    "category": "CHEMISTRY",
    "topic": "Chemistry Experiment"
  },
  {
    "title": "Distillation of Ethanol: Chemistry Laboratory Technique Walkthrough",
    "channel": "Periodic Videos",
    "category": "CHEMISTRY",
    "topic": "Lab Techniques"
  },
  {
    "title": "Lithium: The Reactive Alkaline Metal Chemistry Demonstrations",
    "channel": "Periodic Videos",
    "category": "CHEMISTRY",
    "topic": "Inorganic Chemistry"
  },
  {
    "title": "Coordination Chemistry: Crystal Field Theory and Transition Metal Complexes",
    "channel": "MIT Chemistry",
    "category": "CHEMISTRY",
    "topic": "Inorganic Chemistry"
  },
  {
    "title": "Biochemistry: Enzyme Kinetics, Michaelis-Menten Equation, and Lineweaver",
    "channel": "AK LECTURES",
    "category": "CHEMISTRY",
    "topic": "Biochemistry"
  },
  {
    "title": "Cellular Respiration: Glycolysis, Krebs Cycle, and Electron Transport Chain",
    "channel": "Amoeba Sisters",
    "category": "CHEMISTRY",
    "topic": "Biochemistry"
  },
  {
    "title": "Photosynthesis: Light Dependent Reactions and Calvin Cycle Chemistry",
    "channel": "CrashCourse Biology",
    "category": "CHEMISTRY",
    "topic": "Biochemistry"
  },
  {
    "title": "NEET Chemistry Revision: Coordination Compounds and d-Block Elements",
    "channel": "Vedantu NEET Made Ejee",
    "category": "CHEMISTRY",
    "topic": "NEET Prep"
  },
  {
    "title": "JEE Chemistry One Shot: Aldehydes, Ketones and Carboxylic Acids Revision",
    "channel": "Unacademy JEE",
    "category": "CHEMISTRY",
    "topic": "JEE Prep"
  },
  {
    "title": "AP Chemistry Exam Full Practice Test: Multiple Choice Question Review",
    "channel": "Michael Farabaugh",
    "category": "CHEMISTRY",
    "topic": "AP Exam"
  },
  {
    "title": "Thermodynamics in Chemical Engineering: Phase Diagrams and Raoult's Law",
    "channel": "LearnChemE",
    "category": "CHEMISTRY",
    "topic": "Chemical Engineering"
  },
  {
    "title": "Mass and Energy Balances: Steady State Recycle Streams Chemical Engineering",
    "channel": "LearnChemE",
    "category": "CHEMISTRY",
    "topic": "Chemical Engineering"
  },
  {
    "title": "Green Chemistry: 12 Principles of Sustainable Chemical Design",
    "channel": "American Chemical Society",
    "category": "CHEMISTRY",
    "topic": "Green Chemistry"
  },
  {
    "title": "Introduction to Cell Biology: Organelles, Membranes, and Cytoplasm",
    "channel": "Armando Hasudungan",
    "category": "BIOLOGY",
    "topic": "Biology"
  },
  {
    "title": "DNA Replication, Transcription, and Translation: The Central Dogma",
    "channel": "Amoeba Sisters",
    "category": "BIOLOGY",
    "topic": "Genetics"
  },
  {
    "title": "CRISPR-Cas9 Gene Editing Mechanism Explained Simply",
    "channel": "Bozeman Science",
    "category": "BIOLOGY",
    "topic": "Biotechnology"
  },
  {
    "title": "Mendelian Genetics: Punnett Squares, Dihybrid Crosses & Pedigrees",
    "channel": "The Organic Chemistry Tutor",
    "category": "BIOLOGY",
    "topic": "Genetics"
  },
  {
    "title": "Human Anatomy: Cardiovascular System Blood Flow Through The Heart",
    "channel": "Ninja Nerd",
    "category": "BIOLOGY",
    "topic": "Anatomy"
  },
  {
    "title": "Nervous System: Action Potentials, Synapses, and Neurotransmitters",
    "channel": "Ninja Nerd",
    "category": "BIOLOGY",
    "topic": "Neuroscience"
  },
  {
    "title": "Endocrine System: Hormones, Feedback Loops, and Pituitary Gland",
    "channel": "Ninja Nerd",
    "category": "BIOLOGY",
    "topic": "Physiology"
  },
  {
    "title": "Renal Physiology: Nephron Function, Glomerular Filtration & Urine Formation",
    "channel": "Ninja Nerd",
    "category": "BIOLOGY",
    "topic": "Medicine"
  },
  {
    "title": "Immunology: Innate vs Adaptive Immunity, B Cells, and T Cells",
    "channel": "Kurzgesagt - In a Nutshell",
    "category": "BIOLOGY",
    "topic": "Immunology"
  },
  {
    "title": "How Vaccines Work with Your Immune System to Prevent Viruses",
    "channel": "TED-Ed",
    "category": "BIOLOGY",
    "topic": "Medicine"
  },
  {
    "title": "Cancer Biology: Oncogenes, Tumor Suppressors, and Metastasis",
    "channel": "Osmosis from Elsevier",
    "category": "BIOLOGY",
    "topic": "Medicine"
  },
  {
    "title": "Pharmacology: Drug Absorption, Distribution, Metabolism & Excretion (ADME)",
    "channel": "Speed Pharmacology",
    "category": "BIOLOGY",
    "topic": "Pharmacology"
  },
  {
    "title": "Mechanism of Action of Antibiotics: Penicillin, Cephalosporins & Resistance",
    "channel": "Speed Pharmacology",
    "category": "BIOLOGY",
    "topic": "Microbiology"
  },
  {
    "title": "Evolution by Natural Selection: Darwin's Finches and Speciation",
    "channel": "CrashCourse Biology",
    "category": "BIOLOGY",
    "topic": "Evolution"
  },
  {
    "title": "Ecology: Food Webs, Trophic Levels, and Ecological Succession",
    "channel": "CrashCourse Ecology",
    "category": "BIOLOGY",
    "topic": "Ecology"
  },
  {
    "title": "Microbiology: Gram Positive vs Gram Negative Bacteria Cell Wall Structure",
    "channel": "Microbiology with Sumi",
    "category": "BIOLOGY",
    "topic": "Microbiology"
  },
  {
    "title": "Virology: Retroviruses, HIV Replication Cycle, and Reverse Transcriptase",
    "channel": "Medicosis Perfectionalis",
    "category": "BIOLOGY",
    "topic": "Virology"
  },
  {
    "title": "NEET Biology Class 12: Human Reproduction and Genetics Full Chapter",
    "channel": "Physics Wallah NEET",
    "category": "BIOLOGY",
    "topic": "NEET Prep"
  },
  {
    "title": "USMLE Step 1 High Yield Pathology: Cardiac Murmurs and Valvular Diseases",
    "channel": "First Aid USMLE",
    "category": "BIOLOGY",
    "topic": "Medical Exam"
  },
  {
    "title": "Introduction to Psychology: Brain Hemispheres and Cognitive Biases",
    "channel": "CrashCourse Psychology",
    "category": "BIOLOGY",
    "topic": "Psychology"
  },
  {
    "title": "Neuroplasticity: How the Brain Rewires Itself to Learn New Skills",
    "channel": "Andrew Huberman",
    "category": "BIOLOGY",
    "topic": "Neuroscience"
  },
  {
    "title": "Epigenetics: How Environment Changes Gene Expression Without DNA Mutation",
    "channel": "SciShow",
    "category": "BIOLOGY",
    "topic": "Genetics"
  },
  {
    "title": "Photosynthesis vs Cellular Respiration: Complementary Biochemical Cycles",
    "channel": "Khan Academy",
    "category": "BIOLOGY",
    "topic": "Biology"
  },
  {
    "title": "Plant Physiology: Xylem, Phloem, and Transpiration Pull Mechanism",
    "channel": "Shomu's Biology",
    "category": "BIOLOGY",
    "topic": "Botany"
  },
  {
    "title": "Stem Cells: Embryonic vs Induced Pluripotent Stem Cells (iPSCs)",
    "channel": "Nature Video",
    "category": "BIOLOGY",
    "topic": "Biotechnology"
  },
  {
    "title": "CRISPR Gene Therapy: Curing Sickle Cell Anemia Case Study",
    "channel": "STAT News",
    "category": "BIOLOGY",
    "topic": "Biotechnology"
  },
  {
    "title": "The Human Microbiome: How Gut Bacteria Control Digestion and Mood",
    "channel": "SciShow",
    "category": "BIOLOGY",
    "topic": "Microbiology"
  },
  {
    "title": "ECG / EKG Interpretation: P Waves, QRS Complex, and T Wave Arrhythmias",
    "channel": "Ninja Nerd",
    "category": "BIOLOGY",
    "topic": "Cardiology"
  },
  {
    "title": "Blood Types Explained: ABO Grouping, Rh Factor, and Transfusion Reactions",
    "channel": "Dr. Mike",
    "category": "BIOLOGY",
    "topic": "Hematology"
  },
  {
    "title": "Autonomic Nervous System: Sympathetic vs Parasympathetic Pathways",
    "channel": "Armando Hasudungan",
    "category": "BIOLOGY",
    "topic": "Neuroscience"
  },
  {
    "title": "The Complete History of Ancient Rome Documentary - Full Series",
    "channel": "History Time",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "World War 2 in Europe: Complete Month by Month Strategic Documentary",
    "channel": "World War Two",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "The Industrial Revolution: How Steam Engines Transformed the World Economy",
    "channel": "CrashCourse World History",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "Ancient Egypt: Pharoahs, Pyramids of Giza, and Hieroglyphic Decryption",
    "channel": "Timeline - World History Documentaries",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "Fall of the Western Roman Empire: 5 Main Economic & Political Reasons",
    "channel": "Kings and Generals",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "The Cold War: Cuban Missile Crisis, Space Race & Fall of Soviet Union",
    "channel": "The Armchair Historian",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "French Revolution Full Documentary: Bastille, Guillotine, and Napoleon",
    "channel": "Epic History TV",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "Alexander the Great: Complete Military Campaigns & Conquest of Persia",
    "channel": "Invicta",
    "category": "HISTORY_HUMANITIES",
    "topic": "History"
  },
  {
    "title": "Mughal Empire History: Akbar the Great to Aurangzeb Reign in India",
    "channel": "Epified",
    "category": "HISTORY_HUMANITIES",
    "topic": "Indian History"
  },
  {
    "title": "Indian Independence Movement: Mahatma Gandhi, Bhagat Singh & 1947 Partition",
    "channel": "Prachyam",
    "category": "HISTORY_HUMANITIES",
    "topic": "Indian History"
  },
  {
    "title": "UPSC Indian Polity Lecture: Preamble, Fundamental Rights & Constitution",
    "channel": "StudyIQ IAS",
    "category": "HISTORY_HUMANITIES",
    "topic": "UPSC Prep"
  },
  {
    "title": "UPSC Modern Indian History Complete Revision Lecture for IAS Prelims",
    "channel": "Drishti IAS",
    "category": "HISTORY_HUMANITIES",
    "topic": "UPSC Prep"
  },
  {
    "title": "Microeconomics Principles: Supply, Demand, Elasticity, and Market Equilibrium",
    "channel": "Jacob Clifford",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Economics"
  },
  {
    "title": "Macroeconomics: GDP, Inflation, Unemployment, and Fiscal Policy Explained",
    "channel": "Jacob Clifford",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Economics"
  },
  {
    "title": "How The Federal Reserve Controls Interest Rates and Money Supply",
    "channel": "Economics Explained",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Finance"
  },
  {
    "title": "How the Stock Market Works: Stocks, Bonds, ETFs and Compound Interest",
    "channel": "Graham Stephan",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Personal Finance"
  },
  {
    "title": "Value Investing Principles: How Warren Buffett Analyzes Annual Reports",
    "channel": "The Swedish Investor",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Investing"
  },
  {
    "title": "Corporate Finance: Discounted Cash Flow (DCF) Valuation Model Tutorial",
    "channel": "Aswath Damodaran",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Finance"
  },
  {
    "title": "Accounting 101: Balance Sheet, Income Statement, and Cash Flow Statement",
    "channel": "Accounting Stuff",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Accounting"
  },
  {
    "title": "Game Theory in Business Strategy: Cooperative vs Non-Cooperative Games",
    "channel": "Harvard Business Review",
    "category": "ECONOMICS_BUSINESS",
    "topic": "Strategy"
  },
  {
    "title": "Introduction to Philosophy: Rene Descartes and Cogito Ergo Sum",
    "channel": "Wireless Philosophy",
    "category": "HISTORY_HUMANITIES",
    "topic": "Philosophy"
  },
  {
    "title": "Ethics Lecture 1: Utilitarianism, Deontology, and Virtue Ethics Compared",
    "channel": "Michael Sandel - Harvard Justice",
    "category": "HISTORY_HUMANITIES",
    "topic": "Philosophy"
  },
  {
    "title": "Plato's Allegory of the Cave: Philosophical Meaning and Epistemology",
    "channel": "TED-Ed",
    "category": "HISTORY_HUMANITIES",
    "topic": "Philosophy"
  },
  {
    "title": "Friedrich Nietzsche: The Will to Power, Nihilism, and Ubermensch Explained",
    "channel": "Academy of Ideas",
    "category": "HISTORY_HUMANITIES",
    "topic": "Philosophy"
  },
  {
    "title": "Marcus Aurelius and Stoicism: Meditations on Resilience and Calm",
    "channel": "Daily Stoic",
    "category": "HISTORY_HUMANITIES",
    "topic": "Philosophy"
  },
  {
    "title": "English Grammar Masterclass: All 12 Tenses Explained with Examples",
    "channel": "English with Lucy",
    "category": "LANGUAGE_LEARNING",
    "topic": "English"
  },
  {
    "title": "Spanish for Beginners: 100 Essential Phrases and Conjugations",
    "channel": "Butterfly Spanish",
    "category": "LANGUAGE_LEARNING",
    "topic": "Spanish"
  },
  {
    "title": "Japanese Hiragana and Katakana Complete Beginner Tutorial",
    "channel": "JapanesePod101",
    "category": "LANGUAGE_LEARNING",
    "topic": "Japanese"
  },
  {
    "title": "How to Learn Any Language Fast: The Input Hypothesis Explained",
    "channel": "Stephen Krashen Lecture",
    "category": "LANGUAGE_LEARNING",
    "topic": "Language Learning"
  },
  {
    "title": "Mechanical Engineering: How Internal Combustion Four Stroke Engines Work",
    "channel": "Lesics",
    "category": "ENGINEERING",
    "topic": "Engineering"
  },
  {
    "title": "Civil Engineering: How Suspension Bridges Withstand Wind and Earthquakes",
    "channel": "Practical Engineering",
    "category": "ENGINEERING",
    "topic": "Civil Engineering"
  },
  {
    "title": "Electrical Engineering: How Transformers and Three-Phase Power Work",
    "channel": "The Engineering Mindset",
    "category": "ENGINEERING",
    "topic": "Electrical Engineering"
  },
  {
    "title": "Aerospace Engineering: Rocket Propulsion and De Laval Nozzle Physics",
    "channel": "Everyday Astronaut",
    "category": "ENGINEERING",
    "topic": "Aerospace"
  },
  {
    "title": "Materials Science: Crystal Dislocations, Stress-Strain Curves & Hardness",
    "channel": "Materials Science Academy",
    "category": "ENGINEERING",
    "topic": "Materials Science"
  },
  {
    "title": "Chemical Engineering: Continuous Stirred Tank Reactor (CSTR) Design",
    "channel": "LearnChemE",
    "category": "ENGINEERING",
    "topic": "Chemical Engineering"
  },
  {
    "title": "Robotics Engineering: Forward and Inverse Kinematics for Robotic Arms",
    "channel": "Brian Douglas",
    "category": "ENGINEERING",
    "topic": "Robotics"
  },
  {
    "title": "Control Systems Engineering: PID Controller Tuning and Root Locus",
    "channel": "Brian Douglas",
    "category": "ENGINEERING",
    "topic": "Control Systems"
  },
  {
    "title": "How Jet Engines Work: Turbofans, Compressors, and Combustors",
    "channel": "Real Engineering",
    "category": "ENGINEERING",
    "topic": "Aviation"
  },
  {
    "title": "The Engineering Behind the Panama Canal Locks System",
    "channel": "Practical Engineering",
    "category": "ENGINEERING",
    "topic": "Civil Engineering"
  },
  {
    "title": "How Microchips are Made: Photolithography and Extreme Ultraviolet (EUV)",
    "channel": "Asianometry",
    "category": "ENGINEERING",
    "topic": "Semiconductors"
  }
];
