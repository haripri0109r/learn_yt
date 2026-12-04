import { TaxonomyCategoryModule } from '../../types';
const m: TaxonomyCategoryModule = {
  category: 'GAMING', type: 'ENT', version: '1.0.0',
  subtopics: {
    general: { weight: 60, keywords: ['gaming','video game','video games','pc game','pc games','mobile game','mobile games','gameplay','gameplays','playthrough','playthroughs','let\'s play','game review','game trailer','gaming setup','pc gaming','console gaming','gaming news','esports','tournament','gaming highlights','speedrun','walkthrough'] },
    titles: { weight: 60, keywords: ['minecraft','roblox','fortnite','valorant','genshin impact','call of duty','warzone','apex legends','pubg','among us','fall guys','elden ring','gta','grand theft auto','fifa','nba 2k','pokemon','zelda','mario','halo','destiny','league of legends','dota','cs go','counter strike','overwatch','free fire','brawl stars','clash of clans','clash royale','ea sports fc','cs2','fnaf','five nights at freddys'] },
    content: { weight: 60, keywords: ['game highlights','clutch','montage','best plays','ranked gameplay','pro player','streamer','twitch highlights','gaming fails','gaming moments','trolling in game','griefing','modded gameplay','game mods','plays','ultimate team','weapon cases'] },
  },
};
export default m;
