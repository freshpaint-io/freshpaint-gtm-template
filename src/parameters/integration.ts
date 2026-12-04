export const adjustS2SEvent = 'adjustS2SEvent';
export const adMediaEvent = 'adMediaEvent';
export const amazonAdsEventsApiEvent = 'amazonAdsEventsApiEvent';
export const appLovinEvent = 'appLovinEvent';
export const basisEvent = 'basisEvent';
export const bingAdsEvent = 'bingAdsEvent';
export const cjEvent = 'cjEvent';
export const everflowEvent = 'everflowEvent';
export const facebookPixelProxyEvent = 'facebookPixelProxyEvent';
export const fbPixelEvent = 'fbPixelEvent';
export const ga4Event = 'ga4Event';
export const googleAdsCallConversionsEvent = 'googleAdsCallConversionsEvent';
export const googleAdsConversionApiEvent = 'googleAdsConversionApiEvent';
export const googleAdsEvent = 'googleAdsEvent';
export const googleCM360Event = 'googleCM360Event';
export const googleDataManagerConversionApiEvent = 'googleDataManagerConversionApiEvent';
export const impactEvent = 'impactEvent';
export const kochavaEvent = 'kochavaEvent';
export const linkedInAdsCAPIEvent = 'linkedInAdsCAPIEvent';
export const magellanAIEvent = 'magellanAIEvent';
export const mediaAlphaEvent = 'mediaAlphaEvent';
export const microsoftAdsConversionsApiEvent = 'microsoftAdsConversionsApiEvent';
export const mntnEvent = 'mntnEvent';
export const nextdoorEvent = 'nextdoorEvent';
export const openAIEvent = 'openAIEvent';
export const pinterestAdsEvent = 'pinterestAdsEvent';
export const podscribeEvent = 'podscribeEvent';
export const premionEvent = 'premionEvent';
export const quoraCAPIEvent = 'quoraCAPIEvent';
export const redditAdsEvent = 'redditAdsEvent';
export const roktEvent = 'roktEvent';
export const simplifiCAPIEvent = 'simplifiCAPIEvent';
export const siriusXMEvent = 'siriusXMEvent';
export const snapchatEvent = 'snapchatEvent';
export const spotifyCAPIEvent = 'spotifyCAPIEvent';
export const stackAdaptEvent = 'stackAdaptEvent';
export const tatariEvent = 'tatariEvent';
export const theTradeDeskEvent = 'theTradeDeskEvent';
export const tikTokAdsEvent = 'tikTokAdsEvent';
export const twitterAdsEvent = 'twitterAdsEvent';
export const viantEvent = 'viantEvent';
export const yelpCAPIEvent = 'yelpCAPIEvent';
export const vibeCAPIEvent = 'vibeCAPIEvent';
export const zetaCAPIEvent = 'zetaCAPIEvent';
// Aren't destinations
export const addEventProperties = 'addEventProperties';
export const consentInit = 'consentInit';
export const identify = 'identify';
export const track = 'track';
// DEPRECATED
export const linkedInAdsEvent = 'linkedInAdsEvent';
export const floodlightEvent = 'floodlightEvent';

