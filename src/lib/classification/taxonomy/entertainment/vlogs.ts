import { TaxonomyCategoryModule } from '../../types';
const m: TaxonomyCategoryModule = {
  category: 'VLOGS', type: 'ENT', version: '1.0.0',
  subtopics: {
    vlogs: { weight: 40, keywords: ['vlog','vlogs','vlogging','vlogger','vloggers','day in my life','day in the life','spend the day with me','come with me','my daily routine','morning routine','night routine','weekly vlog','weekly vlogs','travel vlog','travel vlogs','life update','what i eat in a day','a day as'] },
    challenges: { weight: 55, keywords: ['challenge','challenges','24 hour challenge','last to leave','i survived','spend 24 hours','24 hours in','24 hours inside','24 hours','abandoned','water park','vs','$1 vs','cheap vs expensive','hotel room','luxury hotel','100 layers','eating only','challenge accepted','trying','i tried','extreme challenge','viral challenge','tiktok challenge','trend challenge'] },
    pranks: { weight: 60, keywords: ['prank','pranks','prank on','gone wrong','prank gone wrong','pranking','hidden camera prank','on strangers','social experiment prank','public prank','extreme prank'] },
    reactions: { weight: 45, keywords: ['reaction video','reaction videos','reacting to','reacts to','reaction to','reactions to','watching for the first time','my reaction','couples react','react to','try not to react','blind reaction'] },
    lifestyle: { weight: 40, keywords: ['lifestyle','luxury lifestyle','morning routine lifestyle','night routine lifestyle','productive morning','productive day','productivity vlog','study with me','productive routine','haul','shopping haul','what i bought','outfit of the day','grwm','get ready with me'] },
  },
};
export default m;
