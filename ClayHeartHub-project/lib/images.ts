/** Image registry: subject, alt text and per-breakpoint focal point (CSS object-position). */
export type ImageKey = "danceStage"|"danceBattle"|"recordingStudio"|"makerTable"|"gymTraining"|"jumpRope"|"artStudio"|"designTeam"|"filmStudio"|"warehouseSet"|"studioPortrait"|"conferenceHall"|"paintingWorkshop"|"eventAudience"|"socialDance"|"sprinter"|"crowdHands"|"battleRopes"|"muralPainter"|"danceTroupe"|"easelTablet";
export type SiteImage = { src: string; alt: string; width: number; height: number; focus: { mobile: string; desktop: string } };
const img = (file: string, alt: string, width: number, height: number, mobile = "50% 50%", desktop = "50% 50%"): SiteImage =>
  ({ src: `/images/${file}.jpg`, alt, width, height, focus: { mobile, desktop } });
export const IMAGES: Record<ImageKey, SiteImage> = {
  danceStage: img("performing-arts-contemporary-dance","Four contemporary dancers in black, mid-movement against a deep red stage backdrop",1672,941,"48% 50%","50% 50%"),
  danceBattle: img("performing-arts-dance-battle","Two dancers face off in a circle while a crowd of young people cheers and claps around them",2400,1597,"52% 45%","50% 45%"),
  recordingStudio: img("performing-arts-recording-studio","A music recording studio with vintage guitars on the wall above a large mixing console, lit in orange and violet",2400,1600,"40% 40%","50% 45%"),
  makerTable: img("stem-maker-table","Makers and creators gathered around a lit table of model vehicles and camera gear, absorbed in their work",1536,1024,"62% 50%","55% 50%"),
  gymTraining: img("athletics-gym-training","Athletes stretching and training on the floor of a bright gym, a kettlebell in the foreground",2400,1600,"62% 50%","60% 50%"),
  jumpRope: img("athletics-jump-rope","Close view of an athlete's boxing shoes mid-jump on a rubber gym floor, with teammates resting in the background",2400,1601,"30% 50%","35% 50%"),
  artStudio: img("creative-art-studio","A smiling model sits for a life-drawing session in a colourful painting studio, easels around her",2400,1350,"48% 40%","50% 45%"),
  designTeam: img("creative-design-team","Overhead view of five creatives sharing colour swatches, charts and sketches around a table",2400,1350),
  filmStudio: img("facility-film-studio","A film crew with a stabilised camera rig and large soft light on a white cyclorama stage",2400,1600,"55% 50%","55% 50%"),
  warehouseSet: img("facility-warehouse-set","A crew filming an interview in a brick warehouse studio with warm practical lights and camera rigs",2400,1600,"68% 50%","60% 50%"),
  studioPortrait: img("facility-studio-portrait","A presenter stands at a desk in a darkened studio, framed by camera monitors and a boom microphone",1957,2400,"50% 45%","50% 40%"),
  conferenceHall: img("events-conference-hall","A packed conference hall facing a stage and large screen under a long ceiling skylight",2400,1601,"50% 55%","50% 55%"),
  paintingWorkshop: img("creative-painting-workshop","Four people paint miniature canvases on tabletop easels around a shared table in a bright studio",2400,1600,"50% 50%","50% 50%"),
  eventAudience: img("events-audience-hall","A speaker stands on a lit stage facing a seated audience in a large event hall",1751,825,"50% 60%","50% 55%"),
  socialDance: img("community-social-dance","Seen from above, pairs of dancers move across a warmly lit stone square at night, their long shadows stretching across the ground",2400,1600,"45% 50%","50% 50%"),
  sprinter: img("athletics-sprinter-blocks","A sprinter crouched in the starting blocks on a red track, one hand on the line and holding a relay baton",1536,1024,"30% 35%","62% 50%"),
  crowdHands: img("events-audience-hands","A crowd raises its hands toward a presenter on stage, the stage softly out of focus",2400,1600,"50% 60%","50% 60%"),
  battleRopes: img("athletics-battle-ropes","An athlete in a concrete car park slams heavy battle ropes into waves, low sunlight behind him",2400,1603,"72% 50%","65% 50%"),
  muralPainter: img("creative-mural-painter","A painter in a black cap reaches a paint-covered hand toward a large blue, pink and yellow mural",2400,1600,"50% 50%","45% 50%"),
  danceTroupe: img("performing-arts-dance-troupe","A troupe of dancers bend low in unison under red and violet stage lights, reflected on a polished floor",2400,1600,"50% 55%","50% 55%"),
  easelTablet: img("creative-easel-tablet","An artist in an apron studies a tablet in front of a blank canvas on an easel in a sunlit loft studio",2400,1597,"28% 45%","40% 50%"),
};