export const rootParamSelectItems = [
  { value: adjustS2SEvent, displayValue: 'Adjust S2S' },
  { value: adMediaEvent, displayValue: 'AdMedia' },
  { value: amazonAdsEventsApiEvent, displayValue: 'Amazon Ads Events API' },
  { value: appLovinEvent, displayValue: 'AppLovin' },
  { value: basisEvent, displayValue: 'Basis' },
  { value: bingAdsEvent, displayValue: 'Bing Ads' },
  { value: cjEvent, displayValue: 'CJ' },
  { value: everflowEvent, displayValue: 'Everflow' },
  { value: fbPixelEvent, displayValue: 'Facebook Conversions API' },
  { value: facebookPixelProxyEvent, displayValue: 'Facebook Pixel (Server-Side)' },
  { value: ga4Event, displayValue: 'Google Analytics 4 (Proxy)' },
  { value: googleAdsCallConversionsEvent, displayValue: 'Google Ads Call Conversions' },
  { value: googleAdsConversionApiEvent, displayValue: 'Google Ads Conversion API' },
  {
    value: googleDataManagerConversionApiEvent,
    displayValue: 'Google Ads Conversion API (Data Manager)',
  },
  { value: googleAdsEvent, displayValue: 'Google Ads' },
  { value: googleCM360Event, displayValue: 'Google Campaign Manager 360 Conversions API' },
  { value: impactEvent, displayValue: 'impact.com' },
  { value: kochavaEvent, displayValue: 'Kochava' },
  { value: linkedInAdsCAPIEvent, displayValue: 'LinkedIn Ads Conversions API' },
  { value: magellanAIEvent, displayValue: 'Magellan AI' },
  { value: mediaAlphaEvent, displayValue: 'MediaAlpha' },
  { value: microsoftAdsConversionsApiEvent, displayValue: 'Microsoft Ads Conversions API' },
  { value: mntnEvent, displayValue: 'MNTN' },
  { value: nextdoorEvent, displayValue: 'Nextdoor' },
  { value: openAIEvent, displayValue: 'OpenAI' },
  { value: pinterestAdsEvent, displayValue: 'Pinterest Ads' },
  { value: podscribeEvent, displayValue: 'Podscribe' },
  { value: premionEvent, displayValue: 'Premion' },
  { value: quoraCAPIEvent, displayValue: 'Quora Conversions API' },
  { value: redditAdsEvent, displayValue: 'Reddit Ads' },
  { value: roktEvent, displayValue: 'Rokt' },
  { value: simplifiCAPIEvent, displayValue: 'Simpli.fi Conversions API' },
  { value: siriusXMEvent, displayValue: 'SiriusXM' },
  { value: snapchatEvent, displayValue: 'Snapchat' },
  { value: spotifyCAPIEvent, displayValue: 'Spotify Conversions API' },
  { value: stackAdaptEvent, displayValue: 'StackAdapt' },
  { value: tatariEvent, displayValue: 'Tatari' },
  { value: theTradeDeskEvent, displayValue: 'theTradeDesk' },
  { value: tikTokAdsEvent, displayValue: 'TikTok Ads' },
  { value: twitterAdsEvent, displayValue: 'Twitter Ads' },
  { value: vibeCAPIEvent, displayValue: 'Vibe Conversions API' },
  { value: viantEvent, displayValue: 'Viant' },
  { value: yelpCAPIEvent, displayValue: 'Yelp Conversions API' },
  { value: zetaCAPIEvent, displayValue: 'Zeta Conversions API' },
  { value: addEventProperties, displayValue: 'AddEventProperties' },
  { value: consentInit, displayValue: 'Freshpaint Google Consent Mode Initialization' },
  { value: identify, displayValue: 'Identify' },
  { value: track, displayValue: 'Track' },
  {
    value: linkedInAdsEvent,
    displayValue: 'LinkedIn Ads - DEPRECATED - instead use LinkedIn Ads Conversions API',
  },
  {
    value: floodlightEvent,
    displayValue:
      'Floodlight - DEPRECATED - instead use Google Campaign Manager 360 Conversions API',
  },
];

