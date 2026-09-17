import { TaxonomyCategoryModule } from '../../types';
const m: TaxonomyCategoryModule = {
  category: 'MOVIES', type: 'ENT', version: '1.0.0',
  subtopics: {
    movies: { weight: 50, keywords: ['movie','movies','film','films','cinema','trailer','trailers','official trailer','teaser','teasers','teaser trailer','official teaser','sneak peek','first look','glimpse','motion poster','full movie','full film','box office','movie review','film review','movie reaction','watching','web series','series','episode','episodes','season','seasons','new episode','webseries','web show','tv show','serial','soap opera','ott','netflix','amazon prime','hotstar','disney plus','hbo max','apple tv','title announcement','announcement video','announcement teaser','lyric video','promo','promo video','song promo','special glimpse','character reveal','pre release','audio launch','press meet','sathya jyothi films','think music','sun pictures','lyca productions','chiyaan vikram','nayanthara','soori'] },
    bollywood: { weight: 52, keywords: ['bollywood','bollywood movie','hindi film','hindi movie','new hindi movie','bollywood trailer','bollywood song','kollywood','tollywood','mollywood','tamil movie','telugu movie','malayalam movie','kannada movie','south indian film','dubbed movie'] },
    celebrities: { weight: 50, keywords: ['celebrity','celebrities','celeb','celebs','gossip','exposed','drama','apology video','we broke up','beef','feud','cancelled','cancel culture','celebrity interview','red carpet','award show','paparazzi','celebrity news','bigg boss','reality show'] },
    comedy: { weight: 42, keywords: ['comedy','comedian','comedies','funny','funny video','funny videos','meme','memes','memes compilation','roast','roasts','roasting','stand up comedy','standup','stand up','sketch comedy','skit','skits','parody','parodies','spoof','compilation','funny moments','try not to laugh','fail compilation','bloopers'] },
    food_travel: { weight: 40, keywords: ['mukbang','food review','restaurant review','street food','food challenge','eating challenge','asmr eating','travel','travel vlog','vacation','explore city','city tour','budget travel','luxury travel','solo travel','fashion','makeup tutorial','beauty','skincare routine','ootd'] },
  },
};
export default m;
