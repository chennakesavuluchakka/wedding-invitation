export type Lang = "en" | "te";

// Key = the exact English text. Add your config text (invitation, venue, event descriptions) here too.
const te: Record<string, string> = {
  "Our story": "మా కథ", "Celebrations": "వేడుకలు", "Venue": "వేదిక", "Gallery": "చిత్రాలు",
  "With the blessings of our families": "మా కుటుంబ పెద్దల ఆశీస్సులతో",
  "Together with our families": "మా కుటుంబాలతో కలిసి",
  "Tap the envelope to open your invitation": "ఆహ్వానం తెరవడానికి కవరును తాకండి",
  "A joyful beginning": "శుభారంభం", "With love and blessings": "ప్రేమాశీస్సులతో",
  "You are warmly invited": "మీకు హృదయపూర్వక ఆహ్వానం",
  "A beautiful journey begins": "అందమైన ప్రయాణం మొదలవుతోంది", "Two hearts, one journey": "రెండు మనసులు, ఒకే ప్రయాణం",
  "Written in the stars,": "నక్షత్రాలు కలిపిన బంధం,", "celebrated with love.": "ప్రేమతో జరుపుకునే వేడుక.",
  "The days are drawing near": "శుభ ఘడియలు దగ్గరవుతున్నాయి", "Until we say forever": "ఏడడుగుల వరకు",
  "We cannot wait to celebrate with you.": "మీతో కలిసి వేడుక జరుపుకోవడానికి ఎదురుచూస్తున్నాం.",
  "Save the celebrations": "ఈ తేదీలు గుర్తుంచుకోండి", "Wedding festivities": "పెళ్లి వేడుకలు",
  "Every gathering is a new memory. We would be delighted to have you with us.": "ప్రతి వేడుక ఒక మధుర జ్ఞాపకం. మీరు తప్పక రావాలని కోరుతున్నాం.",
  "All events": "అన్ని వేడుకలు", "Bride’s side": "వధువు తరపు", "Groom’s side": "వరుడి తరపు", "Both families": "ఇరు కుటుంబాలు",
  "Before the wedding": "పెళ్లికి ముందు", "The wedding": "పెళ్లి", "After the wedding": "పెళ్లి తర్వాత",
  "View location ↗": "స్థలం చూడండి ↗", "Attire": "వస్త్రధారణ", "Add to calendar": "క్యాలెండర్‌లో చేర్చండి",
  "We look forward to welcoming you": "మీ రాక కోసం ఎదురుచూస్తున్నాం", "Get directions": "దారి చూపండి",
  "A glimpse of our joy": "మా ఆనంద క్షణాలు", "Moments to remember": "మధుర జ్ఞాపకాలు",
  "Your presence is our present": "మీ రాకే మాకు కానుక", "Will you celebrate": "మాతో కలిసి", "with us?": "వేడుక జరుపుకుంటారా?",
  "RSVP on WhatsApp": "వాట్సాప్‌లో తెలియజేయండి", "With love,": "ప్రేమతో,", "Bless the couple": "అక్షింతలు వేయండి",
  "Haldi": "పసుపు వేడుక", "Mehndi": "గోరింటాకు", "Reception": "రిసెప్షన్", "Wedding": "వివాహం", "Sangeet": "సంగీత్",
};

export type T = (text: string) => string;
export const translator = (lang: Lang): T => (text) => (lang === "te" ? (te[text] ?? text) : text);