export const trackDestinationSelectItems = [
  { value: 'Adjust S2S', displayValue: 'Adjust S2S' },
  { value: 'AdMedia', displayValue: 'AdMedia' },
  { value: 'Amazon Ads Events API', displayValue: 'Amazon Ads Events API' },
  { value: 'Amplitude', displayValue: 'Amplitude' },
  { value: 'AppLovin', displayValue: 'AppLovin' },
  { value: 'Basis', displayValue: 'Basis' },
  { value: 'Bing Ads', displayValue: 'Bing Ads' },
  { value: 'CJ', displayValue: 'CJ' },
  { value: 'Everflow', displayValue: 'Everflow' },
  { value: 'Facebook Conversions API', displayValue: 'Facebook Conversions API' },
  { value: 'Facebook Pixel Proxy', displayValue: 'Facebook Pixel (Server-Side)' },
  { value: 'Google Ads Conversion API', displayValue: 'Google Ads Conversion API' },
  {
    value: 'Google Data Manager Conversion API',
    displayValue: 'Google Ads Conversion API (Data Manager)',
  },
  { value: 'Google AdWords New', displayValue: 'Google Ads' },
  { value: 'Google Analytics 4 Proxy', displayValue: 'Google Analytics 4 (Proxy)' },
  { value: 'Google Analytics 4', displayValue: 'Google Analytics 4 (Server-Side)' },
  {
    value: 'Google Campaign Manager 360 Conversions API',
    displayValue: 'Google Campaign Manager 360 Conversions API',
  },
  { value: 'impactdotcom', displayValue: 'impact.com' },
  { value: 'Kochava', displayValue: 'Kochava' },
  { value: 'LinkedIn Ads Conversions API', displayValue: 'LinkedIn Ads Conversions API' },
  { value: 'Magellan AI', displayValue: 'Magellan AI' },
  { value: 'MediaAlpha', displayValue: 'MediaAlpha' },
  { value: 'Microsoft Ads Conversions API', displayValue: 'Microsoft Ads Conversions API' },
  { value: 'Mixpanel', displayValue: 'Mixpanel' },
  { value: 'MNTN', displayValue: 'MNTN' },
  { value: 'Nextdoor', displayValue: 'Nextdoor' },
  { value: 'OpenAI', displayValue: 'OpenAI' },
  { value: 'pinterest-ads', displayValue: 'Pinterest Ads' },
  { value: 'Podscribe', displayValue: 'Podscribe' },
  { value: 'Premion', displayValue: 'Premion' },
  { value: 'Quora Conversions API', displayValue: 'Quora Conversions API' },
  { value: 'reddit-ads', displayValue: 'Reddit Ads' },
  { value: 'Rokt', displayValue: 'Rokt' },
  { value: 'Simpli.fi', displayValue: 'Simpli.fi Conversions API' },
  { value: 'SiriusXM', displayValue: 'SiriusXM' },
  { value: 'Snapchat', displayValue: 'Snapchat' },
  { value: 'Spotify Conversions API', displayValue: 'Spotify Conversions API' },
  { value: 'StackAdapt', displayValue: 'StackAdapt' },
  { value: 'Tatari', displayValue: 'Tatari' },
  { value: 'theTradeDesk', displayValue: 'theTradeDesk' },
  { value: 'TikTok Ads', displayValue: 'TikTok Ads' },
  { value: 'Twitter Ads', displayValue: 'Twitter Ads' },
  { value: 'Vibe Conversions API', displayValue: 'Vibe Conversions API' },
  { value: 'viant', displayValue: 'Viant' },
  { value: 'Yelp Conversions API', displayValue: 'Yelp Conversions API' },
  { value: 'Zeta Conversions API', displayValue: 'Zeta Conversions API' },
  { value: 'Webhooks', displayValue: 'Webhooks' },
  {
    value: 'linkedin-ads',
    displayValue: 'LinkedIn Ads - DEPRECATED - instead use LinkedIn Ads Conversions API',
  },
  {
    value: 'Floodlight',
    displayValue:
      'Floodlight - DEPRECATED - instead use Google Campaign Manager 360 Conversions API',
  },
];

export const identifyDestinationSelectItems = [
  { value: 'Google Analytics 4 Proxy', displayValue: 'Google Analytics 4 (Proxy)' },
  { value: 'Amplitude', displayValue: 'Amplitude' },
  { value: 'impactdotcom', displayValue: 'impact.com' },
  { value: 'Mixpanel', displayValue: 'Mixpanel' },
  { value: 'Webhooks', displayValue: 'Webhooks' },
];
