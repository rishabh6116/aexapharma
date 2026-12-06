import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "./router.jsx";
import { AIDS, AID_THEMES } from "./aids.js";
import { COMPANY, LEGAL_NAME, ADDRESS, EMAIL, EMAILS, PHONES, TAGLINE, MAP_SRC, WEB3FORMS_KEY, NAV, ROLES, THERAPIES, therapySlug } from "./data.js";

export const ICONS = {
  stomach: <path d="M18 8v10c0 8-8 8-8 16a8 8 0 0 0 16 0c0-6 6-6 6-14s-6-8-14-12z" />,
  bolt: <path d="M26 6 12 26h10l-4 16 18-22H25z" />,
  lungs: <><path d="M24 10v18" /><path d="M20 16c-8 2-12 12-12 24 4 2 12 0 12-8zM28 16c8 2 12 12 12 24-4 2-12 0-12-8z" /></>,
  shield: <><path d="M24 6 10 12v10c0 10 6 17 14 20 8-3 14-10 14-20V12z" /><path d="m18 24 5 5 8-9" /></>,
  sun: <><circle cx="24" cy="24" r="8" /><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" /></>,
};
export function Icon({ name }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

/* ================= Hero art: dots forming the AEXA logo mark (ribbon "A" + leaf) =================
   Dot data is generated from the logo icon: flat list of [x*10, y*10, r*100, colourIndex] on a 100x100 canvas. */
const ART_COLORS = ["#F7941D", "#E4572E", "#1C6E8C", "#7BAE3A", "#F2B134", "#4A4A4A", "#C0392B"];
const ART_DOTS = [515,151,59,1,471,165,96,0,489,169,116,4,502,167,94,2,522,160,106,0,535,164,67,4,451,180,52,5,460,183,63,1,482,176,61,3,497,183,102,6,510,184,56,1,526,178,105,4,542,183,92,1,556,183,118,1,576,185,89,3,414,191,55,6,425,198,75,2,441,195,95,0,458,199,64,2,474,194,65,0,487,190,117,5,505,199,97,2,519,195,124,5,531,199,106,5,552,194,117,5,567,198,107,2,582,191,76,2,591,194,98,4,406,214,97,2,415,213,92,4,434,213,64,1,453,215,116,0,460,209,82,4,476,211,55,0,497,211,97,2,510,208,76,4,529,207,59,5,543,214,66,2,555,214,78,4,577,209,91,4,592,210,78,0,607,207,56,3,397,231,78,0,407,226,72,6,421,224,59,4,444,223,55,2,457,230,53,0,469,224,68,4,488,224,64,1,499,229,73,3,521,226,70,6,538,225,91,6,549,224,54,6,568,225,90,3,578,231,99,1,591,226,78,5,613,227,62,0,388,245,112,2,400,241,51,2,419,247,109,4,434,237,75,1,450,238,78,3,467,245,96,0,482,246,91,1,495,238,104,6,511,244,113,1,530,243,65,0,539,243,102,1,561,240,85,0,577,238,118,3,589,242,70,6,608,245,95,0,622,240,117,1,377,256,55,6,397,256,77,3,405,253,117,1,425,262,123,3,438,255,119,6,453,261,77,3,468,261,125,1,489,254,116,0,499,260,73,6,522,259,60,4,538,257,56,1,547,259,65,1,562,259,109,2,582,261,94,1,594,262,100,1,613,253,124,2,627,258,53,4,373,268,68,6,383,272,72,2,398,268,125,4,420,270,69,3,430,272,120,2,447,278,96,0,463,274,54,1,481,276,94,6,495,272,113,2,513,270,76,1,526,269,65,1,541,271,84,6,559,276,65,2,568,275,77,1,583,270,70,2,608,275,70,2,616,277,77,5,637,277,52,1,365,285,85,4,383,287,93,6,397,290,97,2,409,286,112,5,424,292,53,0,441,286,77,6,453,285,67,4,469,283,91,2,485,288,99,3,504,289,112,6,517,287,116,1,536,290,101,6,552,285,97,3,565,287,71,4,581,286,69,1,593,288,59,0,607,284,103,0,626,291,86,0,646,292,54,1,658,291,79,4,359,303,54,3,373,305,71,6,390,309,83,5,404,301,52,0,414,300,77,4,431,304,51,1,453,299,90,5,467,306,80,5,483,307,124,0,500,303,103,1,515,299,93,1,525,303,99,5,540,305,77,1,561,302,57,1,575,301,106,3,590,301,58,0,602,303,51,3,618,302,90,6,632,308,74,4,646,309,82,6,336,322,61,2,344,315,76,5,367,316,64,2,382,321,118,0,399,316,97,5,412,316,100,2,420,318,74,4,439,320,102,1,453,321,85,0,468,324,96,2,484,324,102,4,501,317,81,0,520,319,112,2,533,319,121,1,551,317,93,1,568,317,114,4,580,324,79,4,597,319,55,2,609,319,122,1,629,321,68,2,639,323,69,2,656,323,114,4,329,335,80,4,344,339,81,0,352,338,105,4,368,335,52,0,385,340,98,5,397,334,56,1,414,339,75,3,435,339,121,3,449,339,80,1,466,332,78,2,479,333,82,2,490,338,55,3,511,334,67,0,525,333,86,1,544,335,51,2,562,330,95,6,571,336,78,1,589,336,74,3,604,337,54,0,617,333,110,2,638,334,71,4,646,340,112,1,664,338,109,4,677,337,54,4,317,348,55,5,331,353,82,4,348,355,118,2,363,348,106,0,377,354,53,4,395,351,75,0,414,353,110,0,428,348,65,3,442,347,107,3,460,355,102,2,476,353,72,5,490,348,69,0,503,348,72,1,515,350,70,1,532,350,116,0,553,354,96,3,567,351,99,6,583,348,54,6,594,353,68,2,610,353,121,3,627,349,67,6,638,355,99,0,662,346,92,0,678,348,115,0,690,346,52,3,323,363,99,1,340,363,116,1,353,364,75,4,373,369,91,0,389,363,66,2,407,365,77,6,422,365,60,5,436,364,109,2,446,367,106,3,467,361,87,2,475,370,61,1,538,362,101,6,559,370,84,2,569,364,120,0,585,364,54,1,600,362,90,3,620,368,90,6,630,363,56,1,653,370,88,0,664,367,72,5,686,365,95,5,696,363,121,6,304,379,112,5,314,385,88,2,333,386,87,3,346,385,88,1,360,378,113,5,384,386,101,5,396,384,110,0,413,379,68,6,420,381,76,5,442,385,120,4,452,383,58,6,475,379,64,4,536,384,116,3,554,383,87,2,563,377,62,5,578,383,108,4,596,380,70,1,613,383,121,1,631,385,72,6,643,386,108,1,656,382,87,0,677,382,85,4,686,378,94,1,703,377,54,2,291,401,88,2,308,401,69,5,327,396,77,2,340,395,97,2,354,400,84,3,375,396,78,6,391,400,80,4,404,395,104,6,419,399,83,4,430,400,90,6,447,399,51,2,467,394,96,1,542,399,107,4,558,394,103,3,573,402,60,5,586,399,121,1,604,397,87,0,620,401,100,1,638,396,61,4,650,397,124,3,670,395,107,0,679,399,102,5,695,395,77,3,707,396,99,0,283,414,102,1,301,410,92,2,315,410,72,1,327,410,94,1,344,416,85,3,361,416,107,4,380,414,88,2,393,412,85,3,410,415,117,1,420,410,52,5,442,410,64,5,554,413,89,1,568,413,124,0,585,407,61,2,597,408,92,6,611,415,94,3,623,412,118,4,639,412,91,1,659,414,51,1,675,409,55,4,687,417,92,0,706,410,111,4,722,408,53,5,956,414,123,4,969,411,104,3,274,424,53,0,297,427,56,0,312,429,119,0,321,426,64,0,337,429,63,0,356,427,61,3,371,427,86,0,388,425,75,0,406,429,79,3,422,424,79,4,432,430,118,0,446,426,106,5,562,432,93,6,577,431,99,6,584,427,92,0,606,423,97,1,617,429,64,2,638,433,70,2,652,425,114,1,666,426,50,0,676,426,71,6,698,423,104,1,712,430,114,6,727,426,80,1,882,431,101,3,902,427,58,4,909,425,52,0,925,428,60,4,948,426,59,4,962,432,92,3,269,439,101,0,282,443,95,4,301,441,78,6,314,438,116,3,329,440,117,4,343,445,66,2,364,439,120,1,375,446,58,0,396,443,118,5,407,439,95,2,423,448,66,4,579,443,102,4,595,440,57,0,615,443,98,2,625,440,123,4,639,445,95,4,660,444,116,6,672,445,78,2,687,445,76,1,794,445,117,0,810,446,67,5,827,443,65,1,843,441,105,0,861,446,74,1,871,439,109,4,885,443,95,1,901,443,77,6,920,448,115,3,933,446,57,3,948,439,81,0,250,462,50,3,258,463,55,1,281,460,100,2,294,456,85,1,311,455,60,1,325,460,50,6,343,458,62,5,360,456,107,5,375,456,59,0,384,463,118,3,398,457,68,4,420,462,83,2,433,458,84,4,587,456,58,0,606,456,104,5,615,456,74,5,637,457,84,2,650,462,70,5,727,462,101,1,747,462,88,0,756,457,81,6,775,462,55,1,792,457,67,0,801,458,91,2,821,457,51,4,834,459,78,1,847,457,72,0,862,459,51,5,881,458,89,0,894,462,92,3,912,461,88,5,932,463,104,4,944,459,93,3,963,462,54,4,253,470,116,6,266,474,71,4,282,473,81,3,301,475,121,6,321,478,67,1,332,476,95,1,353,472,51,0,360,477,113,0,376,472,109,6,392,470,123,6,412,474,106,5,425,472,89,4,583,474,117,6,595,476,100,4,610,476,55,6,629,477,85,1,642,476,91,0,721,477,96,2,734,470,100,0,753,478,100,4,769,479,111,6,781,469,96,4,801,475,77,0,816,476,124,4,832,477,124,2,848,473,51,1,858,479,80,1,877,470,73,2,886,475,82,5,904,479,65,3,919,469,73,6,935,474,89,1,953,470,76,1,252,494,119,1,266,486,94,0,274,494,60,4,294,485,109,0,313,493,87,2,320,492,53,3,344,492,59,4,358,488,108,3,370,490,71,1,390,488,108,2,399,485,122,4,592,485,103,1,605,493,105,1,616,495,119,6,635,485,78,6,680,487,83,4,698,486,90,0,711,493,70,5,725,489,109,0,744,490,104,6,760,487,65,3,772,490,57,4,789,485,59,6,808,494,79,6,817,492,121,1,831,486,56,5,853,490,59,4,863,486,95,4,886,493,60,1,894,490,52,5,915,493,87,6,932,493,110,1,943,485,107,3,965,488,82,5,235,502,56,2,251,509,96,5,271,502,71,5,287,507,97,0,298,505,113,6,318,503,53,3,331,510,65,1,343,501,111,5,360,500,93,1,380,509,106,1,395,503,107,1,597,506,74,2,612,503,98,5,661,506,89,4,674,507,92,3,686,502,83,6,709,503,93,3,719,502,109,0,733,503,65,1,747,506,63,4,767,507,86,4,780,505,102,1,800,506,123,4,813,508,72,2,828,508,104,1,848,510,87,6,860,504,57,0,876,508,96,5,890,508,95,4,906,507,92,0,923,507,82,6,937,502,88,2,949,509,63,4,229,517,67,2,246,522,70,4,262,524,110,1,283,521,75,1,296,520,101,1,313,518,115,2,324,522,89,3,341,525,106,0,360,516,54,5,369,516,63,3,390,516,62,0,398,519,87,6,646,522,58,0,661,521,65,1,684,520,61,4,701,522,83,3,714,524,109,1,730,517,60,3,740,521,71,6,758,524,121,2,777,521,80,0,791,525,102,1,805,519,79,5,816,521,88,0,838,518,80,1,852,520,101,2,870,521,58,3,880,519,121,3,900,517,97,0,911,517,52,6,934,520,51,4,946,516,107,0,210,537,69,0,225,534,96,3,240,536,68,1,257,540,74,1,270,536,97,4,288,539,104,6,301,536,99,1,320,536,92,3,331,531,71,3,352,533,118,6,366,534,51,5,374,534,120,4,643,534,85,2,656,537,61,1,669,532,89,4,688,540,96,4,702,540,76,5,717,541,101,1,738,533,79,2,749,535,62,2,762,539,77,4,781,541,116,4,801,540,120,2,814,532,77,1,829,531,107,0,843,536,113,4,856,538,68,4,874,541,84,1,888,541,76,1,906,538,121,0,920,539,87,4,938,532,54,1,221,552,105,4,231,549,98,2,249,547,72,0,265,552,71,5,278,550,79,0,289,547,122,5,309,556,90,4,321,551,96,2,342,550,99,1,355,551,89,0,368,554,62,3,631,552,84,0,648,549,63,0,667,554,69,6,680,551,120,4,696,554,106,1,708,554,106,4,724,554,63,5,744,553,56,2,761,548,53,2,778,553,67,0,793,555,103,1,808,547,63,1,825,547,62,4,839,550,56,5,856,556,92,0,869,553,112,4,883,557,85,2,899,555,94,6,911,556,116,1,188,567,54,0,209,568,91,0,224,568,73,1,236,567,78,3,256,565,96,1,273,564,95,4,289,568,118,6,304,566,70,4,313,564,57,4,331,572,110,3,346,566,54,0,367,565,51,6,631,565,95,3,641,566,61,4,656,568,111,0,672,566,120,4,686,567,51,3,700,564,88,3,717,568,73,4,731,571,84,0,749,569,57,6,763,566,55,2,786,564,63,3,799,564,66,4,810,563,102,5,831,571,66,1,845,569,97,3,857,565,56,0,876,563,116,6,887,572,97,0,905,566,73,0,187,583,90,6,199,580,88,1,218,584,50,1,233,582,101,2,243,585,123,0,264,584,96,3,278,588,115,2,297,585,110,6,305,580,67,5,329,580,86,6,342,584,117,6,351,588,72,4,623,578,56,4,639,579,64,2,653,583,99,0,662,584,104,0,677,581,81,1,693,579,98,6,713,587,60,4,726,586,95,4,747,587,60,2,754,583,67,4,773,578,117,0,787,583,54,5,807,579,97,0,821,579,71,2,836,584,120,1,850,580,105,2,864,580,82,5,882,586,85,3,190,597,63,5,204,598,67,1,229,600,105,2,244,603,98,1,250,599,86,5,275,602,68,6,287,594,66,6,304,601,100,0,321,596,108,3,332,599,119,5,347,602,63,1,485,601,56,6,503,595,111,6,515,602,122,2,537,601,93,2,547,602,109,6,688,596,87,4,709,602,114,6,722,601,57,2,735,594,118,2,748,594,90,1,771,600,82,0,777,600,96,3,797,597,118,0,810,601,74,1,828,596,107,0,844,600,76,4,858,600,58,1,185,617,64,2,203,612,105,4,218,609,77,6,230,612,125,4,249,614,97,2,260,612,67,4,274,610,88,6,296,616,106,1,309,609,89,0,321,610,76,3,337,610,59,6,422,617,74,4,437,618,123,4,451,616,82,3,468,615,52,2,483,616,86,6,498,611,103,5,506,618,82,5,521,612,73,1,543,617,99,6,553,612,80,5,575,619,115,3,590,617,89,4,607,617,62,0,621,617,64,5,727,611,113,1,747,609,117,0,761,618,74,4,773,609,113,3,793,609,62,1,808,609,52,2,159,628,69,6,177,629,122,5,196,629,60,2,204,628,84,3,229,630,62,1,241,630,81,3,254,631,94,0,270,627,94,2,288,634,106,4,301,625,105,1,316,630,70,5,333,634,52,2,395,627,119,1,405,630,118,5,428,630,88,1,437,629,112,3,461,632,91,4,471,633,112,1,491,631,77,4,502,631,88,4,522,633,86,2,536,631,57,3,547,631,63,1,562,627,92,5,582,631,107,2,595,631,66,4,615,633,55,6,624,626,96,1,639,630,90,3,658,631,108,4,155,641,82,0,170,647,114,6,181,644,100,2,205,645,115,0,215,647,113,3,235,647,81,4,247,641,117,5,266,642,108,0,278,643,88,2,294,644,107,4,307,642,68,1,324,645,107,6,385,650,73,0,398,642,105,4,416,649,62,1,434,645,109,1,453,646,102,3,461,645,121,0,478,643,69,5,496,641,103,5,506,640,95,5,527,645,81,3,546,646,106,2,561,648,88,1,571,650,98,0,588,644,95,1,608,645,112,1,623,645,91,2,639,645,90,2,650,643,83,1,661,643,52,4,677,649,74,1,697,643,104,1,841,646,90,5,853,645,99,1,144,662,107,3,158,658,105,0,176,665,81,0,194,659,109,2,212,664,63,3,223,657,118,1,240,656,121,6,257,657,100,2,270,658,61,5,287,663,105,2,302,658,99,2,320,658,79,0,359,665,57,5,377,658,96,2,389,657,101,4,415,658,108,1,425,658,81,6,438,660,118,2,459,661,76,4,473,659,125,0,491,663,103,3,505,656,100,5,517,663,102,3,536,660,59,3,552,657,85,5,560,664,76,2,582,661,72,0,595,664,125,4,613,662,119,0,623,664,51,3,641,665,97,1,653,660,91,2,674,656,77,5,687,657,63,6,708,659,75,2,724,664,121,5,737,657,121,0,753,659,53,4,764,664,64,4,781,656,71,1,800,663,120,0,810,659,74,1,831,655,90,0,842,658,85,6,862,660,124,1,127,681,104,3,134,674,75,0,153,675,81,0,166,680,92,1,184,674,86,1,203,680,97,6,219,676,89,4,230,672,84,5,249,671,112,0,263,673,73,1,279,678,116,3,289,671,56,0,306,674,61,5,351,676,120,3,369,677,88,3,388,678,117,6,407,679,101,5,414,673,113,2,428,678,60,1,453,673,112,1,467,675,92,4,482,673,100,0,492,679,61,2,507,677,63,2,531,675,88,0,539,672,96,0,554,672,106,4,570,674,71,3,589,672,62,4,601,678,63,0,615,679,90,0,633,677,66,5,645,676,93,1,670,676,60,4,676,678,113,4,692,671,112,5,710,680,111,0,731,671,74,1,740,676,53,6,756,678,76,6,775,676,107,3,789,673,110,4,805,681,85,4,817,674,97,1,841,681,98,4,849,679,115,2,868,677,69,0,133,693,71,1,151,692,102,1,166,694,88,0,177,687,66,5,189,688,76,6,205,691,90,0,224,687,74,1,244,691,72,1,253,688,74,4,269,689,53,5,284,689,114,6,302,687,113,4,345,688,102,6,365,687,52,1,490,693,98,6,506,694,77,0,523,687,53,4,539,691,66,0,546,690,76,1,569,696,123,1,582,688,85,3,594,694,66,5,614,693,56,0,630,696,68,4,645,695,60,1,653,693,77,4,670,693,70,2,690,696,64,5,700,688,102,0,723,695,66,4,737,696,87,2,755,689,118,2,765,695,107,1,783,696,80,3,799,694,79,2,810,693,75,5,824,694,62,5,847,690,57,1,856,696,110,0,870,692,84,3,125,708,103,0,136,705,86,2,150,703,55,0,171,711,95,1,186,707,71,5,198,705,53,1,220,707,105,3,229,705,88,1,247,702,79,0,262,707,118,5,282,706,72,5,290,706,55,5,531,708,112,1,538,704,90,6,556,711,112,0,568,712,87,5,592,705,51,5,608,706,100,0,623,708,123,4,633,704,89,5,650,707,66,0,663,705,85,6,679,704,106,6,694,705,81,0,708,707,68,1,731,707,92,4,745,711,123,0,761,702,59,1,770,703,68,5,792,707,91,4,806,703,84,1,820,712,65,1,837,708,73,2,851,711,54,6,868,711,79,4,878,704,99,1,898,712,92,4,103,722,119,5,117,719,103,6,134,718,71,0,148,726,101,4,162,725,91,5,174,722,97,0,193,726,57,4,210,726,122,4,225,722,83,4,238,725,91,2,255,724,113,5,272,720,50,0,282,722,56,3,548,719,102,0,566,722,59,6,582,718,117,4,599,725,63,1,608,725,121,3,628,727,89,2,640,727,59,1,661,718,65,3,671,721,52,4,684,720,58,4,701,723,52,3,718,726,65,1,739,718,87,3,749,719,87,0,761,720,78,1,784,721,96,4,799,727,92,4,813,718,113,3,824,725,88,6,843,722,117,6,862,722,82,4,879,722,103,3,891,719,71,1,97,741,113,0,111,741,65,6,126,742,117,0,135,741,63,1,157,741,80,2,171,743,97,1,182,735,96,4,198,740,95,3,216,737,51,3,233,742,123,4,244,741,81,6,267,734,54,0,584,738,87,5,608,735,51,5,624,736,95,2,633,739,102,6,649,738,84,6,666,742,123,0,684,734,87,4,692,739,102,1,712,737,61,1,732,739,91,5,746,740,80,3,757,733,119,0,773,741,73,6,785,734,84,4,808,742,111,1,825,733,85,1,831,735,125,6,850,743,105,0,868,735,71,4,880,736,50,1,896,734,57,2,909,742,69,2,88,750,86,1,100,751,91,1,110,749,109,2,131,755,69,1,145,756,105,2,163,751,121,4,180,752,93,4,193,756,70,5,206,753,61,2,228,749,64,3,241,755,101,4,256,750,91,1,598,749,96,5,608,757,70,0,623,756,64,5,642,749,111,1,654,748,73,2,673,754,56,0,693,753,104,6,705,756,67,1,720,758,123,1,737,751,77,1,756,752,85,0,770,749,112,1,779,749,77,6,796,752,106,1,815,758,114,0,831,756,110,3,840,755,94,3,862,750,78,4,879,758,116,1,889,754,85,0,904,758,78,5,77,768,75,6,93,769,57,4,103,769,66,2,120,766,83,0,136,771,58,5,153,766,108,2,168,764,63,6,185,768,94,0,197,772,97,1,220,767,83,5,235,767,124,1,245,769,92,3,615,767,108,4,632,773,84,5,649,770,122,0,666,770,123,4,679,765,92,0,695,773,64,1,714,769,118,1,730,768,125,6,740,768,86,2,759,771,61,4,777,768,70,1,791,765,66,1,807,771,91,0,819,764,125,2,839,766,71,0,850,771,91,1,863,767,108,1,887,772,63,0,901,764,100,3,913,770,51,4,932,764,71,5,87,781,80,3,96,780,64,1,111,789,123,3,130,785,113,2,150,789,71,3,166,782,124,3,179,780,80,4,190,789,80,3,211,782,103,4,227,783,75,3,239,784,92,4,640,783,76,2,662,780,77,3,674,783,104,2,685,788,66,4,709,781,107,5,718,789,60,3,740,785,116,2,752,784,103,4,768,787,66,4,785,787,63,3,792,789,99,1,814,782,92,5,832,789,99,3,844,781,53,6,864,788,64,4,872,783,109,6,885,787,103,4,902,783,106,1,918,784,63,1,933,781,58,2,57,802,123,4,72,797,62,6,88,802,108,5,107,799,76,4,123,802,83,5,139,798,82,1,158,795,80,2,171,796,100,0,183,798,56,6,196,804,101,6,217,800,83,3,682,800,90,1,692,796,88,0,716,798,51,4,729,802,83,6,745,804,110,1,758,797,97,2,774,799,63,4,792,798,60,4,806,800,112,6,823,801,120,3,836,797,74,2,849,798,64,0,868,799,110,4,887,804,58,4,902,796,60,0,910,804,116,0,924,796,115,1,945,798,82,4,55,813,52,1,69,819,94,4,83,818,123,3,101,816,69,6,111,815,119,3,130,812,78,4,148,817,121,2,160,817,120,4,181,819,52,4,190,817,109,5,205,814,62,5,700,815,57,6,716,819,74,2,731,817,55,4,751,813,99,4,762,819,116,5,786,814,60,2,801,817,58,4,816,815,99,5,827,818,93,5,847,812,64,3,858,813,50,2,880,814,66,2,891,811,63,3,904,817,60,0,925,818,98,4,934,812,83,4,952,815,56,6,49,831,59,1,59,826,55,6,80,834,73,1,96,826,82,2,128,832,119,4,136,831,70,6,157,827,99,4,172,827,94,0,744,834,71,1,759,832,116,5,774,831,109,3,786,830,59,4,808,832,54,2,816,833,106,1,838,826,61,6,849,832,120,5,867,830,80,0,885,831,107,3,895,828,59,4,914,830,123,2,928,828,71,1,945,830,85,5,831,847,61,6,842,843,104,2,862,846,92,4,878,843,58,3];
export function HeroArt() {
  const dots = useMemo(() => {
    const out = [];
    for (let i = 0; i < ART_DOTS.length; i += 4) {
      out.push({ x: ART_DOTS[i] / 10, y: ART_DOTS[i + 1] / 10, r: ART_DOTS[i + 2] / 100, c: ART_COLORS[ART_DOTS[i + 3]] });
    }
    return out;
  }, []);
  return (
    <svg className="hero-art" viewBox="0 0 100 100" role="img" aria-label="A mosaic of dots forming the AEXA Pharma logo">
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.c} />)}
    </svg>
  );
}


