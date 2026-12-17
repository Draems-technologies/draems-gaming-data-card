import {generalProfile} from './general.mjs'
const gameField=(key,label,options)=>({key,label,options:[...options,'Unknown']})
const gameFormats=Object.fromEntries(Object.entries(generalProfile.formats).map(([k,v])=>[k,v.slice()]))
const knownGame=new Set(Object.values(gameFormats).flat())
gameFormats['Game projects and replays']='unity unitypackage unityproj prefab uasset umap uproject uplugin pak godot tscn tres gd gml yyp replay dem rec sav rpl mcworld'.split(' ').filter(k=>!knownGame.has(k))
export const gamingProfile={
 ...generalProfile,id:'gaming',title:'Gaming',branches:[],formats:gameFormats,sections:['Sessions','Outcomes','Export'],
 intro:'Describe game builds, event logs, replays and quality assurance records. Keep player identities and chat private.',
 sources:['Game client','Game server','Telemetry','Replay archive','QA tracker','Game engine','Build archive','Other system'],
 units:['Sessions','Matches','Rounds','Actions','Events','Replays','Builds','Test cases','Assets','Other records'],
 groups:[
  {title:'Sessions and builds',hint:'Keep a single match or session together when counting events.',fields:[
   gameField('gameType','What does the collection contain?',['Gameplay telemetry','Replays and video','Game projects and assets','Playtests and bug reports','Mixed records']),
   gameField('gameUnit','What is one complete example?',['Match','Session','Round','Test and fix','Asset and versions']),
   gameField('gameLink','How are events grouped?',['Stable session IDs','Stable match IDs','Replay references','Time alone','No links']),
   gameField('gameVersion','Can events be traced to the exact game build?',['Build ID per event','Build ID per export','Several builds mixed','Version missing'])]},
  {title:'Actions and outcomes',hint:'A recorded outcome may be a loss, crash or abandoned session.',fields:[
   gameField('gameSteps','What is captured during play?',['State, actions and outcome','Actions and outcome','Actions only','Final summaries','Video only']),
   gameField('gameTiming','How is event order recorded?',['Tick or frame index','Event timestamp','File order only','No timing']),
   gameField('gameResult','Are failures and abandoned sessions included?',['All outcomes','Some failures','Completed only','No outcomes']),
   gameField('gameReplay','Can saved sessions be replayed?',['Reproduced on the original build','Replay files untested','Video playback only','No replays'])]},
  {title:'Export and rights',hint:'Player activity and game assets can have different permissions.',fields:[
   gameField('gameOwnership','Which rights are documented?',['First-party work cleared','Mixed assets under review','Publisher approval pending','Third-party terms unresolved']),
   gameField('gamePeople','What has been done about player identifiers, minors, voice and chat?',['Excluded and checked','Restricted access','Review pending','No player records']),
   gameField('gameExport','Which data can be exported?',['Events and build metadata','Events only','Replays only','Assets only','Untested'])]}
 ],
 scanHint:()=> 'Use CSV, spreadsheets or JSON logs. Match on session_id or match_id. A complete session needs start, play, end, a date and a result. Replay and game binaries are counted and hashed only.',
 highlights({metrics:m,evidence:e,digest:d},fmt){
  const c=e?.cases
  const items=[]
  if(c?.cases&&!c.overflow)items.push([fmt(c.complete)+' of '+fmt(c.cases),'Sessions meeting the selected rules'],[fmt(c.crossSystem)+' of '+fmt(c.cases),'Sessions linked across sources'])
  items.push([fmt((m.dataRows||0)+(m.jsonRecords||0)),'Rows and JSON records'],[fmt(d.duplicates),'Exact copies'])
  return items
 }
}
export function gamingReview(a,v,inv){
 const notes=[],c=inv?.inspection?.evidence?.cases
 if(a.gamePeople!=='Excluded and checked'&&a.gamePeople!=='No player records')notes.push('Check permissions for player activity, minors, voice and chat before sharing.')
 if(a.gameOwnership!=='First-party work cleared')notes.push('Check publisher rights and third-party asset restrictions.')
 if(a.gameVersion!=='Build ID per event')notes.push('Check the build that generated each session before testing a replay.')
 if(c?.overflow)notes.push('Event matching exceeded the limit. Completion totals are withheld.')
 if(c?.partial||c?.ambiguous)notes.push('Check event coverage and conflicting session IDs before using the counts.')
 if(inv?.inspection?.mode==='full'&&!c?.cases)notes.push('No session IDs were matched. Check the source keywords and event columns.')
 return notes
}