export function Logo() {
  return (
    <Link className="logo" to="/" aria-label={COMPANY + " home"} onClick={(e) => {
      /* Already on the home page: scroll to top instead of doing nothing */
      if (window.location.pathname === "/") {
        e.preventDefault();
        window.history.replaceState({}, "", "/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }}>
      <img src="/assets/logo.svg" width="156" height="40" alt="" decoding="async" />
    </Link>
  );
}

export function GlassArt() {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of laboratory glassware">
      <rect width="320" height="200" fill="#3d3d3d" />
      <circle cx="250" cy="40" r="90" fill="#F7941D" opacity=".25" />
      <path d="M120 40h40v50l40 80a10 10 0 0 1-9 14H89a10 10 0 0 1-9-14l40-80z" fill="#fff" opacity=".9" />
      <path d="M96 140h88l16 30a6 6 0 0 1-5 9H85a6 6 0 0 1-5-9z" fill="#F7941D" />
      <rect x="112" y="30" width="56" height="10" rx="3" fill="#fff" />
    </svg>
  );
}

function ThemeToggle() {
  const [light, setLight] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "light");
  const flip = () => {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("aexa-theme", next); } catch (e) {} /* remember the choice across refreshes */
    setLight(!light);
  };
  return (
    <button className="theme-btn" onClick={flip} aria-pressed={light} aria-label={light ? "Switch to dark mode" : "Switch to light mode"}>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  );
}

export function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (to) => (to === "/" ? path === "/" : path === to || path.startsWith(to + "/"));
  return (
    <header className={"header" + (path === "/" ? " is-home" : "")}>
      <div className="wrap nav">
        <Logo />
        <button className="menu-btn" aria-expanded={open} aria-controls="mainnav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main">
          <ul id="mainnav" className={open ? "open" : ""}>
            {NAV.map((n) => (
              <li key={n.to} className={n.sub ? "has-sub" : ""}>
                <Link to={n.to} className={active(n.to) || (n.sub && n.sub.some((s) => active(s.to))) ? "on" : ""}>
                  {n.label}{n.sub && <svg className="caret" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2 4.2l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </Link>
                {n.sub && (
                  <div className="sub">
                    {n.sub.map((s) => <Link key={s.to} to={s.to}>{s.label}</Link>)}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="foot-top">
        <div className="wrap foot-cols">
          <div>
            <h4>ABOUT AEXA PHARMA</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
            </ul>
            <p className="foot-text" style={{ marginTop: 14 }}>{TAGLINE}.</p>
          </div>
          <div>
            <h4>OPERATIONS</h4>
            <ul>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/quality">Quality</Link></li>
              <li><Link to="/responsibility">Responsibility</Link></li>
            </ul>
          </div>
          <div>
            <h4>CATEGORIES</h4>
            <ul>{THERAPIES.map((t) => <li key={t.name}><Link to={`/products#${therapySlug(t)}`}>{t.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>WORK WITH US</h4>
            <ul>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Partner with us</Link></li>
            </ul>
          </div>
          <div>
            <h4>CONTACT</h4>
            <ul>
              <li className="foot-text">{ADDRESS}</li>
              {PHONES.map((p, i) => <li key={p.href} className={i < PHONES.length - 1 ? "ft-line ft-tight" : "ft-line"}><a href={p.href}>{p.display}</a></li>)}
              {EMAILS.map((m, i) => <li key={m} className={i < EMAILS.length - 1 ? "ft-line ft-tight" : "ft-line"}><EmailLink email={m} /></li>)}
            </ul>
          </div>
        </div>
      </div>
      <div className="foot-bar">
        <div className="wrap bar">
          <span>© {new Date().getFullYear()} {LEGAL_NAME}. All rights reserved.</span>
          <span className="bar-links">
            <Link to="/privacy-policy"><b>Privacy Policy</b></Link> | <Link to="/disclaimer"><b>Disclaimer</b></Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* Sun-Pharma-style inner page banner: text on the left, graphic on the right */
export function PageHero({ title, children, art, bg }) {
  return (
    <section className={"page-hero" + (bg ? " has-bg" : "") + (bg && bg.product ? " has-prod" : "")}>
      {bg && !bg.product && <div className="ph-bg" aria-hidden="true"><img src={bg.src} width={bg.width} height={bg.height} alt="" /></div>}
      {bg && bg.product && (
        <div className="ph-bg ph-prod" aria-hidden="true">
          <img className="ph-blur" src={bg.src} width={bg.width} height={bg.height} alt="" />
          <img className="ph-sharp" src={bg.src} width={bg.width} height={bg.height} alt="" fetchpriority="high" />
        </div>
      )}
      <div className="ph-blob" aria-hidden="true" /><div className="ph-blob b2" aria-hidden="true" />
      <div className="ph-copy">
        <div className="ph-inner">
          <span className="ph-kicker">{COMPANY}</span>
          <h1 className="orange-h">{title}</h1>
          {children}
        </div>
      </div>
      {!bg && <div className="ph-art">{art || <GlassArt />}</div>}
    </section>
  );
}

/* Email link: opens the phone's mail app; on desktop (often no mail client set up) opens Gmail compose in a new tab. */
export function EmailLink({ email = EMAIL, className, children }) {
  const onClick = (e) => {
    if (typeof window === "undefined") return;
    const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (window.matchMedia && window.matchMedia("(pointer:coarse)").matches);
    if (mobile) return;
    e.preventDefault();
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`, "_blank", "noopener,noreferrer");
  };
  return <a className={className} href={`mailto:${email}`} onClick={onClick}>{children || email}</a>;
}

/* Themed dropdown (replaces the browser-default <select> popup) */
function ThemedSelect({ value, onChange, options, placeholder, invalid, id }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const wrap = useRef(null);
  const btn = useRef(null);
  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  const pick = (v) => { onChange(v); setOpen(false); btn.current && btn.current.focus(); };
  const openMenu = () => { setHi(Math.max(0, options.indexOf(value))); setOpen(true); };
  const onKey = (e) => {
    if (e.key === "Escape") { setOpen(false); return; }
    if (e.key === "Tab") { setOpen(false); return; }
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!open) { if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") openMenu(); return; }
      if (e.key === "ArrowDown") setHi((h) => (h + 1) % options.length);
      else if (e.key === "ArrowUp") setHi((h) => (h - 1 + options.length) % options.length);
      else if (hi >= 0) pick(options[hi]);
    }
  };
  return (
    <div className={"tsel" + (open ? " open" : "") + (invalid ? " invalid" : "")} ref={wrap}>
      <button type="button" id={id} ref={btn} className={"tsel-btn" + (value ? "" : " ph")} aria-haspopup="listbox" aria-expanded={open} onClick={() => (open ? setOpen(false) : openMenu())} onKeyDown={onKey}>
        <span>{value || placeholder}</span>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="tsel-list" role="listbox" aria-labelledby={id}>
          {options.map((o, i) => (
            <li key={o} role="option" aria-selected={o === value} className={(o === value ? "sel " : "") + (i === hi ? "hi" : "")} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)} onMouseEnter={() => setHi(i)}>
              <span>{o}</span>
              {o === value && <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* Contact form; `defaultMessage` pre-fills the message box (e.g. from a product page). */
export function ContactForm({ defaultMessage = "" }) {
  const empty = { name: "", profile: "", email: "", phone: "", message: defaultMessage };
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const [bad, setBad] = useState(false);
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  useEffect(() => { setForm((f) => ({ ...f, message: defaultMessage })); setSent(false); }, [defaultMessage]);

  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!form.profile) { setBad(true); const b = document.getElementById("cf-profile"); b && b.focus(); return; }
    // hidden honeypot: real visitors never fill it, bots do -> pretend success and send nothing
    if (e.currentTarget.elements.botcheck && e.currentTarget.elements.botcheck.checked) { setSent(true); setForm({ ...empty, message: "" }); return; }
    setErr(""); setSent(false); setSending(true);
    try {
      if (!WEB3FORMS_KEY || WEB3FORMS_KEY.startsWith("PASTE_")) throw new Error("not-configured");
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New inquiry from ${form.name} – ${COMPANY} website`,
          from_name: `${COMPANY} Website`,
          name: form.name,
          profile: form.profile,
          email: form.email,
          phone: form.phone,
          message: form.message,
          page: window.location.href,
          replyto: form.email,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "failed");
      setSent(true);
      setForm({ ...empty, message: "" });
    } catch (ex) {
      setErr(ex.message === "not-configured"
        ? "Form is not connected yet. Please call or email us directly."
        : "Could not send your inquiry. Please try again or contact us by phone/email.");
    } finally {
      setSending(false);
    }
  };
  if (sent) {
    return (
      <div className="form-sent" role="status" aria-live="polite">
        <span className="form-sent-ico" aria-hidden="true">📨</span>
        <h3>Message Sent!</h3>
        <p>Inquiry submitted. We will reach out shortly.</p>
        <button type="button" className="form-sent-btn" onClick={() => setSent(false)}>Send Another</button>
      </div>
    );
  }
  return (
    <form onSubmit={submit}>
      <label>Full Name<input required autoComplete="name" placeholder="Enter your full name" value={form.name} onChange={update("name")} /></label>
      <div className="field">
        <label htmlFor="cf-profile" className="flabel">Profile</label>
        <ThemedSelect id="cf-profile" value={form.profile} onChange={(v) => { setBad(false); setForm((f) => ({ ...f, profile: v })); }} options={ROLES} placeholder="Select your profile" invalid={bad} />
        {bad && <span className="ferr" role="alert">Please select your profile</span>}
      </div>
      <label>Email<input required type="email" autoComplete="email" placeholder="example@gmail.com" value={form.email} onChange={update("email")} /></label>
      <label>Phone Number<input required type="tel" autoComplete="tel" placeholder="+91 90000 00000" value={form.phone} onChange={update("phone")} /></label>
      <label>Message<textarea rows="3" placeholder="Tell us about your requirement..." value={form.message} onChange={update("message")} /></label>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <button className="btn" type="submit" disabled={sending} aria-busy={sending}>{sending ? "Sending..." : "Submit Inquiry"}</button>
      {err && <p className="ferr" role="alert">{err}</p>}
    </form>
  );
}

export function MapEmbed() {
  return <iframe className="map" title="Aexa Pharma office location" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
}

/* ================= Product visual aids: native, auto-scrolling slides (content from the original PPT) ================= */
const readMs = (a) => {
  const len = a.secs.reduce((n, [, pts]) => n + pts.join("").length, 0) + a.ind.join("").length;
  return Math.max(6500, Math.min(15000, 4500 + len * 11));
};

function AidSlide({ a, k, on, onZoom, zoom, onClose }) {
  const [openState, setOpen] = useState(false);
  const open = zoom || openState;
  /* clicking the card (but not its buttons / links) opens it enlarged in a pop-up */
  const zoomClick = (e) => {
    if (!onZoom || e.target.closest("a,button")) return;
    if (window.getSelection && String(window.getSelection())) return;   // don't pop up while selecting text
    onZoom();
  };
  return (
    <article className={"pa-slide" + (on ? " on" : "") + (open ? " open" : "")} style={{ "--a1": (AID_THEMES[a.img] || [])[0], "--a2": (AID_THEMES[a.img] || [])[1] }} aria-hidden={!on} inert={on ? undefined : ""} aria-label={`${a.name} ${a.kind}, ${k + 1} of ${AIDS.length}`}>
      <div className={"pa-card" + (onZoom ? " zoomable" : "")} onClick={zoomClick}>
        {onZoom && <button className="pa-zoom" type="button" aria-label={`View ${a.name} ${a.kind} full size`} title="View full size" tabIndex={on ? 0 : -1} onClick={onZoom}><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" /></svg></button>}
        <div className="pa-media">
          <p className="pa-lead">{a.lead}</p>
          <div className="pa-img"><img src={`/assets/aids/${a.img}.webp`} alt={`${a.name} – ${a.comp}`} loading={k < 2 ? "eager" : "lazy"} decoding="async" /></div>
          {a.quote && <blockquote className="pa-quote">{a.quote}</blockquote>}
          {a.bars && (
            <div className="pa-bars" role="img" aria-label={a.bars.map(([n, v]) => `${n} ${v}%`).join(" vs ")}>
              {a.bars.map(([n, v], j) => (
                <div className="pa-bar" key={n}><span>{n}</span><i className={j ? "b" : ""} style={{ "--w": v + "%" }}><b>{v}%</b></i></div>
              ))}
            </div>
          )}
        </div>

        <div className="pa-main">
          <div className="pa-top">
            {a.eyebrow && <span className="pa-eyebrow">{a.eyebrow}</span>}
            <h3 className="pa-name"><span>{a.name}</span><em>{a.kind}</em>{a.badge && <i className="pa-badge">{a.badge}</i>}</h3>
            <p className="pa-comp">{a.comp}</p>
            {a.tag && <p className="pa-tag">{a.tag}</p>}
          </div>

          <div className="pa-more">
            <div className={"pa-secs" + (a.secs.length > 3 ? " cols c3" : a.secs.length > 1 ? " cols" : "")}>
              {a.secs.map(([h, pts]) => (
                <div className="pa-sec" key={h}>
                  <h4>{h}</h4>
                  <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
            {a.note && <p className="pa-note">{a.note}</p>}
            <div className="pa-ind">
              <h4>{a.indTitle}</h4>
              <ul>{a.ind.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>

          <button className="pa-toggle" type="button" aria-expanded={open} tabIndex={on ? 0 : -1} onClick={() => setOpen(!open)}>
            {open ? "Hide details" : "View details"}<span aria-hidden="true">{open ? " ▴" : " ▾"}</span>
          </button>

          <div className="pa-foot">
            <b>{a.close}</b>
            <Link className="pa-cta" to="/contact" tabIndex={on ? 0 : -1} onClick={onClose}>Enquire now</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/* Pop-up that shows one slide enlarged so it can be read comfortably */
function AidModal({ a, k, onClose, onStep }) {
  const btn = useRef(null);
  const stepRef = useRef(onStep);
  stepRef.current = onStep;
  useEffect(() => {
    const prevFocus = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && stepRef.current) { e.preventDefault(); stepRef.current(1); }
      else if (e.key === "ArrowLeft" && stepRef.current) { e.preventDefault(); stepRef.current(-1); }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    btn.current && btn.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus && prevFocus.focus && prevFocus.focus();
    };
  }, []);
  return createPortal(
    <div className="pa-modal" role="dialog" aria-modal="true" aria-label={`${a.name} ${a.kind}`} onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains("pa-modal-box")) onClose(); }}>
      <div className="pa-modal-box">
        <button ref={btn} className="pa-modal-x" type="button" aria-label="Close" onClick={onClose}>×</button>
        <div className="pa-cell"><AidSlide a={a} k={k} on zoom onClose={onClose} /></div>
      </div>
    </div>,
    document.body
  );
}

/* Full-size image pop-up (same look & behaviour as the visual-aid slide pop-up): Esc / outside click / × closes it */
export function ImageLightbox({ src, alt, onClose }) {
  const btn = useRef(null);
  useEffect(() => {
    const prevFocus = document.activeElement;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    btn.current && btn.current.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus && prevFocus.focus && prevFocus.focus();
    };
  }, []);
  return createPortal(
    <div className="pa-modal img-lb" role="dialog" aria-modal="true" aria-label={alt} onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains("img-lb-box")) onClose(); }}>
      <div className="pa-modal-box img-lb-box">
        <button ref={btn} className="pa-modal-x img-lb-x" type="button" aria-label="Close" onClick={onClose}>×</button>
        <img className="img-lb-img" src={src} alt={alt} />
      </div>
    </div>,
    document.body
  );
}

export function VisualAids() {
  const n = AIDS.length;
  /* Endless loop: the track is [clone of last, ...all slides, clone of first].
     After the last slide, "next" keeps sliding forward into the clone of the first one, and once that slide has
     arrived we silently jump (no animation) to the real first slide. Same trick in reverse for "previous". */
  const [pos, setPos] = useState(1);            // 1..n = real slides, 0 and n+1 = the two clones
  const [anim, setAnim] = useState(true);
  const [tick, setTick] = useState(0);          // restarts the autoplay timer on every real navigation
  const [hold, setHold] = useState(false);   // hover / focus / touch pauses the autoscroll
  const [seen, setSeen] = useState(true);    // only autoscroll while the section is on screen
  const [auto, setAuto] = useState(true);
  const [zoomK, setZoomK] = useState(null);  // index of the slide shown enlarged (null = closed)
  const root = useRef(null);
  const touch = useRef(null);
  const prevPos = useRef(1);
  const i = (((pos - 1) % n) + n) % n;       // index of the slide that is really on screen
  const items = [AIDS[n - 1], ...AIDS, AIDS[0]];
  const idle = pos >= 1 && pos <= n;          // false while we are on a clone waiting for the silent jump
  const step = (d) => { if (!idle) return; setTick((t) => t + 1); setPos(pos + d); };
  const go = (k) => { if (!idle) return; setTick((t) => t + 1); setPos(k + 1); };
  const dist = Math.abs(pos - prevPos.current);   // far jumps (dots) slide a little slower so they stay smooth
  useEffect(() => { prevPos.current = pos; }, [pos]);

  const snap = () => {
    if (pos > n) { setAnim(false); setPos(1); }
    else if (pos < 1) { setAnim(false); setPos(n); }
  };
  useEffect(() => {          // fallback in case transitionend never fires (e.g. reduced motion / background tab)
    if (idle) return;
    const t = setTimeout(snap, 1200);
    return () => clearTimeout(t);
  }, [pos]);
  useEffect(() => {          // turn the animation back on after the silent jump has been painted
    if (anim) return;
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setAnim(true)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [anim]);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const paused = hold || !seen || zoomK !== null;
  return (
    <section id="visual-aids" className={"section pa"} ref={root}>
      <div className="wrap">
        <div className="hm-head center">
          <h2 className="hm-h2">Explore our products <span className="grad">slide by slide</span></h2>
        </div>

        <div className="pa-wrap" role="region" aria-roledescription="carousel" aria-label="Aexa Pharma product slides"
          onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)} onBlur={() => setHold(false)}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; setHold(true); }}
          onTouchEnd={(e) => {
            const d = touch.current == null ? 0 : e.changedTouches[0].clientX - touch.current;
            touch.current = null;
            if (Math.abs(d) > 50) step(d < 0 ? 1 : -1);
            setHold(false);
          }}>
          {auto && (
            <div className="pa-progress" aria-hidden="true">
              <i key={tick} className={paused ? "pause" : ""} style={{ animationDuration: readMs(AIDS[i]) + "ms" }} onAnimationEnd={() => step(1)} />
            </div>
          )}
          <div className="pa-viewport" aria-live={paused ? "polite" : "off"}>
            <div className="pa-track"
              style={anim
                ? { transform: `translateX(-${pos * 100}%)`, transitionDuration: (dist > 1 ? Math.min(1.6, 0.8 + dist * 0.07) : 0.8) + "s" }
                : { transform: `translateX(-${pos * 100}%)`, transition: "none" }}
              onTransitionEnd={(e) => { if (e.target === e.currentTarget && e.propertyName === "transform") snap(); }}>
              {items.map((a, c) => {
                const k = (((c - 1) % n) + n) % n;   // real slide index of this cell (clones map to last / first)
                return (
                  <div className="pa-cell" key={"c" + c}>
                    <AidSlide a={a} k={k} on={c === pos} onZoom={() => setZoomK(k)} />
                  </div>
                );
              })}
            </div>
          </div>
          <button className="pa-btn prev" aria-label="Previous slide" onClick={() => step(-1)}>‹</button>
          <button className="pa-btn next" aria-label="Next slide" onClick={() => step(1)}>›</button>
        </div>

        <div className="pa-ctrl">
          <div className="dots" role="tablist" aria-label="Choose slide">
            {AIDS.map((a, k) => (
              <button key={a.name + a.kind} role="tab" aria-selected={k === i} aria-label={`${a.name} ${a.kind}`} title={`${a.name} ${a.kind}`} className={k === i ? "on" : ""} onClick={() => go(k)} />
            ))}
          </div>
        </div>
      </div>
      {zoomK !== null && <AidModal a={AIDS[zoomK]} k={zoomK} onClose={() => setZoomK(null)} onStep={(d) => setZoomK((z) => (z === null ? z : (z + d + n) % n))} />}
    </section>
  );
}



/* Visible FAQ (content comes from src/seo.js so the page text and the FAQPage JSON-LD always match) */
export function Faq({ items, title = "Frequently asked questions" }) {
  return (
    <section className="faq-sec">
      <div className="wrap faq-wrap">
        <h2 className="orange-h">{title}</h2>
        <div className="faq">
          {items.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
